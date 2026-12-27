import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 780, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ? </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> DITES-MOI EN COMMENTAIRE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 62, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> LEQUEL DES </div></LCMask>
      <LCMask at={from + 0.45}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> BUSINESS ? </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 520, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 12 }}>
      {["Baskets", "Ventilateurs", "LevelCash"].map((label, i) => (
        <LCReveal key={label} at={from + 0.55 + i * 0.3} fromY={16} fromScale={0.97}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 22px", borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.10)", boxShadow: LC.shadowSoft, fontSize: 27, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>
            <span style={{ width: 28, height: 28, borderRadius: 9, background: LC.greenSoft, color: LC.greenDark, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 800 }}>{i + 1}</span>
            {label}
          </div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 0.85} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 660, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(6,6,15,0.10)", boxShadow: LC.shadow, padding: "14px 20px 14px 24px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={25} color={LC.greenDark} /></div>
        <div style={{ fontSize: 28, fontWeight: 600, color: LC.faint }}> Écris ton commentaire…</div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, borderRadius: 100, background: LC.green, color: LC.ink, fontSize: 18, fontWeight: 800, padding: "10px 18px" }}>
          Publier <IconArrowRight size={20} color={LC.ink} />
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
