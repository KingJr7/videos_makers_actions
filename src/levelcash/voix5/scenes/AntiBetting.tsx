import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneAntiBetting: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -6,
        top: 150,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      ×
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={34.8} tone="green">
        LE VRAI CHOIX
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={34.98}>
        <div
          style={{
            fontSize: 106,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.06em",
            wordSpacing: "0.08em",
            color: LC.ink,
          }}
        >
          ARRÊTE.
        </div>
      </LCMask>
      <LCMask at={35.55}>
        <div
          style={{
            marginTop: 6,
            display: "inline-block",
            position: "relative",
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          LES COTES DE 2.
          <span
            style={{
              position: "absolute",
              left: -6,
              right: -6,
              top: "52%",
              height: 8,
              borderRadius: 8,
              background: LC.green,
              transform: "rotate(-3deg)",
            }}
          />
        </div>
      </LCMask>
    </div>

    <div
      style={{
        position: "absolute",
        top: 690,
        left: 70,
        width: 940,
        display: "flex",
        gap: 16,
      }}
    >
      <LCReveal at={36.1} fromY={24} style={{ flex: 1 }}>
        <div
          style={{
            height: 246,
            borderRadius: 30,
            background: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(6,6,15,0.09)",
            boxShadow: LC.shadowSoft,
            padding: "24px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: 0.7,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: LC.faint,
              }}
            >
              PARIER
            </span>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "rgba(6,6,15,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 800,
                color: LC.muted,
              }}
            >
              ×
            </span>
          </div>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.06em",
              color: LC.muted,
            }}
          >
            COTE
            <br />
            2.0
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: LC.faint,
            }}
          >
            HASARD. RAPIDE. RISQUÉ.
          </div>
        </div>
      </LCReveal>

      <LCReveal at={37.2} fromY={24} style={{ flex: 1 }}>
        <div
          style={{
            height: 246,
            borderRadius: 30,
            background: LC.green,
            border: "1px solid rgba(92,200,100,0.45)",
            boxShadow: "0 24px 54px rgba(92,200,100,0.22)",
            padding: "24px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: "rgba(6,6,15,0.58)",
              }}
            >
              INVESTIR
            </span>
            <IconArrow size={22} color={LC.ink} />
          </div>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.06em",
              color: LC.ink,
            }}
          >
            TON
            <br />
            ARGENT.
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: "rgba(6,6,15,0.58)",
            }}
          >
            STABLE. CONCRET. UTILE.
          </div>
        </div>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 1000, left: 78 }}>
      <LCReveal at={37.6} fromY={18}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            height: 74,
            padding: "0 24px",
            borderRadius: 100,
            background: LC.ink,
            color: LC.white,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.04em",
          }}
        >
          COMMENCE À INVESTIR.
          <IconArrow size={20} color={LC.green} />
        </div>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 1140, left: 84 }}>
      <LcFootnote at={38.2}>
        TON ARGENT MÉRITE MIEUX.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>FAIS-LE TRAVAILLER.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
