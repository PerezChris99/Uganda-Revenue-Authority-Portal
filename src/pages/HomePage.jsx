import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpenCheck,
  ChevronDown, Globe2, Landmark, Pause, Play,
  ShieldCheck, Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ServiceCard from '../components/ServiceCard.jsx';
import { illustrativeCalendar, illustrativeNotices } from '../data/fixtures.js';
import { serviceVisuals, visualStories } from '../data/visuals.js';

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
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

function HeroSlideshow() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);\n  const mediaRef = useRef(null);\n  const [active, setActive] = useState(0);
  const [preparedSlides, setPreparedSlides] = useState(() => new Set([0, 1]));
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();
  const current = visualStories[active];\n\n  useEffect(() => {\n    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches\n      || document.documentElement.dataset.reduceMotion === 'true';\n    if (reduceMotion) return undefined;\n\n    let frame = 0;\n    const updateParallax = () => {\n      if (frame) return;\n      frame = window.requestAnimationFrame(() => {\n        const bounds = sectionRef.current?.getBoundingClientRect();\n        if (bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {\n          const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);\n          const offset = (progress - 0.5) * 42;\n          mediaRef.current?.style.setProperty('--hero-parallax-y', `${offset.toFixed(1)}px`);\n        }\n        frame = 0;\n      });\n    };\n\n    window.addEventListener('scroll', updateParallax, { passive: true });\n    window.addEventListener('resize', updateParallax, { passive: true });\n    updateParallax();\n    return () => {\n      window.removeEventListener('scroll', updateParallax);\n      window.removeEventListener('resize', updateParallax);\n      if (frame) window.cancelAnimationFrame(frame);\n      mediaRef.current?.style.removeProperty('--hero-parallax-y');\n    };\n  }, []);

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

function InsightStrip() {
  return (
    <section className="civic-insight-section">
      <div className="wrap civic-insight-grid">
        <div className="civic-insight-copy">
          <span className="civic-eyebrow">PUBLIC INFORMATION</span>
          <h2>Clarity is part of good service.</h2>
          <p>Use this concept to explore information architecture and service content. Notices and dates shown here are illustrative, not live URA announcements.</p>
          <Link to="/media" className="civic-text-link">Browse media and notices <ArrowRight size={16} /></Link>
        </div>
        <div className="civic-insight-list">
          {illustrativeNotices.map((notice, index) => (
            <article className="civic-insight-row" key={notice.title}>
              <span>0{index + 1}</span>
              <div><small>{notice.tag}</small><strong>{notice.title}</strong><p>{notice.summary}</p><em>{notice.date}</em></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </article>
          ))}
          <div className="civic-calendar-row">
            <div className="civic-calendar-icon"><BookOpenCheck size={19} /></div>
            <div><small>PLANNING AHEAD</small><strong>Check current filing dates with URA</strong><p>{illustrativeCalendar[0].detail}</p></div>
            <Link to="/services/faqs" aria-label="Read common questions"><ArrowUpRight size={16} /></Link>
          </div>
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
      <ServiceHighlights />
      <ServicePillars />
      <OutreachFeature />
      <InsightStrip />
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
