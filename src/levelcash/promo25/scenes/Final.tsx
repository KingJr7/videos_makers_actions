import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconSend } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - from;
  const typed = Math.max(0, Math.min(9, Math.floor((t - 1.9) * 10)));

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", right: -18, top: 850, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ? </div>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.1} tone="green"> À TOI </LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.25}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> TON TÉLÉPHONE </div></LCMask>
        <LCMask at={from + 1.35}><div style={{ marginTop: 10, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "4px 18px 10px", fontSize: 38, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.035em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> IL TE RAPPORTE DÉJÀ QUELQUE CHOSE ? </div></LCMask>
      </div>

      <LCReveal at={from + 1.4} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 570, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "24px 28px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 50, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={26} color={LC.greenDark} /></div>
          <div style={{ flex: 1, fontSize: 28, fontWeight: 700, color: LC.ink, letterSpacing: "-0.02em" }}>
            {typed > 0 ? "OUI, DÉJÀ".slice(0, typed) : <span style={{ color: LC.faint, fontWeight: 600 }}>Ajouter un commentaire…</span>}
            <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 4, verticalAlign: "middle", background: LC.green, opacity: Math.floor(t * 2) % 2 === 0 ? 1 : 0 }} />
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSend size={24} color={LC.ink} /></div>
        </div>
      </LCReveal>

      <LCReveal at={from + 0.55} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 720, left: 78 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 600, color: LC.muted }}>
          <IconComment size={26} color={LC.greenDark} /> Dis-moi en commentaire.
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};
