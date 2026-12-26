import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 2 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS QUI RAPPORTENT </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 82, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> DES BUSINESS </div></LCMask>
      <LCMask at={from + 0.95}><div style={{ marginTop: 6, fontSize: 58, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> QUI RAPPORTENT </div></LCMask>
      <LCMask at={from + 1.65}><div style={{ marginTop: 12, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 56, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> BEAUCOUP D&apos;ARGENT </div></LCMask>
    </div>

    <LCReveal at={from + 2.3} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 680, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "22px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 62, height: 62, borderRadius: 17, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpark size={34} color={LC.ink} /></div>
        <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}> PARTIE <span style={{ color: LC.green }}>2</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
