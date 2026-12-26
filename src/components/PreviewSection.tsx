import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import PageZoom from './PageZoom';
import pageRuta from '../assets/page-ruta.webp';
import pageFormula from '../assets/page-formula.webp';
import pageRecetas from '../assets/page-recetas.webp';

const pages = [
  {
    src: pageRecetas,
    title: 'Recetas paso a paso',
    caption: 'Ingredientes en cucharadas y gotas, y la preparación en pocos pasos.',
  },
  {
    src: pageRuta,
    title: 'Tu hoja de ruta de 7 días',
    caption: 'Qué leer y qué preparar cada día, hasta tener tus primeros bálsamos listos.',
  },
  {
    src: pageFormula,
    title: 'La técnica y la fórmula base',
    caption: 'Cómo fundir, mezclar y verter, y las proporciones de cera, manteca, aceite y esencias.',
  },
];

export default function PreviewSection() {
  const [zoomed, setZoomed] = useState<(typeof pages)[number] | null>(null);

  return (
    <section id="vistazo" className="bg-surface py-14 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
            Páginas reales del eBook
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance">
            Mira la guía por dentro
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed mt-3">
            40 páginas en PDF con fotos, medidas y pasos claros.
          </p>
        </div>

        <div className="mt-8 md:mt-12 flex md:grid md:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-2">
          {pages.map((p) => (
            <figure key={p.title} className="snap-center shrink-0 w-[82%] sm:w-[60%] md:w-auto">
              <button
                type="button"
                onClick={() => setZoomed(p)}
                aria-label={`Ampliar página: ${p.title}`}
                className="relative block w-full rounded-2xl overflow-hidden border border-line bg-white shadow-[0_20px_40px_-18px_rgba(30,42,32,.35)]">
                <img
                  src={p.src}
                  alt={`Página del eBook: ${p.title}`}
                  loading="lazy"
                  decoding="async"
                  width={1400}
                  height={1980}
                  className="w-full h-auto"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-forest-dark py-3 text-base font-semibold text-white">
                  <ZoomIn size={18} aria-hidden="true" /> Toca para leerla
                </span>
              </button>
              <figcaption className="mt-4">
                <span className="block font-serif text-lg font-semibold text-ink">{p.title}</span>
                <span className="block text-base text-ink-soft leading-snug mt-1">{p.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="md:hidden text-center text-sm text-ink-faint mt-3">Desliza para ver más páginas →</p>
      </div>
      <PageZoom page={zoomed} onClose={() => setZoomed(null)} />
    </section>
  );
}
