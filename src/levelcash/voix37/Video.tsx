import React from "react";
import { PromoVideo37 } from "../promo37/Video";
import config from "../data/voix37.promo.json";
import pages from "../data/voix37.pages.json";

export const LevelCashVoix37Video: React.FC = () => (
  <PromoVideo37 config={config} pages={pages} />
);
