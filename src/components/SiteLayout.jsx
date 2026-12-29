import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ConceptNotice from './ConceptNotice.jsx';
import SiteHeader from './SiteHeader.jsx';
import AccessibilityToolbar from './AccessibilityToolbar.jsx';
import SiteFooter from './SiteFooter.jsx';
import CookieConsent from './CookieConsent.jsx';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search]);
  return null;
}

export default function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div id="top" />
      <ConceptNotice />
      <SiteHeader />
      <AccessibilityToolbar />
      <main id="main-content" tabIndex="-1"><Outlet /></main>
      <SiteFooter />
      <CookieConsent />
    </>
  );
}
