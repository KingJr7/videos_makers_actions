import React from "react";
import { PromoVideo14 } from "../promo14/Video";
import config from "../data/voix14.promo.json";
import pages from "../data/voix14.pages.json";

export const LevelCashVoix14Video: React.FC = () => (
  <PromoVideo14 config={config} pages={pages} />
);
