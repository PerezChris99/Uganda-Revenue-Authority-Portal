import { Link } from 'react-router-dom';
import { ArrowRight, Compass, FileSearch } from 'lucide-react';

export function ServerErrorPage() {
  return <section className="not-found wrap"><span className="eyebrow">500 · Something went wrong</span><h1>This page could not be displayed.</h1><p>No taxpayer information has been submitted. Return to the concept home page and try again.</p><Link to="/" className="button button-primary">Return home <ArrowRight size={16} /></Link></section>;
}

export function SitemapPage() {
  const groups = [
    ['Taxpayer services', '/services'], ['Domestic taxes', '/taxes'], ['Customs', '/customs'], ['Digital services', '/digital'],
    ['Tax education', '/learn'], ['Media centre', '/media'], ['Tenders', '/tenders'], ['Careers', '/careers'],
    ['About', '/about'], ['Contact', '/contact'], ['Legal', '/legal/privacy'],
  ];
  return <section className="system-page wrap"><span className="eyebrow">Navigation</span><h1>Site map</h1><p>Explore the major information areas included in this demonstration.</p><div className="sitemap-grid">{groups.map(([label, path]) => <Link key={path} to={path}><Compass size={18} /><span>{label}</span><ArrowRight size={15} /></Link>)}</div><div className="system-note"><FileSearch size={18} /><p>This map lists concept routes only; it is not an official URA service directory.</p></div></section>;
}
