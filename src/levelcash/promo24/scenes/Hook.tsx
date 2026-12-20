import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconPhone, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.07 }}> + </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> TU SAVAIS QUE TU PEUX </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + 0.25} duration={1.2} to={2000} style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.86, letterSpacing: "-0.07em", color: LC.ink }} />
          <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> FCFA </span>
        </div>
      </LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 8, fontSize: 42, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}> pour commencer à investir </div></LCMask>
    </div>

    <LCReveal at={from + 2.9} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 620, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 34px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 70, height: 70, borderRadius: 20, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconPhone size={38} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}> DEPUIS TON TÉLÉPHONE </div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}> De façon <span style={{ color: LC.green }}>ultra simple</span></div>
        </div>
        <IconSpark size={34} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
