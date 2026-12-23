import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>2K</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.08} tone="green">CHAQUE SEMAINE</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>2 000 FCFA</div></LCMask>
      <LCMask at={from + 2.2}><div style={{ marginTop: 10, fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}>juste pour scroller sur ton téléphone.</div></LCMask>
    </div>

    <LCReveal at={from + 4.4} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 505, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={34} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>ET SI CES 2 000 FCFA</div>
          <div style={{ marginTop: 6, display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>Jusqu&apos;à</span>
            <LCCounter at={from + 6.75} duration={0.65} to={5000} style={{ fontSize: 62, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}>FCFA</span>
            <span style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 12, padding: "4px 12px 6px", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em" }}>PAR JOUR</span>
          </div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.6} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 690, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>ATTENDS LA SUITE</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}><span>Je te montre <span style={{ color: LC.greenDark }}>comment</span>.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
