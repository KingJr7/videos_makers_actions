import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconChair, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneIntro: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ET LE TROISIÈME </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 58, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> AVEC SEULEMENT </div></LCMask>
      <LCMask at={from + 2.35}><div style={{ marginTop: 2, fontSize: 112, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.06em", color: LC.ink }}> 2000 <span style={{ fontSize: 62, color: LC.greenDark }}>FCFA</span></div></LCMask>
    </div>

    <LCReveal at={from + 3.55} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 520, left: 70, width: 940 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <span style={{ display: "inline-flex", alignItems: "center", padding: "13px 24px", borderRadius: 100, background: "rgba(6,6,15,0.04)", border: "1.5px solid rgba(6,6,15,0.12)", fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}> Sans stock </span>
        <span style={{ display: "inline-flex", alignItems: "center", padding: "13px 24px", borderRadius: 100, background: "rgba(6,6,15,0.04)", border: "1.5px solid rgba(6,6,15,0.12)", fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.muted }}> Sans produit physique </span>
      </div>
    </LCReveal>

    <LCReveal at={from + 5.45} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 630, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 20px 48px rgba(6,6,15,0.07)", padding: "11px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconChair size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink }}> Depuis <span style={{ fontWeight: 800 }}>chez toi</span></div>
      </div>
    </LCReveal>
    <LCReveal at={from + 6.35} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 710, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 24, background: LC.greenSoft, border: "1.5px solid rgba(92,200,100,0.62)", boxShadow: "0 20px 48px rgba(92,200,100,0.14)", padding: "11px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={25} color={LC.ink} /></div>
        <div style={{ fontSize: 29, fontWeight: 700, letterSpacing: "-0.025em", color: LC.ink }}> Avec <span style={{ fontWeight: 800 }}>ton téléphone</span></div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
