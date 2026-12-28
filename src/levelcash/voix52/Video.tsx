import React from "react";
import { PromoVideo52 } from "../promo52/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix52.promo.json";
import pages from "../data/voix52.pages.json";

export const LevelCashVoix52Video: React.FC = () => <PromoVideo52 config={config as SeriesPromoConfig} pages={pages} />;
