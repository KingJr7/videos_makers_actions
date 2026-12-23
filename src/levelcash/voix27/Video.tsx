import React from "react";
import { PromoVideo27 } from "../promo27/Video";
import config from "../data/voix27.promo.json";
import pages from "../data/voix27.pages.json";

export const LevelCashVoix27Video: React.FC = () => (
  <PromoVideo27 config={config} pages={pages} />
);
