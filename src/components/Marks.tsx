import React from "react";
import { C } from "../theme";

// Logos évocateurs, purement géométriques — pas les vrais logos.

// "Maquette Figma" : colonne de pilules empilées + pastille détachée.
export const FigmaMark: React.FC<{ size?: number }> = ({ size = 140 }) => {
  const u = size / 5;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <div
        style={{
          position: "absolute",
          left: u * 0.9,
          top: u * 0.35,
          width: u * 2.2,
          height: u * 1.15,
          borderRadius: 999,
          background: C.violet,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: u * 0.9,
          top: u * 1.9,
          width: u * 2.2,
          height: u * 1.15,
          borderRadius: 999,
          background: C.soft,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: u * 0.9,
          top: u * 3.45,
          width: u * 1.15,
          height: u * 1.15,
          borderRadius: 999,
          background: C.lav3,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: u * 3.3,
          top: u * 1.9,
          width: u * 1.15,
          height: u * 1.15,
          borderRadius: "50%",
          background: C.deep,
        }}
      />
    </div>
  );
};

// "Page Elementor" : E abstrait en barres arrondies dans une tuile.
export const ElementorMark: React.FC<{ size?: number }> = ({ size = 140 }) => {
  const u = size / 10;
  const bar = (extra: React.CSSProperties): React.CSSProperties => ({
    position: "absolute",
    background: C.white,
    borderRadius: 999,
    ...extra,
  });
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: size * 0.24,
        background: C.deep,
        boxShadow: "0 18px 45px rgba(76, 29, 149, 0.30)",
      }}
    >
      <div style={bar({ left: u * 2.2, top: u * 2.2, width: u * 1.4, height: u * 5.6 })} />
      <div style={bar({ left: u * 4.4, top: u * 2.2, width: u * 3.4, height: u * 1.4 })} />
      <div style={bar({ left: u * 4.4, top: u * 4.3, width: u * 3.4, height: u * 1.4 })} />
      <div style={bar({ left: u * 4.4, top: u * 6.4, width: u * 3.4, height: u * 1.4 })} />
    </div>
  );
};
