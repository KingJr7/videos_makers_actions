import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LC } from "../theme";

export const LcBg: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(165deg, #FFFFFF 0%, #FCFEFC 42%, #EFFAF1 72%, #E5F7E8 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 88% 16%, rgba(92,200,100,0.22), transparent 34%), radial-gradient(circle at 8% 82%, rgba(92,200,100,0.16), transparent 32%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,6,15,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,6,15,0.032) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          border: `1px solid ${LC.green}`,
          opacity: 0.18,
          right: -220,
          top: 210,
          transform: `translateY(${Math.sin(t * 0.5) * 12}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          border: `1px solid ${LC.ink}`,
          opacity: 0.07,
          left: -190,
          bottom: 250,
          transform: `translateY(${Math.sin(t * 0.65 + 1.2) * 10}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 16,
          height: 16,
          borderRadius: 5,
          background: LC.green,
          right: 120,
          top: 360,
          opacity: 0.7,
          transform: `rotate(${18 + Math.sin(t * 0.8) * 8}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: LC.ink,
          left: 92,
          top: 980,
          opacity: 0.35,
        }}
      />
    </AbsoluteFill>
  );
};
