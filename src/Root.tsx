import React from "react";
import { Composition } from "remotion";
import { TikTokVideo } from "./Video";
import { DURATION, FPS } from "./timing";
import { LevelCashVideo } from "./levelcash/Video";
import { LC_DURATION, LC_FPS } from "./levelcash/timing";
import { LevelCashVoix3Video } from "./levelcash/voix3/Video";
import { LC3_DURATION, LC3_FPS } from "./levelcash/voix3/timing";

export const Root: React.FC = () => (
  <>
    <Composition
      id="TikTok"
      component={TikTokVideo}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCash"
      component={LevelCashVideo}
      durationInFrames={LC_DURATION}
      fps={LC_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix3"
      component={LevelCashVoix3Video}
      durationInFrames={LC3_DURATION}
      fps={LC3_FPS}
      width={1080}
      height={1920}
    />
  </>
);
