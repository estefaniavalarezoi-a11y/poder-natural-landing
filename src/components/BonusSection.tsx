import { Check, Gift } from 'lucide-react';
import bundle from '../assets/bonus-bundle.webp';
import { PAY_LINK, PRICE_NOTE } from '../lib/constants';

const bonuses = [
  {
    tag: 'Bono 1',
    title: 'Recetario de 10 Bálsamos Antiarrugas',
    items: [
      '10 recetas para piel madura y seca',
      'Cómo formular, aplicar y conservar tus bálsamos',
      'Errores comunes y precauciones de uso',
    ],
  },
  {
    tag: 'Bono 2',
    title: 'Ritual de Piel',
    items: [
      'Cómo reconocer tu tipo de piel',
      'Rutina para piel seca, grasa, mixta, normal y sensible',
      'Plan de autocuidado de 7 días',
    ],
  },
];

export default function BonusSection() {
  return (
    <section id="bonos" className="bg-surface py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent text-white rounded-full font-bold text-xs uppercase tracking-wide mb-5">
            <Gift size={14} /> Incluido gratis
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance max-w-2xl">
            Por la compra del eBook te llevas <span className="text-accent">2 bonos gratis</span>
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-xl mt-5">
            Recibes los 3 libros en PDF, en el mismo correo de acceso. Sin pagar nada extra.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="rounded-[28px] overflow-hidden shadow-[0_30px_60px_-20px_rgba(30,42,32,.35)]">
            <img
              src={bundle}
              alt="eBook El Poder de lo Natural junto a los bonos Recetario de 10 Bálsamos Antiarrugas y Ritual de Piel"
              loading="lazy"
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col gap-5">
            {bonuses.map((b) => (
              <div key={b.title} className="bg-paper border border-line rounded-2xl p-6 md:p-7">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-forest-dark">
                    {b.tag}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-accent bg-accent-tint px-2 py-0.5 rounded-full">
                    Gratis
                  </span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-ink">{b.title}</h3>
                <ul className="mt-4 flex flex-col gap-2">
                  {b.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ink-soft text-sm font-medium">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-forest-tint flex items-center justify-center flex-shrink-0">
                        <Check size={12} strokeWidth={3} className="text-forest-dark" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <a
                href={PAY_LINK}
                target="_blank"
                rel="noopener"
                className="inline-block bg-accent text-white text-base font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-dark transition-colors shadow-[0_10px_30px_-8px_rgba(196,85,43,.5)]"
              >
                Quiero el eBook + 2 bonos
              </a>
              <span className="text-sm text-ink-soft">
                <span className="line-through text-ink-faint">$47</span>{' '}
                <strong className="text-forest-dark font-serif text-lg">$17 USD</strong> todo junto
              </span>
            </div>
            <p className="text-[11px] text-ink-faint">
              {PRICE_NOTE} Los bálsamos no eliminan arrugas profundas ni reemplazan el protector solar. Contenido educativo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
