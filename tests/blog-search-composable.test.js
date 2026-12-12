import test from 'node:test';
import assert from 'node:assert/strict';
import { createRenderer, h, nextTick, ref, shallowRef } from 'vue';
import { useBlogSearch } from '../app/composables/blog/useBlogSearch.js';

const createHostNode = (type, text = '') => ({
  type,
  text,
  children: [],
  parent: null,
  props: {},
  contains(target) {
    return (
      target === this || this.children.some((child) => child.contains?.(target))
    );
  },
  blur() {},
});

const createSearchHarness = () => {
  const previousDocument = globalThis.document;
  const listeners = new Map();
  const document = {
    activeElement: null,
    addEventListener(type, handler) {
      listeners.set(type, handler);
    },
    removeEventListener(type, handler) {
      if (listeners.get(type) === handler) listeners.delete(type);
    },
  };
  globalThis.document = document;

  const host = {
    createElement: (type) => createHostNode(type),
    createText: (text) => createHostNode('#text', text),
    createComment: (text) => createHostNode('#comment', text),
    setText(node, text) {
      node.text = text;
    },
    setElementText(node, text) {
      node.text = text;
      node.children = [];
    },
    patchProp(node, key, _previous, value) {
      node.props[key] = value;
    },
    insert(node, parent, anchor = null) {
      if (node.parent) {
        const oldIndex = node.parent.children.indexOf(node);
        if (oldIndex >= 0) node.parent.children.splice(oldIndex, 1);
      }
      node.parent = parent;
      const anchorIndex = anchor ? parent.children.indexOf(anchor) : -1;
      if (anchorIndex < 0) parent.children.push(node);
      else parent.children.splice(anchorIndex, 0, node);
    },
    remove(node) {
      if (!node.parent) return;
      const index = node.parent.children.indexOf(node);
      if (index >= 0) node.parent.children.splice(index, 1);
      node.parent = null;
    },
    parentNode: (node) => node.parent,
    nextSibling(node) {
      if (!node.parent) return null;
      return (
        node.parent.children[node.parent.children.indexOf(node) + 1] || null
      );
    },
  };

  const state = {
    posts: shallowRef([]),
    categories: ref(['Vue', 'Nuxt']),
    topicCounts: ref(
      new Map([
        ['vue', 2],
        ['nuxt', 1],
      ])
    ),
    searchQuery: ref(''),
    loading: ref(false),
    error: ref(''),
    selectedTopics: [],
    submittedSearches: 0,
  };
  let search;

  const app = createRenderer(host).createApp({
    setup() {
      search = useBlogSearch({
        posts: state.posts,
        categories: state.categories,
        topicCounts: state.topicCounts,
        searchQuery: state.searchQuery,
        loading: state.loading,
        error: state.error,
        onSelectTopic: (topic) => state.selectedTopics.push(topic),
        onSelectArticle: () => {},
        onSubmitSearch: () => {
          state.submittedSearches += 1;
        },
        onOpenSearch: () => {},
      });

      return () =>
        h('div', { ref: search.root }, [
          h('input', { ref: search.input }),
          h('button'),
        ]);
    },
  });

  const container = createHostNode('container');
  app.mount(container);

  return {
    app,
    container,
    document,
    listeners,
    search,
    state,
    dispose() {
      app.unmount();
      if (previousDocument === undefined) delete globalThis.document;
      else globalThis.document = previousDocument;
    },
  };
};

const keyEvent = (key) => ({
  key,
  defaultPrevented: false,
  preventDefault() {
    this.defaultPrevented = true;
  },
});

test('closes suggestions on focus/pointer exit and removes the document listener', () => {
  const harness = createSearchHarness();
  const outside = createHostNode('outside');
  const inside = harness.search.root.value.children[1];

  try {
    assert.equal(harness.listeners.has('pointerdown'), true);
    harness.search.open();

    harness.search.handleFocusout({ relatedTarget: inside });
    assert.equal(harness.search.isOpen.value, true);

    harness.search.handleFocusout({ relatedTarget: outside });
    assert.equal(harness.search.isOpen.value, false);

    harness.search.open();
    harness.listeners.get('pointerdown')({ target: outside });
    assert.equal(harness.search.isOpen.value, false);
  } finally {
    harness.dispose();
  }

  assert.equal(harness.listeners.has('pointerdown'), false);
});

test('resets keyboard selection when suggestions change and selects the new option', async () => {
  const harness = createSearchHarness();

  try {
    harness.search.open();
    harness.search.handleKeydown(keyEvent('ArrowDown'));
    assert.equal(harness.search.activeIndex.value, 0);
    assert.equal(
      harness.search.activeSuggestionId.value,
      'blog-search-option-0'
    );

    harness.state.categories.value = ['Cloudflare'];
    await nextTick();
    assert.equal(harness.search.activeIndex.value, -1);

    harness.state.searchQuery.value = 'cloudflare';
    await nextTick();
    harness.search.handleKeydown(keyEvent('ArrowDown'));
    harness.search.handleKeydown(keyEvent('Enter'));

    assert.deepEqual(harness.state.selectedTopics, ['Cloudflare']);
    assert.equal(harness.search.isOpen.value, false);
  } finally {
    harness.dispose();
  }
});

test('supports wrapped ArrowUp navigation and Escape dismissal', () => {
  const harness = createSearchHarness();

  try {
    harness.search.open();
    const arrowUp = keyEvent('ArrowUp');
    harness.search.handleKeydown(arrowUp);

    assert.equal(arrowUp.defaultPrevented, true);
    assert.equal(harness.search.activeIndex.value, 1);
    assert.equal(
      harness.search.activeSuggestionId.value,
      'blog-search-option-1'
    );

    const escape = keyEvent('Escape');
    harness.search.handleKeydown(escape);

    assert.equal(escape.defaultPrevented, true);
    assert.equal(harness.search.isOpen.value, false);
    assert.equal(harness.search.activeIndex.value, -1);
  } finally {
    harness.dispose();
  }
});

test('rebuilds full-text search data only when the posts change', async () => {
  const harness = createSearchHarness();
  let firstContentReads = 0;
  let secondContentReads = 0;
  const createPost = (title, trackRead) => ({
    title,
    excerpt: 'An edge computing note.',
    date: '2026-12-01',
    get content() {
      trackRead();
      return '<p>Cloudflare Workers</p>';
    },
  });
  const firstPost = createPost('Cloudflare Workers', () => {
    firstContentReads += 1;
  });

  try {
    harness.state.posts.value = [firstPost];
    harness.state.searchQuery.value = 'cloudflare';
    await nextTick();
    assert.equal(
      harness.search.groups.value.find(({ label }) => label === 'Articles')
        .options.length,
      1
    );
    assert.equal(firstContentReads, 1);

    harness.state.searchQuery.value = 'workers';
    await nextTick();
    harness.search.groups.value;
    assert.equal(firstContentReads, 1);

    harness.state.posts.value = [
      createPost('Nuxt Workers', () => {
        secondContentReads += 1;
      }),
    ];
    await nextTick();
    assert.equal(
      harness.search.groups.value.find(({ label }) => label === 'Articles')
        .options[0].label,
      'Nuxt Workers'
    );
    assert.equal(secondContentReads, 1);
  } finally {
    harness.dispose();
  }
});
