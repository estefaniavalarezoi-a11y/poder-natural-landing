import { Check, Gift, LockKeyhole, ShieldCheck } from 'lucide-react';
import BuyButton from './BuyButton';
import { PRICE_NOTE } from '../lib/constants';
import { LOCAL_PRICE } from '../lib/localPrice';

const recap = [
  { text: 'eBook El Poder de lo Natural: 20 recetas y hoja de ruta de 7 días' },
  { text: 'Fórmula base, técnica y conservación' },
  { text: 'Bono: Recetario de 10 Bálsamos Antiarrugas', gift: true },
  { text: 'Bono: Ritual de Piel con plan de 7 días', gift: true },
];

export default function Pricing() {
  return (
    <section id="precio" className="bg-paper py-14 md:py-24 px-5">
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-center text-balance mb-7 md:mb-10">
        Empieza hoy tu primer bálsamo
      </h2>
      <div className="max-w-md mx-auto text-center bg-surface rounded-[28px] px-6 py-8 md:p-10 shadow-[0_24px_60px_-16px_rgba(30,42,32,.28)] border border-line">
        <ul className="text-left flex flex-col gap-3 mb-7">
          {recap.map(({ text, gift }) => {
            const Icon = gift ? Gift : Check;
            return (
              <li key={text} className="flex items-start gap-3 text-ink text-base leading-snug">
                <Icon
                  size={19}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className={`mt-0.5 flex-shrink-0 ${gift ? 'text-accent' : 'text-forest'}`}
                />
                {text}
              </li>
            );
          })}
        </ul>

        <p className="font-serif text-6xl font-bold text-forest-dark">$17&nbsp;USD</p>
        <p className="text-base text-ink-soft mt-1">Un único pago por los 3 eBooks</p>

        <BuyButton className="w-full mt-6 px-6 py-4 text-lg" />

        <p className="flex items-center justify-center gap-2 text-[15px] font-medium text-ink mt-4">
          <LockKeyhole size={16} aria-hidden="true" className="text-forest" />
          Pago seguro, procesado por Hotmart
        </p>
        <p className="text-sm text-ink-soft mt-2">
          Al aprobarse tu pago recibes el acceso por correo, y es de por vida.
        </p>
        <p className="text-sm text-ink-soft mt-2 leading-snug">{LOCAL_PRICE?.note ?? PRICE_NOTE}</p>
      </div>

      <div className="max-w-md mx-auto mt-8 flex items-start gap-4 px-2">
        <ShieldCheck
          size={44}
          strokeWidth={1.6}
          aria-hidden="true"
          className="text-forest flex-shrink-0"
        />
        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">
            7 días de garantía incondicional
          </h3>
          <p className="text-ink-soft text-base leading-snug mt-1">
            Si no es para ti, te devolvemos tu dinero sin preguntas.
          </p>
        </div>
      </div>
    </section>
  );
}
