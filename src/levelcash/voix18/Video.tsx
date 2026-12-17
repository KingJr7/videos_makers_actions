import React from "react";
import { PromoVideo18 } from "../promo18/Video";
import config from "../data/voix18.promo.json";
import pages from "../data/voix18.pages.json";

export const LevelCashVoix18Video: React.FC = () => (
  <PromoVideo18 config={config} pages={pages} />
);
