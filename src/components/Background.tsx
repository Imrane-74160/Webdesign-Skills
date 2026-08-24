import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";

const blob = (extra: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  borderRadius: "50%",
  filter: "blur(90px)",
  ...extra,
});

// Fond blanc pur + nappes lavande très légères qui dérivent lentement.
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.white, overflow: "hidden" }}>
      <div
        style={blob({
          width: 980,
          height: 980,
          left: -320 + Math.sin(f / 95) * 40,
          top: -280 + Math.cos(f / 110) * 30,
          background: C.wash,
        })}
      />
      <div
        style={blob({
          width: 820,
          height: 820,
          right: -360 + Math.cos(f / 105) * 35,
          top: 560 + Math.sin(f / 90) * 40,
          background: C.lav1,
          opacity: 0.55,
        })}
      />
      <div
        style={blob({
          width: 900,
          height: 900,
          left: -260 + Math.sin(f / 120) * 30,
          bottom: -380,
          background: C.wash,
          opacity: 0.9,
        })}
      />
    </AbsoluteFill>
  );
};
