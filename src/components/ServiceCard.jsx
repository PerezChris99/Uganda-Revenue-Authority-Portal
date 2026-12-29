import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ icon: Icon, title, description, to, tag }) {
  return (
    <Link to={to} className={`service-card ${styles.card}`}>
      <div className="service-card-top">{Icon ? <span className="service-icon"><Icon size={20} aria-hidden="true" /></span> : <span className="service-icon service-icon-letters" aria-hidden="true">URA</span>}{tag && <span className="service-tag">{tag}</span>}</div>
      <h3>{title}</h3><p>{description}</p><span className="card-link">Explore <ArrowUpRight size={16} aria-hidden="true" /></span>
    </Link>
  );
}
