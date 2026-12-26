import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -12, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> → </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ALORS </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 58, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> Au lieu de seulement </div></LCMask>
      <LCMask at={from + 0.4}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 80, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SCROLLER </div></LCMask>
    </div>

    <LCReveal at={from + 1.3} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 505, left: 78, width: 900 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 30, fontWeight: 600, color: LC.muted }}>
        <IconPhone size={28} color={LC.greenDark} /> Va découvrir <span style={{ fontWeight: 800, color: LC.ink }}>LevelCash</span> sur Google.
      </div>
    </LCReveal>

    <LCReveal at={from + 2.9} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 630, left: 70, width: 940 }}>
      <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "16px 24px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={26} color={LC.ink} /></div>
        <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, display: "flex", alignItems: "center", gap: 10 }}>
          Google <IconArrowRight size={28} color={LC.greenDark} /> <span style={{ color: LC.greenDark }}>LevelCash</span>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
