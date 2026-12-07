export const FPS = 30;
export const DURATION = 1206;

export const S = {
  hook: { from: 0, to: 153 },
  acd: { from: 153, to: 357 },
  univers: { from: 357, to: 456 },
  stats: { from: 456, to: 642 },
  skills: { from: 642, to: 852 },
  problem: { from: 852, to: 1002 },
  cta: { from: 1002, to: 1134 },
  loop: { from: 1134, to: 1206 },
};

export type Cue = { at: number; src: string; volume: number };

export const SFX: Cue[] = [
  { at: 5.1, src: "sfx/swoosh_transition.mp3", volume: 0.2 },
  { at: 11.9, src: "sfx/swoosh_transition.mp3", volume: 0.22 },
  { at: 15.2, src: "sfx/swoosh_transition.mp3", volume: 0.21 },
  { at: 21.4, src: "sfx/swoosh_transition.mp3", volume: 0.2 },
  { at: 28.4, src: "sfx/swoosh_transition.mp3", volume: 0.2 },
  { at: 33.4, src: "sfx/swoosh_transition.mp3", volume: 0.21 },
  { at: 37.8, src: "sfx/swoosh_transition.mp3", volume: 0.2 },

  { at: 0.26, src: "sfx/pop.mp3", volume: 0.3 },
  { at: 0.74, src: "sfx/pop.mp3", volume: 0.24 },
  { at: 1.86, src: "sfx/pop.mp3", volume: 0.24 },
  { at: 3.1, src: "sfx/pop.mp3", volume: 0.34 },
  { at: 3.7, src: "sfx/pop.mp3", volume: 0.22 },
  { at: 4.0, src: "sfx/pop.mp3", volume: 0.22 },
  { at: 4.3, src: "sfx/pop.mp3", volume: 0.22 },

  { at: 5.9, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 8.4, src: "sfx/pop.mp3", volume: 0.22 },
  { at: 9.35, src: "sfx/mouse_click.mp3", volume: 0.22 },
  { at: 9.62, src: "sfx/mouse_click.mp3", volume: 0.22 },
  { at: 9.89, src: "sfx/mouse_click.mp3", volume: 0.22 },
  { at: 10.63, src: "sfx/pop.mp3", volume: 0.26 },

  { at: 12.25, src: "sfx/swoosh.mp3", volume: 0.3 },
  { at: 14.17, src: "sfx/pop.mp3", volume: 0.28 },

  { at: 14.65, src: "sfx/riser-sweep-001.mp3", volume: 0.22 },
  { at: 15.44, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 17.2, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 18.9, src: "sfx/pop.mp3", volume: 0.22 },
  { at: 20.25, src: "sfx/pop.mp3", volume: 0.28 },
  { at: 20.5, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 20.7, src: "sfx/pop.mp3", volume: 0.14 },
  { at: 20.9, src: "sfx/pop.mp3", volume: 0.14 },

  { at: 22.85, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 24.1, src: "sfx/pop.mp3", volume: 0.2 },
  { at: 25.31, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 25.96, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 26.76, src: "sfx/pop.mp3", volume: 0.26 },
  { at: 27.72, src: "sfx/pop.mp3", volume: 0.26 },

  { at: 28.61, src: "sfx/pop.mp3", volume: 0.32 },
  { at: 29.1, src: "sfx/pop.mp3", volume: 0.2 },
  { at: 29.9, src: "sfx/mouse_click.mp3", volume: 0.28 },
  { at: 30.62, src: "sfx/pop.mp3", volume: 0.22 },
  { at: 31.45, src: "sfx/pop.mp3", volume: 0.2 },
  { at: 31.65, src: "sfx/pop.mp3", volume: 0.2 },
  { at: 31.85, src: "sfx/pop.mp3", volume: 0.2 },
  { at: 32.05, src: "sfx/pop.mp3", volume: 0.2 },

  { at: 34.0, src: "sfx/pop.mp3", volume: 0.24 },
  { at: 35.85, src: "sfx/swoosh.mp3", volume: 0.24 },
  { at: 36.7, src: "sfx/pop.mp3", volume: 0.32 },

  { at: 39.1, src: "sfx/pop.mp3", volume: 0.24 },
];
