import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { Background } from "../components/Background";
import { CheckBadge } from "../components/CheckBadge";
import { DeviceFrame } from "../components/DeviceFrame";
import { Pop } from "../components/Pop";
import { SiteMockup } from "../components/SiteMockup";
import { C } from "../theme";
import { clamp01, pop } from "../utils";

const TABLET_MORPH = 68;
const PHONE_MORPH = 124;

// S4 — La démo (14–21 s) : 3 devices, l'orbe répare tablette puis mobile.
export const S4Demo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pin = pop(f, 0, fps, 15);
  const scaleIn = interpolate(pin, [0, 1], [1.12, 1]);

  // Whip-pan de sortie vers la gauche, synchronisé avec l'arrivée de S5
  // (630–646 abs = 210–226 local) pour lire comme un seul pan caméra.
  const wp = interpolate(f, [210, 226], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Petit rebond de l'appareil au moment où son layout se répare.
  const pulse = (start: number) => {
    const q = clamp01((f - start) / 14);
    return 1 + Math.sin(q * Math.PI) * 0.035;
  };

  // Flottement idle propre à chaque device (phases décalées).
  const float = (phase: number) => Math.sin(f / 23 + phase) * 7;

  // Flash de lueur derrière l'écran quand le morphing se termine.
  const fixGlow = (morphStart: number) => {
    const q = clamp01((f - (morphStart + 10)) / 22);
    return Math.sin(q * Math.PI) * 0.5;
  };

  const shadow = (left: number, width: number, start: number) => {
    const p = clamp01(pop(f, start, fps, 12));
    return (
      <div
        style={{
          position: "absolute",
          left,
          top: 1128,
          width,
          height: 34,
          borderRadius: "50%",
          background: C.deep,
          opacity: 0.12 * p,
          filter: "blur(18px)",
        }}
      />
    );
  };

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${(-wp * 1400).toFixed(1)}px) scale(${scaleIn.toFixed(
          3,
        )}) scaleX(${(1 + wp * 0.15).toFixed(3)})`,
        filter: wp > 0 ? `blur(${(wp * 16).toFixed(1)}px)` : undefined,
      }}
    >
      <Background />
      <div style={{ position: "absolute", left: 0, right: 0, top: 270 }}>
        <AnimatedText
          text="Une seule page. Trois écrans."
          start={8}
          style={{ fontSize: 58, fontWeight: 700, color: C.deep }}
        />
      </div>

      <div style={{ position: "absolute", inset: 0, perspective: 1700 }}>
        {shadow(84, 470, 10)}
        {shadow(555, 260, 18)}
        {shadow(850, 170, 26)}

        <Pop
          start={10}
          fromY={90}
          style={{ position: "absolute", left: 64, top: 700 }}
        >
          <div
            style={{
              transform: `translateY(${float(0).toFixed(1)}px) rotateY(-8deg)`,
            }}
          >
            <DeviceFrame kind="desktop" screenW={420} screenH={270}>
              <SiteMockup w={420} h={270} mode="desktop" />
            </DeviceFrame>
          </div>
        </Pop>

        <div
          style={{
            position: "absolute",
            left: 505,
            top: 720,
            width: 350,
            height: 440,
            borderRadius: 60,
            background: `radial-gradient(ellipse, rgba(139, 92, 246, ${fixGlow(
              TABLET_MORPH,
            ).toFixed(3)}), rgba(139, 92, 246, 0) 70%)`,
            filter: "blur(24px)",
          }}
        />
        <Pop
          start={18}
          fromY={90}
          style={{ position: "absolute", left: 545, top: 760 }}
        >
          <div
            style={{
              transform: `translateY(${float(2.1).toFixed(1)}px) rotateY(-8deg) scale(${pulse(
                TABLET_MORPH + 12,
              ).toFixed(3)})`,
            }}
          >
            <DeviceFrame kind="tablet" screenW={240} screenH={320}>
              <SiteMockup w={240} h={320} mode="morph" morphStart={TABLET_MORPH} />
            </DeviceFrame>
          </div>
        </Pop>

        <div
          style={{
            position: "absolute",
            left: 812,
            top: 745,
            width: 240,
            height: 400,
            borderRadius: 60,
            background: `radial-gradient(ellipse, rgba(139, 92, 246, ${fixGlow(
              PHONE_MORPH,
            ).toFixed(3)}), rgba(139, 92, 246, 0) 70%)`,
            filter: "blur(24px)",
          }}
        />
        <Pop
          start={26}
          fromY={90}
          style={{ position: "absolute", left: 842, top: 775 }}
        >
          <div
            style={{
              transform: `translateY(${float(4.4).toFixed(1)}px) rotateY(-8deg) scale(${pulse(
                PHONE_MORPH + 12,
              ).toFixed(3)})`,
            }}
          >
            <DeviceFrame kind="phone" screenW={150} screenH={310}>
              <SiteMockup w={150} h={310} mode="morph" morphStart={PHONE_MORPH} />
            </DeviceFrame>
          </div>
        </Pop>

        {/* Les coches n'apparaissent qu'une fois le morphing terminé. */}
        <CheckBadge start={TABLET_MORPH + 48} style={{ left: 770, top: 722 }} />
        <CheckBadge start={PHONE_MORPH + 48} style={{ left: 962, top: 742 }} />

        {/* Labels discrets, visibles pendant toute la scène. */}
        {[
          { label: "Desktop", cx: 292, enter: 10 },
          { label: "Tablette", cx: 681, enter: 18 },
          { label: "Mobile", cx: 929, enter: 26 },
        ].map((d) => (
          <div
            key={d.label}
            style={{
              position: "absolute",
              left: d.cx - 120,
              top: 1175,
              width: 240,
              textAlign: "center",
              fontSize: 32,
              fontWeight: 600,
              color: "#6B7280",
              opacity: clamp01(pop(f, d.enter + 6, fps, 14)),
            }}
          >
            {d.label}
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 1400 }}>
        <AnimatedText
          text="Desktop intact."
          start={162}
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.02em",
          }}
        />
        <AnimatedText
          text="Mobile & tablette corrigés."
          start={176}
          tilt
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: C.deep,
            letterSpacing: "-0.02em",
            marginTop: 10,
          }}
          accent={(w) => (w === "corrigés." ? { color: C.violet } : undefined)}
        />
      </div>
    </AbsoluteFill>
  );
};
