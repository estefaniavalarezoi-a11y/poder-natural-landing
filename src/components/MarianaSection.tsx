import balmCraft from '../assets/balm-craft.jpg';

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
            Guía paso a paso
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-5">
            Sobre la guía
          </h2>
          <p className="text-ink-soft text-base md:text-lg leading-relaxed">
            Detrás de El Poder de lo Natural hay una pasión por la fitoterapia, la
            aromaterapia y la cosmética natural. Esta guía condensa un método claro,
            sin vueltas, para que tú también puedas crear tus propios bálsamos desde casa.
          </p>
        </div>
      </div>
    </section>
  );
}
