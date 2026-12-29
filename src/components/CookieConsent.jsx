import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../store/uiStore.js';

export default function CookieConsent() {
  const { t } = useTranslation();
  const consent = useUiStore((state) => state.consent);
  const setConsent = useUiStore((state) => state.setConsent);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  if (consent) return null;

  const save = (analyticsAllowed, marketingAllowed) => {
    setConsent({ necessary: true, analytics: analyticsAllowed, marketing: marketingAllowed, savedAt: new Date().toISOString() });
    setShowSettings(false);
  };

  return (
    <>
      <aside className="cookie-banner" aria-labelledby="cookie-title">
        <div className="cookie-copy"><span className="eyebrow">Privacy</span><h2 id="cookie-title">{t('cookieTitle')}</h2><p>{t('cookieText')}</p></div>
        <div className="cookie-actions">
          <button type="button" className="button button-primary button-small" onClick={() => save(true, true)}>{t('acceptAll')}</button>
          <button type="button" className="button button-secondary button-small" onClick={() => save(false, false)}>{t('rejectOptional')}</button>
          <button type="button" className="text-button" onClick={() => setShowSettings(true)}>{t('customise')}</button>
        </div>
      </aside>
      {showSettings && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowSettings(false); }}>
          <section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-dialog-title">
            <h2 id="consent-dialog-title">{t('cookieTitle')}</h2>
            <p>{t('cookieText')}</p>
            <div className="consent-option"><div><strong>{t('necessary')}</strong><small>{t('alwaysOn')}</small></div><input type="checkbox" checked disabled aria-label="Necessary storage always on" /></div>
            <label className="consent-option"><span><strong>{t('analytics')}</strong><small>Optional usage measurement. Not currently installed.</small></span><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /></label>
            <label className="consent-option"><span><strong>{t('marketing')}</strong><small>Optional promotional tracking. Not currently installed.</small></span><input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} /></label>
            <div className="dialog-actions"><button className="button button-primary" type="button" onClick={() => save(analytics, marketing)}>{t('saveChoices')}</button><button className="button button-secondary" type="button" onClick={() => save(false, false)}>{t('rejectOptional')}</button></div>
          </section>
        </div>
      )}
    </>
  );
}
