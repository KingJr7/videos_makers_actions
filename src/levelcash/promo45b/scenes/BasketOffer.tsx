import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBasketOffer: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> 1 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.15} tone="green"> TU PEUX PROPOSER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.05em", color: LC.ink }}> UN NETTOYAGE </div></LCMask>
      <LCMask at={from + 0.95}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 10px", fontSize: 82, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SOIGNÉ </div></LCMask>
    </div>

    <LCReveal at={from + 2.05} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 530, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "24px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 60, height: 60, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={32} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> FACTURÉ </div>
          <div style={{ marginTop: 4, fontSize: 48, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}> PAR <span style={{ color: LC.green }}>PAIRE</span></div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 3.2} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 680, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "12px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink }}> Fidélise les clients avec un <span style={{ fontWeight: 800 }}>bon résultat</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
