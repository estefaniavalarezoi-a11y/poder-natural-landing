# El Poder de lo Natural — Landing Page

Landing page de venta para el eBook **"El Poder de lo Natural"** de Mariana Solís, vendido
por Hotmart con tráfico pagado de Meta Ads.

## Stack

- [React](https://react.dev/) 19 + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) como build tool
- [Tailwind CSS](https://tailwindcss.com/) v3
- [lucide-react](https://lucide.dev/) para íconos

Sin librerías de UI adicionales.

## Estructura

```
src/
  App.tsx                  — Hero + composición de todas las secciones
  main.tsx                 — punto de entrada de React
  index.css                — fuentes, Tailwind y estilos base
  lib/constants.ts         — link de pago de Hotmart y correo de soporte
  components/
    Navbar.tsx              — navbar flotante con menú desplegable
    TiltBook.tsx             — portada del eBook con efecto 3D al mover el cursor
    IncludesSection.tsx      — "Qué incluye" (sección clara/crema)
    FeaturesSection.tsx      — "Lo que aprenderás" (tarjetas con scroll)
    Testimonials.tsx         — testimonios
    MarianaSection.tsx       — sobre la autora
    Guarantee.tsx            — garantía de 7 días
    Pricing.tsx               — precio y CTA principal
    Faq.tsx                   — preguntas frecuentes (acordeón)
    FinalCta.tsx               — cierre
    Footer.tsx
    Mark.tsx                   — ícono/marca reutilizable
  assets/                    — fotos reales del eBook (portada, recetas, autora)
```

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/` lista para desplegar en cualquier hosting estático.

## Configuración

El link de pago de Hotmart y el correo de soporte están centralizados en
`src/lib/constants.ts` — edítalos ahí si cambian.
