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

// Transition d'entrée : wipe circulaire depuis l'impact de l'orbe, avec un
// flash violet plein qui masque le premier instant de la scène puis se
// dissipe (la scène n'apparaît jamais vide pendant le wipe).
export const WipeIn: React.FC<Props> = ({
  cx,
  cy,
  start = 0,
  dur = 14,
  children,
}) => {
  const f = useCurrentFrame();
  const maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 80;
  const r = interpolate(f, [start, start + dur], [0, maxR], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashO = interpolate(f, [start + 3, start + dur + 8], [1, 0], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringO = interpolate(f, [start, start + dur], [0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const done = f >= start + dur;

  return (
    <AbsoluteFill
      style={{
        clipPath: done
          ? undefined
          : `circle(${r.toFixed(1)}px at ${cx}px ${cy}px)`,
      }}
    >
      {children}
      {flashO > 0.004 ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at ${cx}px ${cy}px, ${C.soft} 0%, ${C.violet} 55%, #7C3AED 100%)`,
            opacity: flashO,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {done ? null : (
        <div
          style={{
            position: "absolute",
            left: cx - r,
            top: cy - r,
            width: r * 2,
            height: r * 2,
            borderRadius: "50%",
            border: `10px solid ${C.violet}`,
            opacity: ringO,
            filter: "blur(2px)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
