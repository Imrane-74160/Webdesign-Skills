import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, H, W } from "../theme";

type Props = {
  cx: number;
  cy: number;
  start?: number;
  dur?: number;
  children: React.ReactNode;
};

// Transition d'entrée : wipe au masque circulaire depuis le point d'impact
// de l'orbe, avec un anneau violet qui accompagne le front du masque.
export const WipeIn: React.FC<Props> = ({
  cx,
  cy,
  start = 0,
  dur = 16,
  children,
}) => {
  const f = useCurrentFrame();
  const maxR =
    Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 80;
  const r = interpolate(f, [start, start + dur], [0, maxR], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringO = interpolate(f, [start, start + dur * 0.9], [0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const done = f >= start + dur;

  return (
    <AbsoluteFill
      style={{
        clipPath: done ? undefined : `circle(${r.toFixed(1)}px at ${cx}px ${cy}px)`,
      }}
    >
      {children}
      {done ? null : (
        <div
          style={{
            position: "absolute",
            left: cx - r,
            top: cy - r,
            width: r * 2,
            height: r * 2,
            borderRadius: "50%",
            border: `8px solid ${C.violet}`,
            opacity: ringO,
            filter: "blur(2px)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
