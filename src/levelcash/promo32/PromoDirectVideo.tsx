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
import { SceneCapital } from "./scenes/Capital";
import { SceneWay1 } from "./scenes/Way1";
import { SceneWay2 } from "./scenes/Way2";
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
  hook: { from: 0, to: 6.05 },
  subscribe: { from: 6.05, to: 10.3 },
  capital: { from: 10.3, to: 14.4 },
  way1: { from: 14.4, to: 20.95 },
  way2: { from: 20.95, to: 31.3 },
  money: { from: 31.3, to: 36.4 },
  howto: { from: 36.4, to: 42.65 },
  final: { from: 42.65, to: 45.68 },
};

type SceneRange = { from: number; to: number };

const getScene = (t: number, s: typeof SCENES): { node: React.ReactNode; bounds: SceneRange } => {
  if (t < s.hook.to) return { node: <SceneHook from={s.hook.from} />, bounds: s.hook };
  if (t < s.subscribe.to) return { node: <SceneSubscribe from={s.subscribe.from} />, bounds: s.subscribe };
  if (t < s.capital.to) return { node: <SceneCapital from={s.capital.from} />, bounds: s.capital };
  if (t < s.way1.to) return { node: <SceneWay1 from={s.way1.from} />, bounds: s.way1 };
  if (t < s.way2.to) return { node: <SceneWay2 from={s.way2.from} />, bounds: s.way2 };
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

export const PromoDirectVideo32: React.FC<{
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
