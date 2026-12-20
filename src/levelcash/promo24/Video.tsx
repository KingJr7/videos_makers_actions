import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo24 } from "./PromoDirectVideo";

export const PromoVideo24: React.FC<{
  config: {
    slug: string;
    audio: string;
    duration: number;
    fps: number;
    sfx: { at: number; src: string; volume?: number }[];
  };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo24 config={config} pages={pages} />;
