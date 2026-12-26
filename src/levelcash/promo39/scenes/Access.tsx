import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSearch, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneAccess: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 20 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ACCÈS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.1}><div style={{ fontSize: 58, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> Certaines missions sont </div></LCMask>
      <LCMask at={from + 0.25}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> ACCESSIBLES DÈS L&apos;INSCRIPTION </div></LCMask>
    </div>

    <LCReveal at={from + 2.6} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 490, left: 70, width: 940 }}>
      <div style={{ borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "18px 26px" }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", color: "rgba(6,6,15,0.45)" }}> POUR ACCÉDER À </div>
        <div style={{ marginTop: 8, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 100, background: LC.greenSoft, fontSize: 23, fontWeight: 800, color: LC.greenDark }}> <IconSearch size={20} color={LC.greenDark} /> Sondages partenaires </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 100, background: LC.greenSoft, fontSize: 23, fontWeight: 800, color: LC.greenDark }}> <IconCheck size={20} color={LC.greenDark} /> Parrainage rémunéré </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 100, background: LC.greenSoft, fontSize: 23, fontWeight: 800, color: LC.greenDark }}> <IconCash size={20} color={LC.greenDark} /> Retraits </span>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.1} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 700, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> UNE ACTIVATION UNIQUE DE </div>
          <div style={{ marginTop: 3, fontSize: 54, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.95, color: LC.green }}> 2000 FCFA </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
