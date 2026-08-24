import React from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { ElementorMark } from "../components/Marks";
import { Pop } from "../components/Pop";
import { C, SHADOW } from "../theme";
import { clamp01, pop } from "../utils";

// S6 — CTA (26–30 s) : monogramme, halo pulsant, l'orbe se pose dans le point du i.
export const S6CTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pin = pop(f, 0, fps, 15);
  const scaleIn = interpolate(pin, [0, 1], [1.16, 1]);

  // Trajet de l'orbe locale vers le point du "i" de "bio".
  const q = pop(f, 40, fps, 13);
  const dotVisible = f >= 40;
  const landRing = interpolate(f, [54, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillBounce = 1 + Math.sin(clamp01((f - 54) / 12) * Math.PI) * 0.04;

  const haloScale = 1 + 0.05 * Math.sin(f / 8);

  return (
    <AbsoluteFill style={{ transform: `scale(${scaleIn.toFixed(3)})` }}>
      <Background />

      {/* Halo violet doux qui pulse derrière le monogramme. */}
      <div
        style={{
          position: "absolute",
          left: 540 - 340,
          top: 690 - 340,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(139, 92, 246, 0.22), rgba(139, 92, 246, 0) 68%)`,
          transform: `scale(${haloScale.toFixed(3)})`,
        }}
      />

      <Pop
        start={6}
        fromY={50}
        style={{ position: "absolute", left: 540 - 115, top: 575 }}
      >
        <div
          style={{
            width: 230,
            height: 230,
            borderRadius: 56,
            background: `linear-gradient(165deg, ${C.wash}, ${C.lav2})`,
            border: `2px solid ${C.lav2}`,
            boxShadow: SHADOW.card,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ElementorMark size={128} />
        </div>
      </Pop>

      <div style={{ position: "absolute", left: 40, right: 40, top: 878 }}>
        <AnimatedText
          text="Elementor Intégration"
          start={16}
          style={{
            fontSize: 78,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.03em",
          }}
        />
        <AnimatedText
          text="Disponible maintenant"
          start={26}
          style={{
            fontSize: 58,
            fontWeight: 600,
            color: C.violet,
            marginTop: 26,
          }}
        />
      </div>

      <Pop
        start={34}
        fromY={46}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1155,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            borderRadius: 999,
            background: C.violet,
            color: C.white,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.01em",
            padding: "34px 72px",
            boxShadow: SHADOW.cta,
            transform: `scale(${pillBounce.toFixed(3)})`,
            whiteSpace: "pre",
          }}
        >
          Lien en b
          <span style={{ position: "relative", display: "inline-block" }}>
            ı
            {dotVisible ? (
              <>
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 8,
                    width: 13,
                    height: 13,
                    marginLeft: -6.5,
                    borderRadius: "50%",
                    background: interpolateColors(
                      clamp01(q),
                      [0, 0.7, 1],
                      [C.violet, C.violet, C.white],
                    ),
                    transform: `translate(${((1 - q) * 36).toFixed(1)}px, ${(
                      (1 - q) * -320
                    ).toFixed(1)}px) scale(${(1 + (1 - q) * 3.6).toFixed(2)})`,
                    boxShadow: `0 0 ${(28 * (1 - clamp01(q)) + 4).toFixed(
                      0,
                    )}px rgba(139, 92, 246, ${(0.85 * (1 - clamp01(q))).toFixed(2)})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 14,
                    width: 13,
                    height: 13,
                    marginLeft: -6.5,
                    borderRadius: "50%",
                    border: `3px solid ${C.white}`,
                    opacity: (1 - landRing) * 0.7 * (landRing > 0 ? 1 : 0),
                    transform: `translateY(-6px) scale(${1 + landRing * 3})`,
                  }}
                />
              </>
            ) : null}
          </span>
          o
        </div>
      </Pop>
    </AbsoluteFill>
  );
};
