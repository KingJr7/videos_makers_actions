import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSearch } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneDisclaimer: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> À SAVOIR </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.1}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> GAINS </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 64, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> NON GARANTIS </div></LCMask>
    </div>

    <LCReveal at={from + 0.6} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 500, left: 78, width: 900 }}>
      <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.18, color: LC.muted }}> Ils dépendent des missions disponibles et de leur validation.</div>
    </LCReveal>

    <div style={{ position: "absolute", top: 630, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <LCReveal at={from + 1.6} fromX={40} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 24px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: LC.ink }}> Missions <span style={{ fontWeight: 800 }}>disponibles</span></div>
        </div>
      </LCReveal>
      <LCReveal at={from + 2.3} fromX={40} fromY={8} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 24px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={26} color={LC.greenDark} /></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: LC.ink }}> Validation <span style={{ fontWeight: 800 }}>des missions</span></div>
        </div>
      </LCReveal>
    </div>
  </AbsoluteFill>
);
