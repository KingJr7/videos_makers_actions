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
import { SceneGoogle } from "./scenes/Google";
import { ScenePrincipe } from "./scenes/Principe";
import { SceneInscription } from "./scenes/Inscription";
import { SceneAttention } from "./scenes/Attention";
import { SceneStop } from "./scenes/Stop";
import { SceneOutro } from "./scenes/Outro";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 5.0 },
  google: { from: 5.0, to: 12.4 },
  principe: { from: 12.4, to: 21.7 },
  inscription: { from: 21.7, to: 25.9 },
  attention: { from: 25.9, to: 33.4 },
  stop: { from: 33.4, to: 38.8 },
  outro: { from: 38.8, to: 41.72 },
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

export const PromoDirectVideo42: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) { scene = <SceneHook from={s.hook.from} />; bounds = s.hook; }
  else if (t < s.google.to) { scene = <SceneGoogle from={s.google.from} />; bounds = s.google; }
  else if (t < s.principe.to) { scene = <ScenePrincipe from={s.principe.from} />; bounds = s.principe; }
  else if (t < s.inscription.to) { scene = <SceneInscription from={s.inscription.from} />; bounds = s.inscription; }
  else if (t < s.attention.to) { scene = <SceneAttention from={s.attention.from} />; bounds = s.attention; }
  else if (t < s.stop.to) { scene = <SceneStop from={s.stop.from} />; bounds = s.stop; }
  else { scene = <SceneOutro from={s.outro.from} />; bounds = s.outro; }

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
