import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const footerGroups = [
  { title: 'Taxpayer services', links: [['Get a TIN', '/services/tin'], ['File a return', '/services/file'], ['Make a payment', '/services/pay'], ['Refunds and objections', '/services/objections']] },
  { title: 'Explore', links: [['Domestic taxes', '/taxes'], ['Customs and trade', '/customs'], ['Digital services', '/digital'], ['Tax education', '/learn']] },
  { title: 'About', links: [['About URA', '/about'], ['Contact', '/contact'], ['Media centre', '/media'], ['Careers', '/careers']] },
  { title: 'Legal', links: [['Privacy', '/legal/privacy'], ['Terms', '/legal/terms'], ['Accessibility', '/legal/accessibility'], ['Disclaimer', '/legal/disclaimer']] },
];

export default function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div className="footer-brand">
          <div className="brand-lockup brand-lockup-inverted"><span className="brand-mark" aria-hidden="true"><span>INFO</span></span><span className="brand-copy"><strong>Uganda Revenue Authority</strong><small>Independent information concept</small></span></div>
          <p>{t('footerMandate')}</p>
          <span className="footer-concept">Independent concept redesign · Not an official URA service</span>
        </div>
        <div className="footer-links-grid">
          {footerGroups.map((group) => <div className="footer-link-group" key={group.title}><h3>{group.title}</h3><ul>{group.links.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul></div>)}
        </div>
      </div>
      <div className="footer-contact-strip">
        <div className="wrap footer-contact-inner">
          <span><Phone size={15} /> 0800 117 000 / 0800 217 000</span>
          <span><Mail size={15} /> services@ura.go.ug</span>
          <span><MapPin size={15} /> URA Tower, Nakawa, Kampala</span>
          <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">Verify official URA website <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} · Concept redesign for evaluation</span><span>Patriotism · Integrity · Professionalism</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
