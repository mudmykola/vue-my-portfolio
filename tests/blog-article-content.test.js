import test from 'node:test';
import assert from 'node:assert/strict';
import { processBlogArticleContent } from '../src/utils/blogArticleContent.js';

test('adds stable unique IDs to article headings and extracts the contents list', () => {
  const result = processBlogArticleContent(
    '<h2 id="custom-id">Existing heading</h2>' +
      '<h2>Simple &amp; clear</h2>' +
      '<h2>Simple &amp; clear</h2>' +
      '<h2>Кирилиця</h2>'
  );

  assert.deepEqual(result.sections, [
    { id: 'custom-id', title: 'Existing heading' },
    { id: 'simple-clear', title: 'Simple & clear' },
    { id: 'simple-clear-2', title: 'Simple & clear' },
    { id: 'section-4', title: 'Кирилиця' },
  ]);
  assert.match(result.contentHtml, /<h2 id="custom-id">/);
  assert.match(result.contentHtml, /<h2 id="simple-clear-2">/);
});

test('highlights code while escaping HTML from article content', () => {
  const { contentHtml } = processBlogArticleContent(
    '<pre><code>const value = "&lt;script&gt;alert(1)&lt;/script&gt;";</code></pre>'
  );

  assert.match(
    contentHtml,
    /<span class="blog-code-token--keyword">const<\/span>/
  );
  assert.match(contentHtml, /&lt;script&gt;/);
  assert.doesNotMatch(contentHtml, /<script>/);
});

test('detects terminal command blocks and marks prompted examples', () => {
  const { contentHtml } = processBlogArticleContent(
    '<pre><code>$ npm run verify\n$ npm run build</code></pre>'
  );

  assert.match(contentHtml, /class="blog-terminal blog-terminal--prompted"/);
  assert.match(contentHtml, /\$ npm run verify/);
  assert.doesNotMatch(contentHtml, /blog-code-token--keyword/);
});

test('leaves preformatted blocks without code markup unchanged', () => {
  const html = '<pre class="language-text">plain text</pre>';

  assert.deepEqual(processBlogArticleContent(html), {
    contentHtml: html,
    sections: [],
  });
});
