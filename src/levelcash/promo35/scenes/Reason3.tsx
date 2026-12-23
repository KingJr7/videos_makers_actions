import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconSpark, IconWallet, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; title: string; sub: string }> = ({ at, icon, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 22px" }}>
      <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>{title}</div>
        <div style={{ marginTop: 1, fontSize: 17, fontWeight: 600, color: LC.muted }}>{sub}</div>
      </div>
    </div>
  </LCReveal>
);

export const SceneReason3: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>03</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">RAISON 03 · LA DÉCOUVERTE</LcLabel></div>

    <div style={{ position: "absolute", top: 292, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <LCReveal at={from + 2.0} fromY={18} fromScale={0.95}><LevelMark size={68} bg={LC.green} color={LC.ink} radius={18} /></LCReveal>
        <LCMask at={from + 2.05}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>LevelCash</div></LCMask>
      </div>
      <LCMask at={from + 8.15}>
        <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + 8.25} duration={0.7} to={5000} style={{ fontSize: 124, fontWeight: 800, lineHeight: 0.86, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>FCFA</span>
          <span style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 12, padding: "4px 12px 6px", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>PAR JOUR</span>
        </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", top: 540, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 4.45} icon={<IconSpark size={24} color={LC.greenDark} />} title="Sondages & missions rapides" sub="directement sur la plateforme" />
      <Row at={from + 6.35} icon={<IconBolt size={24} color={LC.greenDark} />} title="Marketing d'affiliation" sub="avec tes contacts WhatsApp" />
      <Row at={from + 10.15} icon={<IconWallet size={24} color={LC.greenDark} />} title="Retrait sur Mobile Money" sub="simple et rapide" />
    </div>
  </AbsoluteFill>
);
