import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";

type Props = {
  // Point d'entrée dans le clip source, en secondes.
  fromSeconds: number;
  // Vitesse de lecture (slow-motion < 1) pour caler les beats sur la scène.
  rate: number;
  // Zoom de recadrage (coupe les bords gris et le texte IA parasite).
  zoom?: number;
  // Décalage vertical du cadrage (px, après zoom).
  shiftY?: number;
  // Voile blanc périphérique (désactivé pour le segment sombre du finale).
  veil?: boolean;
};

// Footage héro généré (Veo) : upscalé 1080, étalonné aux couleurs de la
// marque, recadré, avec un voile blanc en périphérie pour fondre le fond
// gris-lavande du clip dans nos fonds blancs.
export const Footage: React.FC<Props> = ({
  fromSeconds,
  rate,
  zoom = 1.08,
  shiftY = 0,
  veil = true,
}) => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#F4F1FB" }}>
      <OffthreadVideo
        src={staticFile("footage/veo-hero.mp4")}
        muted
        trimBefore={Math.round(fromSeconds * 30)}
        playbackRate={rate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom}) translateY(${shiftY}px)`,
          filter: "saturate(1.12) contrast(1.05) brightness(1.04)",
        }}
      />
      {/* Voile lumineux périphérique : fond du clip → blanc de la marque. */}
      {veil ? (
        <>
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(115% 82% at 50% 44%, rgba(255,255,255,0) 58%, rgba(255,255,255,0.55) 100%)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 82%, rgba(255,255,255,0.6) 100%)",
            }}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
