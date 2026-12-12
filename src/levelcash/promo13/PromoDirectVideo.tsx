import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { LC } from "../theme";
import { LcBg } from "../components/LcBg";
import { LcCaptions, LcCaptionPage } from "../components/LcCaptions";
import { LcChrome } from "../components/LcChrome";
import { LcSfx } from "../components/LcSfx";
import { SceneHook } from "./scenes/Hook";
import { SceneSubscribe } from "./scenes/Subscribe";
import { SceneHowTo } from "./scenes/HowTo";
import { SceneMissions } from "./scenes/Missions";
import { SceneWithdraw } from "./scenes/Withdraw";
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
  hook: { from: 0, to: 6.7 },
  subscribe: { from: 6.7, to: 12.79 },
  howto: { from: 12.79, to: 17.53 },
  missions: { from: 17.53, to: 27.65 },
  withdraw: { from: 27.65, to: 35.36 },
  referral: { from: 35.36, to: 42.59 },
  final: { from: 42.59, to: 50.4 },
};

export const PromoDirectVideo13: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const s = SCENES;

  let scene: React.ReactNode = null;
  if (t >= s.hook.from && t < s.hook.to) scene = <SceneHook from={s.hook.from} />;
  else if (t < s.subscribe.to) scene = <SceneSubscribe from={s.subscribe.from} />;
  else if (t < s.howto.to) scene = <SceneHowTo from={s.howto.from} />;
  else if (t < s.missions.to) scene = <SceneMissions from={s.missions.from} />;
  else if (t < s.withdraw.to) scene = <SceneWithdraw from={s.withdraw.from} />;
  else if (t < s.referral.to) scene = <SceneReferral from={s.referral.from} />;
  else scene = <SceneFinal from={s.final.from} />;

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      {scene}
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
