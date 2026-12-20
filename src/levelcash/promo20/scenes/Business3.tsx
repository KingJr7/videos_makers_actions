import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBusiness3: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 150, fontSize: 320, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 03 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> BUSINESS N°3 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.ink }}> MARKETING </div></LCMask>
      <LCMask at={from + 0.4}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 58, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> D&apos;AFFILIATION </div></LCMask>
    </div>

    <LCReveal at={from + 1.4} fromY={30} fromScale={0.97} style={{ position: "absolute", top: 540, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 38, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 42px 90px rgba(6,6,15,0.24)", padding: "34px 42px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> MON RÉSULTAT EN 1 MOIS </div>
          <IconCash size={32} color={LC.green} />
        </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 14 }}>
          <LCCounter at={from + 1.6} duration={1.3} to={600000} style={{ fontSize: 104, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.06em", color: LC.white }} />
          <span style={{ fontSize: 34, fontWeight: 800, color: LC.green }}> FCFA </span>
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center" }}><IconPhone size={22} color={LC.ink} /></div>
          <span style={{ fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.72)" }}> via la plateforme <span style={{ fontWeight: 800, color: LC.white }}>LevelCash</span></span>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 4.4} fromY={18} style={{ position: "absolute", top: 930, left: 78 }}>
      <div style={{ fontSize: 26, fontWeight: 600, color: LC.muted }}> Pour commencer, <span style={{ fontWeight: 800, color: LC.greenDark }}>c&apos;est très simple.</span></div>
    </LCReveal>
  </AbsoluteFill>
);
