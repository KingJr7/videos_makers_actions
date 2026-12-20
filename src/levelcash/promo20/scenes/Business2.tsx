import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconTools, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Point: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <LCReveal at={at} fromX={-24} fromY={6}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 700, letterSpacing: "-0.02em", color: LC.ink }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <IconCheck size={20} color={LC.greenDark} />
      </div>
      {children}
    </div>
  </LCReveal>
);

export const SceneBusiness2: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 150, fontSize: 320, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> 02 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> BUSINESS N°2 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 50, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> LOCATION D&apos; </div></LCMask>
      <LCMask at={from + 0.4}><div style={{ marginTop: 2, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 66, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> ÉCHAFAUDAGES </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 580, left: 78, width: 930, display: "flex", flexDirection: "column", gap: 20 }}>
      <Point at={from + 0.7}> Chantiers &amp; rénovations </Point>
      <Point at={from + 3.2}> Toujours besoin de prendre de la hauteur </Point>
      <Point at={from + 6.5}> Les gens ne veulent pas en acheter pour 1 chantier </Point>
      <Point at={from + 10.4}> Toi, tu les leur loues </Point>
    </div>

    <LCReveal at={from + 13.7} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 900, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 36px 80px rgba(6,6,15,0.22)", padding: "26px 36px", display: "flex", alignItems: "center", gap: 24, color: LC.white }}>
        <div style={{ width: 84, height: 84, borderRadius: 26, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconTools size={46} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> AVANTAGE </div>
          <div style={{ marginTop: 6, fontSize: 36, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}> BUSINESS <span style={{ color: LC.green }}>TRÈS PEU CONCURRENTIEL.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
