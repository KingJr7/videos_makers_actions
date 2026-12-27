import React from "react";
import { PromoVideo47 } from "../promo47/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix47.promo.json";
import pages from "../data/voix47.pages.json";

export const LevelCashVoix47Video: React.FC = () => <PromoVideo47 config={config as SeriesPromoConfig} pages={pages} />;
