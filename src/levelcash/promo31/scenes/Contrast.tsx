import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, LevelMark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const CHIPS = [
  { label: "PAYER UN LOCAL", at: 2.0 },
  { label: "ACHETER DU STOCK", at: 2.95 },
  { label: "GÉRER DES FOURNISSEURS", at: 3.95 },
];

export const SceneContrast: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 260, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>LC</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BOUTIQUE VS LEVELCASH</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}>BOUTIQUE CLASSIQUE</div></LCMask>
      <LCMask at={from + 0.7}><div style={{ marginTop: 8, fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: LC.muted }}>ce qu&apos;il faut payer d&apos;habitude :</div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 495, left: 70, width: 940, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {CHIPS.map((c) => (
        <LCReveal key={c.label} at={from + c.at} fromX={26} fromY={8} fromScale={0.98}>
          <div style={{ borderRadius: 100, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", boxShadow: "0 14px 34px rgba(6,6,15,0.07)", padding: "11px 20px 12px", fontSize: 24, fontWeight: 800, letterSpacing: "-0.01em", color: LC.muted, textDecoration: "line-through" }}>{c.label}</div>
        </LCReveal>
      ))}
    </div>

    <LCReveal at={from + 5.45} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 640, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "26px 32px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <LevelMark size={64} bg={LC.green} color={LC.ink} radius={18} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>AVEC LEVELCASH</div>
          <div style={{ marginTop: 4, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.04 }}><span>Tu n&apos;as <span style={{ color: LC.green }}>rien de tout ça</span>.</span></div>
        </div>
        <IconCheck size={30} color={LC.green} />
      </div>
    </LCReveal>
  </AbsoluteFill>
);
