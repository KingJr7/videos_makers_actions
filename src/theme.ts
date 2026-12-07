import { loadFont as loadSourceSerif } from "@remotion/google-fonts/SourceSerif4";
import { loadFont as loadNunitoSans } from "@remotion/google-fonts/NunitoSans";

const serif = loadSourceSerif("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});
const nunito = loadNunitoSans("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

export const FONT_DISPLAY = serif.fontFamily;
export const FONT_UI = nunito.fontFamily;
export const FONT_CAPTION = nunito.fontFamily;

export const C = {
  ink: "#0C241D",
  paper: "#1A4337",
  paperDeep: "#14382E",
  white: "#F7F0E3",
  yellow: "#F2B738",
  orange: "#D99A2B",
  red: "#B85C3E",
  blue: "#2F5D4E",
  space: "#102F27",
  spaceLight: "#1E4A3D",
  green: "#6E8F82",
  purple: "#C9B79A",
  pink: "#D8A47F",
};

export const BORDER = 6;
export const SHADOW = 10;

export const springPop = { damping: 11, stiffness: 210, mass: 0.7 };
export const springSlam = { damping: 13, stiffness: 170, mass: 0.9 };
