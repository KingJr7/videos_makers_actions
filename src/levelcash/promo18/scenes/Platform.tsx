import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePlatform: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 130, fontSize: 400, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> ENSUITE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> CRÉE TON COMPTE </div></LCMask>
      <LCMask at={from + 0.45}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 60, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> COMMENCE À GAGNER </div></LCMask>
    </div>
    <LCReveal at={from + 0.9} fromY={30} fromScale={0.97} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 32px 74px rgba(6,6,15,0.10)", padding: "30px 34px", display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 76, height: 76, borderRadius: 22, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={40} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}> TON PREMIER REVENU </div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> Ton compte créé, tu commences à gagner </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
