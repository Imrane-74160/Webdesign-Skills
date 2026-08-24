import React, { useEffect, useState } from "react";
import {
  Audio,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";

// Fenêtres de voix off (frames absolues) pendant lesquelles la musique duck.
export const VO_WINDOWS: Array<[number, number]> = [
  [5, 65],
  [110, 250],
  [245, 403],
  [425, 616],
  [635, 762],
  [785, 871],
];

// Musique de fond optionnelle : lit public/audio/music.mp3 UNIQUEMENT si le
// fichier existe (le son tendance sera ajouté dans TikTok au moment de
// publier). Volume 0.12, duck à 0.06 sous la voix, fondus 15/25 frames.
export const BackgroundMusic: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const [exists, setExists] = useState(false);
  const [handle] = useState(() => delayRender("check music.mp3"));

  useEffect(() => {
    fetch(staticFile("audio/music.mp3"), { method: "HEAD" })
      .then((r) => setExists(r.ok))
      .catch(() => setExists(false))
      .finally(() => continueRender(handle));
  }, [handle]);

  if (!exists) {
    return null;
  }

  const volume = (f: number) => {
    let v = 0.12;
    for (const [s, e] of VO_WINDOWS) {
      v = Math.min(
        v,
        interpolate(f, [s - 8, s, e, e + 8], [0.12, 0.06, 0.06, 0.12], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      );
    }
    const fadeIn = interpolate(f, [0, 15], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(
      f,
      [durationInFrames - 25, durationInFrames],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return v * fadeIn * fadeOut;
  };

  return <Audio src={staticFile("audio/music.mp3")} volume={volume} />;
};
