import React from "react";
import pagesJson from "../data/voix10.pages.json";
import configJson from "../data/voix10.business.json";
import { BusinessVideo } from "../business/Video";
import type { BusinessConfig } from "../business/types";
import type { LcCaptionPage } from "../components/LcCaptions";

const config = configJson as BusinessConfig;
const pages = pagesJson as LcCaptionPage[];

export const LevelCashVoix10Video: React.FC = () => (
  <BusinessVideo config={config} pages={pages} />
);
