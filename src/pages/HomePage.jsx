import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight,
  ChevronDown, Globe2, Landmark, Pause, Play,
  ShieldCheck, Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ServiceCard from '../components/ServiceCard.jsx';
import { serviceVisuals, visualStories } from '../data/visuals.js';
import TaskFinder from '../components/TaskFinder.jsx';
import JourneyDiagram from '../components/JourneyDiagram.jsx';
import NinErnTransitionNotice from '../components/NinErnTransitionNotice.jsx';
import OfficialSystemsDirectory from '../components/OfficialSystemsDirectory.jsx';
import ServiceArchitectureDiagram from '../components/ServiceArchitectureDiagram.jsx';
import { useUiStore } from '../store/uiStore.js';

const services = [
  { title: 'Get or update a TIN', description: 'Registration guidance for individuals and organisations.', to: '/services/tin', tag: 'Registration', imageSrc: serviceVisuals.tin.src, imageAlt: serviceVisuals.tin.alt },
  { title: 'File a tax return', description: 'Understand the preparation and filing journey.', to: '/services/file', tag: 'Returns', imageSrc: serviceVisuals.returns.src, imageAlt: serviceVisuals.returns.alt },
  { title: 'Make a payment', description: 'Understand references, payment status and receipts.', to: '/services/pay', tag: 'Payments', imageSrc: serviceVisuals.payments.src, imageAlt: serviceVisuals.payments.alt },
  { title: 'Import and export', description: 'Explore customs procedures and trade facilitation.', to: '/customs', tag: 'Customs', imageSrc: serviceVisuals.customs.src, imageAlt: serviceVisuals.customs.alt },
];

const pillars = [
  { number: '01', title: 'Domestic taxes', description: 'Understand tax types, responsibilities and the records that matter.', path: '/taxes', icon: Landmark },
  { number: '02', title: 'Trade and customs', description: 'Find practical information for import, export and transit.', path: '/customs', icon: Truck },
  { number: '03', title: 'Digital services', description: 'Learn about the online services and support channels available.', path: '/digital', icon: Globe2 },
];

function useReducedMotion() {
  const userPreference = useUiStore((state) => state.reduceMotion);
  const [systemPreference, setSystemPreference] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemPreference(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  return userPreference || systemPreference;
}

function HeroSlideshow() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const [active, setActive] = useState(0);
  const [preparedSlides, setPreparedSlides] = useState(() => new Set([0, 1]));
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();
  const current = visualStories[active];

  useEffect(() => {
    if (reducedMotion) {
      mediaRef.current?.style.removeProperty('--hero-parallax-y');
      return undefined;
    }

    let frame = 0;
    const updateParallax = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const bounds = sectionRef.current?.getBoundingClientRect();
        if (bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
          const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
          const offset = (progress - 0.5) * 42;
          mediaRef.current?.style.setProperty('--hero-parallax-y', `${offset.toFixed(1)}px`);
        }
        frame = 0;
      });
    };

    window.addEventListener('scroll', updateParallax, { passive: true });
    window.addEventListener('resize', updateParallax, { passive: true });
    updateParallax();
    return () => {
      window.removeEventListener('scroll', updateParallax);
      window.removeEventListener('resize', updateParallax);
      if (frame) window.cancelAnimationFrame(frame);
      mediaRef.current?.style.removeProperty('--hero-parallax-y');
    };
  }, [reducedMotion]);

  useEffect(() => {
    setPreparedSlides((loaded) => {
      const next = new Set(loaded);
      next.add(active);
      next.add((active + 1) % visualStories.length);
      return next;
    });
  }, [active]);

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % visualStories.length);
    }, 7200);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, reducedMotion, active]);

  const move = (direction) => {
    setActive((index) => (index + direction + visualStories.length) % visualStories.length);
  };

  return (
    <section ref={sectionRef} className="civic-hero" role="region" aria-roledescription="carousel" aria-label="Featured public service stories" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}> 
      <div ref={mediaRef} className="civic-hero-media" aria-hidden="true">
        {visualStories.map((slide, index) => (
          <div className={`civic-hero-image ${active === index ? 'is-active' : ''}`} key={slide.id}>
            {preparedSlides.has(index) && <img
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="100vw"
              width="1920"
              height="1080"
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ objectPosition: slide.position }}
            />}
          </div>
        ))}
      </div>
      <div className="civic-hero-shade" aria-hidden="true" />
      <div className="civic-hero-inner wrap">
        <div className="civic-hero-copy" key={current.id}>
          <span className="civic-kicker"><span /> {current.eyebrow}</span>
          <h1>{current.title}</h1>
          <p>{current.description}</p>
          <div className="civic-hero-actions">
            <Link to={current.ctaPath} className="civic-primary-action">
              {current.ctaLabel} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener" className="civic-secondary-action">
              Official URA website <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <span className="civic-hero-brandline">Developing Uganda Together</span>
        </div>
        <div className="civic-hero-bottom">
          <div className="civic-slide-credit">
            <span>FEATURED IMAGE</span>
            <a href={current.sourceUrl} target="_blank" rel="noreferrer noopener">{current.sourceLabel} <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
          <div className="civic-slide-controls" aria-label="Slideshow controls">
            <span className="civic-slide-count"><strong>{String(active + 1).padStart(2, '0')}</strong> / {String(visualStories.length).padStart(2, '0')}</span>
            <div className="civic-slide-progress" role="group" aria-label="Choose featured story">
              {visualStories.map((slide, index) => (
                <button
                  type="button"
                  key={slide.id}
                  className={active === index ? 'is-active' : ''}
                  aria-label={`Show story ${index + 1}: ${slide.title}`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
            <button type="button" className="civic-control-button" onClick={() => move(-1)} aria-label="Previous featured story"><ArrowLeft size={16} /></button>
            <button type="button" className="civic-control-button" onClick={() => move(1)} aria-label="Next featured story"><ArrowRight size={16} /></button>
            <button type="button" className="civic-control-button civic-play-button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
        </div>
      </div>
      <div className="civic-hero-side-label" aria-hidden="true">UGANDA · PUBLIC REVENUE</div>
      <div className="civic-hero-scroll" aria-hidden="true"><ChevronDown size={15} /> SCROLL TO EXPLORE</div>
    </section>
  );
}

function ServiceHighlights() {
  return (
    <section className="civic-section civic-services wrap">
      <div className="civic-section-intro">
        <span className="civic-eyebrow">START WITH WHAT YOU NEED</span>
        <h2>Make your next step clear.</h2>
        <p>Find a service, understand the requirement and follow the verified official route when you are ready to act.</p>
      </div>
      <div className="civic-service-grid">
        {services.map((service, index) => <ServiceCard key={service.to} {...service} index={index + 1} />)}
      </div>
      <div className="civic-section-foot">
        <Link to="/services" className="civic-text-link">All taxpayer services <ArrowRight size={16} /></Link>
        <span>Information concept only · No applications or payments are submitted here.</span>
      </div>
    </section>
  );
}

function ServicePillars() {
  return (
    <section className="civic-pillar-section">
      <div className="wrap civic-pillar-layout">
        <div className="civic-pillar-intro">
          <span className="civic-eyebrow">EXPLORE THE SERVICE LANDSCAPE</span>
          <h2>One clear route through a wide range of services.</h2>
          <p>Browse the areas that shape tax administration, trade and taxpayer support.</p>
          <Link to="/sitemap" className="civic-text-link">Explore the full site map <ArrowRight size={16} /></Link>
        </div>
        <div className="civic-pillars">
          {pillars.map(({ number, title, description, path, icon: Icon }) => (
            <Link to={path} className="civic-pillar" key={path}>
              <span className="civic-pillar-number">{number}</span>
              <span className="civic-pillar-icon"><Icon size={20} aria-hidden="true" /></span>
              <span className="civic-pillar-copy"><strong>{title}</strong><small>{description}</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function OutreachFeature() {
  const story = visualStories[0];
  return (
    <section className="civic-outreach wrap">
      <div className="civic-outreach-image">
        <img src={story.src} alt={story.alt} loading="lazy" decoding="async" referrerPolicy="strict-origin-when-cross-origin" />
        <span>PUBLIC SERVICE · COMMUNITY REACH</span>
      </div>
      <div className="civic-outreach-copy">
        <span className="civic-eyebrow">SERVICE BEYOND THE COUNTER</span>
        <h2>Public service should meet people where they are.</h2>
        <p>The Tujenge mobile tax office is one example of taking taxpayer information and support closer to communities. Explore the service pathways and confirm current arrangements through URA.</p>
        <Link to="/digital/tujenge-bus" className="civic-text-link">Explore Tujenge Bus information <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

function CompliancePriorities() {
  const priorities = [
    { number: '01', title: 'Accurate registration', summary: 'Keep taxpayer identity and registration records current, including the NIN / ERN transition.', path: '/services/nin-as-tin' },
    { number: '02', title: 'Complete filing and reporting', summary: 'Use the correct return, period and supporting records for the taxpayer category.', path: '/services/file' },
    { number: '03', title: 'Fiscal documents and stamps', summary: 'Understand EFRIS and Digital Tax Stamp obligations where they apply.', path: '/digital/efris' },
    { number: '04', title: 'Practical help before a mistake', summary: 'Find tax education, support and the right official channel before acting.', path: '/learn' },
  ];

  return (
    <section className="civic-insight-section">
      <div className="wrap civic-insight-grid">
        <div className="civic-insight-copy">
          <span className="civic-eyebrow">FY 2026/27 · PUBLISHED PRIORITIES</span>
          <h2>Help people get the right step right the first time.</h2>
          <p>URA’s published Compliance Improvement Plan focuses on registration, timely filing, accurate reporting, payments, EFRIS, Digital Tax Stamps and targeted taxpayer education.</p>
          <a className="civic-text-link" href="https://ura.go.ug/en/implementation-of-the-domestic-taxes-taxpayer-compliance-risk-management-strategy-and-compliance-improvement-plan-for-fy-2026-27/" target="_blank" rel="noopener noreferrer">
            Read the official FY 2026/27 plan <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <small className="civic-source-date">URA publication · 7 September 2026</small>
        </div>
        <div className="civic-insight-list">
          {priorities.map((item) => (
            <Link className="civic-insight-row" key={item.number} to={item.path}>
              <span>{item.number}</span>
              <div><small>COMPLIANCE PRIORITY</small><strong>{item.title}</strong><p>{item.summary}</p></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstitutionFeature() {
  const story = visualStories[4];
  return (
    <section className="civic-institution wrap">
      <div className="civic-institution-copy">
        <span className="civic-eyebrow">THE PUBLIC MANDATE</span>
        <h2>Mobilising revenue for national development.</h2>
        <p>Explore the mandate, mission, vision and values that frame Uganda Revenue Authority’s public role.</p>
        <Link to="/about" className="civic-text-link">About the institution <ArrowRight size={16} /></Link>
      </div>
      <div className="civic-institution-image">
        <img src={story.src} alt={story.alt} loading="lazy" decoding="async" referrerPolicy="strict-origin-when-cross-origin" />
        <a href={story.sourceUrl} target="_blank" rel="noreferrer noopener">Photograph source <ArrowUpRight size={13} /></a>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <>
      <HeroSlideshow />
      <section className="civic-disclaimer wrap" aria-label="Official service reminder">
        <ShieldCheck size={21} aria-hidden="true" />
        <div><strong>{t('officialOnly')}</strong><p>This independent concept does not accept applications, payments or taxpayer information.</p></div>
        <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">Verify official URA <ArrowUpRight size={15} /></a>
      </section>
      <div className="wrap civic-home-priority"><NinErnTransitionNotice compact /></div>
      <div className="wrap civic-home-finder">
        <TaskFinder />
        <JourneyDiagram
          title="A clearer route from question to completed service"
          items={[
            'Find the service that matches your situation.',
            'Check eligibility, documents, costs and the service standard before starting.',
            'Continue to the verified official URA or government system.',
            'Keep your reference and use the published support route if you need help.',
          ]}
          note="This is the proposed information journey for the concept. Actual decisions, processing and service standards remain within the responsible URA systems and teams."
        />
      </div>
      <ServiceHighlights />
      <ServicePillars />
      <div className="wrap civic-home-systems"><OfficialSystemsDirectory /></div>
      <div className="wrap civic-home-architecture"><ServiceArchitectureDiagram /></div>
      <OutreachFeature />
      <CompliancePriorities />
      <InstitutionFeature />
      <section className="civic-closing">
        <div className="wrap civic-closing-inner">
          <div><span className="civic-eyebrow">DESIGNED AROUND ACCESS</span><h2>Useful information should be easy to reach.</h2><p>Explore the accessibility statement and the choices built into this demonstration.</p></div>
          <Link to="/legal/accessibility" className="civic-closing-link">Accessibility statement <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
