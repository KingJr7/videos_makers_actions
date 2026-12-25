import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconSend, IconArrowRight } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{ from: number }> = ({ from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - from;
  const typed = Math.max(0, Math.min(5, Math.floor((t - 0.6) * 9)));

  const options = [
    { n: "1", label: "LA SALLE DE JEUX" },
    { n: "2", label: "LES CHAISES" },
    { n: "3", label: "LEVELCASH" },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", right: -18, top: 850, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}> ? </div>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> À TOI DE CHOISIR </LcLabel></div>
      <div style={{ position: "absolute", top: 296, left: 78, width: 930 }}>
        <LCMask at={from + 0.15}><div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.045em", color: LC.ink }}> LEQUEL T&apos;INTÉRESSE <span style={{ color: LC.greenDark }}>LE PLUS&nbsp;?</span></div></LCMask>
      </div>

      <LCReveal at={from + 0.3} fromY={22} fromScale={0.98} style={{ position: "absolute", top: 440, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 28, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 26px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 50, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={26} color={LC.greenDark} /></div>
          <div style={{ flex: 1, fontSize: 28, fontWeight: 700, color: LC.ink, letterSpacing: "-0.02em" }}>
            {typed > 0 ? "LE 3".slice(0, typed) : <span style={{ color: LC.faint, fontWeight: 600 }}>Ajouter un commentaire…</span>}
            <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 4, verticalAlign: "middle", background: LC.green, opacity: Math.floor(t * 2) % 2 === 0 ? 1 : 0 }} />
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSend size={24} color={LC.ink} /></div>
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 590, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
        {options.map((o, i) => (
          <LCReveal key={o.n} at={from + 0.35 + i * 0.28} fromX={38} fromY={8} fromScale={0.98}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: i === 2 ? LC.greenSoft : "rgba(6,6,15,0.04)", border: i === 2 ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: i === 2 ? "0 20px 46px rgba(92,200,100,0.16)" : "none", padding: "14px 22px" }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: i === 2 ? LC.green : LC.ink, color: i === 2 ? LC.ink : LC.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, flexShrink: 0 }}> {o.n} </div>
              <div style={{ flex: 1, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}> {o.label} </div>
              {i === 2 ? <IconArrowRight size={24} color={LC.greenDark} /> : null}
            </div>
          </LCReveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};
