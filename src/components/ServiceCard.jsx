import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ title, description, to, tag, images = [], index = 1 }) {
  const [main, ...supporting] = images;

  return (
    <Link to={to} className={`service-card civic-service-card ${styles.card}`}>
      <div className="civic-service-image-grid">
        {main && (
          <img
            className="civic-service-image-main"
            src={main.src}
            srcSet={main.srcSet}
            sizes="(max-width: 780px) 100vw, 40vw"
            alt={main.alt}
            width="1280"
            height="850"
            loading="lazy"
            decoding="async"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
        <div className="civic-service-image-support">
          {supporting.slice(0, 2).map((visual) => (
            <img
              key={visual.id}
              src={visual.src}
              srcSet={visual.srcSet}
              sizes="(max-width: 780px) 40vw, 18vw"
              alt={visual.alt}
              width="640"
              height="420"
              loading="lazy"
              decoding="async"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ))}
        </div>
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
