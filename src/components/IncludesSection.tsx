import { BookOpen, HelpCircle, Check } from 'lucide-react';
import Mark from './Mark';

const checks = [
  'Recetas listas para usar',
  'Fórmula base y proporciones',
  'Hoja de ruta de 7 días',
  'Conservación y vida útil',
];

export default function IncludesSection() {
  return (
    <section id="incluye" className="bg-surface py-20 md:py-32 px-6">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
          Nuestra idea
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink text-balance">
          Por qué existe &ldquo;El Poder de lo Natural&rdquo;
        </h2>
        <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-lg mt-5">
          Porque cuidarte no debería requerir un diccionario. Creamos esta guía para que
          cualquier persona pueda hacer sus propios bálsamos en casa: con ingredientes fáciles
          de conseguir, recetas claras y un método que te acompaña desde el primer día.
        </p>
        <p className="text-ink font-medium text-base md:text-lg mt-4">
          Sin promesas milagrosas. Solo lo natural, hecho por ti.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a
            href="#features"
            className="group flex items-center gap-3 bg-ink hover:bg-forest-dark text-cream rounded-full pl-2 pr-6 py-2 transition-colors duration-300"
          >
            <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center flex-shrink-0">
              <BookOpen size={16} className="text-ink" />
            </span>
            <span className="text-sm uppercase tracking-wide font-medium">Ver el recetario</span>
          </a>

          <a
            href="#faq"
            className="group flex items-center gap-3 bg-surface-2 hover:bg-line text-ink rounded-full pl-2 pr-6 py-2 transition-colors duration-300"
          >
            <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center flex-shrink-0">
              <HelpCircle size={16} className="text-ink" />
            </span>
            <span className="text-sm uppercase tracking-wide font-medium">Preguntas frecuentes</span>
          </a>
        </div>
      </div>

      <div className="flex items-center w-full max-w-6xl mx-auto my-16 md:my-24">
        <span className="w-2 h-2 rounded-full bg-line" />
        <span className="flex-1 h-[2px] bg-line mx-2" />
        <span className="w-2 h-2 rounded-full bg-line" />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-10 md:gap-16 mb-20">
        <div className="flex flex-col items-start gap-4 flex-shrink-0">
          <Mark size={40} />
          <span className="text-xs uppercase tracking-widest font-semibold text-ink leading-relaxed">
            Natural
            <br />
            Artesanal
          </span>
        </div>

        <p className="font-serif text-2xl sm:text-3xl md:text-4xl leading-[1.3] font-normal text-ink">
          Esta no es una guía genérica de internet. Es un método completo, sin relleno:
          20 recetas con medidas caseras, la técnica explicada paso a paso y todo lo que
          necesitas para crear tu primer bálsamo esta misma semana.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {checks.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 bg-surface border border-line rounded-xl px-5 py-4"
            >
              <span className="w-6 h-6 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                <Check size={13} strokeWidth={3} className="text-white" />
              </span>
              <span className="text-sm font-semibold text-ink">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
