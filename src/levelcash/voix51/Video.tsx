import React from "react";
import { PromoVideo51 } from "../promo51/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix51.promo.json";
import pages from "../data/voix51.pages.json";

export const LevelCashVoix51Video: React.FC = () => <PromoVideo51 config={config as SeriesPromoConfig} pages={pages} />;
