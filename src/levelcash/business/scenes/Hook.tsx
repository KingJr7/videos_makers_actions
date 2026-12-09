import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { LcFootnote, LcLabel } from "../../components/Ui";

export const SceneHook: React.FC<{ from: number; oppAt: number }> = ({
  from,
  oppAt,
}) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -16,
        top: 134,
        fontSize: 420,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.1em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      3
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.15} tone="green">
        3 BUSINESS
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.3}>
        <div
          style={{
            fontSize: 106,
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: "-0.07em",
            wordSpacing: "0.04em",
            color: LC.ink,
          }}
        >
          3 BUSINESS
        </div>
      </LCMask>
      <LCMask at={from + 0.86}>
        <div
          style={{
            marginTop: 6,
            fontSize: 86,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            color: LC.muted,
          }}
        >
          ENNUYEUX.
        </div>
      </LCMask>
      <LCMask at={from + 1.62}>
        <div
          style={{
            marginTop: 8,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 20,
            padding: "0 18px 8px",
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          QUI RAPPORTENT.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={Math.max(from + 2.4, oppAt - 0.35)}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 684, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 236,
          boxSizing: "border-box",
          borderRadius: 34,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 32px 74px rgba(6,6,15,0.10)",
          padding: "28px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.faint,
            }}
          >
            LEUR VRAI AVANTAGE
          </div>
          <div
            style={{
              marginTop: 7,
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: LC.ink,
            }}
          >
            PEU DE CONCURRENCE.
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 16,
              fontWeight: 600,
              color: LC.muted,
            }}
          >
            = une vraie opportunité.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["01", "02", "03"].map((n, i) => (
            <div
              key={n}
              style={{
                width: 54,
                height: 54,
                borderRadius: "50%",
                background: i === 2 ? LC.green : LC.greenMist,
                border: `1px solid ${
                  i === 2 ? "rgba(92,200,100,0.5)" : "rgba(6,6,15,0.07)"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 800,
                color: i === 2 ? LC.ink : LC.faint,
              }}
            >
              {n}
            </div>
          ))}
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 978, left: 84 }}>
      <LcFootnote at={Math.max(from + 3.1, oppAt + 0.45)}>
        TOUT LE MONDE LES IGNORE. C’EST LÀ QU’IL FAUT REGARDER.
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
