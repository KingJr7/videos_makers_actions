import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { LC } from "./theme";
import { LC_DURATION, LC_T } from "./timing";
import { LcBg } from "./components/LcBg";
import { LcChrome } from "./components/LcChrome";
import { LcCaptions } from "./components/LcCaptions";
import { LcSfx } from "./components/LcSfx";
import { SceneQuote } from "./scenes/Quote";
import { SceneRealization } from "./scenes/Realization";
import { SceneShortages } from "./scenes/Shortages";
import { SceneComplaints } from "./scenes/Complaints";
import { SceneTurn } from "./scenes/Turn";
import { SceneApp } from "./scenes/App";
import { SceneProof } from "./scenes/Proof";
import { SceneCta } from "./scenes/Cta";

const SceneAtFrame: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= LC_T.quote.from && frame < LC_T.quote.to) return <SceneQuote />;
  if (frame >= LC_T.realization.from && frame < LC_T.realization.to)
    return <SceneRealization />;
  if (frame >= LC_T.shortages.from && frame < LC_T.shortages.to)
    return <SceneShortages />;
  if (frame >= LC_T.complaints.from && frame < LC_T.complaints.to)
    return <SceneComplaints />;
  if (frame >= LC_T.turn.from && frame < LC_T.turn.to) return <SceneTurn />;
  if (frame >= LC_T.app.from && frame < LC_T.app.to) return <SceneApp />;
  if (frame >= LC_T.proof.from && frame < LC_T.proof.to) return <SceneProof />;
  return <SceneCta />;
};

export const LevelCashVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneAtFrame frame={frame} />
      <LcCaptions />
      <LcChrome />
      <LcSfx />
      <Audio src={staticFile("levelcash/voix2_norm.wav")} volume={1} />
      <Audio
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, LC_DURATION - 60, LC_DURATION],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};

export const LEVELCASH_DURATION = LC_DURATION;
