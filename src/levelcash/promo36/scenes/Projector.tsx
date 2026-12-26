import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconBolt, IconChair, IconArrowRight, IconPhone } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Step: React.FC<{ at: number; icon: React.ReactNode; title: string; sub?: string; active?: boolean }> = ({ at, icon, title, sub, active = false }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, borderRadius: 22, background: active ? LC.greenSoft : "rgba(255,255,255,0.94)", border: active ? "1.5px solid rgba(92,200,100,0.66)" : "1px solid rgba(6,6,15,0.08)", boxShadow: active ? "0 20px 46px rgba(92,200,100,0.16)" : "0 18px 44px rgba(6,6,15,0.07)", padding: "14px 22px" }}>
      <div style={{ width: 50, height: 50, borderRadius: 14, background: active ? LC.green : LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.08 }}> {title} </div>
        {sub ? <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}> {sub} </div> : null}
      </div>
    </div>
  </LCReveal>
);

export const SceneProjector: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -10, top: 160, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> 1 </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> BUSINESS N°1 </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.4}><div style={{ fontSize: 70, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}> VIDÉOPROJECTEURS </div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 6, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 48, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> EN LOCATION </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 500, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
      <Step at={from + 3.4} icon={<IconBolt size={26} color={LC.greenDark} />} title="Un soir de Ligue des Champions" />
      <Step at={from + 5.2} icon={<IconChair size={26} color={LC.greenDark} />} title="Un bar est vide" sub="personne ne diffuse le match" />
      <Step at={from + 6.6} icon={<IconPhone size={26} color={LC.ink} />} title="Toi, tu proposes au gérant" sub="de louer ton vidéoprojecteur pour diffuser le match" active />
    </div>

    <LCReveal at={from + 8.4} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 820, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, fontWeight: 700, color: LC.muted }}>
        <IconArrowRight size={26} color={LC.greenDark} /> Tu paies une fois, il rapporte à chaque match.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
