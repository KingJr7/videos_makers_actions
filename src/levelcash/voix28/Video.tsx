import React from "react";
import { PromoVideo28 } from "../promo28/Video";
import config from "../data/voix28.promo.json";
import pages from "../data/voix28.pages.json";

export const LevelCashVoix28Video: React.FC = () => (
  <PromoVideo28 config={config} pages={pages} />
);
