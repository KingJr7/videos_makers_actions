import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo31 } from "./PromoDirectVideo";

export const PromoVideo31: React.FC<{
  config: {
    slug: string;
    audio: string;
    duration: number;
    fps: number;
    sfx: { at: number; src: string; volume?: number }[];
  };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo31 config={config} pages={pages} />;
