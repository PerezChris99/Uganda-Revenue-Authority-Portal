import { ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ConceptNotice() {
  const { t } = useTranslation();
  return (
    <div className="concept-notice" role="note" aria-label={t('concept')}>
      <ShieldAlert size={15} aria-hidden="true" />
      <span><strong>{t('concept')}.</strong> {t('notOfficial')}</span>
    </div>
  );
}
