import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconComment } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneAffiliate: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -12,
        top: 150,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      %
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={19.15} tone="green">
        DEUX SYSTÈMES
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={19.35}>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.04em",
            color: LC.muted,
          }}
        >
          MARKETING
        </div>
      </LCMask>
      <LCMask at={20.55}>
        <div
          style={{
            marginTop: 2,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            color: LC.ink,
          }}
        >
          D’AFFILIATION.
        </div>
      </LCMask>
      <LCMask at={22.45}>
        <div
          style={{
            marginTop: 6,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 18,
            padding: "0 16px 7px",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
          }}
        >
          INVESTISSEMENT.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={20.65}
      fromY={28}
      style={{ position: "absolute", top: 672, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 174,
          boxSizing: "border-box",
          borderRadius: 30,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 28px 64px rgba(6,6,15,0.09)",
          padding: "22px 26px",
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 20,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComment size={32} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            MARKETING D’AFFILIATION
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: 27,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            TON RÉSEAU TE RAPPORTE.
          </div>
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {[0, 1, 2].map((dot) => (
            <div
              key={dot}
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: dot === 1 ? LC.green : LC.greenMist,
                border: `1px solid ${
                  dot === 1 ? "rgba(92,200,100,0.5)" : "rgba(6,6,15,0.06)"
                }`,
              }}
            />
          ))}
        </div>
      </div>
    </LCReveal>

    <LCReveal
      at={22.68}
      fromY={28}
      style={{ position: "absolute", top: 866, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 174,
          boxSizing: "border-box",
          borderRadius: 30,
          background: LC.green,
          border: "1px solid rgba(92,200,100,0.45)",
          boxShadow: "0 26px 60px rgba(92,200,100,0.20)",
          padding: "22px 26px",
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: "rgba(6,6,15,0.56)",
            }}
          >
            INVESTISSEMENT
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: 27,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            DANS DES ENTREPRISES.
          </div>
        </div>
        <div
          style={{
            width: 128,
            height: 76,
            borderRadius: 18,
            background: "rgba(6,6,15,0.92)",
            padding: "10px 12px",
            display: "flex",
            alignItems: "flex-end",
            gap: 6,
          }}
        >
          {[24, 38, 30, 52, 44, 62].map((height, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                height,
                borderRadius: 4,
                background: index > 3 ? LC.green : "rgba(255,255,255,0.32)",
              }}
            />
          ))}
        </div>
        <IconArrow size={24} color={LC.ink} />
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1070, left: 84 }}>
      <LcFootnote at={23.55}>
        TON RÉSEAU ET TON CAPITAL{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>TRAVAILLENT ENSEMBLE.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
