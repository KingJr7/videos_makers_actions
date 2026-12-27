import React from "react";
import { PromoVideo48 } from "../promo48/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix48.promo.json";
import pages from "../data/voix48.pages.json";

export const LevelCashVoix48Video: React.FC = () => <PromoVideo48 config={config as SeriesPromoConfig} pages={pages} />;
