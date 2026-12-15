import { useRef } from 'react';
import cover from '../assets/book-3d.webp';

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
          className="relative w-[130px] sm:w-[180px] lg:w-[300px] [transform-style:preserve-3d] transition-transform duration-200 ease-out"
          style={{ transform: RESTING }}
        >
          <div className="absolute -inset-8 -z-10 rounded-full bg-accent/25 blur-2xl" />
          <img
            src={cover}
            alt="El Poder de lo Natural — eBook de bálsamos naturales"
            className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
          />
          <div className="absolute -top-3 -right-3 rotate-6 rounded-2xl bg-accent px-3.5 py-2 text-center leading-tight text-cream shadow-lg">
            <span className="block text-[10px] font-bold line-through opacity-80">$47</span>
            <span className="block text-lg font-serif font-bold">$17</span>
            <span className="block text-[9px] font-bold uppercase tracking-wide">+2 bonos</span>
          </div>
        </div>
      </div>
      <p className="hidden lg:block mt-4 text-center text-xs italic text-white/70">
        ✨ Mueve el cursor sobre el libro
      </p>
    </div>
  );
}
