import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCheck, IconComment, LevelMark } from "../../components/Icons";
import { LcFootnote, LcLabel } from "../../components/Ui";

export const SceneLevelCash: React.FC<{
  from: number;
  capitalAt: number;
  avisAt: number;
  affiliationAt: number;
  amountAt: number;
}> = ({ from, capitalAt, avisAt, affiliationAt, amountAt }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 146,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      3
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.15} tone="green">
        LE 3E BUSINESS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 298, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
          }}
        >
          <LCCounter
            at={Math.max(from + 0.55, capitalAt - 0.35)}
            duration={1.05}
            to={2000}
            style={{
              fontSize: 124,
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: "-0.075em",
              color: LC.ink,
            }}
          />
          <div
            style={{
              paddingBottom: 12,
              fontSize: 29,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: LC.greenDark,
            }}
          >
            FCFA
          </div>
        </div>
      </LCMask>
      <LCMask at={from + 0.55}>
        <div
          style={{
            marginTop: 7,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          DE CAPITAL.
        </div>
      </LCMask>
      <LCMask at={from + 1.15}>
        <div
          style={{
            marginTop: 5,
            fontSize: 42,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            color: LC.ink,
          }}
        >
          UN TÉLÉPHONE SUFFIT.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 1.55}
      fromY={26}
      style={{ position: "absolute", top: 560, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 142,
          boxSizing: "border-box",
          borderRadius: 30,
          background: LC.ink,
          boxShadow: "0 30px 68px rgba(6,6,15,0.20)",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -34,
            top: -90,
            width: 230,
            height: 230,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.22,
          }}
        />
        <LevelMark size={74} bg={LC.green} color={LC.ink} radius={21} />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.46)",
            }}
          >
            L’APPLICATION
          </div>
          <div
            style={{
              marginTop: 3,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: LC.white,
            }}
          >
            LEVELCASH
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: LC.green,
          }}
        >
          <IconCheck size={19} color={LC.green} />
          DISPONIBLE
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={Math.max(from + 2.5, avisAt - 0.3)}
      fromY={28}
      style={{ position: "absolute", top: 730, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 154,
          boxSizing: "border-box",
          borderRadius: 30,
          background: LC.green,
          boxShadow: "0 26px 60px rgba(92,200,100,0.22)",
          padding: "22px 28px",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 18,
            background: LC.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComment size={30} color={LC.green} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: "rgba(6,6,15,0.56)",
            }}
          >
            DONNE TON AVIS
          </div>
          <div
            style={{
              marginTop: 4,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: LC.ink,
            }}
          >
            GAGNE DE L’ARGENT.
          </div>
        </div>
        <div
          style={{
            height: 38,
            padding: "0 14px",
            borderRadius: 100,
            background: "rgba(6,6,15,0.92)",
            display: "flex",
            alignItems: "center",
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: LC.white,
          }}
        >
          AVIS RÉMUNÉRÉS
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={Math.max(from + 3.1, affiliationAt - 0.3)}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 910, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 188,
          boxSizing: "border-box",
          borderRadius: 30,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
          padding: "22px 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            MARKETING D’AFFILIATION
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: LC.ink,
            }}
          >
            TON RÉSEAU TE RAPPORTE.
          </div>
        </div>
        <div
          style={{
            minWidth: 260,
            padding: "11px 15px",
            borderRadius: 20,
            background: LC.greenSoft,
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.13em",
              color: LC.greenDark,
            }}
          >
            JUSQU’À
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end", gap: 6 }}>
            <LCCounter
              at={Math.max(from + 4.0, amountAt - 0.2)}
              duration={0.9}
              to={5000}
              style={{
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: "-0.05em",
                color: LC.ink,
              }}
            />
            <span
              style={{
                paddingBottom: 3,
                fontSize: 12,
                fontWeight: 800,
                color: LC.greenDark,
              }}
            >
              FCFA / JOUR
            </span>
          </div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1120, left: 84 }}>
      <LcFootnote at={Math.max(from + 4.0, amountAt + 0.4)}>
        <IconCash size={16} color={LC.greenDark} /> 2000 FCFA. UN TÉLÉPHONE.
        C’EST TOUT.
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
