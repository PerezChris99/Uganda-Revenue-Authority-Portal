import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const footerGroups = [
  { title: 'Taxpayer services', links: [['Get a TIN', '/services/tin'], ['NIN as TIN / ERN', '/services/nin-as-tin'], ['File a return', '/services/file'], ['Make a payment', '/services/pay'], ['Voluntary disclosure', '/services/voluntary-disclosure']] },
  { title: 'Explore', links: [['Domestic taxes', '/taxes'], ['Customs and trade', '/customs'], ['Digital services', '/digital'], ['Tax education', '/learn'], ['Client Service Charter', '/services/charter']] },
  { title: 'About', links: [['About the institution', '/about'], ['Contact', '/contact'], ['Media centre', '/media'], ['Careers', '/careers']] },
  { title: 'Legal', links: [['Privacy', '/legal/privacy'], ['Cookies', '/legal/cookies'], ['Terms', '/legal/terms'], ['Accessibility', '/legal/accessibility'], ['Disclaimer', '/legal/disclaimer']] },
];

export default function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer civic-footer">
      <div className="wrap civic-footer-top">
        <div className="civic-footer-brand">
          <Link className="brand-lockup civic-brand civic-footer-lockup" to="/">
            <span className="brand-mark civic-brand-mark" aria-hidden="true"><span>R</span><i /></span>
            <span className="brand-copy civic-brand-copy"><strong>Revenue information</strong><small>UGANDA · INDEPENDENT CONCEPT</small></span>
          </Link>
          <p>{t('footerMandate')}</p>
          <span className="civic-footer-note">Independent design concept · Not an official URA service</span>
        </div>
        <div className="civic-footer-links">
          {footerGroups.map((group) => (
            <div className="footer-link-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.links.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="civic-footer-contact">
        <div className="wrap civic-footer-contact-inner">
          <span><Phone size={15} aria-hidden="true" /> 0800 117 000 / 0800 217 000</span>
          <span><Mail size={15} aria-hidden="true" /> services@ura.go.ug</span>
          <a href="https://touchpoint.ura.go.ug/" target="_blank" rel="noreferrer noopener">TouchPoint support <ArrowUpRight size={13} aria-hidden="true" /></a>
          <span><MapPin size={15} aria-hidden="true" /> Plot M193/M194, Nakawa, Kampala</span>
          <a href="https://ura.go.ug/" target="_blank" rel="noreferrer noopener">Verify official URA website <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap civic-footer-bottom">
        <span>© {new Date().getFullYear()} · Independent concept for evaluation</span>
        <span>Patriotism · Integrity · Professionalism</span>
        <a className="civic-built-by" href="https://kweeziperez.com/" target="_blank" rel="noopener noreferrer" aria-label="Built by Perez — open creator website in a new tab">Built by Perez <ArrowUpRight size={13} aria-hidden="true" /></a>
        <Link to="/">Home ↑</Link>
      </div>
    </footer>
  );
}
