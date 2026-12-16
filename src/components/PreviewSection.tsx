import pageFormula from '../assets/page-formula.webp';
import pageUtensilios from '../assets/page-utensilios.webp';
import pageRecetas from '../assets/page-recetas.webp';

const pages = [
  {
    src: pageFormula,
    title: 'La fórmula base',
    caption: 'Las proporciones de cera, manteca, aceite y esencias para empezar cualquier bálsamo.',
  },
  {
    src: pageUtensilios,
    title: 'Utensilios y medidas caseras',
    caption: 'Lo que necesitas de tu propia cocina, sin equipos profesionales.',
  },
  {
    src: pageRecetas,
    title: 'Recetas paso a paso',
    caption: 'Ingredientes en cucharadas y gotas, y la preparación en pocos pasos.',
  },
];

export default function PreviewSection() {
  return (
    <section id="vistazo" className="bg-paper py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
            Páginas reales del eBook
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance">
            Un vistazo a lo que encontrarás dentro
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed mt-5">
            Así se ve la guía por dentro: 60 páginas en PDF con fotos, medidas y pasos claros.
          </p>
        </div>

        <div className="mt-12 flex md:grid md:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-2">
          {pages.map((p) => (
            <figure key={p.title} className="snap-center shrink-0 w-[78%] sm:w-[60%] md:w-auto">
              <div className="rounded-2xl overflow-hidden border border-line bg-white shadow-[0_20px_40px_-18px_rgba(30,42,32,.35)]">
                <img
                  src={p.src}
                  alt={`Página del eBook: ${p.title}`}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="mt-4">
                <span className="block font-serif text-lg font-semibold text-ink">{p.title}</span>
                <span className="block text-sm text-ink-soft mt-1">{p.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="md:hidden text-center text-xs text-ink-faint mt-3">Desliza para ver más →</p>
      </div>
    </section>
  );
}
