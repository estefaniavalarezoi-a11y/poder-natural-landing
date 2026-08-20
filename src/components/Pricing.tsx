import { PAY_LINK } from '../lib/constants';

export default function Pricing() {
  return (
    <section className="bg-surface-2 py-20 md:py-28 px-6">
      <div className="max-w-md mx-auto text-center bg-surface rounded-[28px] p-10 md:p-12 shadow-[0_24px_60px_-16px_rgba(30,42,32,.28)] border border-line">
        <p className="text-[11px] uppercase tracking-widest font-semibold text-ink-faint mb-1">
          Antes
        </p>
        <p className="font-serif text-xl text-ink-faint line-through">$47,00 USD</p>

        <p className="text-[11px] uppercase tracking-widest font-semibold text-ink-faint mt-5 mb-1">
          Hoy
        </p>
        <p className="font-serif text-6xl font-bold text-forest-dark">$17 USD</p>

        <a
          href={PAY_LINK}
          target="_blank"
          rel="noopener"
          className="inline-block mt-8 bg-gold text-cream text-base font-semibold px-8 py-4 rounded-xl hover:bg-gold-dark transition-colors shadow-[0_10px_30px_-8px_rgba(189,122,30,.5)]"
        >
          👉 Quiero mi acceso ahora · -64% hoy
        </a>
        <p className="text-xs text-ink-faint mt-4">Acceso inmediato y de por vida</p>
      </div>
    </section>
  );
}
