import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { navigation } from '../data/navigation.js';

const labels = {
  Services: 'services', Taxes: 'taxes', Customs: 'customs',
  'Digital services': 'digital', Learn: 'learn', 'About URA': 'about',
};

export default function SiteHeader() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  const submitSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
    setMobileOpen(false);
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="site-header civic-header">
      <div className="header-top wrap civic-header-top">
        <Link className="brand-lockup civic-brand" to="/" aria-label="Concept home">
          <span className="brand-mark civic-brand-mark" aria-hidden="true"><span>R</span><i /></span>
          <span className="brand-copy civic-brand-copy">
            <strong>Revenue information</strong>
            <small>UGANDA · INDEPENDENT CONCEPT</small>
          </span>
        </Link>
        <div className="header-tools civic-header-tools">
          <LanguageSwitcher />
          <a className="official-link civic-official-link" href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">
            Official URA website <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <button className="mobile-menu-button civic-menu-button" type="button" aria-expanded={mobileOpen} aria-controls="primary-navigation" onClick={() => setMobileOpen((open) => !open)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">{mobileOpen ? 'Close navigation' : 'Open navigation'}</span>
        </button>
      </div>
      <div className={`nav-band civic-nav-band ${mobileOpen ? 'is-open' : ''}`}>
        <div className="wrap civic-nav-inner">
          <nav id="primary-navigation" aria-label="Primary navigation">
            <ul className="nav-list civic-nav-list">
              <li className="civic-home-nav"><Link to="/" onClick={closeMobile} aria-current="page">Home</Link></li>
              {navigation.map((group) => (
                <li key={group.path} className="nav-item">
                  <details className="nav-menu civic-nav-menu">
                    <summary><span>{t(labels[group.label] || group.label)}</span><ChevronDown size={13} aria-hidden="true" /></summary>
                    <div className="mega-menu civic-mega-menu">
                      <div className="mega-intro"><span className="eyebrow">Explore</span><Link to={group.path} onClick={closeMobile}>{group.label}<ArrowUpRight size={15} /></Link></div>
                      <ul>{group.links.map((item) => <li key={item.path}><Link to={item.path} onClick={closeMobile}>{item.label}</Link></li>)}</ul>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </nav>
          <form className="header-search civic-search" onSubmit={submitSearch} role="search">
            <label className="sr-only" htmlFor="site-search">{t('search')}</label>
            <input id="site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} />
            <button type="submit" aria-label={t('searchButton')}><Search size={16} /></button>
          </form>
        </div>
      </div>
    </header>
  );
}
