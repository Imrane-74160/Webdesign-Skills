import React from "react";
import { C, SHADOW } from "../theme";

type Kind = "phone" | "tablet" | "desktop";

type Props = {
  kind: Kind;
  screenW: number;
  screenH: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

const BEZEL: Record<Kind, number> = { phone: 12, tablet: 16, desktop: 18 };
const RADIUS: Record<Kind, number> = { phone: 56, tablet: 44, desktop: 26 };

// Cadres d'appareils codés en CSS : bezel lavande clair, écran blanc,
// notch (phone), caméra (tablet), pied (desktop).
export const DeviceFrame: React.FC<Props> = ({
  kind,
  screenW,
  screenH,
  style,
  children,
}) => {
  const b = BEZEL[kind];
  const r = RADIUS[kind];
  const outerW = screenW + b * 2;
  const outerH = screenH + b * 2;

  return (
    <div style={{ position: "relative", width: outerW, ...style }}>
      <div
        style={{
          position: "relative",
          width: outerW,
          height: outerH,
          borderRadius: r,
          background: `linear-gradient(165deg, ${C.white} 0%, ${C.lav1} 100%)`,
          border: `2px solid ${C.lav2}`,
          boxShadow: SHADOW.device,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: b,
            top: b,
            width: screenW,
            height: screenH,
            borderRadius: Math.max(8, r - b),
            background: C.white,
            overflow: "hidden",
          }}
        >
          {children}
        </div>
        {kind === "phone" ? (
          <div
            style={{
              position: "absolute",
              left: outerW / 2 - screenW * 0.16,
              top: b + 7,
              width: screenW * 0.32,
              height: 15,
              borderRadius: 999,
              background: C.lav2,
            }}
          />
        ) : null}
        {kind === "tablet" ? (
          <div
            style={{
              position: "absolute",
              left: outerW / 2 - 5,
              top: b / 2 - 4,
              width: 10,
              height: 10,
              borderRadius: 999,
              background: C.lav3,
            }}
          />
        ) : null}
      </div>
      {kind === "desktop" ? (
        <>
          <div
            style={{
              margin: "0 auto",
              width: outerW * 0.14,
              height: 46,
              background: `linear-gradient(180deg, ${C.lav2}, ${C.lav1})`,
            }}
          />
          <div
            style={{
              margin: "0 auto",
              width: outerW * 0.46,
              height: 18,
              borderRadius: 999,
              background: C.lav2,
            }}
          />
        </>
      ) : null}
    </div>
  );
};
