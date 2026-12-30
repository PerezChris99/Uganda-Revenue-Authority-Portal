import { Link } from 'react-router-dom';
import { ArrowRight, Compass, FileSearch } from 'lucide-react';
import JourneyDiagram from '../components/JourneyDiagram.jsx';
import { contentPages } from '../data/content.js';

const groups = [
  { title: 'Taxpayer services', root: '/services' },
  { title: 'Domestic taxes', root: '/taxes' },
  { title: 'Customs and trade', root: '/customs' },
  { title: 'Digital channels', root: '/digital' },
  { title: 'Learning and public information', root: '/learn' },
  { title: 'Institutional information', root: '/about' },
  { title: 'Legal and policy', root: '/legal-policy' },
  { title: 'Opportunities', root: '/opportunities' },
  { title: 'Research and publications', root: '/research-publications' },
  { title: 'Project legal and safeguards', root: '/legal' },
];

export function ServerErrorPage() {
  return (
    <section className="not-found wrap">
      <span className="eyebrow">500 · Something went wrong</span>
      <h1>This page could not be displayed.</h1>
      <p>No taxpayer information has been submitted. Return to the concept home page or use a verified official URA channel for a time-sensitive task.</p>
      <JourneyDiagram title="Recover safely" items={['Return to the homepage.', 'Open the service you need.', 'Continue through the verified official URA system.']} note="This demonstration has no taxpayer session or submitted application to recover." />
      <Link to="/" className="button button-primary">Return home <ArrowRight size={16} /></Link>
    </section>
  );
}

export function SitemapPage() {
  return (
    <section className="system-page wrap">
      <span className="eyebrow">NAVIGATION</span>
      <h1>Explore all information areas.</h1>
      <p>Browse the registered content pages by service family. These are independent concept pages, not an official URA service directory.</p>
      <JourneyDiagram title="How to use this directory" items={['Choose the service family.', 'Open the topic that matches your question.', 'Review its checklist and diagram.', 'Continue to the official system when a real transaction is required.']} />
      <div className="full-sitemap-groups">
        {groups.map((group) => {
          const pages = contentPages.filter((page) => page.path.startsWith(group.root));
          return (
            <section className="full-sitemap-group" key={group.root}>
              <h2>{group.title}</h2>
              <div className="full-sitemap-links">
                {pages.map((page) => (
                  <Link key={page.path} to={page.path}>
                    <span>{page.title}</span><ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        <section className="full-sitemap-group">
          <h2>Other information</h2>
          <div className="full-sitemap-links">
            {contentPages.filter((page) => !groups.some((group) => page.path.startsWith(group.root))).map((page) => (
              <Link key={page.path} to={page.path}><span>{page.title}</span><ArrowRight size={15} aria-hidden="true" /></Link>
            ))}
            <Link to="/search"><span>Search all topics</span><ArrowRight size={15} aria-hidden="true" /></Link>
            <Link to="/contact"><span>Contact and find support</span><ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
      <div className="system-note"><FileSearch size={18} /><p>This is a navigation aid for the concept. It is not an official URA service directory or status register.</p></div>
    </section>
  );
}
