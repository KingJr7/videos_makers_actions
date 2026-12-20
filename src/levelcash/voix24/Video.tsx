import React from "react";
import { PromoVideo24 } from "../promo24/Video";
import config from "../data/voix24.promo.json";
import pages from "../data/voix24.pages.json";

export const LevelCashVoix24Video: React.FC = () => (
  <PromoVideo24 config={config} pages={pages} />
);
