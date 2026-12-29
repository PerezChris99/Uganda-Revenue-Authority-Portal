/**
 * Illustrative helpers for the prototype only. Rates are supplied in the
 * project brief and are not represented as verified current tax advice.
 */
export function calculateVat(amount, mode = 'exclusive', rate = 0.18) {
  const value = Number(amount);
  const taxRate = Number(rate);
  if (!Number.isFinite(value) || value < 0) throw new TypeError('Enter a valid non-negative amount.');
  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 1) throw new TypeError('Enter a valid rate between 0 and 1.');

  if (mode === 'inclusive') {
    const net = value / (1 + taxRate);
    return { net, vat: value - net, gross: value };
  }
  const vat = value * taxRate;
  return { net: value, vat, gross: value + vat };
}

export function formatUgx(value) {
  const formatted = new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(value);
  return `UGX ${formatted}`;
}

export function searchPages(pages, query) {
  const needle = String(query || '').trim().toLocaleLowerCase();
  if (!needle) return [];
  return pages.filter((page) => `${page.title} ${page.description} ${(page.keywords || []).join(' ')}`
    .toLocaleLowerCase().includes(needle));
}
