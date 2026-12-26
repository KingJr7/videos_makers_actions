import React from "react";
import { PromoVideo38 } from "../promo38/Video";
import config from "../data/voix38.promo.json";
import pages from "../data/voix38.pages.json";

export const LevelCashVoix38Video: React.FC = () => (
  <PromoVideo38 config={config} pages={pages} />
);
