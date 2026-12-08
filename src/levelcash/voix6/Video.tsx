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
import pages from "../data/voix6.pages.json";
import { LC6_DURATION, LC6_FPS, LC6_SFX, LC6_T } from "./timing";
import { SceneHook } from "./scenes/Hook";
import { SceneDaily } from "./scenes/Daily";
import { SceneBrand } from "./scenes/Brand";
import { SceneOpinions } from "./scenes/Opinions";
import { SceneAffiliate } from "./scenes/Affiliate";
import { SceneEarnings } from "./scenes/Earnings";
import { SceneCta } from "./scenes/Cta";
import { SceneFinal } from "./scenes/Final";

const scenePages = pages as LcCaptionPage[];

const SceneAtFrame: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= LC6_T.hook.from && frame < LC6_T.hook.to) return <SceneHook />;
  if (frame >= LC6_T.daily.from && frame < LC6_T.daily.to)
    return <SceneDaily />;
  if (frame >= LC6_T.brand.from && frame < LC6_T.brand.to)
    return <SceneBrand />;
  if (frame >= LC6_T.opinions.from && frame < LC6_T.opinions.to)
    return <SceneOpinions />;
  if (frame >= LC6_T.affiliate.from && frame < LC6_T.affiliate.to)
    return <SceneAffiliate />;
  if (frame >= LC6_T.earnings.from && frame < LC6_T.earnings.to)
    return <SceneEarnings />;
  if (frame >= LC6_T.cta.from && frame < LC6_T.cta.to) return <SceneCta />;
  return <SceneFinal />;
};

export const LevelCashVoix6Video: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneAtFrame frame={frame} />
      <LcCaptions pages={scenePages} />
      <LcChrome duration={LC6_DURATION} />
      <LcSfx cues={LC6_SFX} fps={LC6_FPS} />
      <Audio src={staticFile("levelcash/voix6_norm.wav")} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, LC6_DURATION - 90, LC6_DURATION],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};

export const LEVELCASH_VOIX6_DURATION = LC6_DURATION;
