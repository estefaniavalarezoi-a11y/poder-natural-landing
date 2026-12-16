import balmCraft from '../assets/balm-craft.jpg';

const chapters = [
  { t: 'Fundamentos', d: 'qué es un bálsamo y qué aporta cada ingrediente.' },
  { t: 'Ingredientes', d: 'ceras, aceites, mantecas y esencias; utensilios y medidas caseras.' },
  { t: 'La fórmula', d: 'proporciones base, texturas y cómo fundir, mezclar y verter.' },
  { t: 'Recetario', d: '20 recetas: 7 para masajes y relajación, 7 de hidratación y 6 de cuidado y protección.' },
  { t: 'Conservación', d: 'envases, vida útil y cuándo volver a preparar.' },
  { t: 'Tu rutina', d: 'cómo usar tus bálsamos en tu día a día.' },
];

export default function MarianaSection() {
  return (
    <section className="bg-surface-2 py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-center">
        <div className="rounded-2xl overflow-hidden shadow-[0_10px_30px_-12px_rgba(30,42,32,.2)] aspect-[3/4] max-w-[360px] mx-auto md:mx-0">
          <img
            src={balmCraft}
            alt="Preparación artesanal de un bálsamo natural con romero, caléndula y lavanda"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
            Por dentro
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-5">
            Cómo está organizada la guía
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed mb-6">
            40 páginas en orden, de lo básico a tus primeras recetas, con una hoja de ruta de
            7 días para recorrerla sin perderte:
          </p>
          <ol className="flex flex-col gap-3">
            {chapters.map((c, i) => (
              <li key={c.t} className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-[15px] text-ink-soft leading-snug">
                  <strong className="text-ink">{c.t}:</strong> {c.d}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
