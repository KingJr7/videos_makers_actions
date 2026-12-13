import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoVideo15 } from "./PromoDirectVideo";

export const PromoVideo15: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoVideo15 config={config} pages={pages} />;
