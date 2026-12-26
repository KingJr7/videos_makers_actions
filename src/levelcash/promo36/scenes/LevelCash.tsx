import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconPhone, IconComment } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneLevelCash: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS N°3 </LcLabel></div>
    <div style={{ position: "absolute", top: 288, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> MARKETING </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> D&apos;AFFILIATION </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 470, left: 70, width: 940, display: "flex", gap: 12 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "10px 20px", borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, fontSize: 23, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
        <IconCash size={22} color={LC.greenDark} /> 2000 FCFA
      </div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "10px 20px", borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, fontSize: 23, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
        <IconPhone size={22} color={LC.greenDark} /> DÈS MAINTENANT
      </div>
    </div>

    <LCReveal at={from + 3.2} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 545, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 28, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "20px 28px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 54, borderRadius: 15, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={28} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> PAR LA PLATEFORME </div>
          <div style={{ marginTop: 2, fontSize: 42, fontWeight: 800, letterSpacing: "-0.04em", color: LC.green }}> LevelCash </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 6.3} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 660, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "14px 24px" }}>
        <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={26} color={LC.greenDark} /></div>
        <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}> Monétise ton réseau <span style={{ fontWeight: 800, color: LC.greenDark }}>WhatsApp</span></div>
      </div>
    </LCReveal>

    <LCReveal at={from + 9.0} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 775, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "24px 34px", color: LC.white, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> JUSQU&apos;À </div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10 }}>
            <LCCounter at={from + 9.1} duration={1.0} to={5000} style={{ fontSize: 66, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.white }} />
            <span style={{ fontSize: 24, fontWeight: 800, color: LC.green }}> FCFA / JOUR </span>
          </div>
        </div>
        <IconCash size={42} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
