import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { LC } from "../theme";
import { LcBg } from "../components/LcBg";
import { LcCaptions, LcCaptionPage } from "../components/LcCaptions";
import { LcChrome } from "../components/LcChrome";
import { LcSfx } from "../components/LcSfx";
import type { LcCue } from "../timing";

export interface PromoConfig {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: LcCue[];
}

export const PromoVideo: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({
  config,
  pages,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <LcCaptions pages={pages} />
      <LcChrome duration={config.duration} />
      <LcSfx cues={config.sfx} fps={config.fps} />
      <Audio src={staticFile(config.audio)} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) => 0.075}
      />
    </AbsoluteFill>
  );
};
