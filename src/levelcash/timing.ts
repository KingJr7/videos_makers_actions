export const LC_FPS = 30;
export const LC_DURATION = 1040;

export const LC_T = {
  quote: { from: 0, to: 123 },
  realization: { from: 123, to: 216 },
  shortages: { from: 216, to: 326 },
  complaints: { from: 326, to: 426 },
  turn: { from: 426, to: 582 },
  app: { from: 582, to: 789 },
  proof: { from: 789, to: 909 },
  cta: { from: 909, to: 1040 },
};

export type LcCue = { at: number; src: string; volume: number };

export const LC_SFX: LcCue[] = [
  { at: 0.18, src: "sfx/swoosh.mp3", volume: 0.16 },
  { at: 4.18, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 5.2, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 7.25, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 7.36, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 8.72, src: "sfx/pop.mp3", volume: 0.12 },
  { at: 10.05, src: "sfx/pop.mp3", volume: 0.15 },
  { at: 10.85, src: "sfx/swoosh_transition.mp3", volume: 0.15 },
  { at: 12.7, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 14.25, src: "sfx/swoosh.mp3", volume: 0.19 },
  { at: 14.55, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 17.2, src: "sfx/riser-sweep-001.mp3", volume: 0.14 },
  { at: 19.4, src: "sfx/swoosh_transition.mp3", volume: 0.18 },
  { at: 20.0, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 23.4, src: "sfx/mouse_click.mp3", volume: 0.16 },
  { at: 24.45, src: "sfx/pop.mp3", volume: 0.16 },
  { at: 26.35, src: "sfx/riser-sweep-001.mp3", volume: 0.15 },
  { at: 26.5, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 28.66, src: "sfx/mouse_click.mp3", volume: 0.18 },
  { at: 29.45, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 30.3, src: "sfx/swoosh_transition.mp3", volume: 0.16 },
  { at: 33.3, src: "sfx/pop.mp3", volume: 0.19 },
  { at: 33.9, src: "sfx/mouse_click.mp3", volume: 0.14 },
];
