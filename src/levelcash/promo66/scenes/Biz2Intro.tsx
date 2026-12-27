import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconMonitor } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBiz2Intro: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>02</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BUSINESS 02</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div>
          <LCMask at={from + 0.65}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>SALLE DE</div></LCMask>
          <LCMask at={from + 0.95}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 24px 10px", fontSize: 116, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>JEUX</div></LCMask>
        </div>
        <LCMask at={from + 1.1}><div style={{ display: "flex" }}><IconMonitor size={96} color={LC.greenDark} /></div></LCMask>
      </div>
    </div>
    <LCReveal at={from + 1.45} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 620, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconMonitor size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>L&apos;IDÉE</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}>Un business <span style={{ color: LC.greenDark }}>souvent négligé.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
