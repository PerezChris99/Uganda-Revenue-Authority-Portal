import { contentPages, pageByPath } from './content.js';
import { searchPages } from '../lib/taxCalculations.js';

/** Local-only adapter: deliberately makes no HTTP requests and accepts no sensitive data. */
export const mockAdapter = Object.freeze({
  getPage(path) {
    return pageByPath[path] || null;
  },
  search(query) {
    return searchPages(contentPages, query);
  },
  getPageIndex() {
    return contentPages.map(({ path, title, eyebrow, description }) => ({ path, title, eyebrow, description }));
  },
});
