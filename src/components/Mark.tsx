type MarkProps = {
  size?: number;
  color?: string;
};

/** Marca botánica abstracta usada como acento de marca en toda la página. */
export default function Mark({ size = 40, color = '#2F6B4A' }: MarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path
        d="M20 4c6 5 9 10.5 9 15.5C29 26.4 25.1 31 20 31s-9-4.6-9-11.5C11 14.5 14 9 20 4z"
        fill={color}
      />
      <path d="M20 18v18" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
