import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useUiStore } from '../store/uiStore.js';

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
  'main .journey-diagram',
  'main .task-finder',
  'main .official-systems',
].join(',');

export default function ScrollEffects() {
  const { pathname, search } = useLocation();
  const userReduceMotion = useUiStore((state) => state.reduceMotion);
  const [systemReduceMotion, setSystemReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduceMotion(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (userReduceMotion || systemReduceMotion || !('IntersectionObserver' in window)) return undefined;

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
  }, [pathname, search, userReduceMotion, systemReduceMotion]);

  return null;
}
