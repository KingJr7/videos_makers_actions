import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconTools, IconBolt, IconCash, IconPhone } from "../../components/Icons";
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

export const SceneMechanics: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> SUR LA PLATEFORME </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.6}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> DES MACHINES </div></LCMask>
      <LCMask at={from + 0.75}><div style={{ marginTop: 8, fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> qui investissent <span style={{ fontWeight: 800, color: LC.greenDark }}>pour toi</span></div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 520, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 0.9} icon={<IconTools size={26} color={LC.greenDark} />} title="Tu achètes une machine" />
      <Row at={from + 3.7} icon={<IconBolt size={26} color={LC.greenDark} />} title="Actions d'entreprises en bourse" sub="les machines investissent pour toi" />
      <Row at={from + 5.9} icon={<IconCash size={26} color={LC.greenDark} />} title="Revenu stable tous les jours" />
    </div>

    <LCReveal at={from + 7.9} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 840, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> EN UN MOIS </div>
          <div style={{ marginTop: 4, fontSize: 32, fontWeight: 800, letterSpacing: "-0.035em" }}> Un nouveau <span style={{ color: LC.green }}>téléphone</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
