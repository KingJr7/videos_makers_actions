import React from "react";
import { PromoVideo44 } from "../promo44/Video";
import config from "../data/voix44.promo.json";
import pages from "../data/voix44.pages.json";

export const LevelCashVoix44Video: React.FC = () => (
  <PromoVideo44 config={config} pages={pages} />
);
