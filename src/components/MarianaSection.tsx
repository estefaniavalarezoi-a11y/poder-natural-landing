import mariana from '../assets/mariana.jpg';

export default function MarianaSection() {
  return (
    <section className="bg-surface-2 py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-center">
        <div className="rounded-2xl overflow-hidden shadow-[0_10px_30px_-12px_rgba(30,42,32,.2)] aspect-[3/4] max-w-[360px] mx-auto md:mx-0">
          <img
            src={mariana}
            alt="Mariana Solís, creadora de El Poder de lo Natural"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-forest-tint rounded-full text-forest-dark font-semibold text-xs uppercase tracking-wide mb-5">
            15 años de experiencia
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-5">
            Sobre Mariana
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed">
            Mariana Solís lleva más de 15 años estudiando fitoterapia, aromaterapia y
            cosmética natural. Esta guía condensa lo que le hubiera gustado tener cuando
            preparó su primer bálsamo: un método claro, sin vueltas, para que tú también
            puedas crear el tuyo desde casa.
          </p>
        </div>
      </div>
    </section>
  );
}
