import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo16 } from "./PromoDirectVideo";

export const PromoVideo16: React.FC<{
  config: PromoConfig;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo16 config={config} pages={pages} />;
