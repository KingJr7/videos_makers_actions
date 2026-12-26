import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconBolt, IconCalendar, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const CheckRow: React.FC<{ at: number; icon: React.ReactNode; children: React.ReactNode }> = ({ at, icon, children }) => (
  <LCReveal at={at} fromX={40} fromY={8} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "13px 22px" }}>
      <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {children} </div>
    </div>
  </LCReveal>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> UNE SITUATION CONNUE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> BEAUCOUP </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> DE JEUNES </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 480, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 10 }}>
      <CheckRow at={from + 2.8} icon={<IconPhone size={26} color={LC.greenDark} />}> Un téléphone </CheckRow>
      <CheckRow at={from + 3.95} icon={<IconBolt size={26} color={LC.greenDark} />}> Internet </CheckRow>
      <CheckRow at={from + 5.0} icon={<IconCalendar size={26} color={LC.greenDark} />}> Du temps libre </CheckRow>
    </div>

    <LCReveal at={from + 6.1} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 705, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconWallet size={30} color={LC.ink} /></div>
        <div style={{ flex: 1, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}> Mais comment gagner tes <span style={{ color: LC.green }}>premiers FCFA</span> ?</div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
