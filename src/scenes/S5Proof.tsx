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
import { Pop } from "../components/Pop";
import { WipeIn } from "../components/WipeIn";
import { C } from "../theme";
import { pop } from "../utils";

const ShieldIcon = () => (
  <svg width={92} height={92} viewBox="0 0 48 48">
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

const ROWS = [
  { label: "Elementor natif", enter: 8 },
  { label: "addon requis", enter: 26 },
  { label: "Rendu vérifié avant livraison", enter: 44 },
  { label: "importable en 1 clic", enter: 62 },
];

// S5 — Les preuves (21–26 s) : compteurs + pills en cascade blur+spring.
export const S5Proof: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Compteur 0 → 100 pour la première ligne.
  const count = Math.min(
    100,
    Math.round(interpolate(pop(f, 16, fps, 16), [0, 1], [0, 100])),
  );

  const zp = interpolate(f, [150, 164], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const figure = (i: number): React.ReactNode => {
    if (i === 0) {
      return <span>{count}&nbsp;%</span>;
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
    <WipeIn cx={190} cy={540} dur={14}>
      <AbsoluteFill
        style={{
          transform: `scale(${(1 + 1.3 * zp).toFixed(3)})`,
          transformOrigin: "540px 900px",
          opacity: 1 - zp,
          filter: zp > 0 ? `blur(${(zp * 8).toFixed(1)}px)` : undefined,
        }}
      >
        <Background />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
          <AnimatedText
            text="Ce que tu obtiens"
            start={4}
            style={{ fontSize: 58, fontWeight: 700, color: C.deep }}
          />
        </div>
        {ROWS.map((row, i) => (
          <Pop
            key={row.label}
            start={row.enter}
            fromY={70}
            style={{ position: "absolute", left: 100, top: 470 + i * 230 }}
          >
            <GlassCard
              style={{
                width: 880,
                height: 200,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 300,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  paddingRight: 42,
                  fontSize: 96,
                  fontWeight: 900,
                  color: C.deep,
                  letterSpacing: "-0.03em",
                  fontVariantNumeric: "tabular-nums",
                  flexShrink: 0,
                }}
              >
                {figure(i)}
              </div>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 600,
                  color: C.deep,
                  lineHeight: 1.15,
                  paddingRight: 40,
                }}
              >
                {row.label}
              </div>
            </GlassCard>
          </Pop>
        ))}
      </AbsoluteFill>
    </WipeIn>
  );
};
