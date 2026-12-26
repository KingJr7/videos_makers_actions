import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconStudent, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Item: React.FC<{ at: number; icon: React.ReactNode; children: React.ReactNode }> = ({ at, icon, children }) => (
  <LCReveal at={at} fromX={40} fromY={6} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 20, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 16px 40px rgba(6,6,15,0.06)", padding: "10px 20px" }}>
      <div style={{ width: 40, height: 40, borderRadius: 11, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ fontSize: 25, fontWeight: 800, letterSpacing: "-0.025em", color: LC.ink }}> {children} </div>
    </div>
  </LCReveal>
);

export const SceneAttention: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ! </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ATTENTION </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 94, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> ATTENTION </div></LCMask>
    </div>

    <LCReveal at={from + 0.5} fromY={14} fromScale={0.98} style={{ position: "absolute", top: 420, left: 78 }}>
      <div style={{ fontSize: 27, fontWeight: 600, color: LC.muted }}> Pour débloquer :</div>
    </LCReveal>

    <div style={{ position: "absolute", top: 480, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 9 }}>
      <Item at={from + 1.3} icon={<IconComment size={22} color={LC.greenDark} />}> Sondages partenaires </Item>
      <Item at={from + 2.5} icon={<IconStudent size={22} color={LC.greenDark} />}> Parrainage rémunéré </Item>
      <Item at={from + 3.8} icon={<IconCash size={22} color={LC.greenDark} />}> Retraits </Item>
    </div>

    <LCReveal at={from + 4.5} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 705, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> UNE ACTIVATION UNIQUE DE </div>
          <div style={{ marginTop: 3, fontSize: 52, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.95, color: LC.green }}> 2000 FCFA </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
