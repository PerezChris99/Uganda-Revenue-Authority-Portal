import { useEffect, useState } from 'react';
import { ArrowUp, PiggyBank } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setVisible(window.scrollY > 520);
        frame = 0;
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const returnToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || document.documentElement.dataset.reduceMotion === 'true';
    window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  if (!visible) return null;

  return (
    <button className="civic-back-to-top" type="button" onClick={returnToTop} aria-label="Back to top" title="Back to top">
      <PiggyBank className="civic-back-to-top-pig" size={23} strokeWidth={1.8} aria-hidden="true" />
      <ArrowUp className="civic-back-to-top-arrow" size={13} strokeWidth={2.4} aria-hidden="true" />
    </button>
  );
}
