import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo15 } from "./PromoDirectVideo";

export const PromoVideo15: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo15 config={config} pages={pages} />;
