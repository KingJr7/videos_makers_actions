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
import { SceneIntro } from "./scenes/Intro";
import { SceneBasket } from "./scenes/Basket";
import { SceneBasketOffer } from "./scenes/BasketOffer";
import { SceneVentilo } from "./scenes/Ventilo";
import { SceneVentiloRent } from "./scenes/VentiloRent";
import { SceneBusiness3 } from "./scenes/Business3";
import { SceneGoogle } from "./scenes/Google";
import { SceneFinal } from "./scenes/Final";

export type PromoConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

const SCENES = {
  hook: { from: 0, to: 6.7 },
  intro: { from: 6.7, to: 14.0 },
  basket: { from: 14.0, to: 22.6 },
  basketOffer: { from: 22.6, to: 28.1 },
  ventilo: { from: 28.1, to: 38.7 },
  ventiloRent: { from: 38.7, to: 43.5 },
  business3: { from: 43.5, to: 52.7 },
  google: { from: 52.7, to: 58.55 },
  final: { from: 58.55, to: 61.31 },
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

export const PromoDirectVideo45B: React.FC<{ config: PromoConfig; pages: LcCaptionPage[] }> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  let bounds = s.hook;
  if (t < s.hook.to) { scene = <SceneHook from={s.hook.from} />; bounds = s.hook; }
  else if (t < s.intro.to) { scene = <SceneIntro from={s.intro.from} />; bounds = s.intro; }
  else if (t < s.basket.to) { scene = <SceneBasket from={s.basket.from} />; bounds = s.basket; }
  else if (t < s.basketOffer.to) { scene = <SceneBasketOffer from={s.basketOffer.from} />; bounds = s.basketOffer; }
  else if (t < s.ventilo.to) { scene = <SceneVentilo from={s.ventilo.from} />; bounds = s.ventilo; }
  else if (t < s.ventiloRent.to) { scene = <SceneVentiloRent from={s.ventiloRent.from} />; bounds = s.ventiloRent; }
  else if (t < s.business3.to) { scene = <SceneBusiness3 from={s.business3.from} />; bounds = s.business3; }
  else if (t < s.google.to) { scene = <SceneGoogle from={s.google.from} />; bounds = s.google; }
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
