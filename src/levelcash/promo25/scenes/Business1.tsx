import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconCash, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBusiness1: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 1 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS N°1 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.35}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> SALLE DE JEUX </div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 52, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DE QUARTIER </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 520, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <LCReveal at={from + 2.9} fromY={22} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "18px 24px" }}>
          <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={28} color={LC.greenDark} /></div>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Négligé, mais <span style={{ fontWeight: 800, color: LC.greenDark }}>très rentable</span> si bien situé</div>
        </div>
      </LCReveal>
      <LCReveal at={from + 7.4} fromY={22} fromScale={0.98}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "18px 24px" }}>
          <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={28} color={LC.greenDark} /></div>
          <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Proche d&apos;une <span style={{ fontWeight: 800, color: LC.greenDark }}>école</span>, par exemple</div>
        </div>
      </LCReveal>
    </div>

    <LCReveal at={from + 8.9} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 750, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 34px", color: LC.white, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> CONSOLES PAYÉES UNE FOIS </div>
          <div style={{ marginTop: 6, display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: LC.green }}> + DE </span>
            <LCCounter at={from + 9.0} duration={1.2} to={15000} style={{ fontSize: 74, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.white }} />
            <span style={{ fontSize: 26, fontWeight: 800, color: LC.green }}> / JOUR </span>
          </div>
          <div style={{ marginTop: 4, fontSize: 18, fontWeight: 600, color: "rgba(255,255,255,0.55)" }}> et plus pendant les vacances </div>
        </div>
        <IconCash size={44} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
