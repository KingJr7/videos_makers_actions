import React from "react";
import { PromoVideo17 } from "../promo17/Video";
import config from "../data/voix17.promo.json";
import pages from "../data/voix17.pages.json";

export const LevelCashVoix17Video: React.FC = () => (
  <PromoVideo17 config={config} pages={pages} />
);
