import { ArrowUpRight } from 'lucide-react';

export default function TopicPhoto({ visual }) {
  if (!visual) return null;

  return (
    <figure className="topic-photo wrap">
      <div className="topic-photo-frame">
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div className="topic-photo-caption">
          <span>{visual.eyebrow}</span>
          <strong>{visual.title}</strong>
          <a href={visual.sourceUrl} target="_blank" rel="noreferrer noopener">
            Image source <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </figure>
  );
}
