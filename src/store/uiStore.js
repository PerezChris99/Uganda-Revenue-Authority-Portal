import { create } from 'zustand';

const STORAGE_KEY = 'ura-concept-preferences-v1';
const defaults = {
  language: 'en',
  consent: null,
  textScale: 1,
  highContrast: false,
  underlineLinks: false,
  reduceMotion: false,
};

function readPreferences() {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

function savePreferences(next) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Preferences remain usable for the current page session when storage is unavailable.
  }
}

export const useUiStore = create((set, get) => ({
  ...readPreferences(),
  setLanguage: (language) => {
    const next = { ...get(), language };
    set({ language });
    savePreferences(next);
  },
  setConsent: (consent) => {
    const next = { ...get(), consent };
    set({ consent });
    savePreferences(next);
  },
  setTextScale: (textScale) => {
    const bounded = Math.max(0.9, Math.min(1.25, Number(textScale.toFixed(2))));
    const next = { ...get(), textScale: bounded };
    set({ textScale: bounded });
    savePreferences(next);
  },
  togglePreference: (key) => {
    const nextValue = !get()[key];
    const next = { ...get(), [key]: nextValue };
    set({ [key]: nextValue });
    savePreferences(next);
  },
}));
