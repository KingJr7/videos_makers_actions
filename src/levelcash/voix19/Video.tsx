import React from "react";
import { PromoVideo19 } from "../promo19/Video";
import config from "../data/voix19.promo.json";
import pages from "../data/voix19.pages.json";

export const LevelCashVoix19Video: React.FC = () => (
  <PromoVideo19 config={config} pages={pages} />
);
