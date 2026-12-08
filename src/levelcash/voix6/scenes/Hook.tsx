import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneHook: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -24,
        top: 145,
        fontSize: 390,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      ?
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={0.15} tone="green">
        BUSINESS PEU CONNU
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={0.3}>
        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            wordSpacing: "0.06em",
            color: LC.ink,
          }}
        >
          UN BUSINESS
        </div>
      </LCMask>
      <LCMask at={0.8}>
        <div
          style={{
            marginTop: 2,
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            wordSpacing: "0.06em",
            color: LC.muted,
          }}
        >
          DONT PERSONNE
        </div>
      </LCMask>
      <LCMask at={1.42}>
        <div
          style={{
            marginTop: 4,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 9px",
            fontSize: 86,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          NE PARLE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={2.45}
      fromY={32}
      fromScale={0.98}
      style={{ position: "absolute", top: 676, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 340,
          boxSizing: "border-box",
          borderRadius: 34,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 32px 74px rgba(6,6,15,0.11)",
          padding: "28px 28px",
          display: "flex",
          alignItems: "center",
          gap: 26,
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.faint,
            }}
          >
            MISE DE DÉPART
          </div>
          <div
            style={{
              marginTop: 6,
              display: "flex",
              alignItems: "flex-end",
              gap: 10,
            }}
          >
            <div
              style={{
                fontSize: 108,
                fontWeight: 800,
                lineHeight: 0.86,
                letterSpacing: "-0.07em",
                color: LC.ink,
              }}
            >
              2000
            </div>
            <div
              style={{
                paddingBottom: 12,
                fontSize: 27,
                fontWeight: 800,
                letterSpacing: "0.02em",
                color: LC.greenDark,
              }}
            >
              FCFA
            </div>
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 19,
              fontWeight: 700,
              lineHeight: 1.15,
              color: LC.muted,
            }}
          >
            POUR LANCER TON BUSINESS.
          </div>
          <LCReveal at={4.85} fromY={14} style={{ marginTop: 16 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                height: 42,
                padding: "0 14px",
                borderRadius: 100,
                background: LC.ink,
                color: LC.white,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.12em",
              }}
            >
              DEPUIS TON TÉLÉPHONE
              <IconArrow size={15} color={LC.green} />
            </div>
          </LCReveal>
        </div>

        <LCReveal
          at={3.75}
          fromY={24}
          fromScale={0.96}
          style={{ flexShrink: 0 }}
        >
          <div
            style={{
              width: 202,
              height: 260,
              boxSizing: "border-box",
              borderRadius: 28,
              background: LC.ink,
              border: "7px solid #17171F",
              boxShadow: "0 20px 44px rgba(6,6,15,0.22)",
              padding: "18px 16px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: 54,
                height: 5,
                borderRadius: 5,
                background: "rgba(255,255,255,0.18)",
                margin: "0 auto 14px",
              }}
            />
            <div
              style={{
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: "rgba(255,255,255,0.44)",
              }}
            >
              REVENU
            </div>
            <div
              style={{
                marginTop: 3,
                fontSize: 29,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: LC.white,
              }}
            >
              + 5 000
            </div>
            <div
              style={{
                marginTop: 2,
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: LC.green,
              }}
            >
              FCFA / JOUR
            </div>
            <svg
              viewBox="0 0 170 84"
              style={{ width: "100%", height: 84, marginTop: 18 }}
            >
              {[22, 44, 66].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="170"
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
              ))}
              <polyline
                points="0,68 20,62 40,65 60,48 80,52 100,34 120,38 140,20 160,24 170,10"
                fill="none"
                stroke={LC.green}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="170" cy="10" r="5" fill={LC.green} />
            </svg>
            <div
              style={{
                marginTop: 10,
                height: 42,
                borderRadius: 12,
                background: "rgba(92,200,100,0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 10px",
              }}
            >
              <span
                style={{
                  fontSize: 8,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.56)",
                }}
              >
                ACTIF
              </span>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: LC.green,
                }}
              />
            </div>
          </div>
        </LCReveal>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1090, left: 84 }}>
      <LcFootnote at={5.2}>
        UN REVENU QUI ARRIVE{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>SUR TON TÉLÉPHONE.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
