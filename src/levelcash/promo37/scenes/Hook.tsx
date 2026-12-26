import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconWallet, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> TU SAVAIS QUE... </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> TU PEUX <span style={{ color: LC.muted }}>commencer à</span> </div></LCMask>
      <LCMask at={from + 0.3}><div style={{ marginTop: 2, fontSize: 62, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> INVESTIR </div></LCMask>
      <LCMask at={from + 2.4}><div style={{ marginTop: 12, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 84, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> DÈS 2000 FCFA </div></LCMask>
    </div>

    <LCReveal at={from + 3.0} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> ET LE FAIRE </div>
          <div style={{ marginTop: 4, fontSize: 32, fontWeight: 800, letterSpacing: "-0.035em" }}> Depuis <span style={{ color: LC.green }}>ton téléphone</span></div>
        </div>
        <IconWallet size={38} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
