import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { WipeIn } from "../components/WipeIn";
import { C, SHADOW } from "../theme";
import { clamp01, outBlur, pop } from "../utils";

const stroke = {
  fill: "none",
  stroke: C.white,
  strokeWidth: 3.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const ClockIcon = () => (
  <svg width={46} height={46} viewBox="0 0 48 48">
    <circle cx={24} cy={24} r={18} {...stroke} />
    <polyline points="24,13 24,25 33,30" {...stroke} />
  </svg>
);

const SlidersIcon = () => (
  <svg width={46} height={46} viewBox="0 0 48 48">
    <line x1={8} y1={14} x2={40} y2={14} {...stroke} />
    <line x1={8} y1={24} x2={40} y2={24} {...stroke} />
    <line x1={8} y1={34} x2={40} y2={34} {...stroke} />
    <circle cx={18} cy={14} r={4.4} {...stroke} fill={C.violet} />
    <circle cx={31} cy={24} r={4.4} {...stroke} fill={C.violet} />
    <circle cx={14} cy={34} r={4.4} {...stroke} fill={C.violet} />
  </svg>
);

const EyeOffIcon = () => (
  <svg width={46} height={46} viewBox="0 0 48 48">
    <path d="M6 24 C 12 14, 36 14, 42 24 C 36 34, 12 34, 6 24 Z" {...stroke} />
    <circle cx={24} cy={24} r={5.4} {...stroke} />
    <line x1={10} y1={38} x2={38} y2={10} {...stroke} />
  </svg>
);

const PILLS = [
  { icon: <ClockIcon />, label: "4 h dans Elementor" },
  { icon: <SlidersIcon />, label: "Breakpoints à la main" },
  { icon: <EyeOffIcon />, label: "Rendu jamais fidèle" },
];

const ENTERS = [10, 50, 90];
const SLOT_BOTTOM = 1160;
const SPACING = 270;

// S2 — Le problème (3.5–8 s) : 3 pain points en pills qui claquent et s'empilent.
export const S2Problem: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <WipeIn cx={450} cy={980} dur={14}>
      <AbsoluteFill>
        <Background />
        <div style={{ position: "absolute", left: 0, right: 0, top: 340 }}>
          <AnimatedText
            text="Le vrai coût d'une intégration :"
            start={4}
            style={{ fontSize: 56, fontWeight: 700, color: C.violet }}
          />
        </div>
        {PILLS.map((pill, i) => {
          const enter = pop(f, ENTERS[i], fps, 12);
          const pushed = PILLS.reduce(
            (acc, _, j) => (j > i ? acc + clamp01(pop(f, ENTERS[j], fps, 14)) : acc),
            0,
          );
          const y = SLOT_BOTTOM - pushed * SPACING + (1 - enter) * 260;
          const scale = 1 - 0.045 * pushed;
          return (
            <div
              key={pill.label}
              style={{
                position: "absolute",
                left: 110,
                top: y,
                width: 860,
                height: 168,
                borderRadius: 999,
                background: C.lav1,
                border: `2px solid ${C.lav2}`,
                boxShadow: SHADOW.pill,
                display: "flex",
                alignItems: "center",
                gap: 36,
                paddingLeft: 36,
                opacity: clamp01(enter * 1.5),
                transform: `scale(${scale.toFixed(3)})`,
                filter: outBlur(enter),
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  background: C.violet,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 14px 30px rgba(139, 92, 246, 0.35)",
                  flexShrink: 0,
                }}
              >
                {pill.icon}
              </div>
              <div
                style={{
                  fontSize: 58,
                  fontWeight: 700,
                  color: C.deep,
                  letterSpacing: "-0.01em",
                }}
              >
                {pill.label}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </WipeIn>
  );
};
