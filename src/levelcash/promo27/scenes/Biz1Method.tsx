import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; title: string; sub?: string }> = ({ at, icon, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "15px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {title} </div>
        {sub ? <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}> {sub} </div> : null}
      </div>
    </div>
  </LCReveal>
);

export const SceneBiz1Method: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: 54, top: 150, fontSize: 280, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.08 }}> &infin; </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LE MEILLEUR </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> LES MÊMES </div></LCMask>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 20 }}>
        <LCMask at={from + 1.25}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 92, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> EXEMPLES </div></LCMask>
        <LCMask at={from + 4.75}><div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}> ENCORE ET ENCORE </div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 545, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 0.4} icon={<IconSpark size={26} color={LC.greenDark} />} title="Tu réutilises les mêmes exemples" sub="pour chaque élève" />
      <Row at={from + 2.95} icon={<IconCheck size={26} color={LC.greenDark} />} title="Tu les copies-colles" sub="d'un élève à l'autre, encore et encore" />
    </div>
  </AbsoluteFill>
);
