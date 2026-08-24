import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";

const blob = (extra: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  borderRadius: "50%",
  filter: "blur(90px)",
  ...extra,
});

// Fond blanc pur + vignette radiale (profondeur, comme la référence)
// + deux nappes lavande discrètes qui dérivent lentement.
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.white, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 90% at 50% 42%, rgba(255,255,255,0) 55%, rgba(109, 82, 196, 0.10) 100%)",
        }}
      />
      <div
        style={blob({
          width: 900,
          height: 900,
          left: -340 + Math.sin(f / 95) * 40,
          top: -320 + Math.cos(f / 110) * 30,
          background: C.wash,
          opacity: 0.85,
        })}
      />
      <div
        style={blob({
          width: 760,
          height: 760,
          right: -380 + Math.cos(f / 105) * 35,
          top: 620 + Math.sin(f / 90) * 40,
          background: C.lav1,
          opacity: 0.4,
        })}
      />
    </AbsoluteFill>
  );
};
