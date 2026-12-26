import bookScene from '../assets/book-scene.webp';
import BuyButton from './BuyButton';
import { LOCAL_PRICE } from '../lib/localPrice';

export default function FinalCta() {
  return (
    <section id="empezar" className="relative py-14 md:py-24 px-6 bg-gradient-to-br from-forest-dark via-forest to-forest-dark overflow-hidden">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="text-center md:text-left">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white text-balance">
            Tu primer bálsamo puede estar listo esta semana
          </h2>
          <p className="text-white/90 text-[17px] md:text-lg mt-4">
            Recibes el eBook y los 2 bonos gratis por correo, con garantía de 7 días.
          </p>

          <div className="flex items-baseline gap-3 justify-center md:justify-start mt-5">
            <span className="font-serif text-3xl font-bold text-white">$17 USD</span>
            <span className="text-white/85 text-base">pago único por los 3 eBooks</span>
          </div>

          {LOCAL_PRICE && <p className="text-white text-base font-medium mt-1">{LOCAL_PRICE.line}</p>}

          <BuyButton className="mt-6 w-full sm:w-auto px-7 py-4 text-lg" />
        </div>

        <div className="hidden md:block rounded-2xl overflow-hidden shadow-[0_30px_60px_-14px_rgba(0,0,0,.45)] aspect-square max-w-md w-full mx-auto">
          <img
            src={bookScene}
            alt="eBook El Poder de lo Natural junto a bálsamos naturales, lavanda y romero"
            loading="lazy"
            decoding="async"
            width={900}
            height={920}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
