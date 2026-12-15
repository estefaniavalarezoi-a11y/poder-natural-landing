import { useEffect, useState } from 'react';
import { PAY_LINK } from '../lib/constants';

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
      className={`lg:hidden fixed inset-x-0 bottom-0 z-50 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-surface/95 backdrop-blur-md border-t border-line shadow-[0_-8px_24px_-12px_rgba(30,42,32,.25)] transition-transform duration-300 ${
        show ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="leading-tight">
          <span className="block text-[11px] text-ink-faint line-through">$47 USD</span>
          <span className="font-serif text-xl font-bold text-forest-dark">$17 USD*</span>
          <span className="ml-1.5 text-[10px] font-bold text-accent-dark">-64% HOY</span>
          <span className="block text-[11px] font-bold text-accent">🎁 + 2 bonos gratis</span>
          <span className="block text-[9px] text-ink-faint">*en tu moneda local + impuestos según país</span>
        </div>
        <a
          href={PAY_LINK}
          target="_blank"
          rel="noopener"
          tabIndex={show ? 0 : -1}
          className="flex-shrink-0 bg-accent text-cream text-sm font-semibold px-5 py-3 rounded-xl hover:bg-accent-dark transition-colors"
        >
          Quiero mi acceso
        </a>
      </div>
    </div>
  );
}
