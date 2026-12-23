import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconSpark, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; title: string; sub: string }> = ({ at, icon, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "15px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>{title}</div>
        <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}>{sub}</div>
      </div>
    </div>
  </LCReveal>
);

export const SceneReveal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>LC</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LA SOLUTION</LcLabel></div>
    <div style={{ position: "absolute", top: 296, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <LCReveal at={from + 0.8} fromY={18} fromScale={0.95}><LevelMark size={72} bg={LC.green} color={LC.ink} radius={20} /></LCReveal>
        <LCMask at={from + 0.85}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>LevelCash</div></LCMask>
      </div>
      <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 18 }}>
        <LCMask at={from + 2.4}><div style={{ display: "inline-flex", alignItems: "baseline", gap: 10, background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}><LCCounter at={from + 2.5} duration={0.6} to={2000} style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em" }} /><span style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em" }}>FCFA</span></div></LCMask>
        <LCMask at={from + 2.7}><div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}>DE CAPITAL</div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 545, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 5.55} icon={<IconSpark size={26} color={LC.greenDark} />} title="Des sondages rémunérés" sub="directement sur la plateforme" />
      <Row at={from + 6.35} icon={<IconBolt size={26} color={LC.greenDark} />} title="Des missions simples" sub="depuis ton téléphone" />
    </div>
  </AbsoluteFill>
);
