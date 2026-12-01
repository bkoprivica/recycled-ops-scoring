// Original Tesla DG CSS palette values (styles.css), pinned to the same source revision.
// No dependency on the original website or external fonts.
export interface Pal {
  gold: string;
  amber: string;
  cyan: string;
  cosmic: string;
  parchment: string;
}

export const palette: Pal = {
  gold: "oklch(0.8 0.12 82)",
  amber: "oklch(0.72 0.16 55)",
  cyan: "oklch(0.84 0.12 205)",
  cosmic: "oklch(0.32 0.09 262)",
  parchment: "oklch(0.9 0.04 85)",
};

/** Apply alpha to any CSS color via color-mix (canvas accepts it in modern browsers). */
export const a = (c: string, alpha: number) =>
  `color-mix(in oklab, ${c} ${Math.round(alpha * 100)}%, transparent)`;
