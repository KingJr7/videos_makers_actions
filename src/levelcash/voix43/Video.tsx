import React from "react";
import { PromoVideo43 } from "../promo43/Video";
import config from "../data/voix43.promo.json";
import pages from "../data/voix43.pages.json";

export const LevelCashVoix43Video: React.FC = () => (
  <PromoVideo43 config={config} pages={pages} />
);
