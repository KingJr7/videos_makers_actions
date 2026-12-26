import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneInvest: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 20 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> AVEC SEULEMENT </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.06em", color: LC.ink }}> 2000 <span style={{ fontSize: 62, color: LC.greenDark }}>FCFA</span></div></LCMask>
    </div>
    <LCReveal at={from + 1.2} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 420, left: 78, width: 900 }}>
      <div style={{ fontSize: 34, fontWeight: 600, color: LC.muted }}> d&apos;investissement.</div>
    </LCReveal>

    <LCReveal at={from + 2.2} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 520, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 62, height: 62, borderRadius: 17, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCalendar size={32} color={LC.ink} /></div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}> Tous les <span style={{ color: LC.green }}>jours</span></div>
        </div>
        <LCReveal at={from + 3.5} fromY={10} fromScale={0.99} style={{ marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 29, fontWeight: 700, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.82)" }}>
            <IconCash size={26} color={LC.green} /> Pour avoir de l&apos;argent de côté.
          </div>
        </LCReveal>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
