import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Footage } from "../components/Footage";
import { C } from "../theme";
import { pop } from "../utils";

// S4 — La démo (14–21 s) : footage héro (3 devices réparés, coches vertes),
// kicker + verdict typographique nets par-dessus.
export const S4Demo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pin = pop(f, 0, fps, 15);
  const scaleIn = interpolate(pin, [0, 1], [1.12, 1]);

  // Whip-pan de sortie vers la gauche, synchronisé avec l'arrivée de S5.
  const wp = interpolate(f, [210, 226], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${(-wp * 1400).toFixed(1)}px) scale(${scaleIn.toFixed(
          3,
        )}) scaleX(${(1 + wp * 0.15).toFixed(3)})`,
        filter: wp > 0 ? `blur(${(wp * 16).toFixed(1)}px)` : undefined,
      }}
    >
      {/* Segment "3 écrans corrigés" du clip (5.15 → 7.9 s), slow-motion. */}
      <Footage fromSeconds={5.15} rate={0.36} zoom={1.1} />
      <div style={{ position: "absolute", left: 70, right: 240, top: 270 }}>
        <AnimatedText
          text="Une seule page. Trois écrans."
          start={8}
          style={{
            fontSize: 54,
            fontWeight: 700,
            color: C.deep,
            justifyContent: "flex-start",
          }}
        />
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 1400 }}>
        <AnimatedText
          text="Desktop intact."
          start={162}
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.02em",
          }}
        />
        <AnimatedText
          text="Mobile & tablette corrigés."
          start={176}
          tilt
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.02em",
            marginTop: 10,
          }}
          accent={(w) => (w === "corrigés." ? { color: C.violet } : undefined)}
        />
      </div>
    </AbsoluteFill>
  );
};
