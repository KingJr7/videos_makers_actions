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
import type { BusinessConfig } from "./types";
import { SceneHook } from "./scenes/Hook";
import { SceneIntro } from "./scenes/Intro";
import { SceneRental } from "./scenes/Rental";
import { SceneLevelCash } from "./scenes/LevelCash";
import { SceneCta } from "./scenes/Cta";
import { SceneFinal } from "./scenes/Final";

const SceneAtFrame: React.FC<{ frame: number; config: BusinessConfig }> = ({
  frame,
  config,
}) => {
  const f = config.fps;
  const s = config.scenes;
  if (frame >= s.hook.from * f && frame < s.hook.to * f)
    return <SceneHook from={s.hook.from} oppAt={config.cues.hookOpp} />;
  if (frame >= s.intro.from * f && frame < s.intro.to * f)
    return (
      <SceneIntro
        from={s.intro.from}
        studentsAt={config.cues.introStudents}
        subAt={config.cues.introSub}
      />
    );
  if (frame >= s.biz1.from * f && frame < s.biz1.to * f)
    return (
      <SceneRental
        item={config.biz1}
        index={1}
        from={s.biz1.from}
        examplesAt={config.cues.biz1Examples}
        buyAt={config.cues.biz1Buy}
        rentAt={config.cues.biz1Rent}
        footnoteAt={s.biz1.from + (s.biz1.to - s.biz1.from) * 0.84}
      />
    );
  if (frame >= s.biz2.from * f && frame < s.biz2.to * f)
    return (
      <SceneRental
        item={config.biz2}
        index={2}
        from={s.biz2.from}
        examplesAt={config.cues.biz2Examples}
        buyAt={config.cues.biz2Buy}
        rentAt={config.cues.biz2Rent}
        footnoteAt={s.biz2.from + (s.biz2.to - s.biz2.from) * 0.84}
      />
    );
  if (frame >= s.levelcash.from * f && frame < s.levelcash.to * f)
    return (
      <SceneLevelCash
        from={s.levelcash.from}
        capitalAt={config.cues.lcCapital}
        avisAt={config.cues.lcAvis}
        affiliationAt={config.cues.lcAffiliation}
        amountAt={config.cues.lcAmount}
      />
    );
  if (frame >= s.cta.from * f && frame < s.cta.to * f)
    return (
      <SceneCta
        from={s.cta.from}
        to={s.cta.to}
        typeAt={config.cues.ctaType}
        resultAt={config.cues.ctaResult}
      />
    );
  return (
    <SceneFinal
      from={s.final.from}
      questionAt={config.cues.finalQuestion}
    />
  );
};

export const BusinessVideo: React.FC<{
  config: BusinessConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneAtFrame frame={frame} config={config} />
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
