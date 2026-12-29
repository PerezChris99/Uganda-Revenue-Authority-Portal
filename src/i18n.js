import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      concept: 'Concept redesign — demonstration only',
      notOfficial: 'This is an independent concept. It is not the official Uganda Revenue Authority website.',
      skip: 'Skip to main content',
      home: 'Home', services: 'Services', taxes: 'Taxes', customs: 'Customs', digital: 'Digital services', learn: 'Learn', about: 'About URA',
      search: 'Search this concept', searchPlaceholder: 'Search services, taxes and guidance', searchButton: 'Search',
      getTin: 'Get a TIN', fileReturn: 'File a return', explore: 'Explore services', learnMore: 'Learn more',
      officialOnly: 'For real tax transactions, use URA’s verified official channels.',
      accessibility: 'Accessibility tools', increaseText: 'Increase text', decreaseText: 'Decrease text', highContrast: 'High contrast', underlineLinks: 'Underline links', reduceMotion: 'Reduce motion',
      cookieTitle: 'Your privacy choices', cookieText: 'This demonstration stores only the choices you make here. It does not run advertising or analytics trackers.',
      acceptAll: 'Accept all', rejectOptional: 'Reject optional', customise: 'Preferences', saveChoices: 'Save choices',
      necessary: 'Necessary storage', analytics: 'Analytics', marketing: 'Marketing', alwaysOn: 'Always on',
      footerMandate: 'Assess, collect and account for Central Government tax revenue, including non-tax revenue, and advise Government on revenue policy.',
      contact: 'Contact', quickLinks: 'Quick links', legal: 'Legal and accessibility',
      demoLabel: 'Demonstration', mockOnly: 'Sample interface only. No information is submitted to URA.',
      noResults: 'No matching pages found. Try another search term.',
      backToTop: 'Back to top', updated: 'Content status',
    },
  },
  lg: {
    translation: {
      concept: 'Enteekateeka empya — ya kulaga yokka',
      notOfficial: 'Eno ndowooza eyetongodde. Si mukutu mutongole ogwa Uganda Revenue Authority.',
      skip: 'Buuka ku birimu ebikulu', home: 'Awaka', services: 'Empeereza', taxes: 'Omusolo', customs: 'Kasawo', digital: 'Empeereza za digito', learn: 'Yiga', about: 'Ebifa ku URA',
      search: 'Noonya mu ndowooza eno', searchPlaceholder: 'Noonya empeereza n’obulagirizi', searchButton: 'Noonya',
      getTin: 'Funa TIN', fileReturn: 'Ssaayo lipoota y’omusolo', explore: 'Laba empeereza', learnMore: 'Manya ebisingawo',
      officialOnly: 'Ku mirimu gy’omusolo egy’amazima, kozesa emikutu emitongole egikakasiddwa egya URA.',
      accessibility: 'Ebikozesebwa mu kufuna omukutu', increaseText: 'Yongera obunene bw’ebiwandiiko', decreaseText: 'Kendeeza obunene bw’ebiwandiiko', highContrast: 'Langi ez’enjawulo ennyo', underlineLinks: 'Laga ennyiriri ku biyungo', reduceMotion: 'Kendeeza entambula',
      cookieTitle: 'Okusalawo ku kyama kyo', cookieText: 'Enteekateeka eno etereka by’osalawo byokka. Tekozesa kulondoola kulanga oba okukebera abakozesa.',
      acceptAll: 'Kkiriza byonna', rejectOptional: 'Gaana eby’okwesalirawo', customise: 'Enteekateeka', saveChoices: 'Tereka by’olonze',
      necessary: 'Okutereka okwetaagisa', analytics: 'Okwekenneenya', marketing: 'Okulanga', alwaysOn: 'Bulijjo',
      footerMandate: 'Okubalirira, okukungaanya n’okuteeka mu nkola ensimbi z’omusolo eza Gavumenti, n’okuwabula ku nteekateeka y’ensimbi.',
      contact: 'Tukwasagane', quickLinks: 'Obuyungo obw’amangu', legal: 'Amateeka n’okuyingira mu mukutu',
      demoLabel: 'Ya kulaga', mockOnly: 'Lulaga lwa kyokulabirako lwokka. Tewali mawulire gatwalibwa eri URA.',
      noResults: 'Tewali mpapula zifaanana. Gezaako ekigambo ekirala.', backToTop: 'Ddayo waggulu', updated: 'Embeera y’ebirimu',
    },
  },
  sw: {
    translation: {
      concept: 'Muundo mpya wa dhana — kwa maonyesho pekee',
      notOfficial: 'Huu ni muundo huru wa dhana. Si tovuti rasmi ya Mamlaka ya Mapato Uganda.',
      skip: 'Ruka hadi maudhui makuu', home: 'Nyumbani', services: 'Huduma', taxes: 'Kodi', customs: 'Forodha', digital: 'Huduma za kidijitali', learn: 'Jifunze', about: 'Kuhusu URA',
      search: 'Tafuta katika dhana hii', searchPlaceholder: 'Tafuta huduma, kodi na mwongozo', searchButton: 'Tafuta',
      getTin: 'Pata TIN', fileReturn: 'Wasilisha deklarisheni', explore: 'Angalia huduma', learnMore: 'Jifunze zaidi',
      officialOnly: 'Kwa miamala halisi ya kodi, tumia njia rasmi zilizothibitishwa za URA.',
      accessibility: 'Zana za ufikivu', increaseText: 'Ongeza ukubwa wa maandishi', decreaseText: 'Punguza ukubwa wa maandishi', highContrast: 'Tofauti kubwa ya rangi', underlineLinks: 'Pigia mstari viungo', reduceMotion: 'Punguza miondoko',
      cookieTitle: 'Chaguo zako za faragha', cookieText: 'Onyesho hili huhifadhi tu chaguo unazofanya hapa. Halitumii vifuatiliaji vya matangazo au takwimu.',
      acceptAll: 'Kubali yote', rejectOptional: 'Kataa vya hiari', customise: 'Mipangilio', saveChoices: 'Hifadhi chaguo',
      necessary: 'Hifadhi muhimu', analytics: 'Takwimu', marketing: 'Masoko', alwaysOn: 'Huwashwa kila wakati',
      footerMandate: 'Kutathmini, kukusanya na kuhesabu mapato ya kodi ya Serikali Kuu, na kuishauri Serikali kuhusu sera ya mapato.',
      contact: 'Wasiliana', quickLinks: 'Viungo vya haraka', legal: 'Sheria na ufikivu',
      demoLabel: 'Onyesho', mockOnly: 'Kiolesura cha mfano pekee. Hakuna taarifa inayotumwa kwa URA.',
      noResults: 'Hakuna kurasa zinazolingana. Jaribu neno jingine.', backToTop: 'Rudi juu', updated: 'Hali ya maudhui',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export default i18n;
