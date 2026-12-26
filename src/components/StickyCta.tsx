import { useEffect, useState } from 'react';
import BuyButton from './BuyButton';
import { LOCAL_PRICE } from '../lib/localPrice';

const HIDE_WHEN_VISIBLE = ['hero', 'precio', 'empezar', 'footer'];

export default function StickyCta() {
  const [visibleIds, setVisibleIds] = useState<Set<string>>(() => new Set(['hero']));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleIds((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            if (entry.isIntersecting) next.add(entry.target.id);
            else next.delete(entry.target.id);
          });
          return next;
        });
      },
      { threshold: 0.1 },
    );

    HIDE_WHEN_VISIBLE.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const show = visibleIds.size === 0;

  return (
    <div
      aria-hidden={!show}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-50 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-surface/95 backdrop-blur-md border-t border-line shadow-[0_-8px_24px_-12px_rgba(30,42,32,.25)] transition-transform duration-300 ${
        show ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="leading-tight">
          <span className="font-serif text-xl font-bold text-forest-dark">$17&nbsp;USD</span>
          <span className="block text-[13px] font-semibold text-accent-dark">3 eBooks, 2 son gratis</span>
          <span className="block text-[13px] text-ink-soft">
            {LOCAL_PRICE?.amount ?? '+ impuestos según país'}
          </span>
        </div>
        <BuyButton tabIndex={show ? 0 : -1} className="flex-shrink-0 px-5 py-3.5 text-base" />
      </div>
    </div>
  );
}
