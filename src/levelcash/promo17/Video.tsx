import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoVideo17 } from "./PromoDirectVideo";

export const PromoVideo17: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoVideo17 config={config} pages={pages} />;
