import { spring } from "remotion";

// Spring d'apparition standard de la vidéo (damping 12–15 partout).
export const pop = (
  frame: number,
  start: number,
  fps: number,
  damping = 13,
): number => spring({ frame: frame - start, fps, config: { damping } });

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const lerp = (a: number, b: number, t: number): number =>
  a + (b - a) * t;

// Blur de sortie 8px → 0 piloté par un progress de spring.
export const outBlur = (p: number, max = 8): string =>
  `blur(${(max * (1 - clamp01(p))).toFixed(2)}px)`;
