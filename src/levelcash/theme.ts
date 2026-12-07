import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const jakarta = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const LC_FONT = jakarta.fontFamily;

export const LC = {
  bg: "#FFFFFF",
  ink: "#06060F",
  green: "#5CC864",
  greenMid: "#3EB257",
  greenDark: "#1F8A3B",
  greenSoft: "#EAF8EC",
  greenMist: "#F4FBF5",
  line: "rgba(6,6,15,0.10)",
  muted: "rgba(6,6,15,0.58)",
  faint: "rgba(6,6,15,0.34)",
  white: "#FFFFFF",
  shadow: "0 24px 70px rgba(6,6,15,0.10)",
  shadowSoft: "0 12px 34px rgba(6,6,15,0.07)",
};

export const LC_RADIUS = 26;

export const lcSpring = { damping: 18, stiffness: 150, mass: 0.9 };
export const lcSnap = { damping: 14, stiffness: 230, mass: 0.7 };
