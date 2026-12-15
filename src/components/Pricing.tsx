import { Check } from 'lucide-react';
import { PAY_LINK, PRICE_NOTE } from '../lib/constants';

const recap = [
  'Recetas exactas, listas para usar',
  'Hoja de ruta de 7 días',
  '🎁 Bono: Recetario de 10 Bálsamos Antiarrugas',
  '🎁 Bono: Ritual de Piel con plan de 7 días',
  'Acceso instantáneo (PDF digital)',
  'Garantía incondicional de 7 días',
];

export default function Pricing() {
  return (
    <section id="precio" className="bg-surface-2 py-20 md:py-28 px-6">
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-center text-balance mb-10">
        Empieza hoy tu primer bálsamo
      </h2>
      <div className="max-w-md mx-auto text-center bg-surface rounded-[28px] p-10 md:p-12 shadow-[0_24px_60px_-16px_rgba(30,42,32,.28)] border border-line">
        <ul className="text-left flex flex-col gap-2 mb-7">
          {recap.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-ink-soft text-sm font-medium">
              <span className="w-5 h-5 rounded-full bg-forest-tint flex items-center justify-center flex-shrink-0">
                <Check size={12} strokeWidth={3} className="text-forest-dark" />
              </span>
              {item}
            </li>
          ))}
        </ul>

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
          className="inline-block mt-8 bg-accent text-cream text-[15px] sm:text-base font-semibold px-6 sm:px-8 py-4 whitespace-nowrap rounded-xl hover:bg-accent-dark transition-colors shadow-[0_10px_30px_-8px_rgba(196,85,43,.5)]"
        >
          👉 Quiero el eBook + 2 bonos
        </a>
        <p className="text-xs text-ink-faint mt-4">-64% hoy · Acceso inmediato y de por vida</p>
        <p className="text-[11px] text-ink-faint mt-2">🔒 Pago 100% seguro, procesado por Hotmart</p>
        <p className="text-[11px] text-ink-faint mt-2 leading-snug">{PRICE_NOTE}</p>
      </div>
    </section>
  );
}
