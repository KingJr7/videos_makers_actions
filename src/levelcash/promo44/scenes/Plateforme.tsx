import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconTools, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePlateforme: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 5K </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> C&apos;EST UNE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 82, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> PLATEFORME </div></LCMask>
      <LCMask at={from + 1.45}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 46, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> INVESTISSEMENT DIGITAL </div></LCMask>
    </div>

    <LCReveal at={from + 2.7} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 480, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "22px 32px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>
          <IconSpark size={18} color={LC.green} /> GAGNER
        </div>
        <div style={{ marginTop: 6, display: "flex", alignItems: "baseline", gap: 14 }}>
          <span style={{ fontSize: 66, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.95, color: LC.green }}> 5000 FCFA </span>
          <span style={{ fontSize: 29, fontWeight: 800, color: "rgba(255,255,255,0.8)" }}> / JOUR </span>
        </div>
      </div>
    </LCReveal>

    <LCReveal at={from + 3.9} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 645, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "11px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink }}> Depuis <span style={{ fontWeight: 800 }}>ton téléphone</span></div>
      </div>
    </LCReveal>

    <LCReveal at={from + 5.1} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 725, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.62)", boxShadow: "0 20px 48px rgba(92,200,100,0.14)", padding: "11px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconTools size={25} color={LC.ink} /></div>
        <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.025em", color: LC.ink }}> Grâce à des <span style={{ fontWeight: 800 }}>machines</span> dans lesquelles tu investis</div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
