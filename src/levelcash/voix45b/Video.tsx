import React from "react";
import { PromoVideo45B } from "../promo45b/Video";
import config from "../data/voix45b.promo.json";
import pages from "../data/voix45b.pages.json";

export const LevelCashVoix45BVideo: React.FC = () => (
  <PromoVideo45B config={config} pages={pages} />
);
