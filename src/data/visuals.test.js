import test from 'node:test';
import assert from 'node:assert/strict';
import { getTopicVisual, visualStories } from './visuals.js';

test('every editorial photo has a valid secure source, attribution and alt text', () => {
  assert.equal(visualStories.length, 5);
  for (const story of visualStories) {
    assert.match(story.src, /^https:\/\//);
    assert.match(story.sourceUrl, /^https:\/\//);
    assert.ok(story.alt.length > 20, `Missing descriptive alternative text for ${story.id}`);
    assert.ok(story.sourceLabel.length > 5, `Missing image credit for ${story.id}`);
  }
});

test('topic visual mapper selects the appropriate subject', () => {
  assert.equal(getTopicVisual('/customs/import').id, 'customs');
  assert.equal(getTopicVisual('/digital/efris').id, 'digital-services');
  assert.equal(getTopicVisual('/taxes/vat').id, 'tax-education');
  assert.equal(getTopicVisual('/about').id, 'headquarters');
  assert.equal(getTopicVisual('/services/tin').id, 'mobile-office');
});
