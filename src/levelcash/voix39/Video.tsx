import React from "react";
import { PromoVideo39 } from "../promo39/Video";
import config from "../data/voix39.promo.json";
import pages from "../data/voix39.pages.json";

export const LevelCashVoix39Video: React.FC = () => (
  <PromoVideo39 config={config} pages={pages} />
);
