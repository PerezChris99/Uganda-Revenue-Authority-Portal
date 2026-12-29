import { useEffect, useState } from 'react';
import { Accessibility, Minus, Plus, RotateCcw, Underline } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../store/uiStore.js';

export default function AccessibilityToolbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const textScale = useUiStore((state) => state.textScale);
  const setTextScale = useUiStore((state) => state.setTextScale);
  const highContrast = useUiStore((state) => state.highContrast);
  const underlineLinks = useUiStore((state) => state.underlineLinks);
  const reduceMotion = useUiStore((state) => state.reduceMotion);
  const togglePreference = useUiStore((state) => state.togglePreference);

  useEffect(() => {
    document.documentElement.dataset.highContrast = String(highContrast);
    document.documentElement.dataset.underlineLinks = String(underlineLinks);
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
    document.documentElement.style.setProperty('--text-scale', String(textScale));
  }, [highContrast, underlineLinks, reduceMotion, textScale]);

  const reset = () => {
    setTextScale(1);
    if (highContrast) togglePreference('highContrast');
    if (underlineLinks) togglePreference('underlineLinks');
    if (reduceMotion) togglePreference('reduceMotion');
  };

  return (
    <div className="accessibility-wrap">
      <button className="accessibility-trigger" type="button" aria-expanded={open} aria-controls="accessibility-panel" onClick={() => setOpen((value) => !value)}>
        <Accessibility size={17} aria-hidden="true" /> {t('accessibility')}
      </button>
      {open && (
        <section className="accessibility-panel" id="accessibility-panel" aria-label={t('accessibility')}>
          <div className="panel-heading"><strong>{t('accessibility')}</strong><button type="button" onClick={() => setOpen(false)} aria-label="Close accessibility tools">×</button></div>
          <div className="text-size-control">
            <span>Text size</span>
            <div><button type="button" onClick={() => setTextScale(textScale - 0.05)} disabled={textScale <= 0.9} aria-label={t('decreaseText')}><Minus size={15} /></button><output>{Math.round(textScale * 100)}%</output><button type="button" onClick={() => setTextScale(textScale + 0.05)} disabled={textScale >= 1.25} aria-label={t('increaseText')}><Plus size={15} /></button></div>
          </div>
          <label><input type="checkbox" checked={highContrast} onChange={() => togglePreference('highContrast')} /> {t('highContrast')}</label>
          <label><input type="checkbox" checked={underlineLinks} onChange={() => togglePreference('underlineLinks')} /> <Underline size={14} /> {t('underlineLinks')}</label>
          <label><input type="checkbox" checked={reduceMotion} onChange={() => togglePreference('reduceMotion')} /> {t('reduceMotion')}</label>
          <button type="button" className="reset-button" onClick={reset}><RotateCcw size={14} /> Reset preferences</button>
        </section>
      )}
    </div>
  );
}
