import { ArrowRight, ArrowUpRight, AlertTriangle, FileText, Info, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import TopicPhoto from '../components/TopicPhoto.jsx';
import JourneyDiagram from '../components/JourneyDiagram.jsx';
import NinErnTransitionNotice from '../components/NinErnTransitionNotice.jsx';
import OfficialSystemsDirectory from '../components/OfficialSystemsDirectory.jsx';
import TaskFinder from '../components/TaskFinder.jsx';
import ServiceArchitectureDiagram from '../components/ServiceArchitectureDiagram.jsx';
import TinRouteSelector from '../components/TinRouteSelector.jsx';
import VatCalculator from '../components/VatCalculator.jsx';
import { officialContactDetails } from '../data/fixtures.js';
import { getTopicVisualSet } from '../data/visuals.js';
import { mockAdapter } from '../data/mockAdapter.js';

function relatedTopicPath(section, currentPath) {
  const label = section.toLocaleLowerCase();
  if (label.includes('nin') || label.includes('ern')) return '/services/nin-as-tin';
  if (label.includes('tin') || label.includes('registration')) return '/services/tin';
  if (label.includes('return') || label.includes('filing')) return '/services/file';
  if (label.includes('payment')) return '/services/pay';
  if (label.includes('vat')) return '/taxes/vat';
  if (label.includes('income') || label.includes('paye')) return '/taxes/income';
  if (label.includes('single window') || label.includes('uesw')) return '/customs/uesw';
  if (label.includes('valuation')) return '/customs/valuation';
  if (label.includes('customs') || label.includes('import') || label.includes('export') || label.includes('border')) return '/customs';
  if (label.includes('digital') || label.includes('online') || label.includes('invoicing')) return '/digital';
  if (label.includes('support') || label.includes('faq') || label.includes('help')) return '/services/faqs';
  if (label.includes('publication') || label.includes('learning') || label.includes('education')) return '/learn';
  if (label.includes('privacy') || label.includes('legal') || label.includes('accessibility')) return '/legal';
  if (label.includes('contact')) return '/contact';
  if (label.includes('voluntary')) return '/services/voluntary-disclosure';
  if (label.includes('stamp duty')) return '/taxes/stamp-duty';
  if (label.includes('digital tax stamp')) return '/taxes/digital-tax-stamps';
  if (label.includes('incentive') || label.includes('exemption')) return '/taxes/incentives';
  if (label.includes('leadership') || label.includes('department') || label.includes('mandate')) return '/about';

  const root = currentPath.split('/').filter(Boolean)[0];
  return root ? `/${root}` : '/services';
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

function getNextStep(path) {
  if (path.startsWith('/customs')) {
    return {
      title: 'Check the consignment before it moves.',
      description: 'Confirm classification, origin, supporting documents and any permits for the goods and route. Use the current customs procedure published by URA.',
      label: 'Open official customs guidance',
    };
  }
  if (path.startsWith('/taxes')) {
    return {
      title: 'Check the tax treatment for the correct period.',
      description: 'Rates, thresholds and exemptions can change. Match the tax year and taxpayer category before relying on a calculation or filing instruction.',
      label: 'Verify current tax guidance',
    };
  }
  if (path.startsWith('/digital')) {
    return {
      title: 'Use the official digital service for real account actions.',
      description: 'This page explains the service only. Sign in, submit documents or verify a transaction directly through a URA-controlled channel.',
      label: 'Visit the official digital channels',
    };
  }
  if (path.startsWith('/legal')) {
    return {
      title: 'Read the current official notice before relying on a policy.',
      description: 'This independent concept is not a legal notice from URA. Check the current official publication and the applicable legislation.',
      label: 'Check official URA publications',
    };
  }
  if (path.startsWith('/learn') || path === '/media' || path === '/tenders' || path === '/careers') {
    return {
      title: 'Check the source and publication date.',
      description: 'Learning material, notices and opportunities can expire or be amended. Confirm the original publication before acting on a copied or archived reference.',
      label: 'Visit the official URA website',
    };
  }
  if (path.startsWith('/about') || path === '/contact' || path === '/whistleblowing') {
    return {
      title: 'Confirm institutional details at the source.',
      description: 'Office details, leadership information and contact channels can change. Use URA’s current official directory for enquiries and visits.',
      label: 'Verify URA contact information',
    };
  }
  return {
    title: 'Complete real taxpayer actions through an official channel.',
    description: 'Do not enter identity details, account credentials or payment information into this independent demonstration.',
    label: 'Open the official URA website',
  };
}

export default function InformationPage() {
  const { pathname } = useLocation();
  const page = mockAdapter.getPage(pathname);
  if (!page) return <NotFoundPage />;
  const breadcrumbs = makeBreadcrumbs(pathname, page.title);
  const nextStep = getNextStep(pathname);

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="page-hero wrap civic-page-hero">
        <div className="page-hero-copy">
          <span className="eyebrow civic-eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          <span className="page-status"><Info size={14} /> Independent concept · Confirm live requirements with URA</span>
        </div>
        <div className="page-hero-aside civic-page-aside">
          <span className="aside-overline">ON THIS PAGE</span>
          <strong>{String(page.sections?.length || page.points.length).padStart(2, '0')}</strong>
          <span>Key steps and related topics</span>
        </div>
      </section>
            <TopicPhoto visualSet={getTopicVisualSet(pathname, page.title)} />
      <div className="page-content wrap civic-page-content">
        {(pathname === '/services/nin-as-tin' || pathname === '/services/tin' || pathname === '/services/tin/individual') && <NinErnTransitionNotice />}
        {(pathname === '/services/tin' || pathname === '/services/group-tin') && <TinRouteSelector key={pathname} initialSelection={pathname === '/services/group-tin' ? 'group' : 'individualNin'} />}
        {page.points?.length > 0 && (
          <JourneyDiagram
            title={'Key checkpoints for ' + page.title.toLocaleLowerCase()}
            items={page.points}
            note="This visual summarises the information on this page. It is not an official approval, eligibility decision or transaction workflow."
          />
        )}
        {pathname === '/services' && <TaskFinder />}
        {pathname === '/digital' && <><OfficialSystemsDirectory filter="digital" /><ServiceArchitectureDiagram compact /></>}
        {(pathname === '/customs' || pathname === '/customs/uesw') && <><OfficialSystemsDirectory filter="customs" /><ServiceArchitectureDiagram compact /></>}
        {pathname === '/services/charter' && <ServiceCharterPanel />}
        {page.officialUrl && (
          <section className="official-reference-card">
            <div><span className="eyebrow">OFFICIAL SOURCE</span><h2>{page.sourceLabel || 'Continue with URA'}</h2><p>Use the official publication for current requirements, eligibility and the live transaction route.{page.sourceChecked ? ' Source checked: ' + page.sourceChecked + '.' : ''}</p></div>
            <a href={page.officialUrl} target="_blank" rel="noopener noreferrer">Open official URA guidance <ArrowUpRight size={16} aria-hidden="true" /></a>
          </section>
        )}
        {page.caution && <div className="caution-panel"><AlertTriangle size={19} /><div><strong>Verify this before relying on it</strong><p>{page.caution}</p></div></div>}
        {page.illustrative && <div className="caution-panel"><Info size={19} /><div><strong>Illustrative content</strong><p>No live notice, recruitment or procurement opportunity is published on this concept site.</p></div></div>}
                {page.path === '/taxes/paye' && <PayeReference />}
        {page.path === '/taxes' && <TaxRateReference />}
        {page.sections?.length > 0 && (
          <section className="content-section topic-section civic-content-section">
            <SectionHeading eyebrow="RELATED SUBJECTS" title="Explore connected topics" description="Move to the related service, tax or customs subject that applies to your situation." />
            <div className="topic-grid">{page.sections.map((section, index) => {
              const relatedPath = relatedTopicPath(section, pathname);
              const relatedVisualSet = getTopicVisualSet(relatedPath, section);
              const [relatedMain, ...relatedSupport] = relatedVisualSet.images;
              return (
                <Link to={relatedPath} className="topic-tile civic-topic-tile" key={section}>
                  <span className="civic-topic-tile-gallery" aria-hidden="true">
                    <img className="civic-topic-tile-image" src={relatedMain.src} srcSet={relatedMain.srcSet} sizes="(max-width: 780px) 70vw, 250px" width="640" height="420" alt="" loading="lazy" decoding="async" />
                    <span>{relatedSupport.slice(0, 2).map((visual) => <img key={visual.id} src={visual.src} srcSet={visual.srcSet} sizes="(max-width: 780px) 25vw, 110px" width="320" height="210" alt="" loading="lazy" decoding="async" />)}</span>
                  </span>
                  <span>{String(index + 1).padStart(2, '0')}</span><h3>{section}</h3>
                  <p>Open the relevant overview and check the current official procedure.</p>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              );
            })}</div>
          </section>
        )}
        {page.calculator && <VatCalculator />}
        {page.portal && <PortalPreview />}
        {page.contact && <ContactPanel />}
        {page.path === '/about' && <><AboutFacts /><ServiceArchitectureDiagram compact /></>}

        <section className="next-step-panel civic-next-step">
          <div className="next-step-icon"><ShieldCheck size={22} /></div>
          <div><span className="eyebrow">NEXT STEP</span><h2>{nextStep.title}</h2><p>{nextStep.description}</p></div>
          <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener" className="button button-navy">{nextStep.label} <ArrowUpRight size={16} /></a>
        </section>
        <div className="content-back-link civic-page-back"><Link to="/"><ArrowRight size={15} /> Home</Link><Link to="/services">Taxpayer services <ArrowRight size={15} /></Link><span>Independent concept · Not an official publication</span></div>
      </div>
    </>
  );
}

function ServiceCharterPanel() {
  return (
    <section className="service-charter-panel">
      <div><span className="eyebrow">FY 2025/26–2029/30</span><h2>Service commitments should be visible before a taxpayer starts.</h2><p>URA's current Client Service Charter sets out service standards. A complete service journey should make the process, required documents, cost, responsible office, expected turnaround and feedback route easy to find before the request begins.</p></div>
      <div className="service-charter-actions">
        <a href="https://ura.go.ug/en/download/client-service-charter/" target="_blank" rel="noopener noreferrer">Read the official Client Service Charter <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href="https://ura.go.ug/en/contact-us/" target="_blank" rel="noopener noreferrer">Find current support channels <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <p className="service-charter-note">Exact service times and fees are not reproduced here. Use the current official charter for the applicable service.</p>
    </section>
  );
}

function PayeReference() {
  const bands = [
    ['Not exceeding UGX 335,000', 'Nil'],
    ['UGX 335,001–410,000', '20% of the amount above UGX 335,000'],
    ['UGX 410,001–485,000', 'UGX 15,000 + 25% of the amount above UGX 410,000'],
    ['UGX 485,001–10,000,000', 'UGX 33,750 + 30% of the amount above UGX 485,000'],
    ['Above UGX 10,000,000', 'UGX 33,750 + 30% above UGX 485,000, plus an additional 10% above UGX 10,000,000'],
  ];

  return (
    <section className="paye-reference">
      <div className="paye-reference-heading">
        <span className="eyebrow">FY 2026/27 · EFFECTIVE 1 JULY 2026</span>
        <h2>Resident employee PAYE bands</h2>
        <p>This is the resident monthly schedule published by URA. Non-resident employee rates are different. Apply the rules for the employee category and payroll month.</p>
      </div>
      <div className="paye-reference-table-wrap">
        <table className="paye-reference-table">
          <thead><tr><th scope="col">Monthly chargeable income</th><th scope="col">Resident PAYE calculation</th></tr></thead>
          <tbody>{bands.map(([income, calculation]) => <tr key={income}><th scope="row">{income}</th><td>{calculation}</td></tr>)}</tbody>
        </table>
      </div>
      <a href="https://ura.go.ug/en/changes-to-paye-return-form-following-the-income-tax-amendment-act-2026/" target="_blank" rel="noopener noreferrer">Check URA’s current PAYE return guidance <ArrowUpRight size={15} aria-hidden="true" /></a>
    </section>
  );
}

function TaxRateReference() {
  return (
    <section className="tax-rate-reference">
      <div>
        <span className="eyebrow">CURRENT TAX RATES</span>
        <h2>Check the effective rate for the exact tax and period.</h2>
        <p>Rates can differ by taxpayer type, supply, exemption and effective date. This concept does not reproduce an incomplete or unverified rate table. Use URA's latest official schedules and the relevant law before calculating or filing.</p>
      </div>
      <div className="tax-rate-reference-links">
        <a href="https://ura.go.ug/en/value-added-tax-vat/" target="_blank" rel="noopener noreferrer">VAT: current rates and treatments <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="https://ura.go.ug/en/changes-to-paye-return-form-following-the-income-tax-amendment-act-2026/" target="_blank" rel="noopener noreferrer">PAYE: FY 2026/27 bands <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="https://ura.go.ug/" target="_blank" rel="noopener noreferrer">Other taxes and current schedules <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

function PortalPreview() {
  return <section className="portal-preview"><div className="portal-preview-heading"><span className="eyebrow">SAMPLE INTERFACE</span><h2>Taxpayer workspace preview</h2><p>This is a static layout demonstration. It is not a login screen and contains no personal account data.</p></div><div className="portal-dashboard"><div className="dashboard-side"><div className="dashboard-logo">REVENUE <span>DEMO</span></div><span>Overview</span><span>Tax obligations</span><span>Returns</span><span>Payments</span><span>Messages</span></div><div className="dashboard-main"><div className="dashboard-welcome"><div><small>DEMO WORKSPACE</small><h3>Welcome to your sample dashboard</h3><p>No account is connected.</p></div><span className="demo-pill">Synthetic sample</span></div><div className="dashboard-stat-grid"><div><span>Profile status</span><strong>Sample only</strong></div><div><span>Returns</span><strong>Not connected</strong></div><div><span>Account balance</span><strong>Not available</strong></div></div><div className="dashboard-empty"><FileText size={25} /><strong>Your real account information is not shown here.</strong><p>Use the official URA portal independently for authenticated services.</p></div></div></div></section>;
}

function ContactPanel() {
  return (
    <section className="contact-panel">
      <SectionHeading eyebrow="URA SUPPORT CHANNELS" title="Reach the right team through the official route" description="These channels are published by URA. Verify the destination and avoid sending passwords, one-time codes or unnecessary personal information." />
      <div className="contact-card-grid">
        {officialContactDetails.map((item) => <a href={item.href} key={item.label} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}><span>{item.label}</span><strong>{item.value}</strong><ArrowUpRight size={16} aria-hidden="true" /></a>)}
      </div>
      <div className="contact-address">
        <strong>Postal and physical address</strong>
        <p>Plot M193/M194, Nakawa Industrial Area<br />P.O. Box 7279, Kampala, Uganda</p>
      </div>
      <div className="contact-live-directory">
        <a href="https://ura.go.ug/en/contact-us/" target="_blank" rel="noopener noreferrer">Search URA's current service-station directory <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="https://touchpoint.ura.go.ug/" target="_blank" rel="noopener noreferrer">Open TouchPoint for feedback and support <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

function AboutFacts() {
  return <section className="values-panel"><SectionHeading eyebrow="INSTITUTIONAL VALUES" title="A service guided by public values" /><div className="values-grid"><div><span>01</span><h3>Patriotism</h3><p>Commitment to national development and public good.</p></div><div><span>02</span><h3>Integrity</h3><p>Trust, accountability and ethical conduct.</p></div><div><span>03</span><h3>Professionalism</h3><p>Competence, respect and reliable public service.</p></div></div></section>;
}

export function NotFoundPage() {
  return (
    <section className="not-found wrap">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>This page is not in the concept.</h1>
      <p>The link may have changed or the page may not have been included in this demonstration.</p>
      <JourneyDiagram title="Find your way back" items={['Browse the service family.', 'Search by the task you need to complete.', 'Use a verified official URA channel for real transactions.']} />
      <TaskFinder />
      <Link to="/" className="button button-primary">Return home <ArrowRight size={16} /></Link>
    </section>
  );
}
