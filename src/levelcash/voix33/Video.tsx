import React from "react";
import { PromoVideo33 } from "../promo33/Video";
import config from "../data/voix33.promo.json";
import pages from "../data/voix33.pages.json";

export const LevelCashVoix33Video: React.FC = () => (
  <PromoVideo33 config={config} pages={pages} />
);
