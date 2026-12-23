import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconSpark, IconSpeaker } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneBiz1Intro: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -6, top: 140, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}>01</div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BUSINESS 01</LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}><div style={{ fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>LOCATION DE</div></LCMask>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 20 }}>
        <LCMask at={from + 1.4}><div style={{ display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 84, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>BAFFLES</div></LCMask>
        <LCMask at={from + 1.6}><div style={{ display: "flex" }}><IconSpeaker size={84} color={LC.greenDark} /></div></LCMask>
      </div>
      <LCMask at={from + 2.55}><div style={{ marginTop: 10, fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}>ET SONO PORTABLE</div></LCMask>
    </div>

    <LCReveal at={from + 3.75} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 590, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSpark size={30} color={LC.greenDark} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>À PREMIÈRE VUE</div>
          <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}><span>Personne <span style={{ color: LC.greenDark }}>n&apos;y pense</span>.</span></div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
