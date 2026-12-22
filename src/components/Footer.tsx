import { FACEBOOK_URL, SUPPORT_EMAIL } from '../lib/constants';

export default function Footer() {
  return (
    <footer id="footer" className="bg-forest-dark text-white/60 text-center py-10 px-6 text-sm">
      <p className="font-serif text-white text-base mb-2">El Poder de lo Natural</p>
      <p>El Poder de lo Natural · BlueWave · Producto digital vendido y procesado por Hotmart</p>

      <div className="max-w-2xl mx-auto mt-6 grid gap-4 sm:grid-cols-3 text-left text-xs leading-relaxed">
        <div>
          <p className="text-white font-semibold mb-1">Soporte</p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="underline break-all">
            {SUPPORT_EMAIL}
          </a>
        </div>
        <div>
          <p className="text-white font-semibold mb-1">Política de reembolso</p>
          <p>
            Tienes 7 días desde tu compra para pedir el reembolso completo, sin preguntas. Se
            solicita desde tu cuenta de Hotmart o escribiéndonos a soporte.
          </p>
        </div>
        <div>
          <p className="text-white font-semibold mb-1">Privacidad</p>
          <p>
            Los pagos y tus datos de compra los procesa Hotmart. Esta página usa el píxel de Meta
            para medir el rendimiento de los anuncios.
          </p>
        </div>
      </div>

      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Síguenos en Facebook"
        className="inline-flex items-center justify-center w-10 h-10 mt-8 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
        </svg>
      </a>
    </footer>
  );
}
