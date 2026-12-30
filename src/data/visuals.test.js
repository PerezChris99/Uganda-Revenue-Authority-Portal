import test from 'node:test';
import assert from 'node:assert/strict';
import { contentPages } from './content.js';
import { getTopicVisualSet, serviceVisualSets, visualStories } from './visuals.js';

test('each registered navigation page receives a route-specific four-image gallery', () => {
  assert.equal(contentPages.length, 100);

  const routeGalleryKeys = new Set();
  for (const page of contentPages) {
    const gallery = getTopicVisualSet(page.path, page.title);
    assert.equal(gallery.id, page.path, 'Gallery identity must match its page: ' + page.path);
    assert.equal(gallery.title, page.title, 'Gallery title must match the page topic: ' + page.path);
    assert.equal(gallery.images.length, 4, 'Each page needs a main photo and three supporting photos: ' + page.path);

    const imageIds = gallery.images.map((image) => image.id);
    assert.equal(new Set(imageIds).size, 4, 'An image repeats inside the gallery for ' + page.path);
    for (const image of gallery.images) {
      assert.match(image.src, /^https:\/\/images\.unsplash\.com\//);
      assert.match(image.sourceUrl, /^https:\/\/unsplash\.com\/photos\//);
      assert.ok(image.alt.length > 20, 'Missing descriptive alt text for ' + page.path);
      assert.ok(image.title.length > 2, 'Missing image title for ' + page.path);
    }

    const galleryKey = imageIds.slice().sort().join('|');
    assert.ok(!routeGalleryKeys.has(galleryKey), 'The same four photos are reused on multiple subpages: ' + page.path);
    routeGalleryKeys.add(galleryKey);
  }
  assert.equal(routeGalleryKeys.size, contentPages.length);
});

test('homepage service cards each have four unique images in a dedicated topic family', () => {
  for (const [name, gallery] of Object.entries(serviceVisualSets)) {
    assert.equal(gallery.images.length, 4, name + ' homepage card needs four images');
    assert.equal(new Set(gallery.images.map((image) => image.id)).size, 4, name + ' card repeats an image');
  }
  assert.notEqual(serviceVisualSets.tin.id, serviceVisualSets.returns.id);
  assert.notEqual(serviceVisualSets.returns.id, serviceVisualSets.payments.id);
  assert.notEqual(serviceVisualSets.payments.id, serviceVisualSets.customs.id);
});

test('hero stories use different photographs and retain image credits', () => {
  assert.equal(visualStories.length, 8);
  assert.equal(new Set(visualStories.map((story) => story.src)).size, visualStories.length);
  for (const story of visualStories) {
    assert.match(story.src, /^https:\/\//);
    assert.match(story.sourceUrl, /^https:\/\/unsplash\.com\/photos\//);
    assert.ok(story.alt.length > 20);
    assert.ok(story.sourceLabel.length > 5);
  }
});

test('customs, payments, legal and research pages receive matching subject photography', () => {
  const customs = getTopicVisualSet('/customs/import');
  assert.ok(customs.images.every((image) => /cargo|port|freight|forklift|warehouse|container/i.test(image.alt)));

  const payment = getTopicVisualSet('/services/pay');
  assert.ok(payment.images.every((image) => /payment|phone|card|checkout|terminal|mobile/i.test(image.alt)));

  const legal = getTopicVisualSet('/legal-policy/laws-acts-regulations');
  assert.ok(legal.images.every((image) => /legal|law|court|gavel|document|paper|tax|financial|policy/i.test(image.alt)));

  const research = getTopicVisualSet('/research-publications/statistics');
  assert.ok(research.images.every((image) => /data|report|financial|digital|records|analysis|office|business|tax|forms|invoice/i.test(image.alt)));
});
