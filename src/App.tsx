import Navbar from './components/Navbar';
import TiltBook from './components/TiltBook';
import BuyButton from './components/BuyButton';
import StorySection from './components/StorySection';
import BonusSection from './components/BonusSection';
import PreviewSection from './components/PreviewSection';
import ChaptersSection from './components/ChaptersSection';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import ForWhomSection from './components/ForWhomSection';
import StickyCta from './components/StickyCta';
import { LOCAL_PRICE } from './lib/localPrice';
import heroBg from './assets/hero-bg.webp';

function App() {
  return (
    <>
      <main>
        <section id="hero" className="relative min-h-[100svh] overflow-hidden mb-[-25px]">
          <img
            src={heroBg}
            alt=""
            width={1024}
            height={726}
            className="absolute inset-0 w-full h-full object-cover motion-safe:animate-[hero-settle_4s_ease-out_both]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/70 to-ink/45 lg:bg-gradient-to-r lg:from-ink/85 lg:via-ink/60 lg:to-ink/35" />

          <Navbar />

          <div className="relative z-10 min-h-[100svh] max-w-6xl mx-auto px-6 pt-24 pb-16 short:pt-[68px] short:pb-12 lg:py-24 grid lg:grid-cols-2 content-center items-center gap-7 short:gap-3 lg:gap-8">
            <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
              <h1 className="font-serif font-semibold text-[2.25rem] short:text-[1.875rem] sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.1] tracking-tight text-white text-balance">
                Crea tus propios bálsamos naturales en{' '}
                <em className="text-accent-tint">7&nbsp;días</em>, con tus manos.
              </h1>

              <p className="text-white/90 text-base md:text-lg max-w-[440px] mt-4 short:mt-2 short:leading-snug">
                20 recetas paso a paso, con ingredientes simples y medidas caseras. Aunque empieces
                desde cero.
              </p>

              <p className="mt-5 short:mt-2.5 flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2.5 text-white">
                <span className="font-serif text-3xl font-bold">$17&nbsp;USD</span>
                <span className="text-white/85 text-base">pago único por los 3 eBooks</span>
              </p>

              {LOCAL_PRICE && (
                <p className="text-white text-base font-medium mt-1">{LOCAL_PRICE.line}</p>
              )}

              <BuyButton className="mt-4 short:mt-3 w-full max-w-[340px] px-7 py-4 text-lg" />

              <p className="text-white text-[15px] font-medium mt-4">
                Garantía de 7 días · Pago seguro con Hotmart
              </p>
              <p className="text-white/80 text-sm mt-1.5 max-w-[400px]">
                eBooks en PDF: recibes el acceso por correo.
                {!LOCAL_PRICE &&
                  ' Se cobra en tu moneda local y, según tu país, pueden sumarse impuestos.'}
              </p>
            </div>

            <div className="order-1 lg:order-2 flex justify-center">
              <TiltBook />
            </div>
          </div>
        </section>

        <ForWhomSection />
        <PreviewSection />
        <ChaptersSection />
        <StorySection />
        <BonusSection />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}

export default App;
