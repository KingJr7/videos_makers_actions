import React from "react";
import { PromoVideo66 } from "../promo66/Video";
import config from "../data/voix66.promo.json";
import pages from "../data/voix66.pages.json";

export const LevelCashVoix66Video: React.FC = () => (
  <PromoVideo66 config={config} pages={pages} />
);
