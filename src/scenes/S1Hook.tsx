import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { DeviceFrame } from "../components/DeviceFrame";
import { Pop } from "../components/Pop";
import { SiteMockup } from "../components/SiteMockup";
import { C } from "../theme";

// S1 — Hook (0–3.5 s) : mockup cassé dans un smartphone + punchline.
export const S1Hook: React.FC = () => {
  const f = useCurrentFrame();

  // Screen-shake quand "sauf" claque (~frame 58).
  const amp = interpolate(f, [58, 62, 76], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sx = Math.sin(f * 12.3) * 9 * amp;
  const sy = Math.cos(f * 9.7) * 7 * amp;

  return (
    <AbsoluteFill
      style={{ transform: `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)` }}
    >
      <Background />
      <Pop
        start={4}
        fromY={80}
        fromScale={0.92}
        style={{ position: "absolute", left: 540 - 214, top: 170 }}
      >
        <DeviceFrame kind="phone" screenW={400} screenH={830}>
          <SiteMockup w={400} h={830} mode="broken" />
        </DeviceFrame>
      </Pop>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1150 }}>
        <AnimatedText
          text="Ton site est parfait…"
          start={26}
          style={{
            fontSize: 92,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        />
        <AnimatedText
          text="sauf sur mobile."
          start={54}
          style={{
            fontSize: 112,
            fontWeight: 900,
            color: C.deep,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginTop: 14,
          }}
          accent={(w) =>
            w === "mobile."
              ? {
                  color: C.violet,
                  boxShadow: `inset 0 -14px 0 0 ${C.lav1}`,
                }
              : undefined
          }
        />
      </div>
    </AbsoluteFill>
  );
};
