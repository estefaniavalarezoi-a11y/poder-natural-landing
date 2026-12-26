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
          className="relative w-[min(320px,82vw)] short:w-[210px] sm:w-[420px] lg:w-[600px] [transform-style:preserve-3d] transition-transform duration-200 ease-out"
          style={{ transform: RESTING }}
        >
          <div className="absolute inset-x-4 inset-y-6 -z-10 rounded-full bg-accent/20 blur-3xl" />
          <img
            src={cover}
            width={1200}
            height={649}
            fetchPriority="high"
            alt="eBook El Poder de lo Natural más 2 bonos gratis: Recetario de 10 Bálsamos Antiarrugas y Ritual de Piel"
            className="w-full h-auto drop-shadow-[0_12px_14px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>
    </div>
  );
}
