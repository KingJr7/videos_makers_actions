import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, lcSnap, lcSpring } from "../theme";

export const useLcSpring = (
  at: number,
  config: { damping: number; stiffness: number; mass: number } = lcSpring,
) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at * fps, fps, config });
};

export const LCReveal: React.FC<{
  at: number;
  children: React.ReactNode;
  fromY?: number;
  fromX?: number;
  fromScale?: number;
  config?: { damping: number; stiffness: number; mass: number };
  style?: React.CSSProperties;
}> = ({
  at,
  children,
  fromY = 26,
  fromX = 0,
  fromScale = 1,
  config = lcSpring,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at * fps, fps, config });
  return (
    <div
      style={{
        opacity: s,
        transform: `translate(${(1 - s) * fromX}px, ${(1 - s) * fromY}px) scale(${
          fromScale + (1 - fromScale) * s
        })`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const LCMask: React.FC<{
  at: number;
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ at, children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - (at + delay) * fps,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.8 },
  });
  return (
    <div style={{ overflow: "hidden", paddingBottom: "0.08em", ...style }}>
      <div
        style={{
          transform: `translateY(${(1 - s) * 112}%)`,
          opacity: Math.min(1, s * 1.4),
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const LCLine: React.FC<{
  at: number;
  width?: number | string;
  color?: string;
  height?: number;
  style?: React.CSSProperties;
}> = ({ at, width = 120, color = LC.green, height = 8, style }) => {
  const s = useLcSpring(at, lcSnap);
  return (
    <div
      style={{
        width,
        height,
        background: color,
        borderRadius: height,
        transform: `scaleX(${s})`,
        transformOrigin: "left center",
        ...style,
      }}
    />
  );
};

export const LCCounter: React.FC<{
  at: number;
  duration?: number;
  from?: number;
  to: number;
  suffix?: string;
  prefix?: string;
  format?: (n: number) => string;
  style?: React.CSSProperties;
}> = ({
  at,
  duration = 1.2,
  from = 0,
  to,
  suffix = "",
  prefix = "",
  format = (n) => Math.round(n).toLocaleString("fr-FR"),
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const value = interpolate(
    frame,
    [at * fps, (at + duration) * fps],
    [from, to],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <span style={style}>
      {prefix}
      {format(value)}
      {suffix}
    </span>
  );
};

export const LCFade: React.FC<{
  at: number;
  children: React.ReactNode;
  duration?: number;
  style?: React.CSSProperties;
}> = ({ at, children, duration = 0.4, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [at * fps, (at + duration) * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <div style={{ opacity, ...style }}>{children}</div>;
};
