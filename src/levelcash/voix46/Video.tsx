import React from "react";
import { PromoVideo46 } from "../promo46/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix46.promo.json";
import pages from "../data/voix46.pages.json";

export const LevelCashVoix46Video: React.FC = () => <PromoVideo46 config={config as SeriesPromoConfig} pages={pages} />;
