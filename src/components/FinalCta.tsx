import bookScene from '../assets/book-scene.jpg';
import { PAY_LINK, PRICE_NOTE } from '../lib/constants';

export default function FinalCta() {
  return (
    <section id="empezar" className="relative py-20 md:py-28 px-6 bg-gradient-to-br from-forest-dark via-forest to-forest-dark overflow-hidden">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="text-center md:text-left">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white text-balance">
            Tu primer bálsamo puede estar listo esta semana
          </h2>
          <p className="text-white/80 text-base md:text-lg mt-5">
            Únete a quienes ya dejaron de depender de cremas industriales y empezaron a crear
            con sus propias manos. Recibes el eBook y los 2 bonos gratis al instante, con garantía de 7 días.
          </p>

          <div className="flex items-baseline gap-3 justify-center md:justify-start mt-7">
            <span className="text-white/50 text-base line-through">$47 USD</span>
            <span className="font-serif text-3xl font-bold text-white">$17 USD</span>
          </div>

          <a
            href={PAY_LINK}
            target="_blank"
            rel="noopener"
            className="inline-block mt-7 bg-accent text-cream text-base font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-dark transition-colors"
          >
            👉 Quiero el eBook + 2 bonos
          </a>
          <p className="text-white/50 text-xs mt-4">Garantía de 7 días · Acceso inmediato</p>
          <p className="text-white/40 text-[11px] mt-2">{PRICE_NOTE}</p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-[0_30px_60px_-14px_rgba(0,0,0,.45)] aspect-square max-w-md w-full mx-auto">
          <img
            src={bookScene}
            alt="eBook El Poder de lo Natural junto a bálsamos naturales, lavanda y romero"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
