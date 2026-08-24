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
import { GlassCard } from "../components/GlassCard";
import { ElementorMark, FigmaMark } from "../components/Marks";
import { Pop } from "../components/Pop";
import { WipeIn } from "../components/WipeIn";
import { C } from "../theme";
import { clamp01, pop } from "../utils";

// Flèche pointillée qui se dessine entre les deux marques.
const FlowArrow: React.FC<{ start: number; w?: number }> = ({
  start,
  w = 240,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = clamp01(pop(f, start, fps, 15));
  const headO = interpolate(p, [0.85, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <svg width={w} height={90} style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="flowclip">
          <rect x={0} y={0} width={w * p} height={90} />
        </clipPath>
      </defs>
      <path
        d={`M8 60 C ${w * 0.33} 18, ${w * 0.66} 74, ${w - 16} 42`}
        fill="none"
        stroke={C.violet}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray="16 14"
        clipPath="url(#flowclip)"
      />
      <path
        d={`M ${w - 26} 26 L ${w - 2} 42 L ${w - 26} 58 Z`}
        fill={C.violet}
        opacity={headO}
      />
    </svg>
  );
};

// S3 — La solution (8–14 s) : wipe circulaire, titre du skill, flux Figma → Elementor.
export const S3Solution: React.FC = () => {
  const f = useCurrentFrame();

  // Zoom-through de sortie vers la marque Elementor de la card.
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
          transformOrigin: "780px 1020px",
          opacity: 1 - zp,
          filter: zp > 0 ? `blur(${(zp * 8).toFixed(1)}px)` : undefined,
        }}
      >
        <Background />
        <div style={{ position: "absolute", left: 40, right: 40, top: 320 }}>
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
              marginTop: 40,
              letterSpacing: "-0.01em",
            }}
            accent={(w) => (w === "IA" ? { color: C.violet } : undefined)}
          />
        </div>
        <Pop start={72} style={{ position: "absolute", left: 100, top: 840 }}>
          <GlassCard style={{ width: 880, height: 620, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 70,
                right: 70,
                top: 96,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Pop start={84} fromY={30}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 26,
                  }}
                >
                  <FigmaMark size={150} />
                  <div style={{ fontSize: 54, fontWeight: 600, color: C.deep }}>
                    Figma
                  </div>
                </div>
              </Pop>
              <div style={{ marginBottom: 70 }}>
                <FlowArrow start={96} w={240} />
              </div>
              <Pop start={116} fromY={30}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 26,
                  }}
                >
                  <ElementorMark size={150} />
                  <div style={{ fontSize: 54, fontWeight: 600, color: C.deep }}>
                    Elementor
                  </div>
                </div>
              </Pop>
            </div>
            <Pop
              start={130}
              fromY={36}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 66,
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
          </GlassCard>
        </Pop>
      </AbsoluteFill>
    </WipeIn>
  );
};
