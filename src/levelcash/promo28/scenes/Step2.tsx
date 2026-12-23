import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; num: string; title: string; sub: string }> = ({ at, num, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "15px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 50, background: LC.ink, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 26, fontWeight: 800, color: LC.green }}> {num} </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {title} </div>
        <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}> {sub} </div>
      </div>
    </div>
  </LCReveal>
);

export const SceneStep2: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 02 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ÉTAPE 2 SUR 3 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> GOOGLE </div></LCMask>
      <LCMask at={from + 1.85}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 74, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> TAPE LEVELCASH </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 500, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 0.95} num="1" title="Va sur Google" sub="puis tape LevelCash" />
      <Row at={from + 3.3} num="2" title="Clique sur le premier lien" sub="celui de LevelCash" />
      <Row at={from + 4.55} num="3" title="Crée ton compte" sub="et c'est parti" />
    </div>
  </AbsoluteFill>
);
