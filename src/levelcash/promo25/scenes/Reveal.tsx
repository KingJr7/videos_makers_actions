import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReveal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 150, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> LC </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> LE BUSINESS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.4}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> LE MARKETING </div></LCMask>
      <LCMask at={from + 1.0}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 10px", fontSize: 72, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> D&apos;AFFILIATION </div></LCMask>
    </div>

    <LCReveal at={from + 2.5} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <LevelMark size={64} bg={LC.green} color={LC.ink} radius={18} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> GRÂCE À LA PLATEFORME </div>
          <div style={{ marginTop: 4, fontSize: 42, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> LevelCash</div>
        </div>
        <IconCheck size={30} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
