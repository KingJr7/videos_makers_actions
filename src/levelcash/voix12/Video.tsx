import React from "react";
import { PromoVideo } from "../promo/Video";
import config from "../data/voix12.promo.json";
import pages from "../data/voix12.pages.json";

export const LevelCashVoix12Video: React.FC = () => (
  <PromoVideo config={config} pages={pages} />
);
