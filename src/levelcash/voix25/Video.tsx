import React from "react";
import { PromoVideo25 } from "../promo25/Video";
import config from "../data/voix25.promo.json";
import pages from "../data/voix25.pages.json";

export const LevelCashVoix25Video: React.FC = () => (
  <PromoVideo25 config={config} pages={pages} />
);
