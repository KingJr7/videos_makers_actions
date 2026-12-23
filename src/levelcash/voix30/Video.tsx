import React from "react";
import { PromoVideo30 } from "../promo30/Video";
import config from "../data/voix30.promo.json";
import pages from "../data/voix30.pages.json";

export const LevelCashVoix30Video: React.FC = () => (
  <PromoVideo30 config={config} pages={pages} />
);
