import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getHeroTechnologyConnectionRoute,
  getHeroTechnologyConsoleRoute,
  getHeroTechnologyResponseRoute,
  getHeroTechnologyRoutes,
  getHeroTechnologyTarget,
  heroTechnologyNodes,
  heroTechnologySequence,
} from '../src/components/home-content/homeHeroTechnologyNetwork.js';

test('keeps every network step connected to a defined technology node', () => {
  const nodeIds = new Set(heroTechnologyNodes.map(({ id }) => id));

  assert.equal(heroTechnologyNodes.length, 9);
  assert.equal(heroTechnologySequence.length, 12);
  assert.ok(heroTechnologySequence.every((id) => nodeIds.has(id)));
  assert.ok(
    heroTechnologyNodes.every(
      ({ x, y }) => x >= 0 && x <= 100 && y >= 0 && y <= 100
    )
  );
  assert.equal(getHeroTechnologyRoutes().length, heroTechnologySequence.length);
});

test('preserves distinct routed links and the terminal request/response paths', () => {
  assert.equal(
    getHeroTechnologyConnectionRoute('figma', 'vue', 0),
    'M120 84 L102 77 H108 V294 H102 L120 301'
  );
  assert.notEqual(
    getHeroTechnologyConnectionRoute('nuxt', 'api', 2),
    getHeroTechnologyConnectionRoute('api', 'nuxt', 7)
  );
  assert.equal(
    getHeroTechnologyConsoleRoute('nuxt'),
    'M490 217 V163 H628 V72 L640 84'
  );
  assert.equal(
    getHeroTechnologyResponseRoute('vue'),
    'M120 301 L132 313 H980 V187 H510 V217'
  );
  assert.equal(getHeroTechnologyConnectionRoute('missing', 'vue', 0), '');
});

test('cycles the communication target in the existing sequence', () => {
  assert.equal(getHeroTechnologyTarget(0), 'vue');
  assert.equal(getHeroTechnologyTarget(10), 'vue');
  assert.equal(getHeroTechnologyTarget(11), 'figma');
});
