import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneCapital: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>2K</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">D&apos;ABORD</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.7}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>UN CAPITAL DE</div></LCMask>
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 20 }}>
        <LCMask at={from + 1.9}><div style={{ display: "inline-flex", alignItems: "baseline", gap: 12, background: LC.green, color: LC.ink, borderRadius: 22, padding: "2px 26px 12px", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}><LCCounter at={from + 2.0} duration={0.6} to={2000} style={{ fontSize: 100, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em" }} /><span style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em" }}>FCFA</span></div></LCMask>
        <LCMask at={from + 2.1}><div style={{ display: "flex" }}><IconWallet size={84} color={LC.greenDark} /></div></LCMask>
      </div>
    </div>

    <LCReveal at={from + 2.8} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 565, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>POUR DÉMARRER</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}><span>Directement depuis <span style={{ color: LC.greenDark }}>ton téléphone</span>.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
