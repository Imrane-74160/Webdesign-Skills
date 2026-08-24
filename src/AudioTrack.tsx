import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { BackgroundMusic } from "./BackgroundMusic";

// -----------------------------------------------------------------------
// Montage audio complet : voix off + SFX, calés sur les frames réelles.
// Scènes : S1 0-105, S2 105-240, S3 240-420, S4 420-630, S5 630-780,
// S6 780-900. Chaque VO démarre 5 frames après le début de sa scène.
// -----------------------------------------------------------------------

const VO: Array<{ src: string; from: number }> = [
  { src: "vo-s1.wav", from: 5 }, // « Ton site est parfait… sauf sur mobile. »
  { src: "vo-s2.wav", from: 110 }, // pain points (finit dans le flash violet)
  { src: "vo-s3.wav", from: 245 }, // présentation du skill
  { src: "vo-s4.wav", from: 425 }, // démo 3 écrans
  { src: "vo-s5.wav", from: 635 }, // preuves
  { src: "vo-s6.wav", from: 785 }, // CTA
];

const SFX: Array<{ src: string; from: number; vol: number }> = [
  { src: "sfx-glitch.wav", from: 2, vol: 0.35 }, // site cassé (S1)
  { src: "sfx-glitch.wav", from: 40, vol: 0.25 }, // rappel sur le shake
  { src: "sfx-whoosh.wav", from: 103, vol: 0.35 }, // whip S1→S2
  { src: "sfx-pop.wav", from: 117, vol: 0.35 }, // pills S2
  { src: "sfx-pop.wav", from: 157, vol: 0.35 },
  { src: "sfx-pop.wav", from: 197, vol: 0.35 },
  { src: "sfx-impact.wav", from: 238, vol: 0.45 }, // impact orbe → wipe S3
  { src: "sfx-whoosh.wav", from: 420, vol: 0.35 }, // zoom-through S3→S4
  { src: "sfx-morph.wav", from: 488, vol: 0.28 }, // morphing tablette
  { src: "sfx-chime.wav", from: 536, vol: 0.3 }, // coche tablette (après morph)
  { src: "sfx-morph.wav", from: 544, vol: 0.28 }, // morphing mobile
  { src: "sfx-chime.wav", from: 592, vol: 0.3 }, // coche mobile (après morph)
  { src: "sfx-whoosh.wav", from: 630, vol: 0.35 }, // whip S4→S5
  { src: "sfx-pop.wav", from: 638, vol: 0.35 }, // tuiles S5
  { src: "sfx-pop.wav", from: 652, vol: 0.35 },
  { src: "sfx-pop.wav", from: 666, vol: 0.35 },
  { src: "sfx-pop.wav", from: 680, vol: 0.35 },
  { src: "sfx-riser.wav", from: 770, vol: 0.35 }, // 1.5 s avant le CTA final
  { src: "sfx-impact.wav", from: 780, vol: 0.4 }, // flood violet S6
  { src: "sfx-ding.wav", from: 838, vol: 0.3 }, // le point du « i » se pose
];

// Fondu de sortie global sur les 20 dernières frames (880 → 900).
const tail = (globalFrame: number) =>
  interpolate(globalFrame, [880, 900], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const AudioTrack: React.FC = () => {
  return (
    <>
      <BackgroundMusic />
      {VO.map((v) => (
        <Sequence key={v.src} from={v.from}>
          <Audio
            src={staticFile(`audio/${v.src}`)}
            volume={(f) => 0.72 * tail(f + v.from)}
          />
        </Sequence>
      ))}
      {SFX.map((s, i) => (
        <Sequence key={`${s.src}-${i}`} from={s.from}>
          <Audio
            src={staticFile(`audio/${s.src}`)}
            volume={(f) => s.vol * tail(f + s.from)}
          />
        </Sequence>
      ))}
    </>
  );
};
