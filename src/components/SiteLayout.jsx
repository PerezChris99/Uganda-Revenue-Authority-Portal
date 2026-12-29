import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ConceptNotice from './ConceptNotice.jsx';
import SiteHeader from './SiteHeader.jsx';
import AccessibilityToolbar from './AccessibilityToolbar.jsx';
import SiteFooter from './SiteFooter.jsx';
import CookieConsent from './CookieConsent.jsx';
import ScrollEffects from './ScrollEffects.jsx';
import SeoMetadata from './SeoMetadata.jsx';
import BackToTop from './BackToTop.jsx';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

export default function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <SeoMetadata />
      <ScrollEffects />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div id="top" />
      <ConceptNotice />
      <SiteHeader />
      <AccessibilityToolbar />
      <main id="main-content" tabIndex="-1"><Outlet /></main>
      <SiteFooter />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
