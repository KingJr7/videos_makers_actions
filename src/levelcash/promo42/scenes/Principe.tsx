import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconTools, IconComment, IconStudent, IconCash } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{ at: number; n: string; icon: React.ReactNode; children: React.ReactNode; sub?: string; active?: boolean }> = ({ at, n, icon, children, sub, active = false }) => (
  <LCReveal at={at} fromX={40} fromY={8} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, borderRadius: 22, background: active ? LC.greenSoft : "rgba(255,255,255,0.94)", border: active ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: "0 18px 44px rgba(6,6,15,0.07)", padding: "12px 20px" }}>
      <div style={{ width: 46, height: 46, borderRadius: 13, background: active ? LC.green : LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 25, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.1 }}>
          <span style={{ fontSize: 18, color: LC.greenDark }}> {n} </span> {children}
        </div>
        {sub ? <div style={{ marginTop: 2, fontSize: 18, fontWeight: 600, color: LC.muted }}> {sub} </div> : null}
      </div>
    </div>
  </LCReveal>
);

export const ScenePrincipe: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -14, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 3 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> LE PRINCIPE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.15}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}> SIMPLE </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 430, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 11 }}>
      <Row at={from + 1.5} n="1" icon={<IconTools size={25} color={LC.greenDark} />} active> Réalise des petites missions </Row>
      <Row at={from + 3.1} n="2" icon={<IconComment size={25} color={LC.greenDark} />}> Réponds à des sondages partenaires </Row>
      <Row at={from + 5.5} n="3" icon={<IconStudent size={25} color={LC.greenDark} />} sub="quand tes filleuls activent leur compte"> Gagne des commissions <IconCash size={22} color={LC.greenDark} /> </Row>
    </div>

    <LCReveal at={from + 7.2} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 740, left: 78, width: 900 }}>
      <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.18, color: LC.muted }}> Des missions simples, <span style={{ fontWeight: 800, color: LC.ink }}>réalisables depuis ton téléphone.</span></div>
    </LCReveal>
  </AbsoluteFill>
);
