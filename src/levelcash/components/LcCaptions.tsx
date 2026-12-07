import React from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import pages from "../data/pages.json";
import { LC, LC_FONT } from "../theme";

export type LcCaptionWord = { text: string; start: number; end: number };
export type LcCaptionPage = {
  index: number;
  start: number;
  end: number;
  nextStart: number;
  words: LcCaptionWord[];
};

const defaultPages = pages as LcCaptionPage[];

export const LcCaptions: React.FC<{ pages?: LcCaptionPage[] }> = ({
  pages: pageData,
}) => {
  const allPages = pageData ?? defaultPages;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = (frame / fps) * 1000;

  const page =
    [...allPages].reverse().find((p) => p.start <= time) ?? allPages[0];

  const activeIndex = page.words.reduce(
    (acc, word, index) => (word.start <= time ? index : acc),
    -1,
  );

  const enter = spring({
    frame: frame - (page.start / 1000) * fps,
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 326,
        display: "flex",
        justifyContent: "center",
        padding: "0 70px",
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity: enter,
          transform: `translateY(${(1 - enter) * 22}px)`,
          maxWidth: 940,
          borderRadius: 24,
          border: "1px solid rgba(6,6,15,0.09)",
          background: "rgba(255,255,255,0.80)",
          boxShadow: "0 22px 60px rgba(6,6,15,0.10)",
          backdropFilter: "blur(18px)",
          padding: "15px 22px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 2,
          rowGap: 3,
          fontFamily: LC_FONT,
          fontSize: 50,
          fontWeight: 600,
          lineHeight: 1.18,
          letterSpacing: "-0.035em",
          color: LC.ink,
        }}
      >
        {page.words.map((word, index) => {
          const active = index === activeIndex;
          const past = activeIndex >= 0 && index < activeIndex;
          return (
            <span
              key={`${page.index}-${index}`}
              style={{
                display: "inline-block",
                padding: "1px 8px 3px",
                borderRadius: 12,
                background: active ? LC.green : "transparent",
                color: LC.ink,
                fontWeight: active ? 800 : 600,
                opacity: active ? 1 : past ? 0.74 : 0.26,
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
