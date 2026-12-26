import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC } from "../theme";
import { LcBg } from "../components/LcBg";
import { LcCaptions, LcCaptionPage } from "../components/LcCaptions";
import { LcChrome } from "../components/LcChrome";
import { LcSfx } from "../components/LcSfx";
import { SceneHook } from "./scenes/Hook";
import { SceneIntro } from "./scenes/Intro";
import { ScenePlatform } from "./scenes/Platform";
import { SceneActivation } from "./scenes/Activation";
import { SceneDisclaimer } from "./scenes/Disclaimer";
import { SceneEngagement } from "./scenes/Engagement";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 7.0 },
  intro: { from: 7.0, to: 13.6 },
  platform: { from: 13.6, to: 19.3 },
  activation: { from: 19.3, to: 29.1 },
  disclaimer: { from: 29.1, to: 33.4 },
  engagement: { from: 33.4, to: 38.6 },
  final: { from: 38.6, to: 41.95 },
};

const SceneGate: React.FC<{ fromFrame: number; children: React.ReactNode }> = ({ fromFrame, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - fromFrame,
    fps,
    config: { damping: 26, stiffness: 150, mass: 0.7 },
    durationInFrames: 16,
  });
  return (
    <AbsoluteFill style={{ opacity: enter, transform: `scale(${1.018 - 0.018 * enter})` }}>
      {children}
    </AbsoluteFill>
  );
};

export const PromoDirectVideo40: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) { scene = <SceneHook from={s.hook.from} />; bounds = s.hook; }
  else if (t < s.intro.to) { scene = <SceneIntro from={s.intro.from} />; bounds = s.intro; }
  else if (t < s.platform.to) { scene = <ScenePlatform from={s.platform.from} />; bounds = s.platform; }
  else if (t < s.activation.to) { scene = <SceneActivation from={s.activation.from} />; bounds = s.activation; }
  else if (t < s.disclaimer.to) { scene = <SceneDisclaimer from={s.disclaimer.from} />; bounds = s.disclaimer; }
  else if (t < s.engagement.to) { scene = <SceneEngagement from={s.engagement.from} />; bounds = s.engagement; }
  else { scene = <SceneFinal from={s.final.from} />; bounds = s.final; }

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneGate fromFrame={Math.round(bounds.from * config.fps)}>{scene}</SceneGate>
      <LcCaptions pages={pages} />
      <LcChrome duration={config.duration} />
      <LcSfx cues={config.sfx} fps={config.fps} />
      <Audio src={staticFile(config.audio)} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(f, [0, 45, config.duration - 90, config.duration], [0, 0.075, 0.075, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }
      />
    </AbsoluteFill>
  );
};
