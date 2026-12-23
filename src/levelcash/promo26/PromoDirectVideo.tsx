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
import { SceneBiz2Demand } from "./scenes/Biz2Demand";
import { SceneBiz2Solution } from "./scenes/Biz2Solution";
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
  hook: { from: 0, to: 10.55 },
  subscribe: { from: 10.55, to: 16.3 },
  biz1intro: { from: 16.3, to: 25.35 },
  biz1demand: { from: 25.35, to: 36.95 },
  biz1solution: { from: 36.95, to: 43.95 },
  biz2intro: { from: 43.95, to: 52.7 },
  biz2demand: { from: 52.7, to: 64.1 },
  biz2solution: { from: 64.1, to: 69.8 },
  levelcash: { from: 69.8, to: 80.55 },
  howto: { from: 80.55, to: 85.25 },
  final: { from: 85.25, to: 87.327 },
};

type SceneRange = { from: number; to: number };

const getScene = (t: number, s: typeof SCENES): { node: React.ReactNode; bounds: SceneRange } => {
  if (t < s.hook.to) return { node: <SceneHook from={s.hook.from} />, bounds: s.hook };
  if (t < s.subscribe.to) return { node: <SceneSubscribe from={s.subscribe.from} />, bounds: s.subscribe };
  if (t < s.biz1intro.to) return { node: <SceneBiz1Intro from={s.biz1intro.from} />, bounds: s.biz1intro };
  if (t < s.biz1demand.to) return { node: <SceneBiz1Demand from={s.biz1demand.from} />, bounds: s.biz1demand };
  if (t < s.biz1solution.to) return { node: <SceneBiz1Solution from={s.biz1solution.from} />, bounds: s.biz1solution };
  if (t < s.biz2intro.to) return { node: <SceneBiz2Intro from={s.biz2intro.from} />, bounds: s.biz2intro };
  if (t < s.biz2demand.to) return { node: <SceneBiz2Demand from={s.biz2demand.from} />, bounds: s.biz2demand };
  if (t < s.biz2solution.to) return { node: <SceneBiz2Solution from={s.biz2solution.from} />, bounds: s.biz2solution };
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

export const PromoDirectVideo26: React.FC<{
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
