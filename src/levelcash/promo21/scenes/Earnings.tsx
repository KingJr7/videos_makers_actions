import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconStudent, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneEarnings: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> CE QUE TU PEUX GAGNER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.8}><div style={{ fontSize: 68, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> JUSQU&apos;À </div></LCMask>
    </div>

    <LCReveal at={from + 1.0} fromY={30} fromScale={0.97} style={{ position: "absolute", top: 450, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 38, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 42px 90px rgba(6,6,15,0.24)", padding: "36px 44px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> AVEC CE BUSINESS </div>
          <IconCash size={32} color={LC.green} />
        </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 14 }}>
          <LCCounter at={from + 1.0} duration={1.2} to={5000} style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.06em", color: LC.white }} />
          <span style={{ fontSize: 42, fontWeight: 800, color: LC.green }}> FCFA / JOUR </span>
        </div>
        <div style={{ marginTop: 16, fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.65)" }}> Des revenus qui peuvent vraiment aider. </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 4.4} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 820, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, padding: "20px 26px" }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconStudent size={34} color={LC.greenDark} /></div>
        <div style={{ fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15, color: LC.ink }}>
          Idéal pour un <span style={{ fontWeight: 800, color: LC.greenDark }}>jeune étudiant</span> dans le besoin.
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
