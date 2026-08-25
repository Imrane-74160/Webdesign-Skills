import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioTrack } from "./AudioTrack";
import { Grain } from "./components/Grain";
import { Orb } from "./components/Orb";
import { Presenter } from "./components/Presenter";
import { S1Hook } from "./scenes/S1Hook";
import { S2Problem } from "./scenes/S2Problem";
import { S3Solution } from "./scenes/S3Solution";
import { S4Demo } from "./scenes/S4Demo";
import { S5Proof } from "./scenes/S5Proof";
import { S6CTA } from "./scenes/S6CTA";
import { C, FONT } from "./theme";

// Timeline (30 fps, 900 frames = 30 s) :
//   S1 Hook       0–105    (wipe S2 par-dessus 105–119)
//   S2 Problème   105–240  (wipe S3 par-dessus 240–256)
//   S3 Solution   240–420  (zoom-through de sortie 420–436, au-dessus de S4)
//   S4 Démo       420–630  (wipe S5 par-dessus 630–644)
//   S5 Preuves    630–780  (zoom-through de sortie 780–794, au-dessus de S6)
//   S6 CTA        780–900
// Les z-index encodent qui recouvre qui pendant les chevauchements.
export const TikTokVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.white, fontFamily: FONT }}>
      <AudioTrack />
      <Sequence durationInFrames={119} style={{ zIndex: 10 }}>
        <S1Hook />
      </Sequence>
      <Sequence from={105} durationInFrames={151} style={{ zIndex: 20 }}>
        <S2Problem />
      </Sequence>
      <Sequence from={240} durationInFrames={196} style={{ zIndex: 30 }}>
        <S3Solution />
      </Sequence>
      <Sequence from={420} durationInFrames={224} style={{ zIndex: 25 }}>
        <S4Demo />
      </Sequence>
      <Sequence from={630} durationInFrames={164} style={{ zIndex: 26 }}>
        <S5Proof />
      </Sequence>
      <Sequence from={780} durationInFrames={120} style={{ zIndex: 24 }}>
        <S6CTA />
      </Sequence>
      <AbsoluteFill style={{ zIndex: 300, pointerEvents: "none" }}>
        <Orb />
      </AbsoluteFill>
      <AbsoluteFill style={{ zIndex: 350, pointerEvents: "none" }}>
        <Presenter />
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};
