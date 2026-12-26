import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSearch, IconArrowRight, IconBolt } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -18, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ET TOI ? </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.faint }}> SCROLLER </div></LCMask>
      <LCMask at={from + 1.1}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 84, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> OU AGIR ? </div></LCMask>
    </div>

    <LCReveal at={from + 0.9} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 570, left: 78, width: 900 }}>
      <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.15, color: LC.muted }}> Tu préfères continuer à scroller… <span style={{ fontWeight: 800, color: LC.ink }}>ou découvrir ce que tu peux faire ?</span></div>
    </LCReveal>

    <LCReveal at={from + 4.1} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 720, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "28px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSearch size={30} color={LC.ink} /></div>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em", display: "flex", alignItems: "center", gap: 10 }}>
          Google <IconArrowRight size={30} color={LC.green} /> <span style={{ color: LC.green }}>LevelCash</span>
        </div>
        <IconBolt size={34} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
