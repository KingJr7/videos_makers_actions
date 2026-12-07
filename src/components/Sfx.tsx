import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { SFX } from "../timing";

export const SfxLayer: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {SFX.map((c, i) => (
        <Sequence
          key={i}
          from={Math.max(0, Math.round(c.at * fps))}
          layout="none"
          name={`sfx-${i}`}
        >
          <Audio src={staticFile(c.src)} volume={c.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
