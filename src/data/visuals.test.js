import test from 'node:test';
import assert from 'node:assert/strict';
import { getTopicVisual, visualStories } from './visuals.js';
import { contentPages } from './content.js';

test('every editorial photo has a secure source, attribution and descriptive alt text', () => {
  assert.equal(visualStories.length, 8);
  for (const story of visualStories) {
    assert.match(story.src, /^https:\/\//);
    assert.match(story.sourceUrl, /^https:\/\//);
    assert.ok(story.alt.length > 20, `Missing descriptive alternative text for ${story.id}`);
    assert.ok(story.sourceLabel.length > 5, `Missing image credit for ${story.id}`);
  }
});

test('all registered information pages resolve to a subject image', () => {
  assert.equal(contentPages.length, 67);
  for (const page of contentPages) {
    const visual = getTopicVisual(page.path);
    assert.ok(visual?.src, `No image assigned to ${page.path}`);
    assert.ok(visual?.alt, `No image alternative text assigned to ${page.path}`);
    assert.ok(visual?.sourceUrl, `No source attribution assigned to ${page.path}`);
  }
});

test('customs and digital routes use their own subject imagery', () => {
  assert.equal(getTopicVisual('/customs/import').id, 'regional-cargo');
  assert.equal(getTopicVisual('/customs/osbp').id, 'border-inspection');
  assert.equal(getTopicVisual('/customs').id, 'customs');
  assert.equal(getTopicVisual('/digital/efris').id, 'efris-receipt');
  assert.equal(getTopicVisual('/digital/askura').id, 'digital-services');
  assert.equal(getTopicVisual('/taxes/vat').id, 'efris-receipt');
  assert.equal(getTopicVisual('/about').id, 'headquarters');
});
