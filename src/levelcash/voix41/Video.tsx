import React from "react";
import { PromoVideo41 } from "../promo41/Video";
import config from "../data/voix41.promo.json";
import pages from "../data/voix41.pages.json";

export const LevelCashVoix41Video: React.FC = () => (
  <PromoVideo41 config={config} pages={pages} />
);
