import React from "react";
import { PromoVideo35 } from "../promo35/Video";
import config from "../data/voix35.promo.json";
import pages from "../data/voix35.pages.json";

export const LevelCashVoix35Video: React.FC = () => (
  <PromoVideo35 config={config} pages={pages} />
);
