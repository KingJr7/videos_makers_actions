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
import { SceneSubscribe } from "./scenes/Subscribe";
import { SceneHowTo } from "./scenes/HowTo";
import { SceneApp } from "./scenes/App";
import { SceneResults } from "./scenes/Results";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 4.5 },
  subscribe: { from: 4.5, to: 9.15 },
  howto: { from: 9.15, to: 14.3 },
  app: { from: 14.3, to: 25.0 },
  results: { from: 25.0, to: 32.5 },
  final: { from: 32.5, to: 39.47 },
};

const SceneGate: React.FC<{ fromFrame: number; children: React.ReactNode }> = ({
  fromFrame,
  children,
}) => {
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

export const PromoDirectVideo37: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) {
    scene = <SceneHook from={s.hook.from} />;
    bounds = s.hook;
  } else if (t < s.subscribe.to) {
    scene = <SceneSubscribe from={s.subscribe.from} />;
    bounds = s.subscribe;
  } else if (t < s.howto.to) {
    scene = <SceneHowTo from={s.howto.from} />;
    bounds = s.howto;
  } else if (t < s.app.to) {
    scene = <SceneApp from={s.app.from} />;
    bounds = s.app;
  } else if (t < s.results.to) {
    scene = <SceneResults from={s.results.from} />;
    bounds = s.results;
  } else {
    scene = <SceneFinal from={s.final.from} />;
    bounds = s.final;
  }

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
          interpolate(
            f,
            [0, 45, config.duration - 90, config.duration],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};
