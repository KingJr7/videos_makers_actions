import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconCash, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneProjectorAdvantage: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> L&apos;AVANTAGE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> PAIE UNE FOIS </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 48, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> RAPPORTE À CHAQUE MATCH </div></LCMask>
    </div>

    <LCReveal at={from + 1.0} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 540, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "30px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 68, height: 68, borderRadius: 20, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={36} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> DÈS QU&apos;IL Y A </div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> Un grand match <span style={{ color: LC.green }}>de foot</span></div>
        </div>
        <IconCash size={40} color={LC.green} />
      </div>
    </LCReveal>

    <LCReveal at={from + 1.3} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 720, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 600, color: LC.muted }}>
        <IconCheck size={25} color={LC.greenDark} /> Ton projecteur devient une machine à revenus.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
