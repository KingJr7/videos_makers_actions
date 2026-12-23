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
import { SceneStep1 } from "./scenes/Step1";
import { SceneStep2 } from "./scenes/Step2";
import { SceneStep3 } from "./scenes/Step3";
import { SceneAffiliation } from "./scenes/Affiliation";
import { SceneMoney } from "./scenes/Money";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 9.0 },
  subscribe: { from: 9.0, to: 13.25 },
  step1: { from: 13.25, to: 18.3 },
  step2: { from: 18.3, to: 24.2 },
  step3: { from: 24.2, to: 30.35 },
  affiliation: { from: 30.35, to: 38.75 },
  money: { from: 38.75, to: 44.6 },
  final: { from: 44.6, to: 46.759 },
};

type SceneRange = { from: number; to: number };

const getScene = (t: number, s: typeof SCENES): { node: React.ReactNode; bounds: SceneRange } => {
  if (t < s.hook.to) return { node: <SceneHook from={s.hook.from} />, bounds: s.hook };
  if (t < s.subscribe.to) return { node: <SceneSubscribe from={s.subscribe.from} />, bounds: s.subscribe };
  if (t < s.step1.to) return { node: <SceneStep1 from={s.step1.from} />, bounds: s.step1 };
  if (t < s.step2.to) return { node: <SceneStep2 from={s.step2.from} />, bounds: s.step2 };
  if (t < s.step3.to) return { node: <SceneStep3 from={s.step3.from} />, bounds: s.step3 };
  if (t < s.affiliation.to) return { node: <SceneAffiliation from={s.affiliation.from} />, bounds: s.affiliation };
  if (t < s.money.to) return { node: <SceneMoney from={s.money.from} />, bounds: s.money };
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

export const PromoDirectVideo28: React.FC<{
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
