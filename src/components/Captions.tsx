import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import pagesData from "../data/pages.json";
import { C, FONT_CAPTION } from "../theme";

type Word = { text: string; start: number; end: number };
type Page = {
  index: number;
  start: number;
  end: number;
  nextStart: number;
  words: Word[];
};

const pages = pagesData as Page[];

const WordView: React.FC<{ word: Word; t: number; active: boolean }> = ({
  word,
  t,
  active,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - (word.start / 1000) * fps,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.5 },
  });
  const scale = interpolate(s, [0, 1], [0.7, 1]);
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: FONT_CAPTION,
        fontWeight: 900,
        fontSize: 64,
        lineHeight: 1.02,
        letterSpacing: "-0.015em",
        textTransform: "uppercase",
        color: active ? C.yellow : C.white,
        transform: `scale(${scale * (active ? 1.03 : 1)})`,
        transformOrigin: "50% 85%",
        opacity: Math.min(1, s * 2.4),
        padding: "0 0.06em",
      }}
    >
      {word.text}
    </span>
  );
};

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / fps) * 1000;

  const page = pages.find((p) => t >= p.start - 90 && t < p.nextStart);
  if (!page) return null;

  const back = spring({
    frame: frame - ((page.start - 90) / 1000) * fps,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.6 },
  });
  const scale = interpolate(back, [0, 1], [0.9, 1]);
  const y = interpolate(back, [0, 1], [24, 0]);

  let activeIndex = -1;
  for (let i = 0; i < page.words.length; i++) {
    if (t >= page.words[i].start) activeIndex = i;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 500,
        display: "flex",
        justifyContent: "center",
        zIndex: 60,
        paddingLeft: 60,
        paddingRight: 60,
      }}
    >
      <div
        style={{
          maxWidth: 960,
          background: C.ink,
          borderRadius: 26,
          border: `4px solid ${C.yellow}`,
          padding: "16px 34px 22px",
          transform: `translateY(${y}px) scale(${scale})`,
          opacity: Math.min(1, back * 1.8),
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: "0.3em",
          rowGap: "0.08em",
          boxShadow: "0 10px 0 rgba(12,36,29,0.35)",
        }}
      >
        {page.words.map((w, i) => (
          <WordView key={`${page.index}-${i}`} word={w} t={t} active={i === activeIndex} />
        ))}
      </div>
    </div>
  );
};
