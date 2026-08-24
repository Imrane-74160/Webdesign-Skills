import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { ElementorMark } from "../components/Marks";
import { Pop } from "../components/Pop";
import { C } from "../theme";
import { clamp01, pop } from "../utils";

// S6 — CTA (26–30 s) : flood violet façon référence, pills blanches
// inversées, l'orbe vient se poser dans le point du "i" de "bio".
export const S6CTA: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pin = pop(f, 0, fps, 15);
  const scaleIn = interpolate(pin, [0, 1], [1.12, 1]);

  // Orbe locale → point du "i" (relais de l'orbe globale à ~f40).
  const q = pop(f, 42, fps, 13);
  const dotVisible = f >= 42;
  const landRing = interpolate(f, [58, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillBounce = 1 + Math.sin(clamp01((f - 58) / 12) * Math.PI) * 0.04;

  const haloScale = 1 + 0.06 * Math.sin(f / 9);

  // Micro-mouvement continu jusqu'à la dernière frame (jamais statique).
  const float1 = Math.sin(f / 16) * 4;
  const float2 = Math.sin(f / 16 + 1.4) * 4;
  const float3 = Math.sin(f / 16 + 2.8) * 3;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scaleIn.toFixed(3)})`,
        background: `linear-gradient(180deg, ${C.soft} 0%, ${C.violet} 52%, #6D28D9 100%)`,
      }}
    >
      {/* Lueur blanche douce derrière le bloc central. */}
      <div
        style={{
          position: "absolute",
          left: 540 - 420,
          top: 900 - 420,
          width: 840,
          height: 840,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.22), rgba(255,255,255,0) 66%)",
          transform: `scale(${haloScale.toFixed(3)})`,
        }}
      />
      {/* Poussières lumineuses dérivant lentement. */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const px = 140 + ((i * 167) % 800);
        const py = 300 + ((i * 293) % 1100) + Math.sin(f / 30 + i * 1.7) * 24;
        const s = 5 + (i % 3) * 3;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: s,
              height: s,
              borderRadius: "50%",
              background: C.white,
              opacity: 0.22 + 0.12 * Math.sin(f / 17 + i * 2.4),
            }}
          />
        );
      })}

      {/* Pill blanche principale : marque + nom du skill. */}
      <Pop
        start={8}
        fromY={60}
        fromScale={0.82}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 640,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 30,
            transform: `translateY(${float1.toFixed(2)}px)`,
            background: C.white,
            borderRadius: 52,
            padding: "38px 58px",
            boxShadow: "0 40px 100px rgba(46, 16, 101, 0.35)",
          }}
        >
          <ElementorMark size={92} />
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: C.deep,
              letterSpacing: "-0.03em",
              whiteSpace: "pre",
            }}
          >
            Elementor Intégration
          </div>
        </div>
      </Pop>

      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          top: 1010,
          transform: `translateY(${float3.toFixed(2)}px)`,
        }}
      >
        <AnimatedText
          text="Disponible maintenant"
          start={24}
          tilt
          style={{ fontSize: 60, fontWeight: 700, color: C.white }}
        />
      </div>

      {/* CTA inversé : pill blanche, texte violet, l'orbe = point du i. */}
      <Pop
        start={34}
        fromY={46}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1150,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            borderRadius: 999,
            background: C.white,
            color: C.deep,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.01em",
            padding: "34px 72px",
            boxShadow: "0 30px 80px rgba(46, 16, 101, 0.4)",
            transform: `translateY(${float2.toFixed(2)}px) scale(${pillBounce.toFixed(3)})`,
            whiteSpace: "pre",
          }}
        >
          Lien en b
          <span style={{ position: "relative", display: "inline-block" }}>
            ı
            {dotVisible ? (
              <>
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 8,
                    width: 13,
                    height: 13,
                    marginLeft: -6.5,
                    borderRadius: "50%",
                    background: `radial-gradient(circle at 35% 30%, ${C.lav3}, ${C.violet} 62%, #7C3AED 100%)`,
                    transform: `translate(${((1 - q) * 30).toFixed(1)}px, ${(
                      (1 - q) * -90
                    ).toFixed(1)}px) scale(${(1 + (1 - q) * 3.4).toFixed(2)})`,
                    boxShadow: `0 0 ${(26 * (1 - clamp01(q)) + 3).toFixed(
                      0,
                    )}px rgba(139, 92, 246, ${(
                      0.9 *
                      (1 - clamp01(q) * 0.55)
                    ).toFixed(2)})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 14,
                    width: 13,
                    height: 13,
                    marginLeft: -6.5,
                    borderRadius: "50%",
                    border: `3px solid ${C.violet}`,
                    opacity: (1 - landRing) * 0.7 * (landRing > 0 ? 1 : 0),
                    transform: `translateY(-6px) scale(${1 + landRing * 3})`,
                  }}
                />
              </>
            ) : null}
          </span>
          o
        </div>
      </Pop>
    </AbsoluteFill>
  );
};
