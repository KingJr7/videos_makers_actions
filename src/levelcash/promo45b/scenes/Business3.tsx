import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSend } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBusiness3: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.15} tone="green"> ET LE TROISIÈME BUSINESS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 2.6}><div style={{ fontSize: 52, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> PLUS DE </div></LCMask>
      <LCMask at={from + 3.0}><div style={{ marginTop: 2, fontSize: 94, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> 600 000 <span style={{ fontSize: 56, color: LC.greenDark }}>FCFA</span></div></LCMask>
      <LCMask at={from + 4.0}><div style={{ marginTop: 6, fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}> en un mois. </div></LCMask>
    </div>

    <LCReveal at={from + 4.25} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 560, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "22px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 60, height: 60, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSend size={32} color={LC.ink} /></div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> LE 3<sup>e</sup> BUSINESS </div>
          <div style={{ marginTop: 4, fontSize: 33, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}> Marketing d&apos;affiliation <span style={{ color: LC.green }}>via LevelCash</span></div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 7.5} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 720, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 22, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.62)", padding: "12px 24px" }}>
        <IconCheck size={24} color={LC.greenDark} />
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink }}> Pour commencer, c&apos;est <span style={{ fontWeight: 800 }}>très simple</span>.</div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
