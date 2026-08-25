import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Footage } from "../components/Footage";
import { C } from "../theme";

// S1 — Hook (0–3.5 s) : footage héro 3D (phone sur piédestal + mascotte),
// punchline nette par-dessus, screen-shake sur « sauf ».
export const S1Hook: React.FC = () => {
  const f = useCurrentFrame();

  // Screen-shake quand "sauf" claque (~frame 40).
  const amp = interpolate(f, [40, 44, 58], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sx = Math.sin(f * 12.3) * 9 * amp;
  const sy = Math.cos(f * 9.7) * 7 * amp;

  // Lente avancée caméra sur toute la scène.
  const cam = interpolate(f, [0, 105], [1.0, 1.04]);

  // Whip-pan de sortie vers le haut (103 → 115), avant l'arrivée de S2.
  const wp = interpolate(f, [103, 115], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${sx.toFixed(1)}px, ${(sy - wp * 1500).toFixed(
          1,
        )}px) scale(${cam.toFixed(3)}) scaleY(${(1 + wp * 0.18).toFixed(3)})`,
        filter: wp > 0 ? `blur(${(wp * 16).toFixed(1)}px)` : undefined,
      }}
    >
      {/* Le site cassé est visible dès la frame 0 — aucun écran muet. */}
      <Footage fromSeconds={0} rate={0.5} zoom={1.1} shiftY={-50} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1330 }}>
        <AnimatedText
          text="Ton site est parfait…"
          start={8}
          style={{
            fontSize: 92,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        />
        <AnimatedText
          text="sauf sur mobile."
          start={34}
          tilt
          style={{
            fontSize: 112,
            fontWeight: 900,
            color: C.deep,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginTop: 14,
          }}
          accent={(w) =>
            w === "mobile."
              ? {
                  color: C.violet,
                  // Surligneur violet 30 % qui se dessine de gauche à droite.
                  backgroundImage:
                    "linear-gradient(rgba(139, 92, 246, 0.3), rgba(139, 92, 246, 0.3))",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0% 82%",
                  backgroundSize: `${interpolate(f, [46, 60], [0, 100], {
                    easing: Easing.out(Easing.cubic),
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }).toFixed(1)}% 42%`,
                }
              : undefined
          }
        />
      </div>
      {/* Légère lueur violette qui monte du bas pendant l'anticipation du whip */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 300,
          background: `linear-gradient(0deg, rgba(139, 92, 246, ${(
            wp * 0.18
          ).toFixed(3)}), rgba(139, 92, 246, 0))`,
        }}
      />
    </AbsoluteFill>
  );
};
