import React from "react";
import { PromoVideo53 } from "../promo53/Video";
import type { SeriesPromoConfig } from "../promo45to47/PromoDirectSeries";
import config from "../data/voix53.promo.json";
import pages from "../data/voix53.pages.json";

export const LevelCashVoix53Video: React.FC = () => <PromoVideo53 config={config as SeriesPromoConfig} pages={pages} />;
