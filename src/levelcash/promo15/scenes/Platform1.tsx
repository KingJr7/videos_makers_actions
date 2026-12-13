import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCheck, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const ScenePlatform1: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 150,
        fontSize: 300,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.07,
      }}
    >
      2000
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.12} tone="green">
        LE BUSINESS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          S'APPELLE LEVELCASH.
        </div>
      </LCMask>
      <LCMask at={from + 0.7}>
        <div
          style={{
            marginTop: 4,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 20,
            padding: "2px 18px 9px",
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          MARKETING D'AFFILIATION
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 1.3}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 566, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 34,
          background: LC.ink,
          padding: "30px 34px",
          boxShadow: "0 40px 90px rgba(6,6,15,0.22)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.48)",
            }}
          >
            REVENU STABLE
          </div>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: "rgba(92,200,100,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconCash size={30} color={LC.green} />
          </div>
        </div>
        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "flex-end",
            gap: 10,
          }}
        >
          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: "-0.06em",
              color: LC.white,
            }}
          >
            JOURNALIER
          </div>
        </div>
        <LCReveal at={from + 2.0} fromY={12} style={{ marginTop: 18 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(92,200,100,0.16)",
              border: "1px solid rgba(92,200,100,0.35)",
              borderRadius: 100,
              padding: "10px 18px",
              fontSize: 16,
              fontWeight: 700,
              color: LC.green,
            }}
          >
            <IconCheck size={18} color={LC.green} />
            Affiliation + revenus quotidiens garantis.
          </div>
        </LCReveal>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
