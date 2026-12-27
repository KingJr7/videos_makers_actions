import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const FanIcon: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = LC.ink }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="2.2" fill={color} />
    <path d="M12 9.8C11.2 6.4 12.4 3.2 15 3.2c2.2 0 3.3 2 2.4 3.8-.9 1.8-3.3 2.8-5.4 2.8Z" fill={color} opacity="0.9" />
    <path d="M14.2 12c3.4-.8 6.6.4 6.6 3 0 2.2-2 3.3-3.8 2.4-1.8-.9-2.8-3.3-2.8-5.4Z" fill={color} opacity="0.9" />
    <path d="M12 14.2c.8 3.4-.4 6.6-3 6.6-2.2 0-3.3-2-2.4-3.8.9-1.8 3.3-2.8 5.4-2.8Z" fill={color} opacity="0.9" />
    <path d="M9.8 12C6.4 12.8 3.2 11.6 3.2 9c0-2.2 2-3.3 3.8-2.4C8.8 7.5 9.8 9.9 9.8 12Z" fill={color} opacity="0.9" />
  </svg>
);

export const SceneVentilo: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 2 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.2} tone="green"> LE DEUXIÈME </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 1.1}><div style={{ fontSize: 56, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em", color: LC.muted }}> LOCATION DE </div></LCMask>
      <LCMask at={from + 1.9}><div style={{ marginTop: 2, fontSize: 84, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.05em", color: LC.ink }}> VENTILATEURS </div></LCMask>
      <LCMask at={from + 2.6}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 18, padding: "2px 18px 9px", fontSize: 54, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> SUR PIED </div></LCMask>
    </div>

    <LCReveal at={from + 3.25} fromY={26} fromScale={0.97} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 32, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 38px 84px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><FanIcon size={36} color={LC.ink} /></div>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}> Cérémonie, petit commerce ou salle <span style={{ color: LC.green }}>où il fait chaud</span></div>
        </div>
        <LCReveal at={from + 6.85} fromY={14} fromScale={0.98} style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, fontSize: 27, fontWeight: 700, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.82)", lineHeight: 1.18 }}>
          <IconBolt size={24} color={LC.green} /> Pas besoin d&apos;en acheter un pour une utilisation ponctuelle.
        </LCReveal>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
