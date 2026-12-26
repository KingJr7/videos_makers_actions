import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LA PREMIÈRE ÉTAPE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.9}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> SAVOIR </div></LCMask>
      <LCMask at={from + 1.05}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 76, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> OÙ CHERCHER </div></LCMask>
    </div>

    <LCReveal at={from + 3.0} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 550, left: 78 }}>
      <div style={{ fontSize: 31, fontWeight: 600, color: LC.muted }}> Pour trouver une <span style={{ fontWeight: 800, color: LC.ink }}>opportunité.</span></div>
    </LCReveal>

    <LCReveal at={from + 5.2} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 680, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 34px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={30} color={LC.ink} /></div>
          <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em" }}> Google <span style={{ color: LC.green, margin: "0 8px" }}><IconArrowRight size={36} color={LC.green} /></span> <span style={{ color: LC.green }}>LevelCash</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
