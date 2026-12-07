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
import pages from "../data/voix3.pages.json";
import { LC3_DURATION, LC3_FPS, LC3_SFX, LC3_T } from "./timing";
import { SceneHook } from "./scenes/Hook";
import { SceneCompetition } from "./scenes/Competition";
import { SceneTease } from "./scenes/Tease";
import { SceneDaily } from "./scenes/Daily";
import {
  SceneBiz1Events,
  SceneBiz1Intro,
  SceneBiz1Model,
} from "./scenes/Biz1";
import {
  SceneBiz2Intro,
  SceneBiz2Model,
  SceneBiz2Problem,
} from "./scenes/Biz2";
import {
  SceneGains,
  SceneLcApp,
  SceneLcCapital,
} from "./scenes/LevelCash";
import { SceneCta, SceneFinal } from "./scenes/Outro";

const scenePages = pages as LcCaptionPage[];

const SceneAtFrame: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= LC3_T.hook.from && frame < LC3_T.hook.to) return <SceneHook />;
  if (frame >= LC3_T.competition.from && frame < LC3_T.competition.to)
    return <SceneCompetition />;
  if (frame >= LC3_T.tease.from && frame < LC3_T.tease.to) return <SceneTease />;
  if (frame >= LC3_T.daily.from && frame < LC3_T.daily.to) return <SceneDaily />;
  if (frame >= LC3_T.biz1Intro.from && frame < LC3_T.biz1Intro.to)
    return <SceneBiz1Intro />;
  if (frame >= LC3_T.biz1Events.from && frame < LC3_T.biz1Events.to)
    return <SceneBiz1Events />;
  if (frame >= LC3_T.biz1Model.from && frame < LC3_T.biz1Model.to)
    return <SceneBiz1Model />;
  if (frame >= LC3_T.biz2Intro.from && frame < LC3_T.biz2Intro.to)
    return <SceneBiz2Intro />;
  if (frame >= LC3_T.biz2Problem.from && frame < LC3_T.biz2Problem.to)
    return <SceneBiz2Problem />;
  if (frame >= LC3_T.biz2Model.from && frame < LC3_T.biz2Model.to)
    return <SceneBiz2Model />;
  if (frame >= LC3_T.lcCapital.from && frame < LC3_T.lcCapital.to)
    return <SceneLcCapital />;
  if (frame >= LC3_T.lcApp.from && frame < LC3_T.lcApp.to)
    return <SceneLcApp />;
  if (frame >= LC3_T.gains.from && frame < LC3_T.gains.to)
    return <SceneGains />;
  if (frame >= LC3_T.cta.from && frame < LC3_T.cta.to) return <SceneCta />;
  return <SceneFinal />;
};

export const LevelCashVoix3Video: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneAtFrame frame={frame} />
      <LcCaptions pages={scenePages} />
      <LcChrome duration={LC3_DURATION} />
      <LcSfx cues={LC3_SFX} fps={LC3_FPS} />
      <Audio src={staticFile("levelcash/voix3_norm.wav")} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, LC3_DURATION - 90, LC3_DURATION],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};

export const LEVELCASH_VOIX3_DURATION = LC3_DURATION;
