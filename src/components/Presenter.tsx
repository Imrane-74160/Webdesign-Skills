import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { clamp01, lerp } from "../utils";
import { VO_LEVELS } from "../voLevels";

// Présentateur IA de la marque : l'orbe devient un personnage dans une bulle
// façon commentateur, bouche synchronisée sur la voix off (VO_LEVELS),
// clignements déterministes, casque micro, flottement continu.
// La bulle se déplace de scène en scène pour rester dans l'espace négatif.

const ANCHORS: Array<{ from: number; x: number; y: number }> = [
  { from: 0, x: 168, y: 262 }, // S1 — haut gauche, hors du phone du footage
  { from: 105, x: 898, y: 1478 }, // S2 — bas droite sous la pile
  { from: 240, x: 168, y: 1548 }, // S3 — bas gauche
  { from: 420, x: 912, y: 252 }, // S4 — haut droite, à côté du kicker
  { from: 630, x: 162, y: 1478 }, // S5 — bas gauche sous la grille
  { from: 780, x: 162, y: 1478 }, // S6 — inchangé pendant le flood
];

const R = 102; // rayon de la bulle

export const Presenter: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Position : spring d'ancre en ancre.
  let x = ANCHORS[0].x;
  let y = ANCHORS[0].y;
  for (let i = 1; i < ANCHORS.length; i++) {
    const p = spring({ frame: f - ANCHORS[i].from, fps, config: { damping: 14 } });
    x = lerp(x, ANCHORS[i].x, p);
    y = lerp(y, ANCHORS[i].y, p);
  }

  // Entrée avec la scène 1.
  const enter = spring({ frame: f - 6, fps, config: { damping: 12 } });

  // Niveau de voix courant (léger lookahead pour l'attaque des syllabes).
  const level = VO_LEVELS[Math.min(VO_LEVELS.length - 1, f + 1)] ?? 0;

  // Flottement + micro-rotation de tête.
  const bob = Math.sin(f / 19) * 5;
  const tilt = Math.sin(f / 33) * 3 + level * 2;

  // Clignement toutes les ~3,9 s (6 frames), jamais pendant une forte syllabe.
  const bl = (f + 40) % 117;
  const blink = bl < 6 ? Math.sin((bl / 6) * Math.PI) : 0;
  const eyeH = 22 * (1 - 0.88 * blink);

  // Bouche : hauteur pilotée par la voix, largeur en légère opposition.
  const mouthH = 4 + level * 26;
  const mouthW = 34 - level * 8;

  return (
    <div
      style={{
        position: "absolute",
        left: x - R,
        top: y - R + bob,
        width: R * 2,
        height: R * 2,
        opacity: clamp01(enter * 1.4),
        transform: `scale(${(0.6 + 0.4 * enter).toFixed(3)})`,
      }}
    >
      {/* Halo quand il parle. */}
      <div
        style={{
          position: "absolute",
          inset: -18,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(139, 92, 246, ${(
            0.28 * level
          ).toFixed(3)}), rgba(139, 92, 246, 0) 70%)`,
        }}
      />
      {/* Bulle. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.92)",
          border: `2.5px solid ${C.lav2}`,
          boxShadow: "0 24px 60px rgba(76, 29, 149, 0.22)",
          overflow: "hidden",
        }}
      >
        {/* Personnage : orbe avec visage, casque micro. */}
        <div
          style={{
            position: "absolute",
            left: R - 74,
            top: R - 68,
            width: 148,
            height: 148,
            transform: `rotate(${tilt.toFixed(2)}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: `radial-gradient(circle at 35% 28%, ${C.lav3}, ${C.violet} 62%, #7C3AED 100%)`,
              boxShadow: "0 10px 30px rgba(109, 40, 217, 0.45)",
            }}
          />
          {/* Yeux. */}
          {[44, 104].map((ex) => (
            <div
              key={ex}
              style={{
                position: "absolute",
                left: ex - 9,
                top: 52 - eyeH / 2,
                width: 18,
                height: eyeH,
                borderRadius: 9,
                background: C.ink,
              }}
            />
          ))}
          {/* Reflets des yeux. */}
          {blink < 0.5 ? (
            <>
              {[44, 104].map((ex) => (
                <div
                  key={ex}
                  style={{
                    position: "absolute",
                    left: ex - 5,
                    top: 46,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: C.white,
                    opacity: 0.9,
                  }}
                />
              ))}
            </>
          ) : null}
          {/* Bouche synchronisée sur la voix. */}
          <div
            style={{
              position: "absolute",
              left: 74 - mouthW / 2,
              top: 92,
              width: mouthW,
              height: mouthH,
              borderRadius: mouthH / 2,
              background: C.ink,
            }}
          />
          {/* Casque : arceau + micro. */}
          <svg
            width={148}
            height={148}
            viewBox="0 0 148 148"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <path
              d="M 18 62 A 58 58 0 0 1 130 62"
              fill="none"
              stroke={C.ink}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <circle cx={18} cy={66} r={10} fill={C.ink} />
            <circle cx={130} cy={66} r={10} fill={C.ink} />
            <path
              d="M 130 74 Q 130 104 104 110"
              fill="none"
              stroke={C.ink}
              strokeWidth={5}
              strokeLinecap="round"
            />
            <circle
              cx={100}
              cy={111}
              r={6.5}
              fill={C.violet}
              stroke={C.ink}
              strokeWidth={3}
            />
          </svg>
        </div>
      </div>
      {/* Anneau externe qui pulse avec la voix. */}
      <div
        style={{
          position: "absolute",
          inset: -6,
          borderRadius: "50%",
          border: `3px solid rgba(139, 92, 246, ${(0.5 * level).toFixed(3)})`,
          transform: `scale(${(1 + level * 0.05).toFixed(3)})`,
        }}
      />
    </div>
  );
};
