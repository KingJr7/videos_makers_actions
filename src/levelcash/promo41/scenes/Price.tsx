import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePrice: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 20 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> L&apos;ACTIVATION UNIQUE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.06em", color: LC.ink }}> 2000 <span style={{ fontSize: 62, color: LC.greenDark }}>FCFA</span></div></LCMask>
      <LCMask at={from + 0.4}><div style={{ marginTop: 10, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 46, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.035em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> UNE SEULE FOIS </div></LCMask>
    </div>

    <LCReveal at={from + 2.9} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 66, height: 66, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> PERMET NOTAMMENT DE DÉBLOQUER </div>
          <div style={{ marginTop: 3, fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}> Les <span style={{ color: LC.green }}>retraits</span></div>
        </div>
        <IconCheck size={34} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
