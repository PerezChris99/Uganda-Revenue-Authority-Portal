/**
 * Local-only helpers for illustrative arithmetic and relevance-ranked search.
 * Tax calculations never represent a live URA assessment.
 */
export function calculateVat(amount, mode = 'exclusive', rate = 0.18) {
  const value = Number(amount);
  const taxRate = Number(rate);
  if (!Number.isFinite(value) || value < 0) throw new TypeError('Enter a valid non-negative amount.');
  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 1) throw new TypeError('Enter a valid rate between 0 and 1.');
  if (mode !== 'inclusive' && mode !== 'exclusive') throw new TypeError('Choose inclusive or exclusive VAT mode.');

  if (mode === 'inclusive') {
    const net = value / (1 + taxRate);
    return { net, vat: value - net, gross: value };
  }
  const vat = value * taxRate;
  return { net: value, vat, gross: value + vat };
}

export function formatUgx(value) {
  if (!Number.isFinite(Number(value))) throw new TypeError('Enter a valid amount.');
  const formatted = new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(Number(value));
  return `UGX ${formatted}`;
}

function normaliseSearchText(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function scoreField(field, terms, exactPhrase, weight) {
  const normalized = normaliseSearchText(field);
  if (!normalized) return 0;
  let score = normalized.includes(exactPhrase) ? weight * 2 : 0;
  for (const term of terms) {
    if (normalized === term) score += weight * 2;
    else if (normalized.includes(term)) score += weight;
  }
  return score;
}

export function searchPages(pages, query) {
  const normalizedQuery = normaliseSearchText(query);
  const terms = [...new Set(normalizedQuery.split(' ').filter((term) => term.length > 1))];
  if (!terms.length) return [];

  const exactPhrase = terms.join(' ');
  return pages
    .map((page, index) => {
      const keywords = (page.keywords || []).join(' ');
      const sections = (page.sections || []).join(' ');
      const points = (page.points || []).join(' ');
      const score =
        scoreField(page.title, terms, exactPhrase, 12) +
        scoreField(keywords, terms, exactPhrase, 9) +
        scoreField(page.path, terms, exactPhrase, 7) +
        scoreField(sections, terms, exactPhrase, 5) +
        scoreField(points, terms, exactPhrase, 3) +
        scoreField(page.description, terms, exactPhrase, 2);
      return { page, score, index };
    })
    .filter((result) => result.score > 0)
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .map(({ page }) => page);
}
