import { useRef } from 'react';
import cover from '../assets/bundle-3d.webp';

const RESTING = 'rotateX(0deg) rotateY(0deg)';

export default function TiltBook() {
  const tiltRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateX(${-py * 12}deg) rotateY(${px * 16}deg)`;
  };

  const handleMouseLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = RESTING;
  };

  return (
    <div>
      <div
        className="[perspective:1400px] flex justify-center"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={tiltRef}
          className="relative w-[300px] sm:w-[380px] lg:w-[540px] [transform-style:preserve-3d] transition-transform duration-200 ease-out"
          style={{ transform: RESTING }}
        >
          <div className="absolute inset-x-4 inset-y-6 -z-10 rounded-full bg-accent/20 blur-3xl" />
          <img
            src={cover}
            alt="eBook El Poder de lo Natural más 2 bonos gratis: Recetario de 10 Bálsamos Antiarrugas y Ritual de Piel"
            className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
          />
          <div className="absolute -bottom-2 right-[8%] rotate-6 rounded-2xl bg-accent px-3.5 py-2 text-center leading-tight text-cream shadow-lg">
            <span className="block text-lg font-serif font-bold">$17</span>
            <span className="block text-[9px] font-bold uppercase tracking-wide">3 eBooks</span>
          </div>
        </div>
      </div>
      <p className="hidden lg:block mt-4 text-center text-xs italic text-white/70">
        ✨ Mueve el cursor sobre los libros
      </p>
    </div>
  );
}
