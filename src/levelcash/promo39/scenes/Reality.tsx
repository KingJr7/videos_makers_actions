import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconStar } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReality: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> SOYONS CLAIRS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em", color: LC.muted }}> Ce n&apos;est pas une formule magique pour devenir riche, </div></LCMask>
      <LCMask at={from + 1.7}><div style={{ marginTop: 14, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 64, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> UNE POSSIBILITÉ </div></LCMask>
      <LCMask at={from + 1.9}><div style={{ marginTop: 8, fontSize: 76, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> EN PLUS </div></LCMask>
    </div>

    <LCReveal at={from + 2.6} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 22px 54px rgba(6,6,15,0.08)", padding: "20px 26px" }}>
        <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconStar size={28} color={LC.greenDark} /></div>
        <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Une possibilité <span style={{ fontWeight: 800, color: LC.greenDark }}>à découvrir</span>, sans promesse de richesse.</div>
      </div>
    </LCReveal>

    <LCReveal at={from + 3.2} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 760, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 600, color: LC.muted }}>
        <IconCheck size={23} color={LC.greenDark} /> À toi de regarder si ça te convient.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
