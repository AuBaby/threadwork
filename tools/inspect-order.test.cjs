'use strict';

// Run with node --test tools/inspect-order.test.cjs. All identifiers are fixtures.
const test = require('node:test');
const assert = require('node:assert/strict');
const inspect = require('./inspect-order.cjs');

const tiers = [{ variantId: '503', letters: 3 }, { variantId: 504, letters: 4 }];
const parent = (image, quantity = 1) => ({
  variant_id: 101, quantity, properties: [{ name: '_image', value: image }]
});
const fee = (image, text = 'A B C', quantity = 1) => ({
  variant_id: 503, quantity, properties: [
    { name: '_image', value: image },
    { name: 'Embroidery Text', value: text },
    { name: 'Font', value: 'Petit' },
    { name: 'Thread Color', value: 'Navy' }
  ]
});
const audit = (...line_items) => inspect({ line_items }, tiers);
const clear = { needsReview: false, findings: [] };

test('ordinary merchandise needs no properties', () => {
  assert.deepEqual(audit({ variant_id: 101, quantity: 1 }), clear);
});

test('the configured fee ID still triggers review if every property disappeared', () => {
  const report = audit({ variant_id: 101, quantity: 2 }, { variant_id: 503, quantity: 2 });
  assert.deepEqual(report, { needsReview: true, findings: ['missing_personalization', 'missing_fee_image'] });
});

test('two designs can use the same fee tier in either order', () => {
  assert.deepEqual(audit(parent('a'), fee('b', 'Eli'), parent('b'), fee('a')), clear);
});

test('multiples, repeated pairs and split copies can share one design', () => {
  assert.deepEqual(audit(parent('a', 2), fee('a', 'Eli', 2)), clear);
  assert.deepEqual(audit(parent('a'), fee('a'), parent('a'), fee('a')), clear);
  assert.deepEqual(audit(parent('a', 2), fee('a'), fee('a')), clear);
});

test('missing, mismatched and ambiguous pairs request review', () => {
  assert.deepEqual(audit(fee('a')).findings, ['missing_parent_image']);
  assert.deepEqual(audit(parent('a')).findings, ['unpaired_image']);
  assert.deepEqual(audit(parent('a', 2), fee('a')).findings, ['quantity_mismatch']);
  assert.deepEqual(audit(parent('a', 2), fee('a'), fee('a', 'Eli')).findings, ['conflicting_designs']);
  assert.ok(audit(parent('a'), fee('b')).needsReview);
});

test('price count uses NFC code points without spaces and includes punctuation', () => {
  const row = { ...fee('a', "Jo\u0301'J"), variant_id: '504', price: '19.00' };
  assert.deepEqual(audit(parent('a'), row), clear);
  assert.deepEqual(audit(parent('a'), fee('a', 'J. P.')).findings, ['fee_length_mismatch']);
  assert.deepEqual(audit(parent('a'), fee('a', '𐐀 B C')), clear);
});

test('blank or conflicting attributes never leak the customer or design', () => {
  const row = fee('private-image', 'ABC');
  row.properties.push({ name: 'Font', value: 'private-choice' });
  row.properties[3].value = ' ';
  assert.deepEqual(audit(parent('private-image'), row), {
    needsReview: true, findings: ['ambiguous_properties', 'missing_personalization']
  });
});

test('accept mapped properties, reject unknown configuration or unusable payloads', () => {
  const row = fee('a');
  row.properties = Object.fromEntries(row.properties.map(p => [p.name,p.value]));
  assert.deepEqual(audit(parent('a'), row), clear);
  assert.ok(inspect({}, tiers).needsReview);
  assert.ok(inspect({line_items: []}, []).needsReview);
  assert.ok(inspect({line_items: []}, [tiers[0],tiers[0]]).needsReview);
  assert.ok(audit({variant_id: Number.MAX_SAFE_INTEGER + 1}).needsReview);
  assert.ok(audit(parent('a', 0), fee('a')).needsReview);
});
