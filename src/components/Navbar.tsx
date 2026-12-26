import { useState } from 'react';

const EASE = 'cubic-bezier(0.77,0,0.175,1)';

const links = [
  { label: 'Páginas del eBook', href: '#vistazo' },
  { label: 'Contenido', href: '#features' },
  { label: 'Precio y garantía', href: '#precio' },
  { label: 'Preguntas frecuentes', href: '#faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute top-6 short:top-2 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white rounded-full shadow-lg pl-5 pr-1.5 py-0.5 flex items-center gap-4">
        <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-ink whitespace-nowrap">
          Poder Natural
        </span>

        <button
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          className="relative w-11 h-11 flex flex-col items-center justify-center gap-1.5"
        >
          <span
            className="block w-5 h-0.5 bg-ink transition-transform duration-300"
            style={{
              transitionTimingFunction: EASE,
              transform: isOpen ? 'rotate(45deg) translateY(4px)' : 'rotate(0deg) translateY(0px)',
            }}
          />
          <span
            className="block w-5 h-0.5 bg-ink transition-transform duration-300"
            style={{
              transitionTimingFunction: EASE,
              transform: isOpen ? 'rotate(-45deg) translateY(-4px)' : 'rotate(0deg) translateY(0px)',
            }}
          />
        </button>
      </div>

      <div
        className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 w-56 bg-white rounded-2xl shadow-lg overflow-hidden transition-[opacity,transform,visibility] duration-300 origin-top ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 animate-fade-in-down'
            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
        }`}
      >
        <nav className="flex flex-col p-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-medium text-ink/80 hover:bg-ink/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
