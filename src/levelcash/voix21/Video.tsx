import React from "react";
import { PromoVideo21 } from "../promo21/Video";
import config from "../data/voix21.promo.json";
import pages from "../data/voix21.pages.json";

export const LevelCashVoix21Video: React.FC = () => (
  <PromoVideo21 config={config} pages={pages} />
);
