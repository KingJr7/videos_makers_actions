import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneWay2: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>02</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">FAÇON 02 · LA PLUS PUISSANTE</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 2.95}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>TON RÉSEAU</div></LCMask>
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 18 }}>
        <LCMask at={from + 3.75}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 84, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>WHATSAPP</div></LCMask>
        <LCMask at={from + 4.75}><div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}>AFFILIATION</div></LCMask>
      </div>
    </div>

    <LCReveal at={from + 6.15} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 545, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpark size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>PLUS TU PARTAGES</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}><span>Plus tes <span style={{ color: LC.greenDark }}>gains montent</span>.</span></div>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 8.3} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 690, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>JUSQU&apos;À</div>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <LCCounter at={from + 8.65} duration={0.65} to={5000} style={{ fontSize: 60, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 28, fontWeight: 800 }}>FCFA</span>
            <span style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 12, padding: "4px 12px 6px", fontSize: 20, fontWeight: 800 }}>PAR JOUR</span>
          </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
