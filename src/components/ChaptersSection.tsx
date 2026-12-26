import balmCraft from '../assets/balm-craft.webp';

const chapters = [
  { t: 'Fundamentos', d: 'qué es un bálsamo y qué aporta cada ingrediente.' },
  {
    t: 'Ingredientes',
    d: 'ceras, aceites, mantecas y esencias de tiendas naturistas o en línea. Se miden en cucharadas y gotas, sin balanza.',
  },
  { t: 'La fórmula', d: 'proporciones base, texturas y cómo fundir, mezclar y verter.' },
  {
    t: 'Recetario',
    d: '20 recetas listas para usar: 7 para masajes y relajación, 7 de hidratación y 6 de cuidado y protección.',
  },
  { t: 'Conservación', d: 'envases, vida útil y cuándo volver a preparar.' },
  { t: 'Tu rutina', d: 'cómo usar tus bálsamos en tu día a día.' },
];

export default function ChaptersSection() {
  return (
    <section
      id="features"
      className="bg-gradient-to-br from-forest-dark via-forest-dark to-forest py-14 md:py-24 px-6"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-7 md:gap-16 items-center">
        <div className="rounded-2xl overflow-hidden aspect-[3/2] md:aspect-[3/4] w-full md:max-w-[360px]">
          <img
            src={balmCraft}
            alt="Preparación artesanal de un bálsamo natural con romero, caléndula y lavanda"
            loading="lazy"
            decoding="async"
            width={900}
            height={1200}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white text-balance mb-3">
            Lo que aprenderás, paso a paso
          </h2>
          <p className="text-white/85 text-base md:text-lg leading-relaxed mb-6">
            40 páginas en orden y una hoja de ruta de 7 días para no perderte.
          </p>
          <ol className="flex flex-col gap-3.5">
            {chapters.map((c, i) => (
              <li key={c.t} className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-cream text-forest-dark text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-base text-white/85 leading-snug pt-0.5">
                  <strong className="text-white">{c.t}:</strong> {c.d}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
