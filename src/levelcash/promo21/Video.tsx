import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo21 } from "./PromoDirectVideo";

export const PromoVideo21: React.FC<{
  config: {
    slug: string;
    audio: string;
    duration: number;
    fps: number;
    sfx: { at: number; src: string; volume?: number }[];
  };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo21 config={config} pages={pages} />;
