import React from "react";
import { PromoVideo50 } from "../promo50/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix50.promo.json";
import pages from "../data/voix50.pages.json";

export const LevelCashVoix50Video: React.FC = () => <PromoVideo50 config={config as SeriesPromoConfig} pages={pages} />;
