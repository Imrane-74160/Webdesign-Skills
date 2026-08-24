import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clamp01, outBlur, pop } from "../utils";

type Props = {
  text: string;
  start: number;
  mode?: "word" | "letter";
  stagger?: number;
  damping?: number;
  fromY?: number;
  // Légère rotation d'entrée alternée (typo cinétique façon référence).
  tilt?: boolean;
  style?: React.CSSProperties;
  // Style additionnel par mot (accents violets, soulignés…).
  accent?: (word: string, index: number) => React.CSSProperties | undefined;
};

// Texte révélé mot par mot ou lettre par lettre : translate-y + blur(8→0) + fade,
// spring décalé de 2–3 frames entre unités.
export const AnimatedText: React.FC<Props> = ({
  text,
  start,
  mode = "word",
  stagger,
  damping = 13,
  fromY = 44,
  tilt = false,
  style,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const st = stagger ?? (mode === "word" ? 3 : 1.2);
  const words = text.split(" ");
  let unit = 0;

  const unitStyle = (p: number, i: number): React.CSSProperties => ({
    display: "inline-block",
    opacity: clamp01(p * 1.3),
    transform: `translateY(${((1 - p) * fromY).toFixed(2)}px)${
      tilt
        ? ` rotate(${((i % 2 === 0 ? -1 : 1) * 7 * (1 - p)).toFixed(2)}deg) scale(${(0.85 + 0.15 * p).toFixed(3)})`
        : ""
    }`,
    filter: outBlur(p),
  });

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: "0.26em",
        rowGap: "0.08em",
        ...style,
      }}
    >
      {words.map((word, wi) => {
        const wStyle = accent?.(word, wi);
        if (mode === "word") {
          const p = pop(frame, start + unit * st, fps, damping);
          const u = unit;
          unit += 1;
          return (
            <span key={wi} style={{ ...unitStyle(p, u), ...wStyle }}>
              {word}
            </span>
          );
        }
        return (
          <span
            key={wi}
            style={{ display: "inline-flex", whiteSpace: "pre", ...wStyle }}
          >
            {[...word].map((ch, ci) => {
              const p = pop(frame, start + unit * st, fps, damping);
              const u = unit;
              unit += 1;
              return (
                <span key={ci} style={unitStyle(p, u)}>
                  {ch}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
};
