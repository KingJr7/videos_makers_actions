import React from "react";
import { PromoVideo54 } from "../promo54/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix54.promo.json";
import pages from "../data/voix54.pages.json";

export const LevelCashVoix54Video: React.FC = () => <PromoVideo54 config={config as SeriesPromoConfig} pages={pages} />;
