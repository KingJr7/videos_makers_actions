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
import pages from "../data/voix4.pages.json";
import { LC4_DURATION, LC4_FPS, LC4_SFX, LC4_T } from "./timing";
import { SceneHook } from "./scenes/Hook";
import { SceneDaily } from "./scenes/Daily";
import { SceneApp } from "./scenes/App";
import { SceneAffiliation } from "./scenes/Affiliation";
import { SceneTest } from "./scenes/Test";
import { SceneCta } from "./scenes/Cta";
import { SceneFinal } from "./scenes/Final";

const scenePages = pages as LcCaptionPage[];

const SceneAtFrame: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= LC4_T.hook.from && frame < LC4_T.hook.to) return <SceneHook />;
  if (frame >= LC4_T.daily.from && frame < LC4_T.daily.to)
    return <SceneDaily />;
  if (frame >= LC4_T.app.from && frame < LC4_T.app.to) return <SceneApp />;
  if (frame >= LC4_T.affiliation.from && frame < LC4_T.affiliation.to)
    return <SceneAffiliation />;
  if (frame >= LC4_T.test.from && frame < LC4_T.test.to) return <SceneTest />;
  if (frame >= LC4_T.cta.from && frame < LC4_T.cta.to) return <SceneCta />;
  return <SceneFinal />;
};

export const LevelCashVoix4Video: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneAtFrame frame={frame} />
      <LcCaptions pages={scenePages} />
      <LcChrome duration={LC4_DURATION} />
      <LcSfx cues={LC4_SFX} fps={LC4_FPS} />
      <Audio src={staticFile("levelcash/voix4_norm.wav")} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, LC4_DURATION - 90, LC4_DURATION],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};

export const LEVELCASH_VOIX4_DURATION = LC4_DURATION;
