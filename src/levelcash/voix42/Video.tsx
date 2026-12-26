import React from "react";
import { PromoVideo42 } from "../promo42/Video";
import config from "../data/voix42.promo.json";
import pages from "../data/voix42.pages.json";

export const LevelCashVoix42Video: React.FC = () => (
  <PromoVideo42 config={config} pages={pages} />
);
