import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconSend } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const ANSWER = "RIEN, JE COMMENCE";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - from;
  const typed = Math.max(0, Math.min(ANSWER.length, Math.floor((t - 1.2) * 16)));

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", right: -18, top: 850, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}>?</div>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.03} tone="green">À TOI</LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.1}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>DIS-MOI</div></LCMask>
        <LCMask at={from + 1.2}><div style={{ marginTop: 10, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 18, padding: "5px 18px 10px", fontSize: 32, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>QU&apos;EST-CE QUI T&apos;EMPÊCHAIT ?</div></LCMask>
      </div>

      <LCReveal at={from + 0.35} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "24px 28px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 50, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={26} color={LC.greenDark} /></div>
          <div style={{ flex: 1, fontSize: 28, fontWeight: 700, color: LC.ink, letterSpacing: "-0.02em" }}>
            {typed > 0 ? ANSWER.slice(0, typed) : <span style={{ color: LC.faint, fontWeight: 600 }}>Ajouter un commentaire&hellip;</span>}
            <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 4, verticalAlign: "middle", background: LC.green, opacity: Math.floor(t * 2) % 2 === 0 ? 1 : 0 }} />
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSend size={24} color={LC.ink} /></div>
        </div>
      </LCReveal>

      <LCReveal at={from + 0.15} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 745, left: 78 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 600, color: LC.muted }}>
          <IconComment size={26} color={LC.greenDark} />
          <span>Dis-moi en commentaire.</span>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};
