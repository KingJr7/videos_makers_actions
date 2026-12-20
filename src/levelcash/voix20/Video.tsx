import React from "react";
import { PromoVideo20 } from "../promo20/Video";
import config from "../data/voix20.promo.json";
import pages from "../data/voix20.pages.json";

export const LevelCashVoix20Video: React.FC = () => (
  <PromoVideo20 config={config} pages={pages} />
);
