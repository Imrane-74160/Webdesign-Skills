import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { DeviceFrame } from "../components/DeviceFrame";
import { SiteMockup } from "../components/SiteMockup";
import { C } from "../theme";

// Piédestal lumineux façon référence : anneaux arrondis empilés + glow.
const Pedestal: React.FC<{ glow: number }> = ({ glow }) => (
  <div style={{ position: "absolute", left: 540 - 330, top: 962 }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 330 - (200 + i * 65),
          top: i * 26,
          width: (200 + i * 65) * 2,
          height: 150 + i * 30,
          borderRadius: 64 + i * 22,
          border: `2px solid rgba(139, 92, 246, ${0.28 - i * 0.08})`,
          background: `rgba(237, 233, 254, ${0.5 - i * 0.14})`,
          transform: "rotateX(68deg)",
          transformStyle: "preserve-3d",
        }}
      />
    ))}
    <div
      style={{
        position: "absolute",
        left: 330 - 260,
        top: -10,
        width: 520,
        height: 190,
        borderRadius: "50%",
        background: `radial-gradient(ellipse, rgba(139, 92, 246, ${
          0.34 * glow
        }), rgba(139, 92, 246, 0) 70%)`,
        filter: "blur(18px)",
      }}
    />
  </div>
);

// S1 — Hook (0–3.5 s) : phone cassé flottant en 3D sur piédestal + punchline.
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
  const cam = interpolate(f, [0, 105], [1.0, 1.035]);

  // Flottement 3D du téléphone.
  const rotY = Math.sin(f / 26) * 7;
  const rotX = 3 + Math.cos(f / 33) * 3;
  const bob = Math.sin(f / 21) * 9;
  const glow = 0.8 + 0.2 * Math.sin(f / 14);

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
      <Background />
      <Pedestal glow={glow} />
      {/* Le site cassé est visible dès la frame 0 — aucun écran muet. */}
      <div style={{ position: "absolute", left: 540 - 214, top: 150 }}>
        <div style={{ perspective: 1500 }}>
          <div
            style={{
              transform: `translateY(${bob.toFixed(1)}px) rotateY(${rotY.toFixed(
                2,
              )}deg) rotateX(${rotX.toFixed(2)}deg)`,
            }}
          >
            <DeviceFrame kind="phone" screenW={400} screenH={830}>
              <SiteMockup w={400} h={830} mode="broken" />
            </DeviceFrame>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1180 }}>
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
