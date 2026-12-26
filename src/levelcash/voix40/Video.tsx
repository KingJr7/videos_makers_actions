import React from "react";
import { PromoVideo40 } from "../promo40/Video";
import config from "../data/voix40.promo.json";
import pages from "../data/voix40.pages.json";

export const LevelCashVoix40Video: React.FC = () => (
  <PromoVideo40 config={config} pages={pages} />
);
