import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconComment } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneSubscribe: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 280, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>ABO</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">CHAQUE JOUR</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.35}><div style={{ fontSize: 104, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}>DES IDÉES</div></LCMask>
      <LCMask at={from + 0.7}><div style={{ marginTop: 2, fontSize: 104, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}>DE BUSINESS</div></LCMask>
      <LCMask at={from + 1.0}><div style={{ marginTop: 14, fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}>tous les jours.</div></LCMask>
    </div>
    <LCReveal at={from + 2.3} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 645, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 28, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(92,200,100,0.6)", boxShadow: "0 26px 60px rgba(92,200,100,0.16)", padding: "22px 28px" }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.ink} /></div>
        <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>Abonne-toi pour ne rien manquer</div>
      </div>
    </LCReveal>
    <LCReveal at={from + 2.95} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 765, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 27, fontWeight: 600, color: LC.muted }}>
        <IconComment size={26} color={LC.greenDark} />
        <span>Des idées de business chaque jour.</span>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
