import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 100, background: "rgba(255,255,255,0.92)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
    <IconCheck size={18} color={LC.greenDark} />
    {children}
  </div>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -24, top: 140, fontSize: 320, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> 3 BUSINESS RIDICULES </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 74, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> MAIS QUI ONT </div></LCMask>
      <LCMask at={from + 0.5}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 66, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DU POTENTIEL </div></LCMask>
      <LCReveal at={from + 2.9} fromY={16}><div style={{ marginTop: 14, fontSize: 30, fontWeight: 600, color: LC.muted }}> Et vus comme ridicules = <span style={{ fontWeight: 800, color: LC.ink }}>très peu de concurrence.</span></div></LCReveal>
    </div>

    <LCReveal at={from + 6.6} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 40px", color: LC.white, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE 3e BUSINESS DÈS </div>
          <div style={{ marginTop: 8, fontSize: 72, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em" }}> 2000 <span style={{ fontSize: 30, color: LC.green, letterSpacing: "-0.02em" }}> FCFA </span></div>
        </div>
        <div style={{ width: 86, height: 86, borderRadius: 26, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42, fontWeight: 800, color: LC.ink }}> 3 </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.4} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 840, left: 78, width: 930 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Chip> SANS STOCK </Chip>
        <Chip> SANS PRODUIT </Chip>
        <Chip> DEPUIS CHEZ TOI </Chip>
      </div>
    </LCReveal>
    <LCReveal at={from + 10.7} fromY={16} style={{ position: "absolute", top: 950, left: 78 }}>
      <div style={{ fontSize: 26, fontWeight: 600, color: LC.muted }}> Juste avec <span style={{ fontWeight: 800, color: LC.greenDark }}>ton téléphone.</span></div>
    </LCReveal>
  </AbsoluteFill>
);
