import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { LcLabel } from "../../components/Ui";

const Strike: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <LCReveal at={at} fromY={18} fromScale={0.96}>
    <div style={{ display: "inline-flex", alignItems: "center", padding: "12px 24px", borderRadius: 100, background: "rgba(255,255,255,0.9)", border: "1.5px solid rgba(6,6,15,0.12)", boxShadow: "0 14px 34px rgba(6,6,15,0.06)", fontSize: 27, fontWeight: 700, color: LC.muted, textDecoration: "line-through", textDecorationColor: LC.greenDark, textDecorationThickness: 3 }}>
      {children}
    </div>
  </LCReveal>
);

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ET SI JE TE DISAIS… </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 72, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> TON TÉLÉPHONE </div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 8, fontSize: 46, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.035em", color: LC.muted }}> PEUT TE RAPPORTER </div></LCMask>
      <LCMask at={from + 2.1}><div style={{ marginTop: 10, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DE L&apos;ARGENT </div></LCMask>
    </div>

    <LCReveal at={from + 2.8} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 590, left: 78, width: 900 }}>
      <div style={{ fontSize: 29, fontWeight: 600, color: LC.muted }}> Autrement qu&apos;en faisant du :</div>
    </LCReveal>
    <div style={{ position: "absolute", top: 650, left: 78, width: 930, display: "flex", gap: 14 }}>
      <Strike at={from + 3.7}> Commerce </Strike>
      <Strike at={from + 4.4}> Trading </Strike>
    </div>
  </AbsoluteFill>
);
