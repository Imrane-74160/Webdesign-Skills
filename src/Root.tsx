import React from "react";
import { Composition } from "remotion";
import { TikTokVideo } from "./TikTokVideo";
import "./index.css";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TikTokSkillElementor"
      component={TikTokVideo}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
