import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { mockAdapter } from '../data/mockAdapter.js';
import { getTopicVisual } from '../data/visuals.js';
import { useTranslation } from 'react-i18next';

export default function SearchPage() {
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  const { t } = useTranslation();
  const results = useMemo(() => mockAdapter.search(query), [query]);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Search' }]} />
      <section className="search-page wrap">
        <div className="search-page-heading">
          <span className="eyebrow">Search this concept</span>
          <h1>Search results</h1>
          <p>Showing matches for <strong>“{query}”</strong>.</p>
        </div>
        <div className="search-results">
          <SectionHeading eyebrow="Pages" title={`${results.length} matching ${results.length === 1 ? 'page' : 'pages'}`} />
          <form action="/search" className="search-page-form">
            <label className="sr-only" htmlFor="search-again">Search again</label>
            <input id="search-again" name="q" defaultValue={query} placeholder={t('searchPlaceholder')} />
            <button className="button button-primary" type="submit"><Search size={16} /> Search</button>
          </form>
          {results.length ? results.map((page) => {
            const visual = getTopicVisual(page.path);
            return (
              <article className="search-result civic-search-result" key={page.path}>
                <img src={visual.src} alt="" loading="lazy" decoding="async" />
                <div>
                  <span className="eyebrow">{page.eyebrow}</span>
                  <h2><Link to={page.path}>{page.title}</Link></h2>
                  <p>{page.description}</p>
                  <Link className="inline-link" to={page.path}>Open page <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            );
          }) : <p className="empty-search">{t('noResults')}</p>}
        </div>
      </section>
    </>
  );
}
