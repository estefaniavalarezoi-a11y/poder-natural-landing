import { SUPPORT_EMAIL } from '../lib/constants';

const faqs = [
  {
    q: '¿Necesito experiencia?',
    a: 'No, está diseñado para principiantes. El método te guía paso a paso desde cero, sin necesidad de conocimientos previos.',
  },
  {
    q: '¿Qué necesito?',
    a: 'Ingredientes simples y accesibles que puedes encontrar en cualquier tienda naturista o en línea. El eBook incluye una lista completa.',
  },
  {
    q: '¿Cuándo empiezo?',
    a: 'Inmediatamente después de comprar. Recibes acceso instantáneo para descargar todo el material.',
  },
  {
    q: '¿Es seguro comprar?',
    a: 'Sí. Hotmart es una plataforma internacional reconocida con encriptación avanzada para proteger tus datos.',
  },
  {
    q: '¿Hay garantía?',
    a: 'Sí. Tienes 7 días de garantía incondicional. Si no es para ti, te devolvemos tu dinero sin preguntas.',
  },
  {
    q: '¿Los bálsamos realmente funcionan?',
    a: 'Son preparaciones cosméticas caseras con ingredientes de uso tradicional: hidratan, suavizan y su aroma ayuda a crear un momento de calma. Puedes ajustar cada receta a tu piel. No reemplazan un tratamiento médico; si tienes una condición de salud, consulta a un profesional.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-paper py-20 md:py-28 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
            Antes de decidir
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink">
            Preguntas frecuentes
          </h2>
        </div>

        {faqs.map((item) => (
          <details key={item.q} className="group border-b border-line py-5">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-serif font-semibold text-[17px] text-ink">
              {item.q}
              <span className="relative flex-shrink-0 w-6 h-6 rounded-full border-[1.5px] border-forest transition-transform duration-200 group-open:rotate-180">
                <span className="absolute left-[5px] right-[5px] top-[10px] h-[1.5px] bg-forest" />
                <span className="absolute top-[5px] bottom-[5px] left-[10px] w-[1.5px] bg-forest transition-opacity duration-200 group-open:opacity-0" />
              </span>
            </summary>
            <p className="text-ink-soft text-[15px] leading-relaxed mt-3 max-w-xl">{item.a}</p>
          </details>
        ))}

        <details className="group border-b border-line py-5">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-serif font-semibold text-[17px] text-ink">
            ¿Qué hago si tengo un problema para comprar?
            <span className="relative flex-shrink-0 w-6 h-6 rounded-full border-[1.5px] border-forest transition-transform duration-200 group-open:rotate-180">
              <span className="absolute left-[5px] right-[5px] top-[10px] h-[1.5px] bg-forest" />
              <span className="absolute top-[5px] bottom-[5px] left-[10px] w-[1.5px] bg-forest transition-opacity duration-200 group-open:opacity-0" />
            </span>
          </summary>
          <p className="text-ink-soft text-[15px] leading-relaxed mt-3 max-w-xl">
            Escríbenos a{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-forest-dark underline">
              {SUPPORT_EMAIL}
            </a>{' '}
            y te ayudamos de inmediato para que completes tu compra sin problema.
          </p>
        </details>
      </div>
    </section>
  );
}
