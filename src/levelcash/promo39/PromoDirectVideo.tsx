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
import { SceneEndDay } from "./scenes/EndDay";
import { ScenePivot } from "./scenes/Pivot";
import { SceneGoogle } from "./scenes/Google";
import { SceneAccess } from "./scenes/Access";
import { SceneReality } from "./scenes/Reality";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 9.8 },
  endday: { from: 9.8, to: 15.2 },
  pivot: { from: 15.2, to: 20.8 },
  google: { from: 20.8, to: 27.0 },
  access: { from: 27.0, to: 36.3 },
  reality: { from: 36.3, to: 41.1 },
  final: { from: 41.1, to: 47.15 },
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

export const PromoDirectVideo39: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) { scene = <SceneHook from={s.hook.from} />; bounds = s.hook; }
  else if (t < s.endday.to) { scene = <SceneEndDay from={s.endday.from} />; bounds = s.endday; }
  else if (t < s.pivot.to) { scene = <ScenePivot from={s.pivot.from} />; bounds = s.pivot; }
  else if (t < s.google.to) { scene = <SceneGoogle from={s.google.from} />; bounds = s.google; }
  else if (t < s.access.to) { scene = <SceneAccess from={s.access.from} />; bounds = s.access; }
  else if (t < s.reality.to) { scene = <SceneReality from={s.reality.from} />; bounds = s.reality; }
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
