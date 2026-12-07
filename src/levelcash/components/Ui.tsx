import React from "react";
import { LC, LC_FONT } from "../theme";
import { LCReveal, useLcSpring } from "./Motion";

export const LcLabel: React.FC<{
  at: number;
  children: React.ReactNode;
  tone?: "light" | "green" | "dark";
  style?: React.CSSProperties;
}> = ({ at, children, tone = "light", style }) => {
  const tones = {
    light: {
      background: "rgba(255,255,255,0.72)",
      border: "1px solid rgba(6,6,15,0.10)",
      color: LC.ink,
    },
    green: {
      background: LC.green,
      border: `1px solid ${LC.green}`,
      color: LC.ink,
    },
    dark: {
      background: LC.ink,
      border: `1px solid ${LC.ink}`,
      color: LC.white,
    },
  }[tone];

  return (
    <LCReveal at={at} fromY={14} style={style}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "9px 16px",
          borderRadius: 100,
          fontFamily: LC_FONT,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "0.15em",
          wordSpacing: "0.1em",
          lineHeight: 1,
          boxShadow: "0 8px 24px rgba(6,6,15,0.05)",
          ...tones,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: tone === "dark" ? LC.green : LC.greenDark,
            display: "inline-block",
          }}
        />
        {children}
      </div>
    </LCReveal>
  );
};

export const LcHighlight: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <span
    style={{
      display: "inline-block",
      background: LC.green,
      color: LC.ink,
      borderRadius: 18,
      padding: "0 16px 4px",
      margin: "0 -4px",
      ...style,
    }}
  >
    {children}
  </span>
);

export const LcFootnote: React.FC<{
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ at, children, style }) => (
  <LCReveal at={at} fromY={12}>
    <div
      style={{
        fontFamily: LC_FONT,
        fontSize: 17,
        fontWeight: 600,
        letterSpacing: "0.06em",
        color: LC.muted,
        ...style,
      }}
    >
      {children}
    </div>
  </LCReveal>
);

export const LcRule: React.FC<{
  at: number;
  width?: number;
  color?: string;
}> = ({ at, width = 88, color = LC.green }) => {
  const s = useLcSpring(at);
  return (
    <div
      style={{
        width,
        height: 7,
        borderRadius: 7,
        background: color,
        transform: `scaleX(${s})`,
        transformOrigin: "left center",
      }}
    />
  );
};

