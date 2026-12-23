import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; title: string; sub: string }> = ({ at, icon, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "15px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {title} </div>
        <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}> {sub} </div>
      </div>
    </div>
  </LCReveal>
);

export const SceneAffiliation: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> WA </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> EN PLUS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}> TON RÉSEAU </div></LCMask>
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 18 }}>
        <LCMask at={from + 2.05}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 86, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> WHATSAPP </div></LCMask>
        <LCMask at={from + 2.2}><div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}> DE CONTACTS </div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 525, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Row at={from + 0.6} icon={<IconPhone size={26} color={LC.greenDark} />} title="Encore depuis ton téléphone" sub="tout se fait sur ton mobile" />
      <Row at={from + 4.05} icon={<IconSpark size={26} color={LC.greenDark} />} title="Marketing d'affiliation" sub="avec tes contacts WhatsApp" />
    </div>

    <div style={{ position: "absolute", top: 755, left: 78 }}>
      <LCMask at={from + 6.3}><div style={{ fontSize: 56, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.04em", color: LC.ink }}> PLUS TU PARTAGES, </div></LCMask>
      <LCMask at={from + 7.05}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 16, padding: "2px 18px 9px", fontSize: 56, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> PLUS TU GAGNES </div></LCMask>
    </div>
  </AbsoluteFill>
);
