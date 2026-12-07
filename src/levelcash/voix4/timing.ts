import type { LcCue } from "../timing";

export const LC4_FPS = 30;
export const LC4_DURATION = 1281;

export const LC4_T = {
  hook: { from: 0, to: 198 },
  daily: { from: 198, to: 318 },
  app: { from: 318, to: 555 },
  affiliation: { from: 555, to: 776 },
  test: { from: 776, to: 899 },
  cta: { from: 899, to: 1052 },
  final: { from: 1052, to: 1281 },
};

export const LC4_SFX: LcCue[] = [
  { at: 0.18, src: "sfx/swoosh.mp3", volume: 0.16 },
  { at: 0.55, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 2, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 3.65, src: "sfx/pop.mp3", volume: 0.15 },
  { at: 5.2, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 6.5, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 6.85, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 7.4, src: "sfx/pop.mp3", volume: 0.12 },
  { at: 8.85, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 9.4, src: "sfx/pop.mp3", volume: 0.16 },
  { at: 10.45, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 10.8, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 12.7, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 14.1, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 15.7, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 16.4, src: "sfx/pop.mp3", volume: 0.15 },
  { at: 18.35, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 18.7, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 20.9, src: "sfx/pop.mp3", volume: 0.16 },
  { at: 22.6, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 23.7, src: "sfx/riser-sweep-001.mp3", volume: 0.14 },
  { at: 24.7, src: "sfx/pop.mp3", volume: 0.18 },
  { at: 25.7, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 26.15, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 28.6, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 29.8, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 30.15, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 31.9, src: "sfx/mouse_click.mp3", volume: 0.14 },
  { at: 33.6, src: "sfx/pop.mp3", volume: 0.17 },
  { at: 34.9, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 35.35, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 36.6, src: "sfx/pop.mp3", volume: 0.13 },
  { at: 38.15, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 38.5, src: "sfx/pop.mp3", volume: 0.15 },
  { at: 40.9, src: "sfx/pop.mp3", volume: 0.15 },
  { at: 42.15, src: "sfx/pop.mp3", volume: 0.18 },
];
