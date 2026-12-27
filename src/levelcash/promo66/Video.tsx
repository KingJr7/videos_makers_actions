import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectVideo66, type PromoConfig66 } from "./PromoDirectVideo";

export const PromoVideo66: React.FC<{
  config: PromoConfig66;
  pages: LcCaptionPage[];
}> = ({ config, pages }) => <PromoDirectVideo66 config={config} pages={pages} />;
