import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo45B } from "./PromoDirectVideo";

export const PromoVideo45B: React.FC<{
  config: { slug: string; audio: string; duration: number; fps: number; sfx: { at: number; src: string; volume?: number }[] };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo45B config={config} pages={pages} />;
