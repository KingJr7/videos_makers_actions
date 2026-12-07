import React from "react";
import { C, BORDER, SHADOW, FONT_UI } from "../theme";

export const Sticker: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  rotate?: number;
  pad?: string;
  radius?: number;
  border?: number;
  shadow?: number;
  dashed?: boolean;
  font?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  bg = C.white,
  color = C.ink,
  rotate = 0,
  pad = "26px 34px",
  radius = 28,
  border = BORDER,
  shadow = SHADOW,
  dashed = false,
  font = FONT_UI,
  style,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      background: bg,
      color,
      padding: pad,
      borderRadius: radius,
      border: `${border}px ${dashed ? "dashed" : "solid"} ${C.ink}`,
      boxShadow: `${shadow}px ${shadow}px 0 ${C.ink}`,
      transform: `rotate(${rotate}deg)`,
      fontFamily: font,
      ...style,
    }}
  >
    {children}
  </div>
);
