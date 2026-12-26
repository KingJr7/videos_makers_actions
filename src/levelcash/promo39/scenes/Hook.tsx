import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconVideo, IconComment, IconSend } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; icon: React.ReactNode; children: React.ReactNode }> = ({ at, icon, children }) => (
  <LCReveal at={at} fromX={40} fromY={8} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "13px 22px" }}>
      <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {children} </div>
    </div>
  </LCReveal>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 4H </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> IMAGINE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> 3 À 4 HEURES </div></LCMask>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <LCMask at={from + 0.35}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 62, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> PAR JOUR </div></LCMask>
        <LCMask at={from + 0.5}><div style={{ fontSize: 34, fontWeight: 700, color: LC.muted, letterSpacing: "-0.02em" }}> sur son téléphone </div></LCMask>
      </div>
    </div>

    <div style={{ position: "absolute", top: 520, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 11 }}>
      <Row at={from + 4.2} icon={<IconVideo size={26} color={LC.greenDark} />}> Il regarde des vidéos </Row>
      <Row at={from + 5.4} icon={<IconComment size={26} color={LC.greenDark} />}> Il discute sur WhatsApp </Row>
      <Row at={from + 6.6} icon={<IconSend size={26} color={LC.greenDark} />}> Publications &amp; applis à la chaîne </Row>
    </div>
  </AbsoluteFill>
);
