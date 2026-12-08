import React from "react";
import { Composition } from "remotion";
import { TikTokVideo } from "./Video";
import { DURATION, FPS } from "./timing";
import { LevelCashVideo } from "./levelcash/Video";
import { LC_DURATION, LC_FPS } from "./levelcash/timing";
import { LevelCashVoix3Video } from "./levelcash/voix3/Video";
import { LC3_DURATION, LC3_FPS } from "./levelcash/voix3/timing";
import { LevelCashVoix4Video } from "./levelcash/voix4/Video";
import { LC4_DURATION, LC4_FPS } from "./levelcash/voix4/timing";
import { LevelCashVoix5Video } from "./levelcash/voix5/Video";
import { LC5_DURATION, LC5_FPS } from "./levelcash/voix5/timing";
import { LevelCashVoix6Video } from "./levelcash/voix6/Video";
import { LC6_DURATION, LC6_FPS } from "./levelcash/voix6/timing";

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
    <Composition
      id="LevelCashVoix4"
      component={LevelCashVoix4Video}
      durationInFrames={LC4_DURATION}
      fps={LC4_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix5"
      component={LevelCashVoix5Video}
      durationInFrames={LC5_DURATION}
      fps={LC5_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="LevelCashVoix6"
      component={LevelCashVoix6Video}
      durationInFrames={LC6_DURATION}
      fps={LC6_FPS}
      width={1080}
      height={1920}
    />
  </>
);
