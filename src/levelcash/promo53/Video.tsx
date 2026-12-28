import React from "react";
import type { LcCaptionPage } from "../components/LcCaptions";
import { PromoDirectSeries } from "../promo45to47/PromoDirectSeries";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";

export const PromoVideo53: React.FC<{ config: SeriesPromoConfig; pages: LcCaptionPage[] }> = ({ config, pages }) => (
  <PromoDirectSeries config={config} pages={pages} />
);
