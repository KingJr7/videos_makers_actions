import React from "react";

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1500 }}>
    {children}
  </div>
);

export const At: React.FC<{
  x: number;
  y: number;
  rot?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  z?: number;
}> = ({ x, y, rot = 0, children, style, z = 2 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%, -50%) rotate(${rot}deg)`,
      zIndex: z,
      ...style,
    }}
  >
    {children}
  </div>
);
