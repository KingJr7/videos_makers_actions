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
import { SceneInvest } from "./scenes/Invest";
import { SceneReferral } from "./scenes/Referral";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 6.29 },
  subscribe: { from: 6.29, to: 11.88 },
  howto: { from: 11.88, to: 16.37 },
  invest: { from: 16.37, to: 26.96 },
  referral: { from: 26.96, to: 31.86 },
  final: { from: 31.86, to: 38.43 },
};

const SceneGate: React.FC<{
  fromFrame: number;
  toFrame: number;
  children: React.ReactNode;
}> = ({ fromFrame, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - fromFrame,
    fps,
    config: { damping: 26, stiffness: 150, mass: 0.7 },
    durationInFrames: 16,
  });
  return (
    <AbsoluteFill
      style={{
        opacity: enter,
        transform: `scale(${1.018 - 0.018 * enter})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const PromoDirectVideo14: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t >= s.hook.from && t < s.hook.to) {
    scene = <SceneHook from={s.hook.from} />;
    bounds = s.hook;
  } else if (t < s.subscribe.to) {
    scene = <SceneSubscribe from={s.subscribe.from} />;
    bounds = s.subscribe;
  } else if (t < s.howto.to) {
    scene = <SceneHowTo from={s.howto.from} />;
    bounds = s.howto;
  } else if (t < s.invest.to) {
    scene = <SceneInvest from={s.invest.from} />;
    bounds = s.invest;
  } else if (t < s.referral.to) {
    scene = <SceneReferral from={s.referral.from} />;
    bounds = s.referral;
  } else {
    scene = <SceneFinal from={s.final.from} />;
    bounds = s.final;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneGate
        fromFrame={Math.round(bounds.from * config.fps)}
        toFrame={Math.round(bounds.to * config.fps)}
      >
        {scene}
      </SceneGate>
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
