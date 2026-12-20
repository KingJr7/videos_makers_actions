import React from "react";
import { PromoVideo22 } from "../promo22/Video";
import config from "../data/voix22.promo.json";
import pages from "../data/voix22.pages.json";

export const LevelCashVoix22Video: React.FC = () => (
  <PromoVideo22 config={config} pages={pages} />
);
