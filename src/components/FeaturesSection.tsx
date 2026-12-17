import { useEffect, useRef, useState } from 'react';
import Mark from './Mark';
import feature1 from '../assets/feature-1.webp';
import feature2 from '../assets/feature-2.webp';
import feature3 from '../assets/feature-3.webp';
import { PAY_LINK } from '../lib/constants';

const features = [
  {
    title: 'Recetas listas para usar',
    description:
      '20 recetas con sus ingredientes en medidas caseras (cucharadas y gotas) y la preparación paso a paso, para que sepas exactamente qué hacer en cada momento.',
    image: feature1,
  },
  {
    title: 'Un método en orden, paso a paso',
    description:
      'No te quedarás mirando la pantalla sin saber por dónde empezar. La guía va en orden: ingredientes, fórmula base, cómo fundir, mezclar y verter, y luego las recetas.',
    image: feature2,
  },
  {
    title: 'Ingredientes accesibles, sin complicarte',
    description:
      'Aceites, mantecas y ceras que encuentras en tiendas naturistas o en línea, medidas caseras por si no tienes balanza y un test sencillo para comprobar la pureza de tus aceites esenciales.',
    image: feature3,
  },
];

export default function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState<boolean[]>(() => features.map(() => false));
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = cardRefs.current.indexOf(entry.target as HTMLDivElement);
          if (idx === -1) return;
          setRevealed((prev) => {
            if (prev[idx]) return prev;
            const next = [...prev];
            next[idx] = true;
            return next;
          });
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = cardRefs.current.indexOf(entry.target as HTMLDivElement);
          if (idx !== -1) setActiveIndex(idx);
        });
      },
      { threshold: 0.6 },
    );

    cardRefs.current.forEach((el) => {
      if (!el) return;
      revealObserver.observe(el);
      activeObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  const scrollToCard = (index: number) => {
    cardRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="features"
      className="relative px-5 md:px-10 lg:px-16 py-20 md:py-40 lg:py-48 overflow-hidden"
    >
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-forest-dark via-forest to-forest-dark" />

      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] xl:grid-cols-[460px_1fr] gap-24 xl:gap-48">
        <div className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-between lg:py-32">
          <h2 className="font-serif text-white text-2xl sm:text-3xl lg:text-[46px] leading-[1.2] font-normal text-balance">
            Todo lo que aprenderás dentro de la guía
          </h2>

          <div className="hidden lg:flex flex-col gap-2">
            {features.map((feature, i) => (
              <button
                key={feature.title}
                onClick={() => scrollToCard(i)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-300 ${
                  activeIndex === i ? 'bg-black/20 text-white' : 'bg-black/20 text-white/40'
                }`}
              >
                {feature.title}
              </button>
            ))}
          </div>

          <div className="hidden lg:block">
            <p className="text-white text-sm font-medium mb-4">
              Sin ruido. Sin sistemas complicados. Solo tu método, paso a paso.
            </p>
            <a
              href={PAY_LINK}
              target="_blank"
              rel="noopener"
              className="inline-block bg-accent text-cream text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-accent-dark transition-colors"
            >
              Quiero mis 3 eBooks
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`bg-black/20 backdrop-blur-sm rounded-3xl p-6 md:p-10 transition-all duration-700 ease-out ${
                revealed[i] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
              }`}
            >
              <Mark size={40} color="rgba(255,255,255,0.8)" />
              <h3 className="text-white text-xl md:text-2xl font-medium mt-6 mb-5">
                {feature.title}
              </h3>
              <div className="aspect-video rounded-2xl overflow-hidden bg-black/30">
                <img
                  src={feature.image}
                  alt={feature.title}
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={900}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-white/60 font-medium text-sm md:text-base leading-relaxed mt-5">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
