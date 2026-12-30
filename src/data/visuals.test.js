import test from 'node:test';
import assert from 'node:assert/strict';
import { getTopicVisual, getTopicVisualSet, serviceVisualSets, visualStories } from './visuals.js';
import { contentPages } from './content.js';

test('hero editorial photos have secure sources, attribution and descriptive alt text', () => {
  assert.equal(visualStories.length, 8);
  for (const story of visualStories) {
    assert.match(story.src, /^https:\/\//);
    assert.match(story.sourceUrl, /^https:\/\//);
    assert.ok(story.alt.length > 20, 'Missing descriptive alternative text for ' + story.id);
    assert.ok(story.sourceLabel.length > 5, 'Missing image credit for ' + story.id);
  }
});

test('every primary topic gallery has one main photo and three distinct supporting photos', () => {
  for (const [name, set] of Object.entries(serviceVisualSets)) {
    assert.equal(set.images.length, 4, name + ' must have four photos');
    assert.equal(new Set(set.images.map((item) => item.id)).size, 4, name + ' repeats a photo');
    for (const photo of set.images) {
      assert.match(photo.src, /^https:\/\/images\.unsplash\.com\//);
      assert.match(photo.sourceUrl, /^https:\/\/unsplash\.com\/photos\//);
      assert.ok(photo.alt.length > 20);
      assert.ok(photo.sourceLabel.length > 5);
    }
  }
});

test('all 100 registered pages resolve to a complete, distinct four-photo gallery and journey', () => {
  assert.equal(contentPages.length, 100);
  for (const page of contentPages) {
    const set = getTopicVisualSet(page.path);
    const visual = getTopicVisual(page.path);
    assert.equal(set.images.length, 4, 'Missing four-image gallery for ' + page.path);
    assert.equal(new Set(set.images.map((item) => item.id)).size, 4, 'Repeated photo in ' + page.path);
    assert.equal(visual.id, set.main.id);
    assert.ok(Array.isArray(page.points) && page.points.length > 0, 'No pathway steps assigned to ' + page.path);
  }
});

test('import/export uses a separate logistics gallery and border topics use a different gallery', () => {
  const importGallery = getTopicVisualSet('/customs/import');
  const exportGallery = getTopicVisualSet('/customs/export');
  const borderGallery = getTopicVisualSet('/customs/osbp');
  assert.equal(importGallery.id, 'customs');
  assert.equal(exportGallery.id, 'customs');
  assert.equal(importGallery.images[0].id, 'photo-1774929103406-59c8882a9954');
  assert.notEqual(borderGallery.id, importGallery.id);
  assert.equal(borderGallery.images[0].id, 'photo-1759216373394-91146ca977c7');
});

test('topic image families remain subject-specific', () => {
  assert.equal(getTopicVisual('/services/tin').id, serviceVisualSets.tin.main.id);
  assert.equal(getTopicVisual('/services/file').id, serviceVisualSets.returns.main.id);
  assert.equal(getTopicVisual('/services/pay').id, serviceVisualSets.payments.main.id);
  assert.equal(getTopicVisual('/digital/efris').id, serviceVisualSets.efris.main.id);
  assert.equal(getTopicVisual('/digital/askura').id, serviceVisualSets.digital.main.id);
  assert.equal(getTopicVisual('/taxes/vat').id, serviceVisualSets.efris.main.id);
  assert.equal(getTopicVisual('/about').id, serviceVisualSets.institution.main.id);
});
