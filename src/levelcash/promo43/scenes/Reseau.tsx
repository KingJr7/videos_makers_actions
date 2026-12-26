import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSend } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReseau: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> 0 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> DEPUIS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.1}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> TON RÉSEAU </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 12, background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 72, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}><IconSend size={42} color={LC.ink} /> WHATSAPP </div></LCMask>
    </div>

    <LCReveal at={from + 1.8} fromY={20} fromScale={0.97} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 26, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: "0 22px 54px rgba(6,6,15,0.08)", padding: "22px 26px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <span style={{ display: "inline-flex", alignItems: "center", padding: "13px 24px", borderRadius: 100, background: "rgba(6,6,15,0.04)", border: "1.5px solid rgba(6,6,15,0.12)", fontSize: 31, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}> Sans boutique </span>
          <span style={{ display: "inline-flex", alignItems: "center", padding: "13px 24px", borderRadius: 100, background: "rgba(6,6,15,0.04)", border: "1.5px solid rgba(6,6,15,0.12)", fontSize: 31, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}> Sans produit </span>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
