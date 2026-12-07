import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveBlogPage } from '../app/utils/blogPagination.js';

test('preserves the requested page while articles are loading', () => {
  assert.equal(resolveBlogPage('2', 1, { dataReady: false }), 2);
});

test('keeps the requested page when loaded articles include it', () => {
  assert.equal(resolveBlogPage('2', 3), 2);
});

test('clamps the requested page after loaded results define the page count', () => {
  assert.equal(resolveBlogPage('4', 3), 3);
});

test('normalizes invalid page values to the first page', () => {
  assert.equal(resolveBlogPage('invalid', 3), 1);
});
