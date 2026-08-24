import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { MiniCube } from "../components/MiniCube";
import { Swoosh } from "../components/Swoosh";
import { C, SHADOW } from "../theme";
import { clamp01, outBlur, pop } from "../utils";

const ShieldIcon = () => (
  <svg width={110} height={110} viewBox="0 0 48 48">
    <path
      d="M24 4 L40 10 V22 C40 33, 33 40, 24 44 C15 40, 8 33, 8 22 V10 Z"
      fill="none"
      stroke={C.violet}
      strokeWidth={3.6}
      strokeLinejoin="round"
    />
    <polyline
      points="16,24 22,30 33,17"
      fill="none"
      stroke={C.violet}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type Tile = {
  label: string;
  enter: number;
  x: number;
  y: number;
  cube?: boolean;
};

const TILES: Tile[] = [
  { label: "Elementor natif", enter: 8, x: 100, y: 430, cube: true },
  { label: "addon requis", enter: 22, x: 560, y: 430 },
  { label: "Rendu vérifié avant livraison", enter: 36, x: 100, y: 890 },
  { label: "importable en 1 clic", enter: 50, x: 560, y: 890, cube: true },
];

// S5 — Les preuves (21–26 s) : grille de tuiles app-icon façon référence,
// entrée en whip-pan horizontal, compteur animé, cubes 3D en accent.
export const S5Proof: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Whip-in depuis la droite, calé sur la sortie de S4 (même easing → un
  // seul mouvement de caméra).
  const win = interpolate(f, [0, 16], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inX = (1 - win) * 1400;
  const inBlur = (1 - clamp01(win)) * 14;

  // Compteur 0 → 100 de la première tuile.
  const count = Math.min(
    100,
    Math.round(interpolate(pop(f, 18, fps, 16), [0, 1], [0, 100])),
  );

  // Zoom-through de sortie (l'orbe emporte la scène dans le flood violet).
  const zp = interpolate(f, [150, 164], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const figure = (i: number): React.ReactNode => {
    if (i === 0) {
      return (
        <span style={{ fontVariantNumeric: "tabular-nums" }}>{count}&nbsp;%</span>
      );
    }
    if (i === 1) {
      return <span>0</span>;
    }
    if (i === 2) {
      return <ShieldIcon />;
    }
    return <span style={{ color: C.violet }}>JSON</span>;
  };

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${inX.toFixed(1)}px) scaleX(${(
          1 +
          (1 - win) * 0.12
        ).toFixed(3)}) scale(${(1 + 1.3 * zp).toFixed(3)})`,
        transformOrigin: "540px 900px",
        opacity: 1 - zp,
        filter:
          inBlur > 0.2 || zp > 0
            ? `blur(${(inBlur + zp * 8).toFixed(1)}px)`
            : undefined,
      }}
    >
      <Background />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
        <AnimatedText
          text="Ce que tu obtiens"
          start={4}
          style={{ fontSize: 58, fontWeight: 700, color: C.deep }}
          accent={(w) => (w === "obtiens" ? { color: C.violet } : undefined)}
        />
      </div>

      {TILES.map((tile, i) => {
        const p = pop(f, tile.enter, fps, 12);
        const rot = (i % 2 === 0 ? -1 : 1) * 5 * (1 - p);
        return (
          <div
            key={tile.label}
            style={{
              position: "absolute",
              left: tile.x,
              top: tile.y,
              width: 420,
              height: 420,
              borderRadius: 64,
              background: "rgba(255, 255, 255, 0.82)",
              border: `2px solid ${C.lav2}`,
              boxShadow: SHADOW.card,
              opacity: clamp01(p * 1.5),
              transform: `scale(${(0.7 + 0.3 * p).toFixed(3)}) rotate(${rot.toFixed(
                2,
              )}deg)`,
              filter: outBlur(p),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              padding: "0 36px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                height: 150,
                display: "flex",
                alignItems: "center",
                fontSize: 118,
                fontWeight: 900,
                color: C.deep,
                letterSpacing: "-0.03em",
              }}
            >
              {figure(i)}
            </div>
            <div
              style={{
                fontSize: 54,
                fontWeight: 600,
                color: C.deep,
                lineHeight: 1.15,
              }}
            >
              {tile.label}
            </div>
            {tile.cube ? (
              <MiniCube
                size={86}
                style={{
                  position: "absolute",
                  right: -18,
                  bottom: -14,
                  transform: `rotate(${(8 * (1 - p)).toFixed(1)}deg)`,
                }}
              />
            ) : null}
          </div>
        );
      })}

      <Swoosh
        start={0}
        dur={20}
        d="M 1160 500 C 700 620, 420 980, 90 900"
        strokeWidth={16}
      />
    </AbsoluteFill>
  );
};
