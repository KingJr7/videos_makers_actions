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
import pages from "../data/voix5.pages.json";
import { LC5_DURATION, LC5_FPS, LC5_SFX, LC5_T } from "./timing";
import { SceneHook } from "./scenes/Hook";
import { SceneDaily } from "./scenes/Daily";
import { SceneCta } from "./scenes/Cta";
import { ScenePlatform } from "./scenes/Platform";
import { SceneMachines } from "./scenes/Machines";
import { SceneGains } from "./scenes/Gains";
import { SceneNetwork } from "./scenes/Network";
import { SceneAntiBetting } from "./scenes/AntiBetting";
import { SceneFinal } from "./scenes/Final";

const scenePages = pages as LcCaptionPage[];

const SceneAtFrame: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= LC5_T.hook.from && frame < LC5_T.hook.to) return <SceneHook />;
  if (frame >= LC5_T.daily.from && frame < LC5_T.daily.to)
    return <SceneDaily />;
  if (frame >= LC5_T.cta.from && frame < LC5_T.cta.to) return <SceneCta />;
  if (frame >= LC5_T.platform.from && frame < LC5_T.platform.to)
    return <ScenePlatform />;
  if (frame >= LC5_T.machines.from && frame < LC5_T.machines.to)
    return <SceneMachines />;
  if (frame >= LC5_T.gains.from && frame < LC5_T.gains.to)
    return <SceneGains />;
  if (frame >= LC5_T.network.from && frame < LC5_T.network.to)
    return <SceneNetwork />;
  if (frame >= LC5_T.antiBetting.from && frame < LC5_T.antiBetting.to)
    return <SceneAntiBetting />;
  return <SceneFinal />;
};

export const LevelCashVoix5Video: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneAtFrame frame={frame} />
      <LcCaptions pages={scenePages} />
      <LcChrome duration={LC5_DURATION} />
      <LcSfx cues={LC5_SFX} fps={LC5_FPS} />
      <Audio src={staticFile("levelcash/voix5_norm.wav")} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, LC5_DURATION - 90, LC5_DURATION],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};

export const LEVELCASH_VOIX5_DURATION = LC5_DURATION;
