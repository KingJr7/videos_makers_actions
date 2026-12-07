import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { LC_FPS, LC_SFX } from "../timing";

export const LcSfx: React.FC<{ cues?: typeof LC_SFX; fps?: number }> = ({
  cues = LC_SFX,
  fps = LC_FPS,
}) => (
  <>
    {cues.map((cue, index) => (
      <Sequence
        key={`${cue.src}-${index}`}
        from={Math.max(0, Math.round(cue.at * fps))}
        durationInFrames={Math.round(fps * 2.2)}
        layout="none"
      >
        <Audio src={staticFile(cue.src)} volume={cue.volume} />
      </Sequence>
    ))}
  </>
);
