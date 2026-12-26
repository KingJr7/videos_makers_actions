import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask } from "../../components/Motion";
import { LcLabel } from "../../components/Ui";

export const SceneSans: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> 0 </div>
    <div style={{ position: "absolute", top: 256, left: 80 }}><LcLabel at={from + 0.05} tone="green"> SANS </LcLabel></div>
    <div style={{ position: "absolute", top: 350, left: 78, width: 930 }}>
      <LCMask at={from + 0.12}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> SANS BOUTIQUE </div></LCMask>
      <LCMask at={from + 0.8}><div style={{ marginTop: 14, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 80, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SANS PRODUIT </div></LCMask>
    </div>
  </AbsoluteFill>
);
