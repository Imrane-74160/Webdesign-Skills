import React from "react";
import { SHADOW } from "../theme";

type Props = {
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

// Glassmorphism léger sur fond clair : voile blanc, blur, liseré violet doux.
export const GlassCard: React.FC<Props> = ({ style, children }) => (
  <div
    style={{
      borderRadius: 32,
      background: "rgba(255, 255, 255, 0.58)",
      backdropFilter: "blur(22px)",
      WebkitBackdropFilter: "blur(22px)",
      border: "1.5px solid rgba(139, 92, 246, 0.16)",
      boxShadow: SHADOW.card,
      ...style,
    }}
  >
    {children}
  </div>
);
