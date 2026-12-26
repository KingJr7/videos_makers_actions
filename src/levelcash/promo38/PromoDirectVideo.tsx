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
import { SceneProblem } from "./scenes/Problem";
import { SceneGoogle } from "./scenes/Google";
import { SceneMissions } from "./scenes/Missions";
import { SceneAccess } from "./scenes/Access";
import { SceneWarning } from "./scenes/Warning";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 10.6 },
  problem: { from: 10.6, to: 22.3 },
  google: { from: 22.3, to: 28.2 },
  missions: { from: 28.2, to: 34.2 },
  access: { from: 34.2, to: 43.0 },
  warning: { from: 43.0, to: 47.9 },
  final: { from: 47.9, to: 55.07 },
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

export const PromoDirectVideo38: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) { scene = <SceneHook from={s.hook.from} />; bounds = s.hook; }
  else if (t < s.problem.to) { scene = <SceneProblem from={s.problem.from} />; bounds = s.problem; }
  else if (t < s.google.to) { scene = <SceneGoogle from={s.google.from} />; bounds = s.google; }
  else if (t < s.missions.to) { scene = <SceneMissions from={s.missions.from} />; bounds = s.missions; }
  else if (t < s.access.to) { scene = <SceneAccess from={s.access.from} />; bounds = s.access; }
  else if (t < s.warning.to) { scene = <SceneWarning from={s.warning.from} />; bounds = s.warning; }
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
