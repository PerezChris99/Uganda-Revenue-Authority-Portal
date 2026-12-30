import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight, Briefcase, ChevronDown, FileText, Home,
  LayoutGrid, Search, Truck, X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { navigation } from '../data/navigation.js';

const labels = {
  Services: 'services', Taxes: 'taxes', Customs: 'customs',
  'Digital services': 'digital', Learn: 'learn', 'About URA': 'about',
};

const mobileItems = [
  { label: 'Home', to: '/', icon: Home, end: true },
  { label: 'Services', to: '/services', icon: Briefcase },
  { label: 'Taxes', to: '/taxes', icon: FileText },
  { label: 'Customs', to: '/customs', icon: Truck },
];

const morePaths = ['/digital', '/learn', '/about', '/media', '/careers', '/tenders', '/contact', '/whistleblowing'];

export default function SiteHeader() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const sheetRef = useRef(null);
  const closeButtonRef = useRef(null);
  const moreButtonRef = useRef(null);

  const moreActive = morePaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = sheetRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      moreButtonRef.current?.focus();
    };
  }, [mobileOpen]);

  const submitSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
    setMobileOpen(false);
  };

  const closeMobile = () => setMobileOpen(false);

  const closeDesktopMenus = () => {
    document.querySelectorAll('.civic-nav-menu[open]').forEach((menu) => { menu.open = false; });
  };

  useEffect(() => {
    closeDesktopMenus();
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!event.target.closest('.civic-header')) closeDesktopMenus();
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      const openMenus = [...document.querySelectorAll('.civic-nav-menu[open]')];
      if (!openMenus.length) return;
      event.preventDefault();
      const lastOpen = openMenus[openMenus.length - 1];
      closeDesktopMenus();
      lastOpen.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <>
      <header className="site-header civic-header" data-navigation="modern">
        <div className="header-top wrap civic-header-top">
          <Link className="brand-lockup civic-brand" to="/" aria-label="Concept home">
            <span className="brand-mark civic-brand-mark" aria-hidden="true"><span>R</span><i /></span>
            <span className="brand-copy civic-brand-copy">
              <strong>Revenue information</strong>
              <small>UGANDA · INDEPENDENT CONCEPT</small>
            </span>
          </Link>
          <form className="header-search civic-search" onSubmit={submitSearch} role="search">
            <label className="sr-only" htmlFor="site-search">{t('search')}</label>
            <Search size={17} aria-hidden="true" />
            <input id="site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} />
            <button type="submit" aria-label={t('searchButton')}><ArrowUpRight size={16} /></button>
          </form>
          <div className="header-tools civic-header-tools">
            <LanguageSwitcher />
            <a className="official-link civic-official-link" href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">
              Official URA website <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="nav-band civic-nav-band">
          <div className="wrap civic-nav-inner">
            <nav aria-label="Primary navigation">
              <ul className="nav-list civic-nav-list">
                <li className="civic-home-nav"><NavLink to="/" end>Home</NavLink></li>
                {navigation.map((group) => (
                  <li key={group.path} className={'nav-item civic-nav-item' + (pathname === group.path || pathname.startsWith(group.path + '/') ? ' is-active' : '')}>
                    <details className="nav-menu civic-nav-menu">
                      <summary
                        aria-label={group.label + ' menu'}
                        onClick={(event) => {
                          const currentMenu = event.currentTarget.parentElement;
                          currentMenu?.parentElement?.parentElement?.querySelectorAll('.civic-nav-menu[open]').forEach((menu) => {
                            if (menu !== currentMenu) menu.open = false;
                          });
                        }}
                      >
                        <span>{labels[group.label] ? t(labels[group.label]) : group.label}</span>
                        <ChevronDown size={14} aria-hidden="true" />
                      </summary>
                      <div className="mega-menu civic-mega-menu">
                        <div className="mega-intro">
                          <span className="eyebrow">SERVICE DIRECTORY · {String(group.links.length).padStart(2, '0')} ROUTES</span>
                          <Link to={group.path} onClick={closeDesktopMenus}>{group.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>
                          <p>{group.description}</p>
                          <Link className="mega-all-link" to={group.path} onClick={closeDesktopMenus}>View all {group.label.toLowerCase()} <ArrowUpRight size={14} aria-hidden="true" /></Link>
                        </div>
                        <ul className="civic-mega-links">
                          {group.links.map((item) => <li key={item.path}><Link to={item.path} onClick={closeDesktopMenus}>{item.label}<ArrowUpRight size={13} aria-hidden="true" /></Link></li>)}
                        </ul>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <nav className="civic-mobile-dock" aria-label="Mobile primary navigation">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `civic-dock-item${isActive ? ' is-active' : ''}`}>
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <button
          ref={moreButtonRef}
          className={`civic-dock-item civic-dock-more${mobileOpen || moreActive ? ' is-active' : ''}`}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-sheet"
          aria-label="More navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={20} strokeWidth={1.8} aria-hidden="true" /> : <LayoutGrid size={20} strokeWidth={1.8} aria-hidden="true" />}
          <span>More</span>
        </button>
      </nav>

      {mobileOpen && (
        <>
          <button className="civic-mobile-scrim" type="button" aria-label="Close navigation menu" onClick={closeMobile} />
          <section
            ref={sheetRef}
            id="mobile-navigation-sheet"
            className="civic-mobile-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-navigation-title"
          >
            <div className="civic-mobile-sheet-heading">
              <div>
                <span className="civic-mobile-sheet-kicker">QUICK ACCESS</span>
                <h2 id="mobile-navigation-title">Explore the portal</h2>
              </div>
              <button ref={closeButtonRef} className="civic-mobile-sheet-close" type="button" onClick={closeMobile} aria-label="Close navigation">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <form className="civic-mobile-search" onSubmit={submitSearch} role="search">
              <label className="sr-only" htmlFor="mobile-site-search">{t('search')}</label>
              <Search size={17} aria-hidden="true" />
              <input id="mobile-site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} />
              <button type="submit" aria-label={t('searchButton')}><ArrowUpRight size={17} /></button>
            </form>
            <div className="civic-mobile-sheet-grid">
              {navigation.map((group) => (
                <section className="civic-mobile-sheet-group" key={group.path}>
                  <Link className="civic-mobile-group-title" to={group.path} onClick={closeMobile}>{group.label}<ArrowUpRight size={14} aria-hidden="true" /></Link>
                  <ul>
                    {group.links.map((item) => (
                      <li key={item.path}><Link to={item.path} onClick={closeMobile}>{item.label}</Link></li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <a className="civic-mobile-official" href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener" onClick={closeMobile}>
              Official URA website <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </section>
        </>
      )}
    </>
  );
}
