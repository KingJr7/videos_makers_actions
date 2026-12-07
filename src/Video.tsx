import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./components/Captions";
import { SfxLayer } from "./components/Sfx";
import { SceneHook } from "./scenes/SceneHook";
import { SceneACD } from "./scenes/SceneACD";
import { SceneUnivers } from "./scenes/SceneUnivers";
import { SceneStats } from "./scenes/SceneStats";
import { SceneSkills } from "./scenes/SceneSkills";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneCTA } from "./scenes/SceneCTA";
import { SceneLoop } from "./scenes/SceneLoop";
import { S } from "./timing";
import { C } from "./theme";

export const TikTokVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: C.paper }}>
      <Audio src={staticFile("voix_norm.wav")} volume={1} />
      <Audio src={staticFile("sfx/bg_music.mp3")} volume={0.08} />
      <SfxLayer />

      {frame < S.acd.from && <SceneHook />}
      {frame >= S.acd.from && frame < S.univers.from && <SceneACD />}
      {frame >= S.univers.from && frame < S.stats.from && <SceneUnivers />}
      {frame >= S.stats.from && frame < S.skills.from && <SceneStats />}
      {frame >= S.skills.from && frame < S.problem.from && <SceneSkills />}
      {frame >= S.problem.from && frame < S.cta.from && <SceneProblem />}
      {frame >= S.cta.from && frame < S.loop.from && <SceneCTA />}
      {frame >= S.loop.from && <SceneLoop />}

      <Captions />
    </AbsoluteFill>
  );
};
