import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { Swoosh } from "../components/Swoosh";
import { C } from "../theme";
import { clamp01 } from "../utils";

const PILLS = ["4 h dans Elementor", "Breakpoints à la main", "Rendu jamais fidèle"];
const ENTERS = [12, 52, 92];

// S2 — Le problème (3.5–8 s) : cascade de pills en flip 3D façon référence,
// entrée en whip-pan depuis le bas avec traînée violette.
export const S2Problem: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Whip-in : la scène monte depuis le bas avec étirement + blur,
  // décalée de quelques frames pour laisser S1 s'échapper d'abord.
  const win = spring({ frame: f - 5, fps, config: { damping: 15 } });
  const inY = (1 - win) * 1500;
  const inBlur = (1 - clamp01(win)) * 14;

  // Anticipation de l'impact de l'orbe : léger zoom + blur en toute fin.
  const out = interpolate(f, [124, 135], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${(inY - 0).toFixed(1)}px) scaleY(${(
          1 +
          (1 - win) * 0.15
        ).toFixed(3)}) scale(${(1 + out * 0.08).toFixed(3)})`,
        filter:
          inBlur > 0.2 || out > 0
            ? `blur(${(inBlur + out * 6).toFixed(1)}px)`
            : undefined,
      }}
    >
      <Background />
      <div style={{ position: "absolute", left: 0, right: 0, top: 350 }}>
        <AnimatedText
          text="Le vrai coût d'une intégration :"
          start={6}
          style={{ fontSize: 58, fontWeight: 700, color: C.deep }}
          accent={(w) =>
            w === "coût" ? { color: C.violet } : undefined
          }
        />
      </div>

      {/* Pile de pills en perspective : chaque nouvelle pill flippe depuis
          le haut, les précédentes basculent en arrière. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          perspective: 1300,
        }}
      >
        {PILLS.map((label, i) => {
          const enter = spring({
            frame: f - ENTERS[i],
            fps,
            config: { damping: 12 },
          });
          if (f < ENTERS[i] - 2) {
            return null;
          }
          // Combien de pills sont arrivées après celle-ci.
          const later = PILLS.reduce(
            (acc, _, j) =>
              j > i
                ? acc +
                  clamp01(
                    spring({ frame: f - ENTERS[j], fps, config: { damping: 13 } }),
                  )
                : acc,
            0,
          );
          const y = 900 - later * 148;
          const rot = -80 * (1 - enter) - later * 16;
          // Les pills reculées restent lisibles (≥ 85 % de luminosité).
          const bright = 1 - later * 0.075;
          const scale = 1 - later * 0.06;
          return (
            <div
              key={label}
              style={{
                position: "absolute",
                left: 110,
                top: y,
                width: 860,
                height: 170,
                borderRadius: 34,
                background: `linear-gradient(180deg, ${C.soft}, ${C.violet})`,
                boxShadow: `0 30px 70px rgba(109, 40, 217, ${0.28 * bright})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 62,
                fontWeight: 800,
                letterSpacing: "-0.01em",
                color: C.white,
                opacity: clamp01(enter * 2.5),
                transform: `scale(${scale.toFixed(3)}) rotateX(${rot.toFixed(
                  1,
                )}deg)`,
                transformOrigin: "50% -45%",
                filter: `brightness(${bright.toFixed(3)}) blur(${(
                  (1 - clamp01(enter)) * 4
                ).toFixed(1)}px)`,
              }}
            >
              {label}
            </div>
          );
        })}
      </div>

      <Swoosh
        start={0}
        dur={20}
        d="M 900 1990 C 760 1440, 300 1240, 170 760"
        strokeWidth={16}
      />
    </AbsoluteFill>
  );
};
