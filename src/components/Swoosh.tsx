import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";

type Props = {
  start: number;
  dur?: number;
  // Chemin SVG plein cadre (1080×1920).
  d: string;
  strokeWidth?: number;
};

// Traînée violette façon whip-pan de la référence : un segment de trait
// file le long d'une courbe puis s'évanouit.
export const Swoosh: React.FC<Props> = ({
  start,
  dur = 20,
  d,
  strokeWidth = 14,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (f < start || p >= 1) {
    return null;
  }
  const LEN = 100;
  const seg = 34;
  const offset = LEN + seg - p * (LEN + seg * 2);
  const opacity = interpolate(p, [0, 0.15, 0.75, 1], [0, 1, 0.9, 0]);
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <path
        d={d}
        fill="none"
        stroke={C.violet}
        strokeWidth={strokeWidth * 2.4}
        strokeLinecap="round"
        pathLength={LEN}
        strokeDasharray={`${seg} ${LEN + seg}`}
        strokeDashoffset={offset}
        opacity={opacity * 0.25}
        style={{ filter: "blur(10px)" }}
      />
      <path
        d={d}
        fill="none"
        stroke={C.violet}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={LEN}
        strokeDasharray={`${seg} ${LEN + seg}`}
        strokeDashoffset={offset}
        opacity={opacity}
        style={{ filter: "blur(1.2px)" }}
      />
    </svg>
  );
};
