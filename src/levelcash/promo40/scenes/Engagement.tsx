import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconArrowRight, IconComment } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneEngagement: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ✓ </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> MOI, JE PRÉFÈRE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> TE MONTRER </div></LCMask>
      <LCMask at={from + 0.4}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> COMMENT ÇA MARCHE </div></LCMask>
    </div>

    <LCReveal at={from + 1.6} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 500, left: 78, width: 900 }}>
      <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.18, color: LC.muted }}> Plutôt que de te promettre de devenir riche en quelques jours.</div>
    </LCReveal>

    <LCReveal at={from + 3.5} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 62, height: 62, borderRadius: 17, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={32} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> PAS DE PROMESSE </div>
          <div style={{ marginTop: 3, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> Juste <span style={{ color: LC.green }}>comment ça marche</span></div>
        </div>
        <IconArrowRight size={34} color={LC.green} />
      </div>
    </LCReveal>

    <LCReveal at={from + 4.3} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 810, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 24, fontWeight: 600, color: LC.muted }}>
        <IconComment size={23} color={LC.greenDark} /> À toi de juger sur pièce.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
