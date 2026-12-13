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
import { LC, LC_FONT } from "../theme";
import { LcBg } from "./scenes/LcBg";
import { LcCaptions } from "../components/LcCaptions";
import { LcSfx } from "../components/LcSfx";
import { SceneHook } from "./scenes/Hook";
import { SceneSubscribe } from "./scenes/Subscribe";
import { ScenePlatform } from "./scenes/Platform";
import { SceneHowTo } from "./scenes/HowTo";
import { SceneFinal } from "./scenes/Final";
import type { LcCaptionPage } from "../components/LcCaptions";

type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume: number }[];
};

const config = staticFile("levelcash/data/voix17.promo.json") as unknown as PromoConfig;
const pages = staticFile("levelcash/data/voix17.pages.json") as unknown as LcCaptionPage[];

const SCENES = {
  hook: { from: 0, to: 6.92 },
  subscribe: { from: 6.92, to: 11.39 },
  howto: { from: 11.39, to: 16.68 },
  platform: { from: 16.68, to: 22.07 },
  final: { from: 22.07, to: 30.0 },
};

const SceneGate: React.FC<{
  fromFrame: number;
  toFrame: number;
  children: React.ReactNode;
}> = ({ fromFrame, toFrame, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - fromFrame,
    fps,
    config: { damping: 26, stiffness: 150, mass: 0.7 },
    durationInFrames: 16,
  });
  const exit = interpolate(frame, [toFrame - 8, toFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enter, exit),
        transform: `scale(${1.018 - 0.018 * enter})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const PromoDirectVideo17: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({
  config,
  pages,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  let scene: React.ReactNode = null;
  let bounds = SCENES.hook;
  if (t >= SCENES.hook.from && t < SCENES.hook.to) {
    scene = <SceneHook from={SCENES.hook.from} />;
    bounds = SCENES.hook;
  } else if (t < SCENES.subscribe.to) {
    scene = <SceneSubscribe from={SCENES.subscribe.from} />;
    bounds = SCENES.subscribe;
  } else if (t < SCENES.howto.to) {
    scene = <SceneHowTo from={SCENES.howto.from} />;
    bounds = SCENES.howto;
  } else if (t < SCENES.platform.to) {
    scene = <ScenePlatform from={SCENES.platform.from} />;
    bounds = SCENES.platform;
  } else {
    scene = <SceneFinal from={SCENES.final.from} />;
    bounds = SCENES.final;
  }

  const audioFile = staticFile(config.audio);

  return (
    <>
      <Audio src={audioFile} endFrame={durationInFrames} />
      <LcSfx cues={config.sfx} fps={fps} />
      <LcBg />
      <SceneGate
        fromFrame={Math.round(bounds.from * fps)}
        toFrame={Math.round(bounds.to * fps)}
      >
        {scene}
      </SceneGate>
      <LcCaptions pages={pages} />
    </>
  );
};

export const PromoVideo17: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo17 config={config} pages={pages} />;
