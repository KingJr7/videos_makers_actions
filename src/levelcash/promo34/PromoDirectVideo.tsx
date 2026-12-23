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
import { SceneBiz1Intro } from "./scenes/Biz1Intro";
import { SceneBiz1Demand } from "./scenes/Biz1Demand";
import { SceneBiz1Solution } from "./scenes/Biz1Solution";
import { SceneBiz2Intro } from "./scenes/Biz2Intro";
import { SceneLevelCash } from "./scenes/LevelCash";
import { SceneHowTo } from "./scenes/HowTo";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 8.7 },
  subscribe: { from: 8.7, to: 12.8 },
  biz1Intro: { from: 12.8, to: 16.5 },
  biz1Demand: { from: 16.5, to: 25.2 },
  biz1Solution: { from: 25.2, to: 30.05 },
  biz2Intro: { from: 30.05, to: 33.75 },
  levelcash: { from: 33.75, to: 43.15 },
  howto: { from: 43.15, to: 46.65 },
  final: { from: 46.65, to: 48.8 },
};

type SceneRange = { from: number; to: number };

const getScene = (t: number, s: typeof SCENES): { node: React.ReactNode; bounds: SceneRange } => {
  if (t < s.hook.to) return { node: <SceneHook from={s.hook.from} />, bounds: s.hook };
  if (t < s.subscribe.to) return { node: <SceneSubscribe from={s.subscribe.from} />, bounds: s.subscribe };
  if (t < s.biz1Intro.to) return { node: <SceneBiz1Intro from={s.biz1Intro.from} />, bounds: s.biz1Intro };
  if (t < s.biz1Demand.to) return { node: <SceneBiz1Demand from={s.biz1Demand.from} />, bounds: s.biz1Demand };
  if (t < s.biz1Solution.to) return { node: <SceneBiz1Solution from={s.biz1Solution.from} />, bounds: s.biz1Solution };
  if (t < s.biz2Intro.to) return { node: <SceneBiz2Intro from={s.biz2Intro.from} />, bounds: s.biz2Intro };
  if (t < s.levelcash.to) return { node: <SceneLevelCash from={s.levelcash.from} />, bounds: s.levelcash };
  if (t < s.howto.to) return { node: <SceneHowTo from={s.howto.from} />, bounds: s.howto };
  return { node: <SceneFinal from={s.final.from} />, bounds: s.final };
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

export const PromoDirectVideo34: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const { node: scene, bounds } = getScene(t, SCENES);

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
