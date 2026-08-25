import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";

// Fil conducteur : l'orbe violette qui traverse toute la vidéo.
// Keyframes absolues [frame, x, y, scale, opacity] — trajectoire globale.
const KF: Array<[number, number, number, number, number]> = [
  [78, -80, 560, 0.7, 0],
  [92, 170, 600, 1, 0], // masquée sur le footage S1 (il a sa mascotte)
  [106, 240, 1050, 1, 1],
  [116, 62, 1240, 1, 1], // tap pill 1 (marge gauche, jamais sur le texte)
  [134, 74, 1010, 1, 1],
  [154, 62, 1240, 1, 1], // tap pill 2
  [172, 74, 1010, 1, 1],
  [192, 62, 1240, 1, 1], // tap pill 3
  [212, 120, 1310, 1.05, 1],
  [227, 420, 1250, 1.3, 1],
  [238, 540, 1160, 0.55, 1], // impact sous la pile → wipe S3
  // S3–S4 : l'orbe du footage Veo prend le relais — la nôtre reste masquée
  // (elle "devient" le flash à l'impact 238 et renaît pour S5).
  [246, 480, 1220, 0.9, 0],
  [268, 120, 1120, 0.9, 0],
  [310, 150, 1240, 0.9, 0],
  [334, 352, 1062, 0.9, 0],
  [364, 700, 1032, 0.9, 0],
  [382, 880, 1035, 0.9, 0],
  [406, 880, 1048, 0.9, 0],
  [420, 1010, 860, 0.9, 0],
  [446, 760, 470, 0.85, 0],
  [468, 676, 600, 1, 0],
  [486, 676, 880, 1.15, 0],
  [500, 676, 690, 1, 0],
  [522, 929, 640, 1, 0],
  [542, 929, 900, 1.15, 0],
  [558, 929, 700, 1, 0],
  [578, 540, 470, 0.9, 0],
  [604, 300, 430, 0.9, 0],
  [630, 190, 540, 0.95, 1],
  [638, 70, 640, 1, 1], // tuile 1 — marge gauche
  [654, 760, 408, 1, 1], // tuile 2 — bande haute libre
  [670, 1010, 640, 1, 1], // tuile 2 — marge droite
  [686, 540, 868, 1, 1], // croisée centrale entre les 4 tuiles
  [712, 540, 1420, 1, 1], // plonge dans le couloir central
  [736, 540, 1500, 1.2, 1],
  [768, 540, 1150, 1.8, 1],
  [780, 540, 960, 10, 0.9], // zoom-through vers S6
  [786, 540, 960, 22, 0],
  [795, 540, 300, 0.8, 0],
  [801, 540, 330, 0.8, 1],
  [814, 660, 1010, 0.7, 1],
  [820, 690, 1120, 0.55, 0], // handoff au point du "i" (orbe locale S6)
  [900, 690, 1120, 0.55, 0],
];

const F = KF.map((k) => k[0]);
const X = KF.map((k) => k[1]);
const Y = KF.map((k) => k[2]);
const S = KF.map((k) => k[3]);
const O = KF.map((k) => k[4]);

const at = (f: number, values: number[]): number =>
  interpolate(f, F, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const SIZE = 44;

const dot = (
  x: number,
  y: number,
  s: number,
  o: number,
  blur: number,
): React.CSSProperties => ({
  position: "absolute",
  left: x - (SIZE / 2) * s,
  top: y - (SIZE / 2) * s,
  width: SIZE * s,
  height: SIZE * s,
  borderRadius: "50%",
  background: `radial-gradient(circle at 35% 30%, ${C.lav3}, ${C.violet} 62%, #7C3AED 100%)`,
  opacity: o,
  filter: blur > 0 ? `blur(${blur}px)` : undefined,
});

export const Orb: React.FC = () => {
  const frame = useCurrentFrame();
  const pos = (f: number) => ({
    x: at(f, X) + Math.sin(f * 0.21) * 5,
    y: at(f, Y) + Math.cos(f * 0.17) * 5,
    s: at(f, S),
    o: at(f, O),
  });
  const p = pos(frame);
  if (p.o <= 0.001) {
    return null;
  }
  return (
    <>
      {/* Traînée de particules : positions des frames précédentes. */}
      {[3, 2, 1].map((i) => {
        const g = pos(frame - i * 1.8);
        return (
          <div
            key={i}
            style={dot(g.x, g.y, g.s * (1 - i * 0.14), p.o * 0.16, 3)}
          />
        );
      })}
      {/* Halo diffus. */}
      <div
        style={{
          ...dot(p.x, p.y, p.s * 2.6, p.o * 0.28, 18),
          background: C.violet,
        }}
      />
      {/* Coeur de l'orbe. */}
      <div
        style={{
          ...dot(p.x, p.y, p.s, p.o, 0),
          boxShadow:
            "0 0 34px rgba(139, 92, 246, 0.8), 0 0 90px rgba(139, 92, 246, 0.35)",
        }}
      />
    </>
  );
};
