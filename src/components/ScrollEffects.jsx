import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const MOTION_TARGETS = [
  'main .civic-section',
  'main .civic-service-card',
  'main .civic-pillar',
  'main .civic-outreach',
  'main .civic-insight-section',
  'main .civic-institution',
  'main .civic-page-hero',
  'main .topic-photo',
  'main .civic-content-section',
  'main .civic-next-step',
  'main .civic-closing',
].join(',');

export default function ScrollEffects() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || document.documentElement.dataset.reduceMotion === 'true';
    if (reduced || !('IntersectionObserver' in window)) return undefined;

    const targets = document.querySelectorAll(MOTION_TARGETS);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-motion-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -42px 0px' });

    targets.forEach((target, index) => {
      target.classList.add('motion-reveal');
      target.style.setProperty('--motion-delay', `${Math.min(index % 5, 4) * 55}ms`);
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.classList.remove('motion-reveal', 'is-motion-visible');
        target.style.removeProperty('--motion-delay');
      });
    };
  }, [pathname, search]);

  return null;
}
