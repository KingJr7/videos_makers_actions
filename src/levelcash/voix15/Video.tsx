import React from "react";
import { PromoVideo15 } from "../promo15/Video";
import config from "../data/voix15.promo.json";
import pages from "../data/voix15.pages.json";

export const LevelCashVoix15Video: React.FC = () => (
  <PromoVideo15 config={config} pages={pages} />
);
