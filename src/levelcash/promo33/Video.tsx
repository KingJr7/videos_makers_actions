import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo33 } from "./PromoDirectVideo";

export const PromoVideo33: React.FC<{
  config: {
    slug: string;
    audio: string;
    duration: number;
    fps: number;
    sfx: { at: number; src: string; volume?: number }[];
  };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo33 config={config} pages={pages} />;
