import React from "react";
import { PromoVideo32 } from "../promo32/Video";
import config from "../data/voix32.promo.json";
import pages from "../data/voix32.pages.json";

export const LevelCashVoix32Video: React.FC = () => (
  <PromoVideo32 config={config} pages={pages} />
);
