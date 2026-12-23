import React from "react";
import { PromoVideo31 } from "../promo31/Video";
import config from "../data/voix31.promo.json";
import pages from "../data/voix31.pages.json";

export const LevelCashVoix31Video: React.FC = () => (
  <PromoVideo31 config={config} pages={pages} />
);
