import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconCash } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const days = ["L", "M", "M", "J", "V", "S", "D"];
const bars = [44, 68, 58, 92, 78, 124, 150];

export const SceneEarnings: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 150,
        fontSize: 400,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      +
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={24.3} tone="green">
        LE REVENU
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={24.45}>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.04em",
            color: LC.muted,
          }}
        >
          JUSQU’À
        </div>
      </LCMask>
      <LCMask at={24.62}>
        <div
          style={{
            marginTop: 2,
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
          }}
        >
          <LCCounter
            at={24.7}
            duration={1.15}
            to={5000}
            style={{
              fontSize: 154,
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: "-0.075em",
              color: LC.ink,
            }}
          />
          <div
            style={{
              paddingBottom: 14,
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: LC.greenDark,
            }}
          >
            FCFA
          </div>
        </div>
      </LCMask>
      <LCMask at={25.25}>
        <div
          style={{
            marginTop: 12,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.035em",
            color: LC.ink,
          }}
        >
          DE REVENUS{" "}
          <LcHighlight style={{ padding: "0 14px 5px" }}>PAR JOUR.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={25.1}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 690, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 334,
          boxSizing: "border-box",
          borderRadius: 34,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 32px 74px rgba(6,6,15,0.10)",
          padding: "24px 28px",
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
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 15,
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconCash size={25} color={LC.greenDark} />
            </div>
            <div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: "0.17em",
                  color: LC.faint,
                }}
              >
                REVENUS QUOTIDIENS
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: LC.ink,
                }}
              >
                Ça peut monter haut.
              </div>
            </div>
          </div>
          <div
            style={{
              height: 30,
              padding: "0 12px",
              borderRadius: 100,
              background: LC.green,
              display: "flex",
              alignItems: "center",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: LC.ink,
            }}
          >
            CHAQUE JOUR
          </div>
        </div>

        <div
          style={{
            height: 174,
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
            paddingTop: 8,
          }}
        >
          {bars.map((height, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <LCReveal
                at={25.45 + index * 0.1}
                fromY={20}
                style={{ width: "100%", display: "flex", justifyContent: "center" }}
              >
                <div
                  style={{
                    width: "72%",
                    height,
                    borderRadius: 10,
                    background: index === bars.length - 1 ? LC.green : LC.greenMist,
                    border: `1px solid ${
                      index === bars.length - 1
                        ? "rgba(92,200,100,0.45)"
                        : "rgba(6,6,15,0.06)"
                    }`,
                  }}
                />
              </LCReveal>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: index === bars.length - 1 ? LC.greenDark : LC.faint,
                }}
              >
                {days[index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1080, left: 84 }}>
      <LcFootnote at={26.95}>
        UN REVENU QUI PEUT TOMBER{" "}
        <LcHighlight style={{ padding: "0 7px 2px" }}>CHAQUE JOUR.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
