import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { clamp01, lerp } from "../utils";

type Rect = { x: number; y: number; w: number; h: number; r: number; o: number };
type Layout = Record<Id, Rect>;

const IDS = [
  "logo",
  "m1",
  "m2",
  "m3",
  "heroA",
  "heroB",
  "sub",
  "t1",
  "t2",
  "t3",
  "cta",
  "cta2",
  "img",
  "c1",
  "c2",
  "c3",
  "foot",
] as const;
type Id = (typeof IDS)[number];

// Blocs "cassés" qui tremblent indépendamment tant que le layout est cassé.
const WIGGLY: ReadonlySet<Id> = new Set(["heroA", "img", "cta", "cta2", "c2"]);

const COLOR: Record<Id, string> = {
  logo: C.violet,
  m1: C.lav2,
  m2: C.lav2,
  m3: C.lav2,
  heroA: C.deep,
  heroB: C.deep,
  sub: C.lav3,
  t1: C.lav3,
  t2: C.lav3,
  t3: C.lav3,
  cta: C.violet,
  cta2: C.soft,
  img: C.lav1,
  c1: C.wash,
  c2: C.wash,
  c3: C.wash,
  foot: C.lav1,
};

// Layout desktop propre (écran paysage).
const desktop = (W: number, H: number): Layout => ({
  logo: { x: 0.05 * W, y: 0.06 * H, w: 0.055 * W, h: 0.055 * W, r: 999, o: 1 },
  m1: { x: 0.56 * W, y: 0.075 * H, w: 0.09 * W, h: 0.022 * H, r: 999, o: 1 },
  m2: { x: 0.68 * W, y: 0.075 * H, w: 0.09 * W, h: 0.022 * H, r: 999, o: 1 },
  m3: { x: 0.8 * W, y: 0.075 * H, w: 0.09 * W, h: 0.022 * H, r: 999, o: 1 },
  heroA: { x: 0.06 * W, y: 0.21 * H, w: 0.38 * W, h: 0.065 * H, r: 8, o: 1 },
  heroB: { x: 0.06 * W, y: 0.305 * H, w: 0.3 * W, h: 0.065 * H, r: 8, o: 1 },
  sub: { x: 0.06 * W, y: 0.415 * H, w: 0.26 * W, h: 0.03 * H, r: 999, o: 1 },
  t1: { x: 0.06 * W, y: 0.6 * H, w: 0.12 * W, h: 0.008 * H, r: 999, o: 0 },
  t2: { x: 0.06 * W, y: 0.615 * H, w: 0.12 * W, h: 0.008 * H, r: 999, o: 0 },
  t3: { x: 0.06 * W, y: 0.63 * H, w: 0.12 * W, h: 0.008 * H, r: 999, o: 0 },
  cta: { x: 0.06 * W, y: 0.5 * H, w: 0.17 * W, h: 0.085 * H, r: 999, o: 1 },
  cta2: { x: 0.06 * W, y: 0.5 * H, w: 0.17 * W, h: 0.085 * H, r: 999, o: 0 },
  img: { x: 0.52 * W, y: 0.18 * H, w: 0.42 * W, h: 0.42 * H, r: 0.035 * W, o: 1 },
  c1: { x: 0.06 * W, y: 0.69 * H, w: 0.27 * W, h: 0.21 * H, r: 0.025 * W, o: 1 },
  c2: { x: 0.365 * W, y: 0.69 * H, w: 0.27 * W, h: 0.21 * H, r: 0.025 * W, o: 1 },
  c3: { x: 0.67 * W, y: 0.69 * H, w: 0.27 * W, h: 0.21 * H, r: 0.025 * W, o: 1 },
  foot: { x: 0, y: 0.955 * H, w: W, h: 0.045 * H, r: 0, o: 1 },
});

// Layout desktop naïvement écrasé dans un écran portrait : tout déborde.
const brokenMobile = (W: number, H: number): Layout => ({
  logo: { x: 0.06 * W, y: 0.028 * H, w: 0.1 * W, h: 0.1 * W, r: 999, o: 1 },
  m1: { x: 0.5 * W, y: 0.046 * H, w: 0.16 * W, h: 0.011 * H, r: 999, o: 1 },
  m2: { x: 0.7 * W, y: 0.046 * H, w: 0.16 * W, h: 0.011 * H, r: 999, o: 1 },
  m3: { x: 0.9 * W, y: 0.046 * H, w: 0.16 * W, h: 0.011 * H, r: 999, o: 1 },
  heroA: { x: 0.06 * W, y: 0.115 * H, w: 1.52 * W, h: 0.05 * H, r: 6, o: 1 },
  heroB: { x: 0.06 * W, y: 0.185 * H, w: 1.08 * W, h: 0.05 * H, r: 6, o: 1 },
  sub: { x: 0.06 * W, y: 0.26 * H, w: 0.85 * W, h: 0.022 * H, r: 999, o: 1 },
  t1: { x: 0.06 * W, y: 0.298 * H, w: 0.34 * W, h: 0.006 * H, r: 999, o: 1 },
  t2: { x: 0.06 * W, y: 0.309 * H, w: 0.3 * W, h: 0.006 * H, r: 999, o: 1 },
  t3: { x: 0.06 * W, y: 0.32 * H, w: 0.32 * W, h: 0.006 * H, r: 999, o: 1 },
  cta: { x: 0.62 * W, y: 0.345 * H, w: 0.48 * W, h: 0.055 * H, r: 999, o: 1 },
  cta2: { x: 0.5 * W, y: 0.368 * H, w: 0.42 * W, h: 0.05 * H, r: 999, o: 0.9 },
  img: { x: 0.04 * W, y: 0.45 * H, w: 1.24 * W, h: 0.082 * H, r: 0.03 * W, o: 1 },
  c1: { x: 0.02 * W, y: 0.6 * H, w: 0.46 * W, h: 0.13 * H, r: 0.03 * W, o: 1 },
  c2: { x: 0.3 * W, y: 0.615 * H, w: 0.46 * W, h: 0.13 * H, r: 0.03 * W, o: 1 },
  c3: { x: 0.58 * W, y: 0.59 * H, w: 0.46 * W, h: 0.13 * H, r: 0.03 * W, o: 1 },
  foot: { x: 0, y: 0.81 * H, w: 1.35 * W, h: 0.035 * H, r: 0, o: 1 },
});

// Layout mobile corrigé : tout réempilé proprement dans la largeur.
const fixedMobile = (W: number, H: number): Layout => ({
  logo: { x: 0.07 * W, y: 0.025 * H, w: 0.1 * W, h: 0.1 * W, r: 999, o: 1 },
  m1: { x: 0.72 * W, y: 0.042 * H, w: 0.21 * W, h: 0.012 * H, r: 999, o: 1 },
  m2: { x: 0.72 * W, y: 0.06 * H, w: 0.21 * W, h: 0.012 * H, r: 999, o: 1 },
  m3: { x: 0.72 * W, y: 0.06 * H, w: 0.21 * W, h: 0.012 * H, r: 999, o: 0 },
  heroA: { x: 0.08 * W, y: 0.115 * H, w: 0.84 * W, h: 0.042 * H, r: 8, o: 1 },
  heroB: { x: 0.08 * W, y: 0.172 * H, w: 0.62 * W, h: 0.042 * H, r: 8, o: 1 },
  sub: { x: 0.08 * W, y: 0.23 * H, w: 0.5 * W, h: 0.02 * H, r: 999, o: 1 },
  t1: { x: 0.08 * W, y: 0.26 * H, w: 0.3 * W, h: 0.008 * H, r: 999, o: 0 },
  t2: { x: 0.08 * W, y: 0.26 * H, w: 0.3 * W, h: 0.008 * H, r: 999, o: 0 },
  t3: { x: 0.08 * W, y: 0.26 * H, w: 0.3 * W, h: 0.008 * H, r: 999, o: 0 },
  cta: { x: 0.08 * W, y: 0.272 * H, w: 0.46 * W, h: 0.05 * H, r: 999, o: 1 },
  cta2: { x: 0.08 * W, y: 0.272 * H, w: 0.46 * W, h: 0.05 * H, r: 999, o: 0 },
  img: { x: 0.06 * W, y: 0.36 * H, w: 0.88 * W, h: 0.19 * H, r: 0.05 * W, o: 1 },
  c1: { x: 0.06 * W, y: 0.585 * H, w: 0.88 * W, h: 0.095 * H, r: 0.05 * W, o: 1 },
  c2: { x: 0.06 * W, y: 0.7 * H, w: 0.88 * W, h: 0.095 * H, r: 0.05 * W, o: 1 },
  c3: { x: 0.06 * W, y: 0.815 * H, w: 0.88 * W, h: 0.095 * H, r: 0.05 * W, o: 1 },
  foot: { x: 0, y: 0.945 * H, w: W, h: 0.055 * H, r: 0, o: 1 },
});

type Props = {
  w: number;
  h: number;
  mode: "desktop" | "broken" | "fixed" | "morph";
  // Frame locale à laquelle le morphing broken → fixed démarre (mode "morph").
  morphStart?: number;
};

// Mockup de landing page 100 % codé (barres, cards, image placeholder),
// avec trois états de layout et un morphing spring bloc par bloc.
export const SiteMockup: React.FC<Props> = ({ w, h, mode, morphStart = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const from =
    mode === "desktop" ? desktop(w, h) : mode === "fixed" ? fixedMobile(w, h) : brokenMobile(w, h);
  const to = mode === "morph" ? fixedMobile(w, h) : from;

  const master =
    mode === "morph"
      ? spring({ frame: frame - morphStart, fps, config: { damping: 14 } })
      : mode === "broken"
        ? 0
        : 1;

  // Tremblement d'overflow horizontal tant que le layout est cassé.
  const jitterAmt = mode === "desktop" ? 0 : 1 - clamp01(master);
  const jx =
    (Math.sin(frame * 1.9) * 0.012 + Math.sin(frame * 3.7) * 0.006) *
    w *
    jitterAmt;

  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        overflow: "hidden",
        background: C.white,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${jx.toFixed(2)}px)`,
        }}
      >
        {IDS.map((id, i) => {
          const t =
            mode === "morph"
              ? spring({
                  frame: frame - morphStart - i * 1.5,
                  fps,
                  config: { damping: 13 },
                })
              : 1;
          const a = from[id];
          const b = to[id];
          const rect: Rect = {
            x: lerp(a.x, b.x, t),
            y: lerp(a.y, b.y, t),
            w: lerp(a.w, b.w, t),
            h: lerp(a.h, b.h, t),
            r: lerp(a.r, b.r, t),
            o: lerp(a.o, b.o, clamp01(t)),
          };
          // Tremblement indépendant des blocs cassés (2–3 px).
          const wiggle =
            WIGGLY.has(id) && jitterAmt > 0.01
              ? `translate(${(Math.sin(frame * 2.3 + i * 2.1) * 2.6 * jitterAmt).toFixed(2)}px, ${(
                  Math.cos(frame * 1.9 + i * 1.3) *
                  2.2 *
                  jitterAmt
                ).toFixed(2)}px)`
              : undefined;
          return (
            <div
              key={id}
              style={{
                position: "absolute",
                left: rect.x,
                top: rect.y,
                width: rect.w,
                height: rect.h,
                borderRadius: rect.r,
                background: COLOR[id],
                opacity: rect.o,
                overflow: "hidden",
                transform: wiggle,
                boxShadow:
                  id === "cta2" && rect.o > 0.05
                    ? "0 6px 16px rgba(76, 29, 149, 0.35)"
                    : undefined,
              }}
            >
              {id === "img" ? <ImageDeco w={rect.w} h={rect.h} /> : null}
              {id === "c1" || id === "c2" || id === "c3" ? (
                <CardDeco w={rect.w} h={rect.h} />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Placeholder "image" : soleil + montagnes en formes CSS.
const ImageDeco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <>
    <div
      style={{
        position: "absolute",
        left: w * 0.62,
        top: h * 0.14,
        width: Math.min(w, h) * 0.22,
        height: Math.min(w, h) * 0.22,
        borderRadius: "50%",
        background: C.lav3,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: -w * 0.05,
        bottom: -1,
        width: w * 0.7,
        height: h * 0.62,
        background: C.lav2,
        clipPath: "polygon(0% 100%, 50% 0%, 100% 100%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        right: -w * 0.08,
        bottom: -1,
        width: w * 0.62,
        height: h * 0.48,
        background: C.lav3,
        clipPath: "polygon(0% 100%, 50% 0%, 100% 100%)",
        opacity: 0.85,
      }}
    />
  </>
);

// Intérieur des cards : pastille icône + deux lignes de texte.
const CardDeco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const pad = Math.min(w, h) * 0.14;
  const dot = Math.min(w, h) * 0.3;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: pad,
          top: pad,
          width: dot,
          height: dot,
          borderRadius: "35%",
          background: C.lav2,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: pad,
          top: pad + dot * 1.35,
          width: w * 0.6,
          height: Math.max(4, h * 0.09),
          borderRadius: 999,
          background: C.lav3,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: pad,
          top: pad + dot * 1.35 + Math.max(8, h * 0.17),
          width: w * 0.42,
          height: Math.max(4, h * 0.09),
          borderRadius: 999,
          background: C.lav2,
        }}
      />
    </>
  );
};
