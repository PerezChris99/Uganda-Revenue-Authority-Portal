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

  return (
    <header className="site-header">
      <div className="header-top wrap">
        <Link className="brand-lockup" to="/" aria-label="URA concept home">
          <span className="brand-mark" aria-hidden="true"><span>INFO</span></span>
          <span className="brand-copy"><strong>Uganda Revenue Authority</strong><small>Independent information concept</small></span>
        </Link>
        <div className="header-tools">
          <LanguageSwitcher />
          <a className="official-link" href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">
            Official URA website <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <button className="mobile-menu-button" type="button" aria-expanded={mobileOpen} aria-controls="primary-navigation" onClick={() => setMobileOpen((open) => !open)}>
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          <span className="sr-only">{mobileOpen ? 'Close navigation' : 'Open navigation'}</span>
        </button>
      </div>
      <div className={`nav-band ${mobileOpen ? 'is-open' : ''}`}>
        <div className="wrap nav-inner">
          <nav id="primary-navigation" aria-label="Primary navigation">
            <ul className="nav-list">
              {navigation.map((group) => (
                <li key={group.path} className="nav-item">
                  <details className="nav-menu">
                    <summary>
                      <span>{t(labels[group.label] || group.label)}</span><ChevronDown size={14} aria-hidden="true" />
                    </summary>
                    <div className="mega-menu">
                      <div className="mega-intro"><span className="eyebrow">Explore</span><Link to={group.path} onClick={() => setMobileOpen(false)}>{group.label}<ArrowUpRight size={15} /></Link></div>
                      <ul>
                        {group.links.map((item) => <li key={item.path}><Link to={item.path} onClick={() => setMobileOpen(false)}>{item.label}</Link></li>)}
                      </ul>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </nav>
          <form className="header-search" onSubmit={submitSearch} role="search">
            <label className="sr-only" htmlFor="site-search">{t('search')}</label>
            <input id="site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} />
            <button type="submit" aria-label={t('searchButton')}><Search size={18} /></button>
          </form>
        </div>
      </div>
    </header>
  );
}
