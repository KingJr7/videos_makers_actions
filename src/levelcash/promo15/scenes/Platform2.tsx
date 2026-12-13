import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCheck, IconSend, IconStar } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Person: React.FC<{ label: string; sub: string; accent?: boolean }> = ({
  label,
  sub,
  accent = false,
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      width: 150,
    }}
  >
    <div
      style={{
        width: 84,
        height: 84,
        borderRadius: "50%",
        background: accent ? LC.green : LC.greenMist,
        border: accent ? "2px solid rgba(31,138,59,0.35)" : "1.5px solid rgba(6,6,15,0.09)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: accent ? "0 18px 40px rgba(92,200,100,0.30)" : LC.shadowSoft,
      }}
    >
      <IconCheck size={34} color={accent ? LC.ink : LC.greenDark} />
    </div>
    <div
      style={{
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: "-0.02em",
        color: LC.ink,
      }}
    >
      {label}
    </div>
    <div
      style={{
        marginTop: -4,
        fontSize: 13,
        fontWeight: 600,
        color: LC.muted,
      }}
    >
      {sub}
    </div>
  </div>
);

export const ScenePlatform2: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -14,
        top: 130,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.07,
      }}
    >
      +
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.12} tone="green">
        BONUS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          PARRAINAGE.
        </div>
      </LCMask>
      <LCMask at={from + 0.8}>
        <div
          style={{
            marginTop: 12,
            fontSize: 38,
            fontWeight: 700,
            lineHeight: 1.16,
            letterSpacing: "-0.03em",
            color: LC.muted,
          }}
        >
          Touche des commissions
        </div>
      </LCMask>
      <LCMask at={from + 1.05}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 18,
            padding: "0 16px 5px",
            fontSize: 34,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          grâce à ton réseau WhatsApp.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 1.7}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 636, left: 70, width: 940 }}
    >
      <div
        style={{
          boxSizing: "border-box",
          borderRadius: 34,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 32px 74px rgba(6,6,15,0.10)",
          padding: "28px 26px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Person label="INVESTIS TON ARGENT" sub="tu invites" accent />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 0,
              flex: 1,
              padding: "0 10px",
              paddingBottom: 44,
            }}
          >
            <div style={{ flex: 1, height: 4, borderRadius: 4, background: LC.green, opacity: 0.35 }} />
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <IconSend size={21} color={LC.greenDark} />
            </div>
            <div style={{ flex: 1, height: 4, borderRadius: 4, background: LC.green, opacity: 0.35 }} />
          </div>
          <Person label="DANS DES ENTREPRISES" sub="ils rejoignent" />
        </div>

        <div
          style={{
            marginTop: 20,
            borderRadius: 22,
            background: LC.greenMist,
            border: "1.5px dashed rgba(92,200,100,0.55)",
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              background: LC.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: LC.shadowSoft,
              flexShrink: 0,
            }}
          >
            <IconStar size={24} color={LC.greenDark} />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: LC.ink,
              }}
            >
              Chaque filleul = des commissions
            </div>
            <div
              style={{
                marginTop: 3,
                fontSize: 15,
                fontWeight: 600,
                color: LC.muted,
              }}
            >
              Plus tu invites, plus ton solde grimpe.
            </div>
          </div>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
