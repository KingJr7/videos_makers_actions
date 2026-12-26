import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask } from "../../components/Motion";
import { LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", right: -16, top: 150, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.06 }}> ! </div>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green"> JE VAIS TE DIRE QUELQUE CHOSE </LcLabel></div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 940 }}>
      <LCMask at={from + 0.8}><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}> TOUTES LES APPS </div></LCMask>
      <LCMask at={from + 2.6}><div style={{ marginTop: 6, fontSize: 66, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", color: LC.ink }}> NE FONCTIONNENT </div></LCMask>
      <LCMask at={from + 4.6}><div style={{ marginTop: 12, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 78, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.045em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}> PAS PAREIL </div></LCMask>
    </div>

    <div style={{ position: "absolute", top: 650, left: 78, width: 900 }}>
      <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.18, color: LC.muted }}> Même si elles promettent <span style={{ fontWeight: 800, color: LC.ink }}>de te faire gagner de l&apos;argent.</span></div>
    </div>
  </AbsoluteFill>
);
