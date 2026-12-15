export default function Guarantee() {
  return (
    <section className="bg-surface py-20 md:py-28 px-6">
      <div className="max-w-xl mx-auto text-center bg-surface-2 border border-line rounded-[28px] p-10 md:p-14 shadow-[0_10px_30px_-12px_rgba(30,42,32,.15)]">
        <svg viewBox="0 0 100 100" fill="none" className="w-20 h-20 mx-auto mb-6">
          <circle cx="50" cy="50" r="46" fill="#E4EEE6" stroke="#2F6B4A" strokeWidth="2" />
          <circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            stroke="#2F6B4A"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          <path
            d="M35 51l10 10 20-22"
            stroke="#2F6B4A"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>

        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
          Garantía sin riesgo
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink mb-3">
          7 días de garantía incondicional
        </h2>
        <p className="text-ink-soft text-base md:text-lg">
          Si no es para ti, te devolvemos tu dinero sin preguntas.
        </p>
        <p className="italic text-forest-dark text-sm md:text-base mt-5">
          ✨ Tú decides: o te enamoras del contenido… o te devolvemos tu dinero.
        </p>
      </div>
    </section>
  );
}
