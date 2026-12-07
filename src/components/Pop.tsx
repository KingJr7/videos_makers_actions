import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Pop: React.FC<{
  at: number;
  children: React.ReactNode;
  fromScale?: number;
  fromRotate?: number;
  rotate?: number;
  fromY?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  style?: React.CSSProperties;
}> = ({
  at,
  children,
  fromScale = 0.3,
  fromRotate = 0,
  rotate = 0,
  fromY = 0,
  damping = 11,
  stiffness = 210,
  mass = 0.7,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - at * fps,
    fps,
    config: { damping, stiffness, mass },
  });
  const scale = fromScale + (1 - fromScale) * s;
  const rot = fromRotate + (rotate - fromRotate) * s;
  const y = fromY * (1 - s);
  return (
    <div
      style={{
        transform: `translateY(${y}px) rotate(${rot}deg) scale(${scale})`,
        opacity: Math.min(1, s * 2.2),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
