import React from "react";
import { PromoVideo34 } from "../promo34/Video";
import config from "../data/voix34.promo.json";
import pages from "../data/voix34.pages.json";

export const LevelCashVoix34Video: React.FC = () => (
  <PromoVideo34 config={config} pages={pages} />
);
