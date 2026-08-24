import React from "react";
import { AbsoluteFill } from "remotion";

// Grain photographique très subtil par-dessus toute la vidéo.
// SVG inline (feTurbulence) : déterministe, aucun asset à charger.
export const Grain: React.FC = () => (
  <AbsoluteFill
    style={{
      zIndex: 400,
      pointerEvents: "none",
      opacity: 0.035,
      mixBlendMode: "multiply",
    }}
  >
    <svg width="100%" height="100%">
      <filter id="grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </AbsoluteFill>
);
