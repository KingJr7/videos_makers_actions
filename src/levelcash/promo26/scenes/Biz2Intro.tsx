import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconChair, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const EVENTS = [
  { label: "VEILLÉES", at: 2.4 },
  { label: "FÊTES", at: 3.3 },
  { label: "MARIAGES", at: 4.0 },
  { label: "CÉRÉMONIES", at: 4.75 },
];

export const SceneBiz2Intro: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 02 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> BUSINESS 02 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.5}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> LOCATION DE </div></LCMask>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 22 }}>
        <LCMask at={from + 1.9}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 92, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> CHAISES </div></LCMask>
        <LCMask at={from + 2.1}><div style={{ display: "flex" }}><IconChair size={80} color={LC.greenDark} /></div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 528, left: 78, display: "flex", gap: 10 }}>
      {EVENTS.map((e) => (
        <LCReveal key={e.label} at={from + e.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 20px 12px", fontSize: 25, fontWeight: 800, letterSpacing: "-0.01em", color: LC.ink }}> {e.label} </div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 6.1} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 615, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpark size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}> À PREMIÈRE VUE </div>
          <div style={{ marginTop: 4, fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}> Un business vu comme <span style={{ color: LC.greenDark }}>ennuyeux</span>.</div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
