import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo35 } from "./PromoDirectVideo";

export const PromoVideo35: React.FC<{
  config: {
    slug: string;
    audio: string;
    duration: number;
    fps: number;
    sfx: { at: number; src: string; volume?: number }[];
  };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo35 config={config} pages={pages} />;
