import React from "react";
import { PromoVideo26 } from "../promo26/Video";
import config from "../data/voix26.promo.json";
import pages from "../data/voix26.pages.json";

export const LevelCashVoix26Video: React.FC = () => (
  <PromoVideo26 config={config} pages={pages} />
);
