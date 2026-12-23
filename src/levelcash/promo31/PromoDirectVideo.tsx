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
import { SceneContrast } from "./scenes/Contrast";
import { ScenePlatform } from "./scenes/Platform";
import { SceneMoney } from "./scenes/Money";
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
  hook: { from: 0, to: 11.25 },
  subscribe: { from: 11.25, to: 15.25 },
  contrast: { from: 15.25, to: 22.9 },
  platform: { from: 22.9, to: 31.55 },
  money: { from: 31.55, to: 35.0 },
  howto: { from: 35.0, to: 41.0 },
  final: { from: 41.0, to: 44.4 },
};

type SceneRange = { from: number; to: number };

const getScene = (t: number, s: typeof SCENES): { node: React.ReactNode; bounds: SceneRange } => {
  if (t < s.hook.to) return { node: <SceneHook from={s.hook.from} />, bounds: s.hook };
  if (t < s.subscribe.to) return { node: <SceneSubscribe from={s.subscribe.from} />, bounds: s.subscribe };
  if (t < s.contrast.to) return { node: <SceneContrast from={s.contrast.from} />, bounds: s.contrast };
  if (t < s.platform.to) return { node: <ScenePlatform from={s.platform.from} />, bounds: s.platform };
  if (t < s.money.to) return { node: <SceneMoney from={s.money.from} />, bounds: s.money };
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

export const PromoDirectVideo31: React.FC<{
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
