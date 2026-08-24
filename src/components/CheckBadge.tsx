import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { clamp01, pop } from "../utils";

type Props = {
  start: number;
  size?: number;
  style?: React.CSSProperties;
};

// Coche verte discrète : cercle blanc + check dessiné, avec onde qui s'évanouit.
export const CheckBadge: React.FC<Props> = ({ start, size = 72, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, start, fps, 11);
  const draw = clamp01(pop(frame, start + 3, fps, 16));
  const ringP = interpolate(frame, [start + 5, start + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        transform: `scale(${(0.5 + 0.5 * p).toFixed(3)})`,
        opacity: clamp01(p * 1.5),
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -size * 0.18,
          borderRadius: "50%",
          border: `4px solid ${C.green}`,
          opacity: (1 - ringP) * 0.45,
          transform: `scale(${1 + ringP * 0.9})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: C.white,
          boxShadow: "0 14px 34px rgba(76, 29, 149, 0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 40 40">
          <polyline
            points="8,21 17,30 32,11"
            fill="none"
            stroke={C.green}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - draw * 100}
          />
        </svg>
      </div>
    </div>
  );
};
