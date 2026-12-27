import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconCash, IconMonitor } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBiz2Profit: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>02</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LA RENTABILITÉ</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.35}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}>TU PAIES LES CONSOLES</div></LCMask>
      <LCMask at={from + 0.85}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 74, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>UNE SEULE FOIS</div></LCMask>
    </div>
    <LCReveal at={from + 1.85} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 560, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconMonitor size={26} color={LC.ink} /></div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>ELLES PEUVENT RAPPORTER</div>
        </div>
        <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 34, fontWeight: 800, color: "rgba(255,255,255,0.7)" }}>PLUS DE</span>
          <LCCounter at={from + 2.55} duration={0.8} to={15000} style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.06em", color: LC.green }} />
          <span style={{ fontSize: 42, fontWeight: 800, color: LC.green }}>€</span>
          <span style={{ fontSize: 30, fontWeight: 800, color: LC.white }}>PAR JOUR</span>
        </div>
      </div>
    </LCReveal>
    <LCReveal at={from + 4.5} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 780, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 22, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.5)", padding: "14px 22px" }}>
        <IconBolt size={26} color={LC.greenDark} />
        <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: "-0.025em", color: LC.ink }}>Et encore plus <span style={{ color: LC.greenDark }}>pendant les vacances.</span></div>
        <IconCash size={26} color={LC.greenDark} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
