import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { AppSurvey, AppWallet, PhoneFrame } from "../../components/Phone";
import { IconArrow, IconCheck, IconPhone, IconWallet } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneLcCapital: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: 8,
        top: 158,
        fontSize: 350,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      03
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={46.04} tone="green">
        BUSINESS #3
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 312, left: 78, width: 930 }}>
      <LCMask at={46.16}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 14,
            color: LC.ink,
          }}
        >
          <span
            style={{
              fontSize: 186,
              fontWeight: 800,
              lineHeight: 0.86,
              letterSpacing: "-0.08em",
            }}
          >
            2 000
          </span>
          <span
            style={{
              fontSize: 58,
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            FCFA
          </span>
        </div>
      </LCMask>
      <LCMask at={46.86}>
        <div
          style={{
            marginTop: 8,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          POUR
          <LcHighlight style={{ marginLeft: 14, padding: "0 18px 7px" }}>
            COMMENCER.
          </LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={47.42}
      fromY={34}
      fromScale={0.98}
      style={{ position: "absolute", top: 690, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 330,
          borderRadius: 36,
          background: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 34px 78px rgba(6,6,15,0.11)",
          padding: "30px 32px 26px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: 30,
              background: LC.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconPhone size={60} color={LC.green} />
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
              LE SEUL OUTIL
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.045em",
                color: LC.ink,
              }}
            >
              TON TÉLÉPHONE
              <br />
              SUFFIT.
            </div>
          </div>
          <IconCheck size={36} color={LC.greenDark} />
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {["AVIS", "MISSIONS", "PARRAINAGE"].map((label, index) => (
            <LCReveal
              key={label}
              at={48.25 + index * 0.36}
              fromY={14}
              style={{ flex: 1 }}
            >
              <div
                style={{
                  height: 58,
                  borderRadius: 100,
                  background: index === 0 ? LC.green : LC.greenMist,
                  border: `1px solid ${
                    index === 0 ? "rgba(92,200,100,0.42)" : "rgba(6,6,15,0.06)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: LC.ink,
                }}
              >
                {label}
              </div>
            </LCReveal>
          ))}
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1084, left: 84 }}>
      <LcFootnote at={49.35}>DE QUOI DÉMARRER. RIEN DE PLUS.</LcFootnote>
    </div>
  </AbsoluteFill>
);

export const SceneLcApp: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={50.15} tone="dark">
        CONCRÈTEMENT
      </LcLabel>
    </div>

    <div
      style={{
        position: "absolute",
        top: 306,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <LCMask at={50.24}>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          TU DONNES
        </div>
      </LCMask>
      <LCMask at={50.55}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          TON
          <LcHighlight style={{ padding: "0 20px 8px" }}>AVIS.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", left: 325, top: 586, zIndex: 4 }}>
      <LCReveal at={51.2} fromY={80} fromScale={0.95}>
        <PhoneFrame>
          <AppSurvey selectedAt={52.55} rewardAt={54.05} />
        </PhoneFrame>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 1492, left: 84 }}>
      <LcFootnote at={54.85}>ET TU ES PAYÉ POUR ÇA.</LcFootnote>
    </div>
  </AbsoluteFill>
);

export const SceneGains: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={55.78} tone="green">
        L’AFFILIATION
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 306, left: 78, width: 930 }}>
      <LCMask at={55.88}>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          JUSQU’À
        </div>
      </LCMask>
      <LCMask at={56.05}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 14,
            color: LC.ink,
          }}
        >
          <LCCounter
            at={56.15}
            duration={1.25}
            to={5000}
            style={{
              fontSize: 156,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.08em",
            }}
          />
          <span
            style={{
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            FCFA
          </span>
        </div>
      </LCMask>
      <LCMask at={57.58}>
        <div
          style={{
            marginTop: 0,
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            wordSpacing: "0.12em",
            color: LC.ink,
          }}
        >
          PAR JOUR.
        </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", left: 78, top: 590, zIndex: 4 }}>
      <LCReveal at={58.45} fromY={72} fromScale={0.96}>
        <PhoneFrame>
          <AppWallet />
        </PhoneFrame>
      </LCReveal>
    </div>

    <div style={{ position: "absolute", top: 654, left: 570, width: 430 }}>
      <LCReveal at={58.85} fromY={34}>
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 19,
            background: LC.greenSoft,
            border: "1px solid rgba(92,200,100,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          <IconWallet size={34} color={LC.greenDark} />
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.17em",
            color: LC.greenDark,
          }}
        >
          EN PARTAGEANT
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            color: LC.ink,
          }}
        >
          TON LIEN.
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 26,
            fontWeight: 700,
            lineHeight: 1.22,
            letterSpacing: "-0.02em",
            color: LC.muted,
          }}
        >
          TU GAGNES À CHAQUE FOIS.
        </div>
        <div
          style={{
            marginTop: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            height: 46,
            padding: "0 16px",
            borderRadius: 100,
            background: LC.ink,
            color: LC.green,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.12em",
          }}
        >
          <IconArrow size={18} color={LC.green} />
          EN CONTINU
        </div>
      </LCReveal>
    </div>
  </AbsoluteFill>
);
