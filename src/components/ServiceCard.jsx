import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ title, description, to, tag, imageSrc, imageAlt, index = 1 }) {
  return (
    <Link to={to} className={`service-card civic-service-card ${styles.card}`}>
      <div className="civic-service-image">
        {imageSrc && <img src={imageSrc} alt={imageAlt || ''} loading="lazy" decoding="async" referrerPolicy="strict-origin-when-cross-origin" />}
        <span className="civic-service-index">0{index}</span>
        {tag && <span className="civic-service-tag">{tag}</span>}
      </div>
      <div className="civic-service-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="card-link">Explore <ArrowUpRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
