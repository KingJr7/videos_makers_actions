import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo14, PromoConfig } from "./PromoDirectVideo";

export const PromoVideo14: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo14 config={config} pages={pages} />;
