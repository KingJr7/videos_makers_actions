import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo, PromoConfig } from "./PromoDirectVideo";

export { PromoDirectVideo };
export const PromoVideo: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo config={config} pages={pages} />;
