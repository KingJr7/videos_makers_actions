import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>FAUX</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.08} tone="green">IDÉE REÇUE</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.95}><div style={{ fontSize: 64, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em", color: LC.muted, textDecoration: "line-through" }}>100 000 OU 500 000 F</div></LCMask>
      <LCMask at={from + 4.35}><div style={{ marginTop: 12, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 88, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>C&apos;EST FAUX !</div></LCMask>
    </div>

    <LCReveal at={from + 6.6} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 535, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>DÉMARRE AVEC SEULEMENT</div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10 }}>
            <LCCounter at={from + 6.95} duration={0.55} to={2000} style={{ fontSize: 56, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.greenDark }} />
            <span style={{ fontSize: 26, fontWeight: 800, color: LC.ink }}>FCFA</span>
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.15} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 685, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>DEPUIS TON TÉLÉPHONE</div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 26, fontWeight: 800 }}>Jusqu&apos;à</span>
            <LCCounter at={from + 8.45} duration={0.65} to={5000} style={{ fontSize: 58, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 26, fontWeight: 800 }}>FCFA / JOUR</span>
          </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
