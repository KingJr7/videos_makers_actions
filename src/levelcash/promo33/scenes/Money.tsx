import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneMoney: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -30, top: 130, fontSize: 210, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>FCFA</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">TES GAINS</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>TON RETRAIT</div></LCMask>
      <LCMask at={from + 2.0}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 82, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>MOBILE MONEY</div></LCMask>
    </div>

    <LCReveal at={from + 0.8} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 545, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconWallet size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>QUAND TU VEUX RÉCUPÉRER</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}><span>Retrait direct sur <span style={{ color: LC.green }}>Mobile Money</span>.</span></div>
        </div>
        <IconCheck size={30} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
