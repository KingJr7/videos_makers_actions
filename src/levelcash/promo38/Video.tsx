import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo38 } from "./PromoDirectVideo";

export const PromoVideo38: React.FC<{
  config: { slug: string; audio: string; duration: number; fps: number; sfx: { at: number; src: string; volume?: number }[] };
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo38 config={config} pages={pages} />;
