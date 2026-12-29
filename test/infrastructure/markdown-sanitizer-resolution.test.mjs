import assert from 'node:assert/strict';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import webpack from 'webpack';
import { markdownBrowserAliases } from '../../script/helper/markdown-runtime-assets.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const require = createRequire(import.meta.url);
const markdownEntry = require.resolve('mathjslab-markdown');
const markdownRequire = createRequire(markdownEntry);

function packageFor(entry, name) {
    let directory = path.dirname(entry);
    while (true) {
        const manifest = path.join(directory, 'package.json');
        if (existsSync(manifest)) {
            const metadata = JSON.parse(readFileSync(manifest, 'utf8'));
            if (metadata.name === name) return { directory: realpathSync(directory), metadata };
        }
        const parent = path.dirname(directory);
        assert.notEqual(parent, directory, `Cannot find the ${name} manifest from its public entry`);
        directory = parent;
    }
}

const resolve = (resolver, context) => new Promise((accept, reject) => resolver.resolve({}, context, 'dompurify', {}, (error, result) => (error ? reject(error) : accept(result))));

test('browser sanitizer imports share Markdown’s declared DOMPurify public ESM entry', async (t) => {
    const createResolver = (alias) => {
        const compiler = webpack({ mode: 'production', context: root, resolve: { alias } });
        t.after(() => new Promise((accept, reject) => compiler.close((error) => (error ? reject(error) : accept()))));
        return compiler.resolverFactory.get('normal', { dependencyType: 'esm' });
    };
    const originalResolver = createResolver({});
    const browserResolver = createResolver(markdownBrowserAliases);
    const securitySource = path.join(path.dirname(markdownEntry), 'markdown/security.js');
    assert.ok(existsSync(securitySource), 'The Markdown sanitizer importer must be installed');
    const securityContext = path.dirname(securitySource);
    const publicESM = await resolve(originalResolver, securityContext);
    const target = markdownBrowserAliases['dompurify$'];
    assert.equal(target, publicESM, 'Use the public browser/import entry, not a directory alias selecting UMD');
    assert.match(target, /\.mjs$/);
    const provider = packageFor(target, 'dompurify');
    const markdown = packageFor(markdownEntry, 'mathjslab-markdown');
    assert.equal(typeof markdown.metadata.dependencies?.dompurify, 'string', 'Markdown must declare its direct sanitizer dependency');
    assert.ok(markdown.metadata.dependencies.dompurify.trim(), 'The direct sanitizer dependency must not be empty');
    assert.match(provider.metadata.version, /^\d+\.\d+\.\d+$/);
    const [major, minor, patch] = provider.metadata.version.split('.').map(Number);
    assert.ok(major > 3 || (major === 3 && (minor > 5 || (minor === 5 && patch >= 2))), 'Keep DOMPurify at least 3.5.2');

    const contexts = [path.join(root, 'src'), securityContext];
    let pluginEntry;
    try {
        pluginEntry = markdownRequire.resolve('@mermaid-js/plugin-html-labels');
    } catch (error) {
        if (error.code !== 'MODULE_NOT_FOUND') throw error;
    }
    if (pluginEntry) {
        const sanitizeSource = path.join(path.dirname(pluginEntry), 'sanitize.js');
        if (existsSync(sanitizeSource)) {
            const pluginContext = path.dirname(sanitizeSource);
            contexts.push(pluginContext);
            const original = await resolve(originalResolver, pluginContext);
            const originalProvider = packageFor(original, 'dompurify');
            const plugin = packageFor(pluginEntry, '@mermaid-js/plugin-html-labels');
            if (existsSync(path.join(plugin.directory, 'node_modules/dompurify'))) {
                assert.notEqual(originalProvider.directory, provider.directory, 'The nested plugin copy must be distinct before applying the browser alias');
                assert.equal(originalProvider.directory, packageFor(createRequire(pluginEntry).resolve('dompurify'), 'dompurify').directory);
            }
            t.diagnostic(`HTML-labels without alias: DOMPurify ${originalProvider.metadata.version}; browser alias: ${provider.metadata.version}`);
        }
    }
    for (const context of contexts) {
        const resolved = await resolve(browserResolver, context);
        assert.equal(resolved, publicESM, `Sanitizer resolution differs from ${context}`);
        assert.equal(packageFor(resolved, 'dompurify').directory, provider.directory);
    }

    const { default: createDOMPurify } = await import(pathToFileURL(publicESM).href);
    const jsdomRequire = createRequire(require.resolve('jest-environment-jsdom'));
    const { JSDOM } = jsdomRequire('jsdom');
    const document = new JSDOM('<!doctype html><body></body>');
    try {
        const sanitizer = createDOMPurify(document.window);
        assert.equal(sanitizer.version, provider.metadata.version);
        const text = '<p>Hello <strong>MathJSLab</strong>.</p>';
        assert.equal(sanitizer.sanitize(text), text);
    } finally {
        document.window.close();
    }
});
