import { ArrowUpRight } from 'lucide-react';

export default function TopicPhoto({ visualSet }) {
  const images = visualSet?.images || [];
  if (!images.length) return null;
  const [main, ...supporting] = images;

  return (
    <figure className="topic-photo topic-photo-gallery wrap" aria-label={visualSet.title + ' photography'}>
      <div className="topic-photo-grid">
        <div className="topic-photo-main">
          <img
            src={main.src}
            srcSet={main.srcSet}
            sizes={main.sizes}
            alt={main.alt}
            width="1280"
            height="850"
            loading="lazy"
            decoding="async"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <div className="topic-photo-caption">
            <span>{visualSet.eyebrow}</span>
            <strong>{visualSet.title}</strong>
            <a href={main.sourceUrl} target="_blank" rel="noreferrer noopener">
              {main.sourceLabel} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="topic-photo-supporting">
          {supporting.map((visual) => (
            <figure className="topic-photo-supporting-item" key={visual.id}>
              <img
                src={visual.src}
                srcSet={visual.srcSet}
                sizes={visual.sizes}
                alt={visual.alt}
                width="640"
                height="420"
                loading="lazy"
                decoding="async"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <figcaption>
                <span>{visual.title}</span>
                <a href={visual.sourceUrl} target="_blank" rel="noreferrer noopener" aria-label={'Image source: ' + visual.sourceLabel}>
                  Source <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </figure>
  );
}
