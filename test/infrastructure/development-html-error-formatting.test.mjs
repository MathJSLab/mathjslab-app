import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
const formatError = require('html-webpack-plugin/lib/errors.js');

test('Webpack template errors retain readable text, HTML and JSON formatting', () => {
    const message = 'Ordinary template formatting test';
    const error = new Error(message);
    const filename = path.join(process.cwd(), 'test', 'infrastructure', 'normal-template.js');
    error.stack = `Error: ${message}\n    at renderTemplate (${filename}:3:1)`;
    const formatter = formatError(error, process.cwd());

    // html-webpack-plugin catches formatter failures and returns the Error.
    // Requiring a string ensures that fallback cannot silently pass this test.
    const text = formatter.toString();
    assert.equal(typeof text, 'string', 'The installed pretty formatter must succeed rather than return the original Error.');
    assert.ok(text.includes(message));
    assert.ok(text.includes('renderTemplate'));

    const html = formatter.toHtml();
    assert.equal(typeof html, 'string');
    assert.ok(html.includes('<pre>'));
    assert.ok(html.includes(message));
    assert.equal(JSON.parse(formatter.toJsonHtml()), html);
});
