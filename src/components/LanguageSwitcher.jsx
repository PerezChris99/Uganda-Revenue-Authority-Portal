import { useEffect } from 'react';
import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../store/uiStore.js';

const languageNames = { en: 'English', lg: 'Luganda', sw: 'Kiswahili' };

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const language = useUiStore((state) => state.language);
  const setLanguage = useUiStore((state) => state.setLanguage);

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
  }, [i18n, language]);

  const changeLanguage = (event) => {
    const next = event.target.value;
    setLanguage(next);
    i18n.changeLanguage(next);
    document.documentElement.lang = next;
  };

  return (
    <label className="language-switcher">
      <Languages size={16} aria-hidden="true" />
      <span className="sr-only">Language</span>
      <select value={language} onChange={changeLanguage} aria-label="Choose language">
        {Object.entries(languageNames).map(([code, name]) => <option value={code} key={code}>{name}</option>)}
      </select>
    </label>
  );
}
