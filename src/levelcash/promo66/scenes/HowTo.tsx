import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrowRight, IconPhone, IconSearch } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; title: string; sub: string }> = ({ at, icon, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "15px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>{title}</div>
        <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}>{sub}</div>
      </div>
    </div>
  </LCReveal>
);

export const SceneHowTo: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -8, top: 140, fontSize: 280, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>GO</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">POUR COMMENCER</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.45}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}>GOOGLE</div></LCMask>
      <LCMask at={from + 1.0}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 20px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>TAPE LEVELCASH</div></LCMask>
    </div>
    <div style={{ position: "absolute", top: 540, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 13 }}>
      <Row at={from + 0.6} icon={<IconSearch size={26} color={LC.greenDark} />} title="Va sur Google" sub="dans ton navigateur" />
      <Row at={from + 1.65} icon={<IconPhone size={26} color={LC.greenDark} />} title="Tape LevelCash" sub="dans la barre de recherche" />
      <Row at={from + 3.75} icon={<IconArrowRight size={26} color={LC.greenDark} />} title="Clique sur le premier lien" sub="celui de LevelCash" />
    </div>
  </AbsoluteFill>
);
