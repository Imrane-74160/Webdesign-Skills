import React from "react";
import { C } from "../theme";

// Petit cube isométrique violet (accent 3D des tuiles, comme la référence).
export const MiniCube: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 84,
  style,
}) => {
  const u = size / 2;
  const face: React.CSSProperties = { position: "absolute", width: u, height: u };
  return (
    <div style={{ position: "relative", width: size, height: size, ...style }}>
      {/* face haute */}
      <div
        style={{
          ...face,
          left: u / 2,
          top: 0,
          background: C.soft,
          transform: "scaleY(0.58) rotate(45deg)",
        }}
      />
      {/* face gauche */}
      <div
        style={{
          ...face,
          left: u * 0.145,
          top: u * 0.56,
          background: C.deep,
          transform: "skewY(26deg)",
        }}
      />
      {/* face droite */}
      <div
        style={{
          ...face,
          left: u * 1.15,
          top: u * 0.56,
          background: C.violet,
          transform: "skewY(-26deg)",
        }}
      />
    </div>
  );
};
