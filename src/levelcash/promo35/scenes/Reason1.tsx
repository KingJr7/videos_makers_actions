import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneReason1: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>01</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">RAISON 01</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 1.15}><div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.muted, textDecoration: "line-through" }}>UN GROS CAPITAL</div></LCMask>
      <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 18 }}>
        <LCMask at={from + 3.9}><div style={{ display: "inline-flex", alignItems: "baseline", gap: 12, background: LC.green, color: LC.ink, borderRadius: 22, padding: "2px 26px 12px", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}><LCCounter at={from + 4.0} duration={0.55} to={2000} style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em" }} /><span style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.04em" }}>FCFA</span></div></LCMask>
        <LCMask at={from + 4.3}><div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em", color: LC.ink }}>SUFFISENT</div></LCMask>
      </div>
    </div>

    <LCReveal at={from + 1.2} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 565, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconWallet size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>LA RÉALITÉ</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}><span>Pas besoin de gros moyens pour <span style={{ color: LC.greenDark }}>démarrer</span>.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
