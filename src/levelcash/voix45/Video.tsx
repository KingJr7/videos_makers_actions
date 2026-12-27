import React from "react";
import { PromoVideo45 } from "../promo45/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix45.promo.json";
import pages from "../data/voix45.pages.json";

export const LevelCashVoix45Video: React.FC = () => <PromoVideo45 config={config as SeriesPromoConfig} pages={pages} />;
