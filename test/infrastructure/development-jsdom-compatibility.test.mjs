import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const environmentRequire = createRequire(require.resolve('jest-environment-jsdom'));

test('Jest-owned HTML parser retains its public Node and DOM adapter contracts', async () => {
    const { JSDOM } = environmentRequire('jsdom');
    const jsdomRequire = createRequire(environmentRequire.resolve('jsdom'));
    const parserEntry = jsdomRequire.resolve('parse5');
    const parser = jsdomRequire('parse5');
    const importedParser = await import(pathToFileURL(parserEntry).href);
    assert.equal(parser.parse, importedParser.parse);
    assert.equal(parser.serialize(parser.parseFragment('<em>fragment</em>')), '<em>fragment</em>');

    const html =
        '<!doctype html><html><head><title>Parser</title></head><body><p id="message">Olá 🙂 &amp; markup</p><template id="sample"><span>template</span></template><svg xmlns="http://www.w3.org/2000/svg"><circle r="2"/></svg><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi></math></body></html>';
    const dom = new JSDOM(html, { includeNodeLocations: true });
    try {
        const document = dom.window.document;
        const message = document.querySelector('#message');
        assert.equal(message.textContent, 'Olá 🙂 & markup');
        assert.equal(document.querySelector('#sample').content.firstElementChild.textContent, 'template');
        assert.equal(document.querySelector('svg').namespaceURI, 'http://www.w3.org/2000/svg');
        assert.equal(document.querySelector('math').namespaceURI, 'http://www.w3.org/1998/Math/MathML');

        const location = dom.nodeLocation(message);
        assert.ok(location && Number.isInteger(location.startOffset) && location.endOffset > location.startOffset);
        const host = document.createElement('section');
        host.innerHTML = '<table><tr><td>2</td></tr></table>';
        assert.equal(host.innerHTML, '<table><tbody><tr><td>2</td></tr></tbody></table>');
        assert.equal(JSDOM.fragment('<b>fragment</b>').firstChild.outerHTML, '<b>fragment</b>');
        const serialized = dom.serialize();
        assert.ok(serialized.startsWith('<!DOCTYPE html>'));
        assert.ok(serialized.includes('Olá 🙂 &amp; markup'));
        assert.ok(serialized.includes('<template id="sample"><span>template</span></template>'));
    } finally {
        dom.window.close();
    }
});
