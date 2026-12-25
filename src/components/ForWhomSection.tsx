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
    <section className="relative z-10 bg-paper rounded-t-[25px] pt-14 pb-12 md:py-24 px-6">
      <div className="max-w-5xl mx-auto md:grid md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance">
          Esta guía es para ti si…
        </h2>
        <ul className="mt-5 md:mt-0 divide-y divide-line">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-start gap-3.5 py-3.5 md:first:pt-0">
              <Check
                size={20}
                strokeWidth={2.75}
                aria-hidden="true"
                className="mt-1 text-forest flex-shrink-0"
              />
              <span className="text-[17px] leading-snug text-ink">{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
