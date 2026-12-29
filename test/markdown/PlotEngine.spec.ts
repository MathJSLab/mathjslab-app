import { jest } from '@jest/globals';
import { Complex, Interpreter } from 'mathjslab';
import { PlotEngine } from '../../src/PlotEngine';
import { currentPlotInterpreter, type PlotOutputRequest, withPlotOutputCapture } from '../../src/PlotOutputCapture';

const newPlot = jest.fn<(...args: unknown[]) => Promise<void>>().mockResolvedValue(undefined);
const resize = jest.fn<(...args: unknown[]) => Promise<void>>().mockResolvedValue(undefined);
const purge = jest.fn();
jest.unstable_mockModule('plotly.js-dist-min', () => ({ default: { newPlot, Plots: { resize }, purge } }));

const plot = (interpreter: Interpreter, values: number[]): void => {
    interpreter.Evaluate(interpreter.Parse(`plot([${values.join(',')}])`)!);
};
const values = (requests: readonly PlotOutputRequest[]) => requests.map((request) => request.data[0]!.y);

describe('MathJSLab Plotly output capture', () => {
    test.each(['number', 'decimal'] as const)('renders matrix columns and presentation rows from the %s backend', async (engine) => {
        const previousEngine = Complex.engine;
        Complex.engine = engine;
        try {
            const interpreter = Interpreter.Create();
            const captured = withPlotOutputCapture(interpreter, () =>
                interpreter.Evaluate(interpreter.Parse('A=[1,20,300;4,50,600]; plot(A); surf(A); plot([1;4;9]); histogram([2;5;8]);')!),
            );
            expect(captured.requests.map((request) => request.type)).toEqual(['plot', 'surf', 'plot', 'histogram']);
            expect(captured.requests[0]!.data.map((trace) => trace.y)).toEqual([
                [1, 4],
                [20, 50],
                [300, 600],
            ]);
            const surface = captured.requests[1]!;
            expect(surface.data).toEqual([
                {
                    type: 'surface',
                    x: [1, 2, 3],
                    y: [1, 2],
                    z: [
                        [1, 20, 300],
                        [4, 50, 600],
                    ],
                },
            ]);
            expect(captured.requests[2]!.data[0]!.y).toEqual([1, 4, 9]);
            expect(captured.requests[3]!.data[0]).toEqual({ type: 'bar', x: [0, 1, 2], y: [2, 5, 8] });

            interpreter.Evaluate(interpreter.Parse('A(1,1)=99;')!);
            expect(surface.data[0]!.z).toEqual([
                [1, 20, 300],
                [4, 50, 600],
            ]);
            const transported = JSON.parse(JSON.stringify(surface)) as PlotOutputRequest;
            expect(transported).toEqual(surface);
            const parent = document.createElement('div');
            await PlotEngine.render(parent, transported);
            expect(newPlot).toHaveBeenLastCalledWith(parent, transported.data, transported.layout, transported.config);
            await PlotEngine.resize(parent);
            expect(resize).toHaveBeenLastCalledWith(parent);
            PlotEngine.dispose(parent);
            expect(purge).toHaveBeenLastCalledWith(parent);
        } finally {
            Complex.engine = previousEngine;
        }
    });

    test('keeps native plot requests with their owning interpreter across nested evaluations', () => {
        const firstInterpreter = Interpreter.Create();
        const secondInterpreter = Interpreter.Create();
        const outer = withPlotOutputCapture(firstInterpreter, () => {
            expect(currentPlotInterpreter()).toBe(firstInterpreter);
            plot(firstInterpreter, [1, 2]);
            const inner = withPlotOutputCapture(secondInterpreter, () => {
                expect(currentPlotInterpreter()).toBe(secondInterpreter);
                plot(secondInterpreter, [3, 4]);
            });
            expect(currentPlotInterpreter()).toBe(firstInterpreter);
            plot(firstInterpreter, [5, 6]);
            return inner.requests;
        });
        expect(values(outer.requests)).toEqual([
            [1, 2],
            [5, 6],
        ]);
        expect(values(outer.value)).toEqual([[3, 4]]);
        expect(() => currentPlotInterpreter()).toThrow('outside an interpreter evaluation');
    });

    test('captures each native session plot once without retaining the preceding evaluation output', () => {
        const interpreter = Interpreter.Create();
        const captured = withPlotOutputCapture(interpreter, () => {
            plot(interpreter, [1, 2]);
            return true;
        });
        const value: boolean = captured.value;
        expect(value).toBe(true);
        expect(values(captured.requests)).toEqual([[1, 2]]);
        const subsequent = withPlotOutputCapture(interpreter, () => plot(interpreter, [3, 4]));
        expect(values(subsequent.requests)).toEqual([[3, 4]]);
        expect(values(captured.requests)).toEqual([[1, 2]]);
    });

    test('restores capture ownership after an exception and permits the next evaluation', () => {
        const interpreter = Interpreter.Create();
        expect(() =>
            withPlotOutputCapture(interpreter, () => {
                plot(interpreter, [1, 2]);
                throw new Error('failed operation');
            }),
        ).toThrow('failed operation');
        expect(() => currentPlotInterpreter()).toThrow('outside an interpreter evaluation');
        const subsequent = withPlotOutputCapture(interpreter, () => plot(interpreter, [3, 4]));
        expect(values(subsequent.requests)).toEqual([[3, 4]]);
    });
});
