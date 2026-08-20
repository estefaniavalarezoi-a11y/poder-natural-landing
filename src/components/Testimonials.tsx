const testimonials = [
  {
    initial: 'M',
    name: 'María G.',
    quote: 'Mi piel se siente más suave y ya no gasto en cremas que no me funcionan.',
  },
  {
    initial: 'D',
    name: 'Daniela R.',
    quote: 'Pensé que era difícil, pero el paso a paso es súper claro. Me encantó.',
  },
  {
    initial: 'C',
    name: 'Carla M.',
    quote: 'Ahora tengo un producto hecho por mí… y se siente completamente diferente.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-surface py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-tint rounded-full text-gold-dark font-semibold text-xs uppercase tracking-wide mb-5">
          Voces reales
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance">
          Lo que están viviendo quienes ya empezaron
        </h2>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-surface-2 rounded-2xl p-7 shadow-[0_10px_30px_-12px_rgba(30,42,32,.15)]"
          >
            <div className="text-gold text-base tracking-widest mb-4">★★★★★</div>
            <p className="text-ink text-[15px] leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-forest text-cream flex items-center justify-center font-serif font-bold text-sm flex-shrink-0">
                {t.initial}
              </span>
              <span className="font-semibold text-sm text-ink">{t.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
