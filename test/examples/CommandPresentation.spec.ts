import { Interpreter } from 'mathjslab';
import { prepareCommandPresentation, commandResultTable } from '../../src/CommandPresentation';

describe('legacy command presentation', () => {
    const interpreter = Interpreter.Create();
    const render = (source: string) => {
        const input = prepareCommandPresentation(interpreter, source);
        const value = interpreter.Evaluate(interpreter.Parse(source));
        return commandResultTable(input, interpreter.Unparse(value), interpreter.UnparseMathML(value));
    };
    it('prints unchanged assignments once and computed assignments with their input and arrow', () => {
        for (const source of ['a=1', 'b=-10', 'c=21']) expect(render(source).rows[0]!.cells).toHaveLength(1);
        const delta = render('Delta=b^2-4*a*c');
        expect(delta.rows[0]!.cells).toHaveLength(3);
        expect(delta.rows[0]!.cells[1]!.textContent).toBe('⇒');
        expect(delta.rows[0]!.cells[2]!.textContent).toContain('16');
    });
    it('keeps the original equality sign for ordinary reduced expressions', () => {
        const value = render('1+1');
        expect(value.rows[0]!.cells[1]!.textContent).toBe('=');
        expect(value.rows[0]!.cells[2]!.textContent).toBe('2');
    });
    it('retains the input for commands whose runtime result is empty', () => {
        const table = commandResultTable(prepareCommandPresentation(interpreter, 'clear'), '\n', '');
        expect(table.rows[0]!.cells).toHaveLength(1);
        expect(table.textContent).toContain('clear');
    });

    it('keeps matrix literal rows in source and result MathML', () => {
        const table = render('[1+0,2+0,3+0;4+0,5+0,6+0]');
        expect(table.rows[0]!.cells).toHaveLength(3);
        const input = table.rows[0]!.cells[0]!.querySelector('mrow > mtable')!;
        expect(Array.from(input.children, (row) => Array.from(row.children, (cell) => cell.textContent))).toEqual([
            ['1+0', '2+0', '3+0'],
            ['4+0', '5+0', '6+0'],
        ]);
        const matrix = table.rows[0]!.cells[2]!.querySelector('mrow > mtable')!;
        expect(Array.from(matrix.children, (row) => Array.from(row.children, (cell) => cell.textContent))).toEqual([
            ['1', '2', '3'],
            ['4', '5', '6'],
        ]);
    });

    it('presents consecutive pages as matrix rows and keeps heterogeneous cell literals', () => {
        const table = render('reshape(1:12,2,3,2)');
        const matrices = table.rows[0]!.cells[2]!.querySelectorAll('mrow > mtable');
        expect(Array.from(matrices, (matrix) => Array.from(matrix.children, (row) => Array.from(row.children, (cell) => cell.textContent)))).toEqual([
            [
                ['1', '3', '5'],
                ['2', '4', '6'],
            ],
            [
                ['7', '9', '11'],
                ['8', '10', '12'],
            ],
        ]);
        const cells = render("{[1,2],'lesson';3,4}");
        expect(cells.textContent).toContain('lesson');
        expect(cells.textContent).toContain('{');
        expect(cells.textContent).toContain('}');
    });
});
