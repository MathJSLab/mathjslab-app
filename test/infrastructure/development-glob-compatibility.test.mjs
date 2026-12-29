import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { replaceInFile, replaceInFileSync } from 'replace-in-file';

// Follow the actual coverage dependency chain without requiring hoisting or
// private package paths. Each resolve uses the package's public entry point.
const requireFromApp = createRequire(import.meta.url);
const requireFromJest = createRequire(requireFromApp.resolve('jest'));
const requireFromCore = createRequire(requireFromJest.resolve('@jest/core'));
const requireFromTransform = createRequire(requireFromCore.resolve('@jest/transform'));
const requireFromIstanbul = createRequire(requireFromTransform.resolve('babel-plugin-istanbul'));
const TestExclude = requireFromIstanbul('test-exclude');

test('coverage file selection and formatting dry runs retain their public API behavior', async (t) => {
    const directory = await mkdtemp(path.join(tmpdir(), 'mathjslab-development-globs-'));
    t.after(() => {
        assert.equal(path.dirname(path.resolve(directory)), path.resolve(tmpdir()));
        assert.ok(path.basename(directory).startsWith('mathjslab-development-globs-'));
        return rm(directory, { recursive: true, force: true });
    });
    const files = {
        '.circleci/config.yml': 'version: 2.1\n',
        'src/plain.js': 'one\n',
        'src/.hidden.js': 'hidden\n',
        'src/nested/lesson.ts': 'two\r\n',
        'src/nested/lesson.spec.ts': 'test\n',
        'script/helper.cjs': 'helper\n',
        'node_modules/dependency.js': 'dependency\n',
    };
    for (const [filename, text] of Object.entries(files)) {
        const target = path.join(directory, filename);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, text);
    }
    const before = await Promise.all(Object.keys(files).map((filename) => readFile(path.join(directory, filename))));
    const normalize = (filenames) => filenames.map((filename) => filename.replaceAll('\\', '/')).sort();
    const exclude = new TestExclude({ cwd: directory, include: ['src/**'], exclude: ['**/*.spec.ts'], extension: ['.js', '.ts'] });
    assert.equal(exclude.shouldInstrument(path.join(directory, 'src/plain.js')), true);
    assert.equal(exclude.shouldInstrument(path.join(directory, 'src/.hidden.js')), true);
    assert.equal(exclude.shouldInstrument(path.join(directory, 'src/nested/lesson.spec.ts')), false);
    assert.equal(exclude.shouldInstrument(path.join(directory, 'node_modules/dependency.js')), false);
    assert.equal(exclude.shouldInstrument(path.join(directory, '..', 'outside.js')), false);
    const expectedCoverage = ['src/.hidden.js', 'src/nested/lesson.ts', 'src/plain.js'];
    assert.deepEqual(normalize(exclude.globSync()), expectedCoverage);
    assert.deepEqual(normalize(await exclude.glob()), expectedCoverage);

    const options = {
        files: ['.circleci/**', 'src/**', 'script/**'].map((pattern) => path.join(directory, pattern)),
        from: /\r?\n/gm,
        to: '\r\n',
        dry: true,
        countMatches: true,
        glob: { dot: true, windowsPathsNoEscape: true },
    };
    const sync = replaceInFileSync({ ...options });
    const asynchronous = await replaceInFile({ ...options });
    const comparable = (results) =>
        results
            .map(({ file, hasChanged, numMatches, numReplacements }) => ({
                file: path.relative(directory, file).replaceAll('\\', '/'),
                hasChanged,
                numMatches,
                numReplacements,
            }))
            .sort((left, right) => left.file.localeCompare(right.file));
    assert.deepEqual(comparable(sync), comparable(asynchronous));
    assert.deepEqual(
        normalize(sync.map(({ file }) => path.relative(directory, file))),
        Object.keys(files)
            .filter((filename) => !filename.startsWith('node_modules/'))
            .sort(),
    );
    assert.equal(sync.find(({ file }) => file.endsWith('lesson.ts')).hasChanged, false);
    assert.equal(sync.find(({ file }) => file.endsWith('plain.js')).hasChanged, true);
    assert.ok(sync.every(({ numMatches, numReplacements, hasChanged }) => numMatches === 1 && numReplacements === (hasChanged ? 1 : 0)));
    const after = await Promise.all(Object.keys(files).map((filename) => readFile(path.join(directory, filename))));
    assert.deepEqual(after, before, 'Both formatting operations must remain dry runs');
});
