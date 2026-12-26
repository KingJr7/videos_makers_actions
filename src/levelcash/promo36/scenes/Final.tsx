import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconSend, IconCheck } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - from;
  const typed = Math.max(0, Math.min(7, Math.floor((t - 5.4) * 9)));

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", right: -18, top: 850, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ? </div>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> ARRÊTE ÇA </LcLabel></div>
      <div style={{ position: "absolute", top: 296, left: 78, width: 930 }}>
        <LCMask at={from + 0.9}><div style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}> Arrête de mettre tes 2000 dans des </div></LCMask>
        <LCMask at={from + 1.05}><div style={{ marginTop: 4, fontSize: 92, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.05em", color: LC.ink }}> COTES DE 2 </div></LCMask>
        <LCMask at={from + 4.0}><div style={{ marginTop: 14, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 50, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> COMMENCE À INVESTIR </div></LCMask>
      </div>

      <LCReveal at={from + 5.2} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "24px 28px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 50, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={26} color={LC.greenDark} /></div>
          <div style={{ flex: 1, fontSize: 27, fontWeight: 700, color: LC.ink, letterSpacing: "-0.02em" }}>
            {typed > 0 ? "INTÉRESSÉ".slice(0, typed) : <span style={{ color: LC.faint, fontWeight: 600 }}>Ajouter un commentaire…</span>}
            <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 4, verticalAlign: "middle", background: LC.green, opacity: Math.floor(t * 2) % 2 === 0 ? 1 : 0 }} />
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSend size={24} color={LC.ink} /></div>
        </div>
      </LCReveal>

      <LCReveal at={from + 5.4} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 760, left: 78 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 27, fontWeight: 700, color: LC.muted }}>
          <IconCheck size={25} color={LC.greenDark} /> Dites-le-moi en commentaire.
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};
