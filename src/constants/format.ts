/** Indonesian Rupiah, full precision: "Rp 15.000.000". */
export const idr = (n: number): string => `Rp ${Math.round(n).toLocaleString('id-ID')}`;

/** Compact Rupiah for tight spaces: "Rp 15 jt", "Rp 1,2 M". */
export const idrShort = (n: number): string => {
  if (n >= 1e9) return `Rp ${(n / 1e9).toFixed(1).replace('.', ',')} M`;
  if (n >= 1e6) return `Rp ${(n % 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') : (n / 1e6).toFixed(0))} jt`;
  return idr(n);
};

export const pct = (x: number): string => `${(x * 100).toFixed(0)}%`;

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
