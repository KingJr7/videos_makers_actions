import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconPhone, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 100, background: "rgba(255,255,255,0.92)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: LC.shadowSoft, fontSize: 19, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>
    <IconCheck size={17} color={LC.greenDark} />
    {children}
  </div>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> RÉSULTAT RÉEL </LcLabel></div>
    <div style={{ position: "absolute", top: 296, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + 0.3} duration={1.3} to={100000} style={{ fontSize: 128, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.07em", color: LC.ink }} />
          <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> FCFA </span>
        </div>
      </LCMask>
      <LCMask at={from + 0.6}><div style={{ marginTop: 6, fontSize: 44, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}> générés </div></LCMask>
    </div>

    <LCReveal at={from + 2.3} fromY={20} fromScale={0.98} style={{ position: "absolute", top: 480, left: 78, width: 930 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 11 }}>
        <Chip> SANS BOUTIQUE </Chip>
        <Chip> SANS PRODUIT </Chip>
        <Chip> SANS COMPÉTENCES </Chip>
      </div>
    </LCReveal>

    <LCReveal at={from + 4.2} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 34, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 38px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 74, height: 74, borderRadius: 22, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={40} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> JUSTE AVEC </div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}> Ton téléphone <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>+</span> <span style={{ color: LC.green }}>2000 FCFA</span></div>
        </div>
        <IconCash size={34} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
