import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC } from "../theme";
import { LcBg } from "../components/LcBg";
import { LcCaptions, LcCaptionPage } from "../components/LcCaptions";
import { LcChrome } from "../components/LcChrome";
import { LcSfx } from "../components/LcSfx";
import {
  SeriesBusinessDetail,
  SeriesBusinessIntro,
  SeriesBusinessSolution,
  type SeriesCopy,
  SeriesFinal,
  SeriesHook,
  SeriesHowTo,
  SeriesLevelCash,
  type SeriesSlug,
  SeriesSubscribe,
} from "./SeriesScenes";

export type SeriesPromoConfig = {
  slug: SeriesSlug;
  audio: string;
  duration: number;
  fps: number;
  sfx: { at: number; src: string; volume?: number }[];
};

type SceneKey =
  | "hook"
  | "subscribe"
  | "firstIntro"
  | "firstDetail"
  | "firstSolution"
  | "secondIntro"
  | "secondDetail"
  | "secondSolution"
  | "levelCash"
  | "howTo"
  | "final";

type SceneRange = { from: number; to: number };
type SceneMap = Record<SceneKey, SceneRange>;

const SCENES: Record<SeriesSlug, SceneMap> = {
  voix45: {
    hook: { from: 0, to: 6.15 },
    subscribe: { from: 6.15, to: 10.7 },
    firstIntro: { from: 10.7, to: 15.35 },
    firstDetail: { from: 15.35, to: 21.3 },
    firstSolution: { from: 21.3, to: 25.85 },
    secondIntro: { from: 25.85, to: 29.35 },
    secondDetail: { from: 29.35, to: 34.15 },
    secondSolution: { from: 34.15, to: 37.15 },
    levelCash: { from: 37.15, to: 51.4 },
    howTo: { from: 51.4, to: 55.3 },
    final: { from: 55.3, to: 58.96 },
  },
  voix46: {
    hook: { from: 0, to: 5.55 },
    subscribe: { from: 5.55, to: 9.85 },
    firstIntro: { from: 9.85, to: 13.5 },
    firstDetail: { from: 13.5, to: 18.35 },
    firstSolution: { from: 18.35, to: 22.65 },
    secondIntro: { from: 22.65, to: 26.5 },
    secondDetail: { from: 26.5, to: 31.55 },
    secondSolution: { from: 31.55, to: 36.55 },
    levelCash: { from: 36.55, to: 49.9 },
    howTo: { from: 49.9, to: 53.65 },
    final: { from: 53.65, to: 55.84 },
  },
  voix47: {
    hook: { from: 0, to: 5.75 },
    subscribe: { from: 5.75, to: 10.55 },
    firstIntro: { from: 10.55, to: 13.55 },
    firstDetail: { from: 13.55, to: 19.15 },
    firstSolution: { from: 19.15, to: 22.95 },
    secondIntro: { from: 22.95, to: 26.25 },
    secondDetail: { from: 26.25, to: 31.4 },
    secondSolution: { from: 31.4, to: 37.55 },
    levelCash: { from: 37.55, to: 49.65 },
    howTo: { from: 49.65, to: 53.75 },
    final: { from: 53.75, to: 56.48 },
  },
  voix48: {
    hook: { from: 0, to: 7.55 },
    subscribe: { from: 7.55, to: 12.0 },
    firstIntro: { from: 12.0, to: 15.55 },
    firstDetail: { from: 15.55, to: 22.0 },
    firstSolution: { from: 22.0, to: 27.6 },
    secondIntro: { from: 27.6, to: 31.15 },
    secondDetail: { from: 31.15, to: 36.5 },
    secondSolution: { from: 36.5, to: 42.25 },
    levelCash: { from: 42.25, to: 56.7 },
    howTo: { from: 56.7, to: 60.65 },
    final: { from: 60.65, to: 64.57 },
  },
  voix49: {
    hook: { from: 0, to: 5.3 },
    subscribe: { from: 5.3, to: 9.75 },
    firstIntro: { from: 9.75, to: 13.1 },
    firstDetail: { from: 13.1, to: 17.85 },
    firstSolution: { from: 17.85, to: 26.2 },
    secondIntro: { from: 26.2, to: 29.75 },
    secondDetail: { from: 29.75, to: 34.45 },
    secondSolution: { from: 34.45, to: 41.55 },
    levelCash: { from: 41.55, to: 55.45 },
    howTo: { from: 55.45, to: 59.05 },
    final: { from: 59.05, to: 61.2 },
  },
  voix50: {
    hook: { from: 0, to: 5.85 },
    subscribe: { from: 5.85, to: 10.4 },
    firstIntro: { from: 10.4, to: 13.55 },
    firstDetail: { from: 13.55, to: 21.05 },
    firstSolution: { from: 21.05, to: 27.35 },
    secondIntro: { from: 27.35, to: 31.05 },
    secondDetail: { from: 31.05, to: 38.1 },
    secondSolution: { from: 38.1, to: 44.9 },
    levelCash: { from: 44.9, to: 56.85 },
    howTo: { from: 56.85, to: 60.95 },
    final: { from: 60.95, to: 63.67 },
  },
  voix51: {
    hook: { from: 0, to: 7.3 },
    subscribe: { from: 7.3, to: 11.6 },
    firstIntro: { from: 11.6, to: 14.72 },
    firstDetail: { from: 14.72, to: 20.34 },
    firstSolution: { from: 20.34, to: 26.88 },
    secondIntro: { from: 26.88, to: 30.7 },
    secondDetail: { from: 30.7, to: 35.88 },
    secondSolution: { from: 35.88, to: 42.78 },
    levelCash: { from: 42.78, to: 56.98 },
    howTo: { from: 56.98, to: 60.84 },
    final: { from: 60.84, to: 64.57 },
  },
  voix52: {
    hook: { from: 0, to: 7.28 },
    subscribe: { from: 7.28, to: 11.76 },
    firstIntro: { from: 11.76, to: 15.65 },
    firstDetail: { from: 15.65, to: 25.12 },
    firstSolution: { from: 25.12, to: 34.66 },
    secondIntro: { from: 34.66, to: 39.3 },
    secondDetail: { from: 39.3, to: 45.31 },
    secondSolution: { from: 45.31, to: 54.0 },
    levelCash: { from: 54.0, to: 68.5 },
    howTo: { from: 68.5, to: 72.77 },
    final: { from: 72.77, to: 76.24 },
  },
  voix53: {
    hook: { from: 0, to: 8.4 },
    subscribe: { from: 8.4, to: 13.1 },
    firstIntro: { from: 13.1, to: 16.39 },
    firstDetail: { from: 16.39, to: 25.2 },
    firstSolution: { from: 25.2, to: 32.75 },
    secondIntro: { from: 32.75, to: 38.7 },
    secondDetail: { from: 38.7, to: 45.9 },
    secondSolution: { from: 45.9, to: 52.03 },
    levelCash: { from: 52.03, to: 70.39 },
    howTo: { from: 70.39, to: 74.81 },
    final: { from: 74.81, to: 78.33 },
  },
  voix54: {
    hook: { from: 0, to: 9.89 },
    subscribe: { from: 9.89, to: 14.54 },
    firstIntro: { from: 14.54, to: 20.07 },
    firstDetail: { from: 20.07, to: 29.93 },
    firstSolution: { from: 29.93, to: 40.12 },
    secondIntro: { from: 40.12, to: 46.78 },
    secondDetail: { from: 46.78, to: 54.73 },
    secondSolution: { from: 54.73, to: 66.14 },
    levelCash: { from: 66.14, to: 86.5 },
    howTo: { from: 86.5, to: 90.87 },
    final: { from: 90.87, to: 94.72 },
  },
};

const getScene = (t: number, slug: SeriesSlug): { node: React.ReactNode; bounds: SceneRange } => {
  const s = SCENES[slug];
  const ordered: Array<{ key: SceneKey; node: React.ReactNode }> = [
    { key: "hook", node: <SeriesHook from={s.hook.from} slug={slug} /> },
    { key: "subscribe", node: <SeriesSubscribe from={s.subscribe.from} slug={slug} /> },
    { key: "firstIntro", node: <SeriesBusinessIntro from={s.firstIntro.from} slug={slug} which="firstIntro" /> },
    { key: "firstDetail", node: <SeriesBusinessDetail from={s.firstDetail.from} slug={slug} which="firstDetail" /> },
    { key: "firstSolution", node: <SeriesBusinessSolution from={s.firstSolution.from} slug={slug} which="firstSolution" /> },
    { key: "secondIntro", node: <SeriesBusinessIntro from={s.secondIntro.from} slug={slug} which="secondIntro" /> },
    { key: "secondDetail", node: <SeriesBusinessDetail from={s.secondDetail.from} slug={slug} which="secondDetail" /> },
    { key: "secondSolution", node: <SeriesBusinessSolution from={s.secondSolution.from} slug={slug} which="secondSolution" /> },
    { key: "levelCash", node: <SeriesLevelCash from={s.levelCash.from} slug={slug} /> },
    { key: "howTo", node: <SeriesHowTo from={s.howTo.from} slug={slug} /> },
    { key: "final", node: <SeriesFinal from={s.final.from} slug={slug} /> },
  ];
  for (const item of ordered) {
    if (t < s[item.key].to) return { node: item.node, bounds: s[item.key] };
  }
  return { node: ordered[ordered.length - 1].node, bounds: s.final };
};

const SceneGate: React.FC<{ fromFrame: number; children: React.ReactNode }> = ({
  fromFrame,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - fromFrame,
    fps,
    config: { damping: 26, stiffness: 150, mass: 0.7 },
    durationInFrames: 16,
  });
  return <AbsoluteFill style={{ opacity: enter, transform: `scale(${1.018 - 0.018 * enter})` }}>{children}</AbsoluteFill>;
};

export const PromoDirectSeries: React.FC<{
  config: SeriesPromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => {
  const frame = useCurrentFrame();
  const t = frame / config.fps;
  const { node: scene, bounds } = getScene(t, config.slug);

  return (
    <AbsoluteFill style={{ backgroundColor: LC.bg }}>
      <LcBg />
      <SceneGate fromFrame={Math.round(bounds.from * config.fps)}>{scene}</SceneGate>
      <LcCaptions pages={pages} />
      <LcChrome duration={config.duration} />
      <LcSfx cues={config.sfx} fps={config.fps} />
      <Audio src={staticFile(config.audio)} volume={1} />
      <Audio
        loop
        src={staticFile("sfx/bg_music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, config.duration - 90, config.duration],
            [0, 0.075, 0.075, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};
