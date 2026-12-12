import React from "react";
import { PromoVideo13 } from "../promo13/Video";
import config from "../data/voix13.promo.json";
import pages from "../data/voix13.pages.json";

export const LevelCashVoix13Video: React.FC = () => (
  <PromoVideo13 config={config} pages={pages} />
);
