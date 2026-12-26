import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconBolt, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneActivation: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 20 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> COMMENT ÇA MARCHE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 80, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> COMMENCE </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> GRATUITEMENT </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 480, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 11 }}>
      <LCReveal at={from + 0.7} fromX={40} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "13px 24px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Découvre des <span style={{ fontWeight: 800 }}>missions gratuites</span></div>
        </div>
      </LCReveal>
      <LCReveal at={from + 2.6} fromX={40} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "13px 24px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Active ton compte <span style={{ color: LC.muted, fontWeight: 600 }}>pour débloquer le reste</span></div>
        </div>
      </LCReveal>
    </div>

    <LCReveal at={from + 6.6} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 680, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> ACTIVATION </div>
          <div style={{ marginTop: 3, display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontSize: 54, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.95, color: LC.green }}> 2000 FCFA </span>
            <span style={{ fontSize: 21, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}> UNE SEULE FOIS </span>
          </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
