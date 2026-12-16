import Navbar from './components/Navbar';
import TiltBook from './components/TiltBook';
import IncludesSection from './components/IncludesSection';
import BonusSection from './components/BonusSection';
import PreviewSection from './components/PreviewSection';
import FeaturesSection from './components/FeaturesSection';
import MarianaSection from './components/MarianaSection';
import Guarantee from './components/Guarantee';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import ForWhomSection from './components/ForWhomSection';
import StickyCta from './components/StickyCta';
import heroBg from './assets/hero-bg.jpg';
import { PAY_LINK, PRICE_NOTE } from './lib/constants';

function App() {
  return (
    <>
      <section id="hero" className="relative min-h-[100svh] lg:h-screen overflow-hidden mb-[-25px]">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover motion-safe:animate-[kenburns_18s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/40 to-ink/50" />

        <Navbar />

        <div className="relative z-10 min-h-[100svh] lg:h-full max-w-6xl mx-auto px-6 pt-28 lg:pt-0 grid lg:grid-cols-2 content-end lg:content-center items-center gap-6 lg:gap-8">
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left pb-12 md:pb-16 lg:pb-0">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-accent-tint mb-4">
              3 eBooks · 20 recetas + 2 bonos gratis
            </p>
            <h1 className="font-serif font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.1] tracking-tight text-white text-balance">
              Crea tus propios bálsamos naturales
              <br />
              en <em className="not-italic text-accent-tint" style={{ fontStyle: 'italic' }}>7 días</em>, con tus manos.
            </h1>

            <p className="text-white/80 text-sm md:text-base font-medium max-w-[420px] mt-6">
              Guía práctica paso a paso para crear tus propios bálsamos en casa, aunque empieces
              desde cero. Ingredientes simples y preparaciones que puedes adaptar a lo que necesitas.
            </p>

            <div className="flex items-baseline gap-2 mt-6 text-white">
              <span className="font-serif text-2xl font-bold">$17 USD</span>
              <span className="text-white/70 text-sm">· un único pago por los 3 eBooks</span>
            </div>

            <div className="mt-6 bg-black/25 backdrop-blur-md rounded-xl flex items-center gap-4 pl-6 pr-1 py-1">
              <span className="hidden sm:block text-white text-sm font-medium">
                El eBook + 2 bonos gratis, en PDF.
              </span>
              <span className="sm:hidden text-white text-sm font-medium">
                eBook + 2 bonos.
              </span>
              <a
                href={PAY_LINK}
                target="_blank"
                rel="noopener"
                className="flex-shrink-0 bg-accent text-cream text-base font-semibold px-6 py-3 rounded-xl hover:bg-accent-dark transition-colors shadow-[0_10px_30px_-8px_rgba(196,85,43,.6)]"
              >
                Quiero mis 3 eBooks
              </a>
            </div>

            <p className="text-white/70 text-xs font-medium mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1">
              <span>✓ Acceso instantáneo</span>
              <span>✓ Garantía de 7 días</span>
              <span>✓ Pago seguro con Hotmart</span>
            </p>
            <p className="text-white/50 text-[11px] mt-2">
              📄 eBook digital en PDF — recibes el acceso por correo, no se envía nada físico.
            </p>
            <p className="text-white/50 text-[11px] mt-1 max-w-[440px]">{PRICE_NOTE}</p>
          </div>

          <div className="flex order-1 lg:order-2 justify-center">
            <TiltBook />
          </div>
        </div>
      </section>

      <IncludesSection />
      <BonusSection />
      <FeaturesSection />
      <PreviewSection />
      <ForWhomSection />
      <MarianaSection />
      <Guarantee />
      <Pricing />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyCta />
    </>
  );
}

export default App;
