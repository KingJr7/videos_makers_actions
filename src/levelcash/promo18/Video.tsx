import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo18 } from "./PromoDirectVideo";

export const PromoVideo18: React.FC<{
  config: {
    slug: string;
    audio: string;
    duration: number;
    fps: number;
    sfx: { at: number; src: string; volume?: number }[];
  };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo18 config={config} pages={pages} />;
