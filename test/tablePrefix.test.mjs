import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { tablePrefix } from '../src/utils/tablePrefix.ts';

function prefixAtEnd(...lines) {
    const model = { getLineContent: n => lines[n - 1] };
    return tablePrefix(model, { lineNumber: lines.length, column: lines.at(-1).length + 1 });
}

test('a table inserted below a list renders outside the list', () => {
    const prefix = prefixAtEnd('- item', '');
    assert.equal(prefix, '\n');
    const source = '- item\n' + prefix + '| Name |\n| --- |\n| Ada |';
    const html = renderToStaticMarkup(createElement(Markdown, { remarkPlugins: [remarkGfm] }, source));
    assert.match(html, /<\/ul>\s*<table>/);
});

test('only inserts the missing line breaks', () => {
    assert.equal(prefixAtEnd('text'), '\n\n');
    assert.equal(prefixAtEnd('text', ''), '\n');
    assert.equal(prefixAtEnd('text', '', ''), '');
    assert.equal(prefixAtEnd('text', '  ', ''), '');
    assert.equal(prefixAtEnd(''), '');
});

test('ignores text after the start of the selection', () => {
    const model = { getLineContent: n => ['- item', 'replace me'][n - 1] };
    assert.equal(tablePrefix(model, { lineNumber: 2, column: 1 }), '\n');
});
