import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Footage } from "../components/Footage";
import { Pop } from "../components/Pop";
import { WipeIn } from "../components/WipeIn";
import { C } from "../theme";

// S3 — La solution (8–14 s) : wipe flash violet, titre cinétique net,
// footage héro (cards de verre qui sortent du téléphone) et badge JSON.
export const S3Solution: React.FC = () => {
  const f = useCurrentFrame();

  // Zoom-through de sortie vers le centre du footage.
  const zp = interpolate(f, [180, 196], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleStyle: React.CSSProperties = {
    fontSize: 124,
    fontWeight: 900,
    color: C.deep,
    letterSpacing: "-0.03em",
    lineHeight: 1.04,
  };

  return (
    <WipeIn cx={540} cy={1160} dur={14}>
      <AbsoluteFill
        style={{
          transform: `scale(${(1 + 1.5 * zp).toFixed(3)})`,
          transformOrigin: "540px 1020px",
          opacity: 1 - zp,
          filter: zp > 0 ? `blur(${(zp * 8).toFixed(1)}px)` : undefined,
        }}
      >
        {/* Segment "explosion de cards en verre" du clip (2.4 → 5.6 s). */}
        <Footage fromSeconds={2.4} rate={0.533} zoom={1.15} shiftY={40} />
        <div style={{ position: "absolute", left: 40, right: 40, top: 250 }}>
          {/* Le titre ne démarre qu'une fois le wipe et son flash terminés. */}
          <AnimatedText
            text="ELEMENTOR"
            mode="letter"
            start={24}
            stagger={1}
            tilt
            style={titleStyle}
          />
          <AnimatedText
            text="INTÉGRATION"
            mode="letter"
            start={33}
            stagger={1}
            tilt
            style={titleStyle}
          />
          <AnimatedText
            text="Pixel-perfect & responsive — par IA"
            start={56}
            style={{
              fontSize: 56,
              fontWeight: 600,
              color: C.deep,
              marginTop: 36,
              letterSpacing: "-0.01em",
            }}
            accent={(w) => (w === "IA" ? { color: C.violet } : undefined)}
          />
        </div>

        <Pop
          start={130}
          fromY={36}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1380,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 999,
              background: `linear-gradient(180deg, ${C.soft}, ${C.violet})`,
              color: C.white,
              fontSize: 54,
              fontWeight: 700,
              padding: "28px 60px",
              boxShadow: `0 22px 55px rgba(139, 92, 246, ${
                0.42 + 0.1 * Math.sin(f / 7)
              })`,
            }}
          >
            JSON prêt à importer
            {/* Shine sweep après l'apparition du badge. */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                width: 220,
                left: interpolate(f, [138, 164], [-260, 720], {
                  easing: Easing.inOut(Easing.quad),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                background:
                  "linear-gradient(105deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)",
              }}
            />
          </div>
        </Pop>
      </AbsoluteFill>
    </WipeIn>
  );
};
