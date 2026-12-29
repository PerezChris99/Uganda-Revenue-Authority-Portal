import { useTranslation } from 'react-i18next';
import { useUiStore } from '../store/uiStore.js';

export default function CookieConsent() {
  const { t } = useTranslation();
  const consent = useUiStore((state) => state.consent);
  const setConsent = useUiStore((state) => state.setConsent);

  if (consent) return null;

  const continueWithEssentialStorage = () => {
    setConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      savedAt: new Date().toISOString(),
    });
  };

  return (
    <aside className="cookie-banner civic-privacy-notice" aria-labelledby="cookie-title">
      <div className="cookie-copy">
        <span className="eyebrow">LOCAL PRIVACY</span>
        <h2 id="cookie-title">{t('cookieTitle')}</h2>
        <p>This concept stores language, display and accessibility preferences in your browser. It does not install analytics, advertising or marketing trackers. No optional tracking consent is requested.</p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="button button-primary button-small" onClick={continueWithEssentialStorage}>Continue</button>
        <a className="text-button" href="/legal/privacy">Read privacy information</a>
      </div>
    </aside>
  );
}
