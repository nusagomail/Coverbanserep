/** Rupiah without decimals, e.g. 175000 → "Rp 175.000" (Indonesian grouping in both languages). */
export const rupiah = (n: number): string =>
  `Rp ${Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
