import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clamp01, outBlur, pop } from "../utils";

type Props = {
  start: number;
  damping?: number;
  fromY?: number;
  fromScale?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

// Apparition générique : scale avec léger overshoot (1 → 1.04 → 1 via le spring),
// translate-y, blur et fade.
export const Pop: React.FC<Props> = ({
  start,
  damping = 12,
  fromY = 46,
  fromScale = 0.9,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, start, fps, damping);
  return (
    <div
      style={{
        opacity: clamp01(p * 1.4),
        transform: `translateY(${((1 - p) * fromY).toFixed(2)}px) scale(${(
          fromScale +
          (1 - fromScale) * p
        ).toFixed(4)})`,
        filter: outBlur(p),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
