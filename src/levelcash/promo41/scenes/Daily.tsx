import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSend, IconStar } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Card: React.FC<{ at: number; icon: React.ReactNode; amount: string; title: string; sub: string }> = ({ at, icon, amount, title, sub }) => (
  <LCReveal at={at} fromY={24} fromScale={0.97}>
    <div style={{ boxSizing: "border-box", height: 210, borderRadius: 28, background: "rgba(255,255,255,0.95)", border: "1.5px solid rgba(92,200,100,0.5)", boxShadow: "0 26px 60px rgba(6,6,15,0.09)", padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.16em", color: LC.muted }}> PAR JOUR </div>
      </div>
      <div>
        <div style={{ fontSize: 55, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.9, color: LC.ink }}> {amount} <span style={{ fontSize: 26, color: LC.greenDark }}>FCFA</span></div>
        <div style={{ marginTop: 6, fontSize: 20, fontWeight: 700, color: LC.ink, lineHeight: 1.1 }}> {title} </div>
        <div style={{ fontSize: 17, fontWeight: 600, color: LC.muted }}> {sub} </div>
      </div>
    </div>
  </LCReveal>
);

export const SceneDaily: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 25 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LE SITE PRÉSENTE NOTAMMENT </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> MISSION </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 56, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> QUOTIDIENNE </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 500, left: 70, width: 940, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <Card at={from + 1.4} icon={<IconSend size={25} color={LC.greenDark} />} amount="25" title="Partage WhatsApp" sub="rémunération indiquée" />
      <Card at={from + 6.0} icon={<IconStar size={25} color={LC.greenDark} />} amount="20" title="Bonus quotidien" sub="en plus de la mission" />
    </div>

    <LCReveal at={from + 1.9} fromY={14} fromScale={0.98} style={{ position: "absolute", top: 755, left: 78 }}>
      <div style={{ fontSize: 24, fontWeight: 600, color: LC.muted }}> Deux récompenses <span style={{ fontWeight: 800, color: LC.ink }}>chaque jour</span>, selon les conditions du site.</div>
    </LCReveal>
  </AbsoluteFill>
);
