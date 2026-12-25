import { PAY_LINK } from '../lib/constants';

type BuyButtonProps = {
  className?: string;
  tabIndex?: number;
};

/** Botón de compra único: mismo texto y destino en toda la página. */
export default function BuyButton({ className = 'px-7 py-4 text-lg', tabIndex }: BuyButtonProps) {
  return (
    <a
      href={PAY_LINK}
      target="_blank"
      rel="noopener"
      tabIndex={tabIndex}
      className={`inline-block rounded-xl bg-accent text-center font-semibold text-cream whitespace-nowrap shadow-[0_10px_30px_-8px_rgba(196,85,43,.55)] transition-colors duration-200 hover:bg-accent-dark active:bg-accent-dark ${className}`}
    >
      Quiero mis 3 eBooks
    </a>
  );
}
