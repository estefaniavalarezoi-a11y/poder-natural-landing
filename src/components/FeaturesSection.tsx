import feature1 from '../assets/feature-1.webp';
import feature2 from '../assets/feature-2.webp';
import feature3 from '../assets/feature-3.webp';

const features = [
  {
    title: 'Recetas listas para usar',
    description:
      '20 recetas con medidas en cucharadas y gotas, para que sepas exactamente qué hacer en cada momento.',
    image: feature1,
  },
  {
    title: 'Un método en orden',
    description:
      'Primero los ingredientes y la fórmula base, luego cómo fundir, mezclar y verter. Y después, las recetas.',
    image: feature2,
  },
  {
    title: 'Ingredientes accesibles',
    description:
      'Aceites, mantecas y ceras de tiendas naturistas o en línea. No necesitas balanza.',
    image: feature3,
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-gradient-to-br from-forest-dark via-forest-dark to-forest px-6 py-14 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-white text-3xl md:text-4xl font-semibold text-balance max-w-xl">
          Todo lo que aprenderás dentro de la guía
        </h2>

        <ul className="mt-8 md:mt-12 grid gap-7 md:grid-cols-3 md:gap-8">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="grid grid-cols-[112px_1fr] items-center gap-4 md:block"
            >
              <img
                src={feature.image}
                alt=""
                loading="lazy"
                decoding="async"
                width={1000}
                height={563}
                className="h-[132px] w-full rounded-xl object-cover md:h-auto md:aspect-[4/3] md:rounded-2xl"
              />
              <div className="md:mt-5">
                <h3 className="font-serif text-white text-xl md:text-2xl font-semibold leading-tight">
                  {feature.title}
                </h3>
                <p className="text-white/85 text-base leading-snug md:leading-relaxed mt-1.5">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
