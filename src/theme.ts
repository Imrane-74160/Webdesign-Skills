import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Inter variable auto-hébergée (public/fonts) : zéro requête réseau au rendu.
loadFont({
  family: "Inter",
  url: staticFile("fonts/inter-var-latin.woff2"),
  weight: "100 900",
});

export const FONT = "Inter, -apple-system, 'Helvetica Neue', sans-serif";

// Palette de marque — aucune couleur hors de cette liste dans les scènes.
export const C = {
  white: "#FFFFFF",
  wash: "#F5F3FF",
  deep: "#4C1D95",
  violet: "#8B5CF6",
  lav1: "#EDE9FE",
  lav2: "#DDD6FE",
  lav3: "#C4B5FD",
  soft: "#A78BFA",
  ink: "#2E1065",
  green: "#16A34A",
} as const;

export const SHADOW = {
  card: "0 40px 90px rgba(76, 29, 149, 0.10), 0 12px 28px rgba(76, 29, 149, 0.06)",
  device:
    "0 60px 120px rgba(76, 29, 149, 0.16), 0 20px 40px rgba(76, 29, 149, 0.08)",
  pill: "0 24px 60px rgba(76, 29, 149, 0.10)",
  cta: "0 30px 70px rgba(139, 92, 246, 0.45)",
};

// Safe zone TikTok : rien d'important sous y = H - 250 ni au-dessus de y = 120.
export const SAFE = { top: 120, bottom: 250 };
export const W = 1080;
export const H = 1920;
