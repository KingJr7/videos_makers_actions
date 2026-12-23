import React from "react";
import { PromoVideo29 } from "../promo29/Video";
import config from "../data/voix29.promo.json";
import pages from "../data/voix29.pages.json";

export const LevelCashVoix29Video: React.FC = () => (
  <PromoVideo29 config={config} pages={pages} />
);
