import { Check } from 'lucide-react';

const reasons = [
  'Quieres saber exactamente qué te estás poniendo en la piel.',
  'Te cansaste de cremas con listas de ingredientes que no entiendes.',
  'Empiezas desde cero y necesitas que te lleven paso a paso.',
  'Buscas un ritual creativo y relajante, hecho con tus propias manos.',
  'Te gustaría regalar algo natural y hecho por ti.',
];

export default function ForWhomSection() {
  return (
    <section className="relative z-10 bg-paper rounded-t-[25px] py-20 md:py-28 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
            ¿Te pasa esto?
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance">
            Esta guía es para ti si…
          </h2>
        </div>

        <ul className="flex flex-col gap-3">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-3 bg-surface border border-line rounded-xl px-5 py-4"
            >
              <span className="mt-0.5 w-6 h-6 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                <Check size={13} strokeWidth={3} className="text-white" />
              </span>
              <span className="text-[15px] font-medium text-ink">{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
