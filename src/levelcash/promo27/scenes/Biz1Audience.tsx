import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconStudent } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; label: string; sub: string }> = ({ at, label, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "15px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconStudent size={26} color={LC.greenDark} /></div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {label} </div>
        <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}> {sub} </div>
      </div>
    </div>
  </LCReveal>
);

export const SceneBiz1Audience: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -20, top: 140, fontSize: 230, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.055 }}> COURS </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> TU L&apos;ENSEIGNES </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.12}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> TU LE MAÎTRISES, </div></LCMask>
      <LCMask at={from + 0.9}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 84, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TU L&apos;ENSEIGNES </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 545, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 1.55} label="Élèves du quartier" sub="autour de toi, près de chez eux" />
      <Row at={from + 2.65} label="Collégiens" sub="pour les devoirs et les révisions" />
      <Row at={from + 3.45} label="Adultes" sub="aussi, sans limite d'âge" />
    </div>
  </AbsoluteFill>
);
