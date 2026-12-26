import React from "react";
import { PromoVideo36 } from "../promo36/Video";
import config from "../data/voix36.promo.json";
import pages from "../data/voix36.pages.json";

export const LevelCashVoix36Video: React.FC = () => (
  <PromoVideo36 config={config} pages={pages} />
);
