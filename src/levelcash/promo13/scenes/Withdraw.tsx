import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconArrowRight, IconCheck, IconWallet } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

export const SceneWithdraw: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 140,
        fontSize: 380,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.07,
      }}
    >
      MM
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.12} tone="green">
        ÉTAPE 3
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            color: LC.ink,
          }}
        >
          ACCUMULE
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
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          TES GAINS.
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
          padding: "32px 34px",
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
            GAINS DISPONIBLES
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
            <IconWallet size={30} color={LC.green} />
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
          <LCCounter
            at={from + 1.7}
            duration={1.3}
            to={5000}
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: "-0.06em",
              color: LC.white,
            }}
          />
          <div
            style={{
              paddingBottom: 7,
              fontSize: 26,
              fontWeight: 800,
              color: LC.green,
            }}
          >
            FCFA
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            height: 12,
            borderRadius: 12,
            background: "rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          <LCReveal at={from + 2.1} fromY={0} fromX={-120} style={{ width: "72%" }}>
            <div
              style={{
                height: 12,
                borderRadius: 12,
                background: LC.green,
              }}
            />
          </LCReveal>
        </div>
        <div
          style={{
            marginTop: 10,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 14,
            fontWeight: 600,
            color: "rgba(255,255,255,0.48)",
          }}
        >
          <span>Solde</span>
          <span>Objectif retrait</span>
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={from + 2.6}
      fromY={24}
      style={{ position: "absolute", top: 856, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 28,
          background: LC.greenSoft,
          border: "1.5px solid rgba(92,200,100,0.45)",
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 17,
            background: LC.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: LC.shadowSoft,
            flexShrink: 0,
          }}
        >
          <IconArrowRight size={28} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            Demande ton retrait
          </div>
          <div
            style={{
              marginTop: 3,
              fontSize: 16,
              fontWeight: 600,
              color: LC.muted,
            }}
          >
            Sur Mobile Money, selon les conditions.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            background: LC.green,
            borderRadius: 100,
            padding: "8px 14px",
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.04em",
            color: LC.ink,
          }}
        >
          <IconCheck size={16} color={LC.ink} />
          RETRAIT
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
