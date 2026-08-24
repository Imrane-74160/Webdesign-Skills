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
  style,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const st = stagger ?? (mode === "word" ? 3 : 1.2);
  const words = text.split(" ");
  let unit = 0;

  const unitStyle = (p: number): React.CSSProperties => ({
    display: "inline-block",
    opacity: clamp01(p * 1.3),
    transform: `translateY(${((1 - p) * fromY).toFixed(2)}px)`,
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
          unit += 1;
          return (
            <span key={wi} style={{ ...unitStyle(p), ...wStyle }}>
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
              unit += 1;
              return (
                <span key={ci} style={unitStyle(p)}>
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
