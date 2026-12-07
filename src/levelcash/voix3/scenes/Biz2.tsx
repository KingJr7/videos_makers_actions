import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconCheck, IconTools } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const uses = ["BRICOLAGE", "RÉNOVATION", "PETITS TRAVAUX"];

export const SceneBiz2Intro: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: 16,
        top: 166,
        fontSize: 420,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      02
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={30.68} tone="green">
        BUSINESS #2
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 310, left: 78, width: 930 }}>
      <LCMask at={30.82}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          LA LOCATION
        </div>
      </LCMask>
      <LCMask at={31.22}>
        <div
          style={{
            marginTop: 2,
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.065em",
            color: LC.ink,
          }}
        >
          D’OUTILS.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={31.95}
      fromY={38}
      fromScale={0.97}
      style={{ position: "absolute", top: 656, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 390,
          borderRadius: 36,
          background: "rgba(255,255,255,0.9)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 32px 76px rgba(6,6,15,0.10)",
          padding: "34px 34px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div
            style={{
              width: 116,
              height: 116,
              borderRadius: 32,
              background: LC.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transform: "rotate(-6deg)",
            }}
          >
            <IconTools size={70} color={LC.ink} />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.17em",
                color: LC.greenDark,
              }}
            >
              LE PRINCIPE
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 56,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: "-0.05em",
                color: LC.ink,
              }}
            >
              UN BESOIN
              <br />
              PONCTUEL.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {uses.map((label, index) => (
            <LCReveal
              key={label}
              at={33.3 + index * 0.34}
              fromY={14}
              style={{ flex: 1 }}
            >
              <div
                style={{
                  height: 62,
                  borderRadius: 100,
                  background: index === 1 ? LC.greenSoft : LC.greenMist,
                  border: `1px solid ${
                    index === 1 ? "rgba(92,200,100,0.42)" : "rgba(6,6,15,0.06)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: LC.ink,
                }}
              >
                {index === 1 ? <IconCheck size={16} color={LC.greenDark} /> : null}
                {label}
              </div>
            </LCReveal>
          ))}
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1110, left: 84 }}>
      <LcFootnote at={34.7}>DES OUTILS. PAS UN ACHAT DÉFINITIF.</LcFootnote>
    </div>
  </AbsoluteFill>
);

export const SceneBiz2Problem: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={35.9} tone="dark">
        LE PROBLÈME
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 308, left: 78, width: 930 }}>
      <LCMask at={36.04}>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.055em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          UTILISER
        </div>
      </LCMask>
      <LCMask at={36.68}>
        <div
          style={{
            marginTop: 2,
            fontSize: 126,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.065em",
            wordSpacing: "0.06em",
            color: LC.ink,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <LcHighlight style={{ padding: "0 22px 10px" }}>UNE FOIS.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", top: 590, left: 80 }}>
      <LCReveal at={37.1} fromY={22}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 0,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.04em",
            color: LC.muted,
          }}
        >
          <span>PAS ENVIE</span>
          <span
            style={{
              position: "relative",
              display: "inline-block",
              width: "fit-content",
              color: LC.ink,
            }}
          >
            D’ACHETER.
            <span
              style={{
                position: "absolute",
                left: -6,
                right: -6,
                top: "54%",
                height: 8,
                borderRadius: 8,
                background: LC.green,
                transform: "rotate(-2deg)",
              }}
            />
          </span>
        </div>
      </LCReveal>
    </div>

    <LCReveal
      at={39.45}
      fromY={34}
      fromScale={0.98}
      style={{ position: "absolute", top: 826, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 268,
          borderRadius: 34,
          background: LC.ink,
          boxShadow: "0 34px 76px rgba(6,6,15,0.22)",
          padding: "0 34px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -70,
            top: -90,
            width: 300,
            height: 300,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.22,
          }}
        />
        <div
          style={{
            width: 82,
            height: 82,
            borderRadius: "50%",
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconArrow size={38} color={LC.ink} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            ALORS
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              color: LC.white,
            }}
          >
            ELLE LOUE
          </div>
          <div
            style={{
              marginTop: 2,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.055em",
              color: LC.green,
            }}
          >
            CHEZ TOI.
          </div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1160, left: 84 }}>
      <LcFootnote at={40.35}>UN BESOIN PONCTUEL. UNE SOLUTION LOCALE.</LcFootnote>
    </div>
  </AbsoluteFill>
);

export const SceneBiz2Model: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={41.28} tone="green">
        LE MODÈLE
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 308, left: 78, width: 930 }}>
      <LCMask at={41.42}>
        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          TU ACHÈTES
        </div>
      </LCMask>
      <LCMask at={42.02}>
        <div
          style={{
            marginTop: 2,
            fontSize: 126,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.065em",
            wordSpacing: "0.06em",
            color: LC.ink,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <LcHighlight style={{ padding: "0 22px 10px" }}>UNE FOIS.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={42.68}
      fromY={40}
      fromScale={0.97}
      style={{ position: "absolute", top: 734, left: 70, width: 940 }}
    >
      <div
        style={{
          minHeight: 336,
          borderRadius: 36,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 34px 78px rgba(6,6,15,0.11)",
          padding: "34px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 32,
            background: LC.greenSoft,
            border: "1px solid rgba(92,200,100,0.32)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconTools size={64} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            ENSUITE
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              color: LC.ink,
            }}
          >
            TU LOUES
          </div>
          <div
            style={{
              marginTop: 2,
              fontSize: 44,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: LC.greenDark,
            }}
          >
            À DES PARTICULIERS.
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 19,
              fontWeight: 600,
              lineHeight: 1.25,
              color: LC.muted,
            }}
          >
            Pour leurs petits travaux.
          </div>
        </div>
        <div
          style={{
            alignSelf: "flex-start",
            height: 42,
            padding: "0 16px",
            borderRadius: 100,
            background: LC.ink,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: LC.green,
            flexShrink: 0,
          }}
        >
          <IconArrow size={16} color={LC.green} />
          EN BOUCLE
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1170, left: 84 }}>
      <LcFootnote at={44.5}>ACHAT UNE FOIS. LOCATION EN BOUCLE.</LcFootnote>
    </div>
  </AbsoluteFill>
);
