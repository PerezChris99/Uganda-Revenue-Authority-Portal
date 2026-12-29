import { Accessibility, ArrowRight, ArrowUpRight, BookOpenCheck, Calculator, FileCheck2, FileText, Globe2, Landmark, ReceiptText, ShieldCheck, Truck, UserRoundSearch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { illustrativeCalendar, illustrativeNotices } from '../data/fixtures.js';

const services = [
  { title: 'Get or update a TIN', description: 'Understand the steps for individual and non-individual registration.', to: '/services/tin', icon: UserRoundSearch, tag: 'Registration' },
  { title: 'File a tax return', description: 'Prepare records and follow the official filing route.', to: '/services/file', icon: FileCheck2, tag: 'Returns' },
  { title: 'Make a payment', description: 'Check references, payment status and receipts through official channels.', to: '/services/pay', icon: ReceiptText, tag: 'Payments' },
  { title: 'Tax clearance', description: 'Learn about clearance certificate requirements and applications.', to: '/services/clearance', icon: ShieldCheck, tag: 'Certificates' },
  { title: 'Import and export', description: 'Explore customs information for moving goods across borders.', to: '/customs', icon: Truck, tag: 'Customs' },
  { title: 'Explore tax types', description: 'Browse domestic tax guidance and illustrative rate notes.', to: '/taxes', icon: Landmark, tag: 'Tax guidance' },
  { title: 'Digital services', description: 'Find information about digital channels and online tools.', to: '/digital', icon: Globe2, tag: 'Online' },
  { title: 'Tax learning', description: 'Build confidence with plain-language education resources.', to: '/learn', icon: BookOpenCheck, tag: 'Learn' },
];

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <>
      <Breadcrumbs />
      <section className="home-hero">
        <div className="hero-grid wrap">
          <div className="hero-content">
            <span className="hero-kicker"><span /> Public revenue information, made clearer</span>
            <h1>Developing Uganda <em>Together.</em></h1>
            <p className="hero-lead">A clearer way to explore taxpayer services, customs guidance and digital channels.</p>
            <p className="hero-support">Find the information you need, understand the next step and confirm current requirements through verified official URA channels.</p>
            <div className="hero-actions">
              <Link className="button button-yellow" to="/services/tin">{t('getTin')} <ArrowRight size={17} /></Link>
              <Link className="button button-outline-light" to="/services/file">{t('fileReturn')} <ArrowUpRight size={16} /></Link>
            </div>
            <div className="hero-proof"><span><ShieldCheck size={16} /> Clear guidance</span><span><Globe2 size={16} /> Digital-first pathways</span><span><Accessibility size={16} /> Accessible by design</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of connected service pathways" role="img">
            <div className="hero-art-orbit orbit-one" /><div className="hero-art-orbit orbit-two" />
            <div className="hero-art-center"><span>INFO</span><small>REVENUE<br />CONCEPT</small></div>
            <div className="hero-art-node node-one"><FileText size={21} /><span>Taxpayer services</span></div>
            <div className="hero-art-node node-two"><Truck size={21} /><span>Customs & trade</span></div>
            <div className="hero-art-node node-three"><Globe2 size={21} /><span>Digital channels</span></div>
            <div className="hero-art-caption">A connected service experience</div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="official-path wrap" aria-label="Official service reminder">
        <div className="official-path-icon"><ShieldCheck size={21} /></div>
        <div><strong>{t('officialOnly')}</strong><p>This concept does not accept applications, payments or taxpayer information.</p></div>
        <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">Visit official site <ArrowUpRight size={15} /></a>
      </section>

      <section className="section section-services wrap">
        <SectionHeading eyebrow="Start here" title="What do you need to do?" description="Go straight to the service or information that matches your task." action={<Link to="/services" className="inline-link">All taxpayer services <ArrowRight size={16} /></Link>} />
        <div className="services-grid">{services.map((service) => <ServiceCard key={service.to} {...service} />)}</div>
      </section>

      <section className="tax-overview-band">
        <div className="wrap tax-overview-inner">
          <div><span className="eyebrow eyebrow-light">Understand your obligations</span><h2>Tax information, without the maze.</h2><p>Explore core domestic tax topics and see where to confirm rates, thresholds and deadlines.</p><Link to="/taxes" className="button button-yellow">Explore domestic taxes <ArrowRight size={16} /></Link></div>
          <div className="tax-topic-list"><Link to="/taxes/income"><span>01</span> Income tax <ArrowUpRight size={16} /></Link><Link to="/taxes/paye"><span>02</span> Pay As You Earn <ArrowUpRight size={16} /></Link><Link to="/taxes/vat"><span>03</span> Value Added Tax <ArrowUpRight size={16} /></Link><Link to="/taxes/rental"><span>04</span> Rental income tax <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section wrap digital-section">
        <div className="digital-feature">
          <div className="digital-feature-copy"><span className="eyebrow">Digital access</span><h2>More ways to get things done.</h2><p>Explore the digital platforms identified in the project brief. Always verify the official address before signing in or sharing information.</p><Link to="/digital" className="inline-link">Explore digital services <ArrowRight size={16} /></Link></div>
          <div className="digital-feature-cards"><Link to="/digital/portal"><span className="feature-icon"><Globe2 /></span><strong>URA web portal</strong><small>Taxpayer account services</small></Link><Link to="/digital/efris"><span className="feature-icon"><ReceiptText /></span><strong>EFRIS</strong><small>Fiscal invoicing information</small></Link><Link to="/digital/askura"><span className="feature-icon"><UserRoundSearch /></span><strong>AskURA</strong><small>Help and self-service</small></Link></div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="wrap two-column-section">
          <div><SectionHeading eyebrow="Stay informed" title="Notices and updates" description="A preview of how current public notices could be presented." /><div className="notice-list">{illustrativeNotices.map((notice) => <article className="notice-item" key={notice.title}><span className="notice-tag">{notice.tag}</span><div><h3>{notice.title}</h3><p>{notice.summary}</p><small>{notice.date}</small></div><ArrowUpRight size={17} /></article>)}</div><Link to="/media" className="inline-link">Visit the media centre <ArrowRight size={16} /></Link></div>
          <div className="calendar-panel"><div className="calendar-heading"><div><span className="eyebrow">Plan ahead</span><h2>Important dates</h2></div><span className="calendar-icon"><Calculator size={20} /></span></div><p className="calendar-caption">Examples only. Confirm all actual due dates with official URA guidance.</p>{illustrativeCalendar.map((item) => <div className="calendar-item" key={item.label}><span className="calendar-date">DEMO</span><div><strong>{item.label}</strong><p>{item.detail}</p></div></div>)}<Link to="/services/faqs" className="inline-link">Common questions <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section wrap about-promo">
        <div className="about-promo-quote"><span className="eyebrow">Our purpose</span><blockquote>“A transformational revenue service for Uganda’s economic independence.”</blockquote><span className="quote-attribution">URA vision statement</span></div>
        <div className="about-promo-copy"><span className="eyebrow">About the institution</span><h2>Revenue for national development.</h2><p>Explore the mandate, vision, mission and values that guide the public revenue service.</p><Link to="/about" className="button button-navy">Discover the mandate <ArrowRight size={16} /></Link></div>
      </section>

      <section className="feedback-strip"><div className="wrap feedback-inner"><div><span className="eyebrow eyebrow-light">Help shape the experience</span><h2>Clear information should work for everyone.</h2><p>This is a concept interface. Accessibility and usability feedback can help guide further design work.</p></div><Link to="/legal/accessibility" className="button button-outline-light">Accessibility statement <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}
