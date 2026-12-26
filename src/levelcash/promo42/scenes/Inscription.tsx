import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconBolt } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneInscription: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ✓ </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LE PLUS INTÉRESSANT </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.1}><div style={{ fontSize: 60, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> Certaines missions sont </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> ACCESSIBLES DÈS </div></LCMask>
      <LCMask at={from + 0.5}><div style={{ marginTop: 6, fontSize: 74, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> TON INSCRIPTION </div></LCMask>
    </div>

    <LCReveal at={from + 2.2} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 650, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 22px 54px rgba(6,6,15,0.08)", padding: "20px 26px" }}>
        <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={28} color={LC.ink} /></div>
        <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Tu peux commencer <span style={{ fontWeight: 800 }}>dès ton inscription.</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
