import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBiz1Solution: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>01</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LA SOLUTION</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>TU PAIES</div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 86, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>UNE SEULE FOIS</div></LCMask>
    </div>
    <LCReveal at={from + 1.35} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 560, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>ELLES TE RAPPORTENT</div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}><span style={{ color: LC.green }}>Chaque semaine.</span></div>
          <div style={{ marginTop: 3, fontSize: 19, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>Un achat une fois, un revenu qui revient.</div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
