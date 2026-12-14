'use strict';

// Optional review aid. The caller must authenticate the Shopify orders/create
// webhook BEFORE parsing JSON, then call this function and arrange any alerts.
// It never changes an order. A review flag means a human should check the design.
//
// inspectOrder(order, [{variantId: '12345', letters: 3}, ...])
// Supply every current embroidery fee variant and its billable character count.
// Do not infer the tier from an array index, product title or discounted price.
// No fee and no image reference leaves no evidence of an intended design.
// The result contains only fixed codes. Do not log the incoming order.
module.exports = function inspectOrder(order, feeVariants) {
  const findings = new Set();
  const result = () => ({ needsReview: findings.size > 0, findings: [...findings] });
  const id = value => {
    if (Number.isSafeInteger(value) && value > 0) return String(value);
    return typeof value === 'string' && /^[1-9]\d*$/.test(value) ? value : null;
  };
  const tiers = new Map();
  if (!Array.isArray(feeVariants) || !feeVariants.length) findings.add('invalid_fee_config');
  else for (const tier of feeVariants) {
    const key = id(tier?.variantId);
    if (!key || tiers.has(key) || !Number.isSafeInteger(tier.letters) || tier.letters < 1) {
      findings.add('invalid_fee_config');
    } else tiers.set(key, tier.letters);
  }
  if (!Array.isArray(order?.line_items)) findings.add('missing_order_lines');
  if (findings.size) return result();

  // Shopify webhooks use [{name,value}]. Also accept an already mapped record.
  // Distinct values for the same key must never silently choose the last value.
  const groups = new Map();
  for (const item of order.line_items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      findings.add('invalid_line');
      continue;
    }
    const variant = id(item.variant_id);
    if (item.variant_id != null && !variant) findings.add('invalid_variant_id');
    const expected = tiers.get(variant);
    const props = item.properties;
    function read(key) {
      const values = Array.isArray(props)
        ? props.filter(p => p?.name === key).map(p => p.value)
        : [props?.[key]];
      const unique = new Set(values.map(v => typeof v === 'string' ? v.trim() : ''));
      if (unique.size > 1) findings.add('ambiguous_properties');
      return unique.size === 1 ? [...unique][0] : '';
    }
    const image = read('_image');
    if (!expected && !image) continue;
    let signature;
    if (expected) {
      const text = read('Embroidery Text').normalize('NFC');
      const font = read('Font'), thread = read('Thread Color');
      if (!text || !font || !thread) findings.add('missing_personalization');
      if (text && [...text.replace(/\s/gu, '')].length !== expected) findings.add('fee_length_mismatch');
      if (!image) findings.add('missing_fee_image');
      signature = JSON.stringify([text, font, thread]);
    }
    if (!image) continue;
    if (!groups.has(image)) groups.set(image, { designs: new Set(), parent: 0, fee: 0 });
    const group = groups.get(image);
    if (expected) group.designs.add(signature);
    const side = expected ? 'fee' : 'parent';
    const qty = item.quantity;
    if (!Number.isSafeInteger(qty) || qty < 1 || !Number.isSafeInteger(group[side] + qty)) {
      findings.add('invalid_quantity');
      continue;
    }
    group[side] += qty;
  }

  // Identical copies may share an image and Shopify can split quantities.
  // A shared image with multiple different designs is ambiguous.
  for (const group of groups.values()) {
    if (group.designs.size > 1) findings.add('conflicting_designs');
    if (!group.parent) findings.add('missing_parent_image');
    else if (!group.fee) findings.add('unpaired_image');
    else if (group.parent !== group.fee) findings.add('quantity_mismatch');
  }
  return result();
};
