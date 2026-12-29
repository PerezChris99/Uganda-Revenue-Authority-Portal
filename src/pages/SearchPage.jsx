import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import JourneyDiagram from '../components/JourneyDiagram.jsx';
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
          <span className="eyebrow">SERVICE AND INFORMATION SEARCH</span>
          <h1>Find a task, not just a page.</h1>
          <p>Search matches are ranked by topic title, service keywords, related subjects and the actual guidance text. Results are from this independent concept.</p>
          <form action="/search" className="search-page-form">
            <label className="sr-only" htmlFor="search-again">Search again</label>
            <input id="search-again" name="q" defaultValue={query} placeholder={t('searchPlaceholder')} />
            <button className="button button-primary" type="submit"><Search size={16} /> Search</button>
          </form>
        </div>
        <JourneyDiagram
          title="From a question to the correct channel"
          items={[
            'Describe the task in everyday language.',
            'Review the closest matching topic and its requirements.',
            'Follow related links to the relevant tax or customs process.',
            'Use a verified URA system for the real transaction.',
          ]}
          note="Search results are information aids, not a replacement for an official eligibility decision or taxpayer account."
        />
        <div className="search-results">
          <SectionHeading eyebrow="MATCHING INFORMATION" title={`${results.length} relevant ${results.length === 1 ? 'page' : 'pages'}`} />
          {results.length ? results.map((page) => {
            const visual = getTopicVisual(page.path);
            return (
              <article className="search-result civic-search-result" key={page.path}>
                <img src={visual.src} alt="" loading="lazy" decoding="async" />
                <div>
                  <span className="eyebrow">{page.eyebrow}</span>
                  <h2><Link to={page.path}>{page.title}</Link></h2>
                  <p>{page.description}</p>
                  <Link className="inline-link" to={page.path}>Open guidance <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            );
          }) : <div className="empty-search"><p>{t('noResults')}</p><p>Try a term such as TIN, NIN, VAT, EFRIS, import, export, refund, PAYE or customs valuation.</p><Link to="/services" className="inline-link">Browse taxpayer services <ArrowUpRight size={15} /></Link></div>}
        </div>
      </section>
    </>
  );
}
