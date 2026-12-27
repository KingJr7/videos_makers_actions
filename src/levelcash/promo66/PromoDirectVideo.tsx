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
import { SceneBiz1Detail } from "./scenes/Biz1Detail";
import { SceneBiz1Solution } from "./scenes/Biz1Solution";
import { SceneBiz2Intro } from "./scenes/Biz2Intro";
import { SceneBiz2Detail } from "./scenes/Biz2Detail";
import { SceneBiz2Profit } from "./scenes/Biz2Profit";
import { SceneLevelCash } from "./scenes/LevelCash";
import { SceneHowTo } from "./scenes/HowTo";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig66 = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 9.4 },
  subscribe: { from: 9.4, to: 13.4 },
  biz1Intro: { from: 13.4, to: 17.1 },
  biz1Detail: { from: 17.1, to: 25.8 },
  biz1Solution: { from: 25.8, to: 29.25 },
  biz2Intro: { from: 29.25, to: 31.7 },
  biz2Detail: { from: 31.7, to: 37.7 },
  biz2Profit: { from: 37.7, to: 43.9 },
  levelCash: { from: 43.9, to: 53.45 },
  howTo: { from: 53.45, to: 59.75 },
  final: { from: 59.75, to: 61.73 },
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
  return <AbsoluteFill style={{ opacity: enter, transform: `scale(${1.018 - 0.018 * enter})` }}>{children}</AbsoluteFill>;
};

export const PromoDirectVideo66: React.FC<{
  config: PromoConfig66;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) { scene = <SceneHook from={s.hook.from} />; bounds = s.hook; }
  else if (t < s.subscribe.to) { scene = <SceneSubscribe from={s.subscribe.from} />; bounds = s.subscribe; }
  else if (t < s.biz1Intro.to) { scene = <SceneBiz1Intro from={s.biz1Intro.from} />; bounds = s.biz1Intro; }
  else if (t < s.biz1Detail.to) { scene = <SceneBiz1Detail from={s.biz1Detail.from} />; bounds = s.biz1Detail; }
  else if (t < s.biz1Solution.to) { scene = <SceneBiz1Solution from={s.biz1Solution.from} />; bounds = s.biz1Solution; }
  else if (t < s.biz2Intro.to) { scene = <SceneBiz2Intro from={s.biz2Intro.from} />; bounds = s.biz2Intro; }
  else if (t < s.biz2Detail.to) { scene = <SceneBiz2Detail from={s.biz2Detail.from} />; bounds = s.biz2Detail; }
  else if (t < s.biz2Profit.to) { scene = <SceneBiz2Profit from={s.biz2Profit.from} />; bounds = s.biz2Profit; }
  else if (t < s.levelCash.to) { scene = <SceneLevelCash from={s.levelCash.from} />; bounds = s.levelCash; }
  else if (t < s.howTo.to) { scene = <SceneHowTo from={s.howTo.from} />; bounds = s.howTo; }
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
