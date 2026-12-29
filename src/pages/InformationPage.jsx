import { ArrowRight, ArrowUpRight, AlertTriangle, CheckCircle2, FileText, Info, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import TopicPhoto from '../components/TopicPhoto.jsx';
import VatCalculator from '../components/VatCalculator.jsx';
import { briefSuppliedRates, officialContactDetails } from '../data/fixtures.js';
import { getTopicVisual } from '../data/visuals.js';
import { mockAdapter } from '../data/mockAdapter.js';

function relatedTopicPath(section) {
  const label = section.toLocaleLowerCase();
  if (label.includes('tin') || label.includes('registration')) return '/services/tin';
  if (label.includes('return') || label.includes('filing')) return '/services/file';
  if (label.includes('payment')) return '/services/pay';
  if (label.includes('vat')) return '/taxes/vat';
  if (label.includes('income') || label.includes('paye')) return '/taxes/income';
  if (label.includes('customs') || label.includes('import') || label.includes('export')) return '/customs';
  if (label.includes('digital') || label.includes('online') || label.includes('invoicing')) return '/digital';
  if (label.includes('support') || label.includes('faq') || label.includes('help')) return '/services/faqs';
  if (label.includes('publication') || label.includes('learning') || label.includes('education')) return '/learn';
  if (label.includes('privacy') || label.includes('legal') || label.includes('accessibility')) return '/legal';
  return '/services';
}

function makeBreadcrumbs(path, title) {
  const parts = path.split('/').filter(Boolean);
  const items = [];
  let current = '';
  parts.forEach((part, index) => {
    current += '/' + part;
    const label = index === parts.length - 1 ? title : part.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
    items.push({ label, path: index === parts.length - 1 ? undefined : current });
  });
  return items;
}

export default function InformationPage() {
  const { pathname } = useLocation();
  const page = mockAdapter.getPage(pathname);
  if (!page) return <NotFoundPage />;
  const breadcrumbs = makeBreadcrumbs(pathname, page.title);

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="page-hero wrap civic-page-hero">
        <div className="page-hero-copy">
          <span className="eyebrow civic-eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <span className="page-status"><Info size={14} /> Concept information · Confirm current guidance with URA</span>
        </div>
        <div className="page-hero-aside civic-page-aside">
          <span className="aside-overline">IN THIS SECTION</span>
          <strong>{String(page.sections?.length || page.points.length).padStart(2, '0')}</strong>
          <span>Key topics and practical next steps</span>
        </div>
      </section>
      <TopicPhoto visual={getTopicVisual(pathname)} />
      <div className="page-content wrap civic-page-content">
        {page.caution && <div className="caution-panel"><AlertTriangle size={19} /><div><strong>Verification required</strong><p>{page.caution}</p></div></div>}
        {page.illustrative && <div className="caution-panel"><Info size={19} /><div><strong>Illustrative content</strong><p>No live notice, recruitment or procurement opportunity is published on this concept site.</p></div></div>}
        {page.path === '/taxes' && <RatesTable />}
        {page.points?.length > 0 && (
          <section className="content-section civic-content-section">
            <SectionHeading eyebrow="AT A GLANCE" title="What to know" description="A practical starting point. Current legislation and verified official guidance take precedence." />
            <div className="guidance-list">{page.points.map((point, index) => (
              <article className="guidance-item civic-guidance-item" key={String(index) + '-' + point.slice(0, 20)}>
                <span className="guidance-number">{String(index + 1).padStart(2, '0')}</span><p>{point}</p><CheckCircle2 size={17} aria-hidden="true" />
              </article>
            ))}</div>
          </section>
        )}
        {page.sections?.length > 0 && (
          <section className="content-section topic-section civic-content-section">
            <SectionHeading eyebrow="EXPLORE FURTHER" title="Related topics" description="Continue to the most relevant guidance and service pages." />
            <div className="topic-grid">{page.sections.map((section, index) => (
              <Link to={relatedTopicPath(section)} className="topic-tile civic-topic-tile" key={section}>
                <span>{String(index + 1).padStart(2, '0')}</span><h3>{section}</h3>
                <p>Read the overview and confirm the current process through official URA guidance.</p>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}</div>
          </section>
        )}
        {page.calculator && <VatCalculator />}
        {page.portal && <PortalPreview />}
        {page.contact && <ContactPanel />}
        {page.path === '/about' && <AboutFacts />}
        {page.path === '/taxes' && <p className="source-note">Rate list status: supplied in the project brief, unverified. Each value must be checked against the current law and relevant tax period before public release.</p>}
        <section className="next-step-panel civic-next-step">
          <div className="next-step-icon"><ShieldCheck size={22} /></div>
          <div><span className="eyebrow">NEXT STEP</span><h2>Use a verified official channel for real services.</h2><p>This concept explains pathways only. Do not enter credentials, taxpayer identity or payment information here.</p></div>
          <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener" className="button button-navy">Official URA website <ArrowUpRight size={16} /></a>
        </section>
        <div className="content-back-link civic-page-back"><Link to="/"><ArrowRight size={15} /> Home</Link><Link to="/services">Taxpayer services <ArrowRight size={15} /></Link><span>Independent concept · Not an official publication</span></div>
      </div>
    </>
  );
}

function RatesTable() {
  return <section className="content-section rates-section"><SectionHeading eyebrow="QUICK REFERENCE" title="Tax rate notes" description="These values were supplied for the prototype and must be verified before publication." /><div className="rates-table-wrap"><table><thead><tr><th scope="col">Tax type</th><th scope="col">Brief-supplied figure</th><th scope="col">Publication status</th></tr></thead><tbody>{briefSuppliedRates.map((item) => <tr key={item.tax}><th scope="row">{item.tax}</th><td><strong>{item.value}</strong></td><td><span className="status-review">Needs verification</span><small>{item.note}</small></td></tr>)}</tbody></table></div></section>;
}

function PortalPreview() {
  return <section className="portal-preview"><div className="portal-preview-heading"><span className="eyebrow">SAMPLE INTERFACE</span><h2>Taxpayer workspace preview</h2><p>This is a static layout demonstration. It is not a login screen and contains no personal account data.</p></div><div className="portal-dashboard"><div className="dashboard-side"><div className="dashboard-logo">REVENUE <span>DEMO</span></div><span>Overview</span><span>Tax obligations</span><span>Returns</span><span>Payments</span><span>Messages</span></div><div className="dashboard-main"><div className="dashboard-welcome"><div><small>DEMO WORKSPACE</small><h3>Welcome to your sample dashboard</h3><p>No account is connected.</p></div><span className="demo-pill">Synthetic sample</span></div><div className="dashboard-stat-grid"><div><span>Profile status</span><strong>Sample only</strong></div><div><span>Returns</span><strong>Not connected</strong></div><div><span>Account balance</span><strong>Not available</strong></div></div><div className="dashboard-empty"><FileText size={25} /><strong>Your real account information is not shown here.</strong><p>Use the official URA portal independently for authenticated services.</p></div></div></div></section>;
}

function ContactPanel() {
  return <section className="contact-panel"><SectionHeading eyebrow="CONTACT DETAILS" title="Reach the right channel" description="These public contact details were checked against URA’s official contact page on 30 December 2026. Confirm again before use." /><div className="contact-card-grid">{officialContactDetails.map((item) => <a href={item.href} key={item.label}><span>{item.label}</span><strong>{item.value}</strong><ArrowUpRight size={16} /></a>)}</div><div className="contact-address"><strong>Postal and physical address</strong><p>Plot M193/M194, Nakawa Industrial Area<br />P.O. Box 7279, Kampala, Uganda</p></div></section>;
}

function AboutFacts() {
  return <section className="values-panel"><SectionHeading eyebrow="INSTITUTIONAL VALUES" title="A service guided by public values" /><div className="values-grid"><div><span>01</span><h3>Patriotism</h3><p>Commitment to national development and public good.</p></div><div><span>02</span><h3>Integrity</h3><p>Trust, accountability and ethical conduct.</p></div><div><span>03</span><h3>Professionalism</h3><p>Competence, respect and reliable public service.</p></div></div></section>;
}

export function NotFoundPage() {
  return <section className="not-found wrap"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page is not in the concept.</h1><p>The link may have changed or the page may not have been included in this demonstration.</p><Link to="/" className="button button-primary">Return home <ArrowRight size={16} /></Link></section>;
}
