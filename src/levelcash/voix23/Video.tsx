import React from "react";
import { PromoVideo23 } from "../promo23/Video";
import config from "../data/voix23.promo.json";
import pages from "../data/voix23.pages.json";

export const LevelCashVoix23Video: React.FC = () => (
  <PromoVideo23 config={config} pages={pages} />
);
