import type { LcCue } from "../timing";

export type BusinessIconName =
  | "tent"
  | "cooler"
  | "wheelbarrow"
  | "ladder"
  | "pump"
  | "pressure"
  | "pot"
  | "mattress"
  | "generator"
  | "spotlight";

export type BusinessItem = {
  label: string;
  title: string;
  object: string;
  use: string;
  examples: string[];
  icon: BusinessIconName;
};

export type SceneRange = { from: number; to: number };

export type BusinessConfig = {
  slug: string;
  audio: string;
  duration: number;
  fps: number;
  scenes: {
    hook: SceneRange;
    intro: SceneRange;
    biz1: SceneRange;
    biz2: SceneRange;
    levelcash: SceneRange;
    cta: SceneRange;
    final: SceneRange;
  };
  cues: {
    hookOpp: number;
    introStudents: number;
    introSub: number;
    biz1Examples: number;
    biz1Buy: number;
    biz1Rent: number;
    biz2Examples: number;
    biz2Buy: number;
    biz2Rent: number;
    lcCapital: number;
    lcAvis: number;
    lcAffiliation: number;
    lcAmount: number;
    ctaType: number;
    ctaResult: number;
    finalQuestion: number;
  };
  biz1: BusinessItem;
  biz2: BusinessItem;
  sfx: LcCue[];
};
