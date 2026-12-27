import React from "react";
import { PromoVideo49 } from "../promo49/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix49.promo.json";
import pages from "../data/voix49.pages.json";

export const LevelCashVoix49Video: React.FC = () => <PromoVideo49 config={config as SeriesPromoConfig} pages={pages} />;
