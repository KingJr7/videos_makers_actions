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
import { ScenePlatform1 } from "./scenes/Platform1";
import { ScenePlatform2 } from "./scenes/Platform2";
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

const config = staticFile("levelcash/data/voix15.promo.json") as unknown as PromoConfig;
const pages = staticFile("levelcash/data/voix15.pages.json") as unknown as LcCaptionPage[];

const SCENES = {
  hook: { from: 0, to: 7.08 },
  subscribe: { from: 7.08, to: 11.87 },
  platform1: { from: 11.87, to: 18.63 },
  platform2: { from: 18.63, to: 24.61 },
  howto: { from: 24.61, to: 29.14 },
  final: { from: 29.14, to: 34.0 },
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

export const PromoDirectVideo15: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({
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
  } else if (t < SCENES.platform1.to) {
    scene = <ScenePlatform1 from={SCENES.platform1.from} />;
    bounds = SCENES.platform1;
  } else if (t < SCENES.platform2.to) {
    scene = <ScenePlatform2 from={SCENES.platform2.from} />;
    bounds = SCENES.platform2;
  } else if (t < SCENES.howto.to) {
    scene = <SceneHowTo from={SCENES.howto.from} />;
    bounds = SCENES.howto;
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

export const PromoVideo15: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo15 config={config} pages={pages} />;
