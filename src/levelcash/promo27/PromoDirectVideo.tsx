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
import { SceneBiz1Audience } from "./scenes/Biz1Audience";
import { SceneBiz1Method } from "./scenes/Biz1Method";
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
  hook: { from: 0, to: 8.55 },
  subscribe: { from: 8.55, to: 13.1 },
  biz1intro: { from: 13.1, to: 16.3 },
  biz1demand: { from: 16.3, to: 24.2 },
  biz1audience: { from: 24.2, to: 28.65 },
  biz1method: { from: 28.65, to: 34.6 },
  biz1solution: { from: 34.6, to: 38.6 },
  biz2intro: { from: 38.6, to: 47.4 },
  levelcash: { from: 47.4, to: 51.9 },
  howto: { from: 51.9, to: 56.5 },
  final: { from: 56.5, to: 59.089 },
};

type SceneRange = { from: number; to: number };

const getScene = (t: number, s: typeof SCENES): { node: React.ReactNode; bounds: SceneRange } => {
  if (t < s.hook.to) return { node: <SceneHook from={s.hook.from} />, bounds: s.hook };
  if (t < s.subscribe.to) return { node: <SceneSubscribe from={s.subscribe.from} />, bounds: s.subscribe };
  if (t < s.biz1intro.to) return { node: <SceneBiz1Intro from={s.biz1intro.from} />, bounds: s.biz1intro };
  if (t < s.biz1demand.to) return { node: <SceneBiz1Demand from={s.biz1demand.from} />, bounds: s.biz1demand };
  if (t < s.biz1audience.to) return { node: <SceneBiz1Audience from={s.biz1audience.from} />, bounds: s.biz1audience };
  if (t < s.biz1method.to) return { node: <SceneBiz1Method from={s.biz1method.from} />, bounds: s.biz1method };
  if (t < s.biz1solution.to) return { node: <SceneBiz1Solution from={s.biz1solution.from} />, bounds: s.biz1solution };
  if (t < s.biz2intro.to) return { node: <SceneBiz2Intro from={s.biz2intro.from} />, bounds: s.biz2intro };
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

export const PromoDirectVideo27: React.FC<{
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
