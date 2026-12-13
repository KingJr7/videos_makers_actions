import React from "react";
import { PromoVideo16 } from "../promo16/Video";
import config from "../data/voix16.promo.json";
import pages from "../data/voix16.pages.json";

export const LevelCashVoix16Video: React.FC = () => (
  <PromoVideo16 config={config} pages={pages} />
);
