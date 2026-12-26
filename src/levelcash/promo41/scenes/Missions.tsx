import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSend, IconComment, IconTools, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Tile: React.FC<{ at: number; icon: React.ReactNode; children: React.ReactNode; active?: boolean }> = ({ at, icon, children, active = false }) => (
  <LCReveal at={at} fromY={20} fromScale={0.97}>
    <div style={{ boxSizing: "border-box", height: 116, borderRadius: 24, background: active ? LC.greenSoft : "rgba(255,255,255,0.94)", border: active ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: active ? "0 20px 46px rgba(92,200,100,0.16)" : "0 18px 44px rgba(6,6,15,0.07)", padding: "0 22px", display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 48, height: 48, borderRadius: 14, background: active ? LC.green : LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ fontSize: 25, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: LC.ink }}> {children} </div>
    </div>
  </LCReveal>
);

export const SceneMissions: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> LC </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LEVELCASH </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 86, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> MISSIONS </div></LCMask>
      <LCMask at={from + 0.35}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 58, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> RÉMUNÉRÉES </div></LCMask>
    </div>

    <LCReveal at={from + 2.5} fromY={18} fromScale={0.98} style={{ position: "absolute", top: 470, left: 78, width: 900 }}>
      <div style={{ fontSize: 29, fontWeight: 600, color: LC.muted }}> Directement depuis <span style={{ fontWeight: 800, color: LC.ink }}>ton téléphone.</span></div>
    </LCReveal>

    <div style={{ position: "absolute", top: 560, left: 70, width: 940, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      <Tile at={from + 4.7} icon={<IconSend size={26} color={LC.ink} />} active> Partage WhatsApp </Tile>
      <Tile at={from + 6.8} icon={<IconComment size={26} color={LC.greenDark} />}> Sondages </Tile>
      <Tile at={from + 7.9} icon={<IconTools size={26} color={LC.greenDark} />}> Tâches simples </Tile>
      <Tile at={from + 8.9} icon={<IconCash size={26} color={LC.greenDark} />}> Parrainage </Tile>
    </div>
  </AbsoluteFill>
);
