import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconPhone, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneLevelCash: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> LC </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LE 2E BUSINESS </LcLabel></div>

    <div style={{ position: "absolute", top: 292, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <LCReveal at={from + 0.15} fromY={18} fromScale={0.95}><LevelMark size={72} bg={LC.green} color={LC.ink} radius={20} /></LCReveal>
        <LCMask at={from + 0.2}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> LevelCash </div></LCMask>
      </div>
      <LCMask at={from + 1.0}><div style={{ marginTop: 18, fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}> GAGNE JUSQU&apos;À </div></LCMask>
      <LCMask at={from + 1.85}>
        <div style={{ marginTop: 2, display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + 1.85} duration={0.8} to={5000} style={{ fontSize: 144, fontWeight: 800, lineHeight: 0.86, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> FCFA </span>
          <LCReveal at={from + 2.5} fromY={8} style={{ display: "inline-block" }}>
            <span style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 12, padding: "4px 12px 6px", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}> PAR JOUR </span>
          </LCReveal>
        </div>
      </LCMask>
    </div>

    <LCReveal at={from + 3.2} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 675, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> SANS QUITTER </div>
          <div style={{ marginTop: 4, fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}> <span style={{ color: LC.green }}>Ton téléphone</span>.</div>
        </div>
        <IconCheck size={30} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
