import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconTools, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; label: string }> = ({ at, icon, label }) => (
  <LCReveal at={at} fromY={20} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "16px 24px", marginBottom: 14 }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ fontSize: 31, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>{label}</div>
    </div>
  </LCReveal>
);

export const SceneVentiloRent: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> 2 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.15} tone="green"> TU PEUX EN LOUER </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.35}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 10px", fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> À LA JOURNÉE </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 490, left: 70, width: 940 }}>
      <Row at={from + 1.9} icon={<IconArrow size={26} color={LC.greenDark} />} label="Transport" />
      <Row at={from + 2.9} icon={<IconTools size={26} color={LC.greenDark} />} label="Entretien" />
      <Row at={from + 3.7} icon={<IconWallet size={26} color={LC.greenDark} />} label="Caution adaptée" />
    </div>
  </AbsoluteFill>
);
