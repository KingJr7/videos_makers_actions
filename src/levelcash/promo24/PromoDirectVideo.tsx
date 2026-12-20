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
import { ScenePlatform } from "./scenes/Platform";
import { SceneMechanics } from "./scenes/Mechanics";
import { SceneAdvantage } from "./scenes/Advantage";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 5.8 },
  subscribe: { from: 5.8, to: 11.5 },
  howto: { from: 11.5, to: 16.0 },
  platform: { from: 16.0, to: 20.8 },
  mechanics: { from: 20.8, to: 31.0 },
  advantage: { from: 31.0, to: 35.9 },
  final: { from: 35.9, to: 42.84 },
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

export const PromoDirectVideo24: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) {
    scene = <SceneHook from={s.hook.from} />;
    bounds = s.hook;
  } else if (t < s.subscribe.to) {
    scene = <SceneSubscribe from={s.subscribe.from} />;
    bounds = s.subscribe;
  } else if (t < s.howto.to) {
    scene = <SceneHowTo from={s.howto.from} />;
    bounds = s.howto;
  } else if (t < s.platform.to) {
    scene = <ScenePlatform from={s.platform.from} />;
    bounds = s.platform;
  } else if (t < s.mechanics.to) {
    scene = <SceneMechanics from={s.mechanics.from} />;
    bounds = s.mechanics;
  } else if (t < s.advantage.to) {
    scene = <SceneAdvantage from={s.advantage.from} />;
    bounds = s.advantage;
  } else {
    scene = <SceneFinal from={s.final.from} />;
    bounds = s.final;
  }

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
