import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo13, PromoConfig } from "./PromoDirectVideo";

export const PromoVideo13: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo13 config={config} pages={pages} />;
