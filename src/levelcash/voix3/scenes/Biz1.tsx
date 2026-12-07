import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCalendar, IconChair, IconCheck } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

const events = [
  { label: "MARIAGES", at: 22.5 },
  { label: "BAPTÊMES", at: 23.7 },
  { label: "FÊTES DE QUARTIER", at: 25.2 },
];

export const SceneBiz1Intro: React.FC = () => (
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
      01
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={16.72} tone="green">
        BUSINESS #1
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 310, left: 78, width: 930 }}>
      <LCMask at={16.86}>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.02em",
            color: LC.muted,
          }}
        >
          LA LOCATION DE
        </div>
      </LCMask>
      <LCMask at={17.18}>
        <div
          style={{
            marginTop: 2,
            fontSize: 132,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: "-0.065em",
            color: LC.ink,
          }}
        >
          CHAISES
        </div>
      </LCMask>
      <LCMask at={17.58}>
        <div
          style={{
            marginTop: 2,
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            color: LC.greenDark,
          }}
        >
          EN PLASTIQUE.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={18.05}
      fromY={36}
      fromScale={0.98}
      style={{ position: "absolute", top: 752, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 312,
          borderRadius: 34,
          background: "rgba(255,255,255,0.9)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
          display: "flex",
          alignItems: "center",
          padding: "0 34px",
          gap: 18,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            style={{
              flex: 1,
              height: 220,
              borderRadius: 28,
              background: index === 1 ? LC.green : LC.greenMist,
              border: `1px solid ${
                index === 1 ? "rgba(92,200,100,0.4)" : "rgba(6,6,15,0.06)"
              }`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateY(${index === 1 ? -8 : 0}px)`,
            }}
          >
            <IconChair
              size={112}
              color={index === 1 ? LC.ink : LC.greenDark}
            />
          </div>
        ))}
        <div style={{ width: 238, paddingLeft: 8 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            LE PRINCIPE
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.055em",
              color: LC.ink,
            }}
          >
            À LOUER.
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 16,
              fontWeight: 600,
              lineHeight: 1.25,
              color: LC.muted,
            }}
          >
            Dans ton quartier.
          </div>
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1122, left: 84 }}>
      <LcFootnote at={19.15}>UN ACTIF SIMPLE. UNE DEMANDE LOCALE.</LcFootnote>
    </div>
  </AbsoluteFill>
);

export const SceneBiz1Events: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={19.86} tone="dark">
        VU COMME PEU RENTABLE
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 306, left: 78, width: 930 }}>
      <LCMask at={20.02}>
        <div
          style={{
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.045em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          DANS UN QUARTIER,
        </div>
      </LCMask>
      <LCMask at={22.42}>
        <div
          style={{
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.045em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          IL Y A TOUJOURS
        </div>
      </LCMask>
      <LCMask at={22.78}>
        <div
          style={{
            marginTop: 3,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.055em",
            wordSpacing: "0.08em",
            color: LC.ink,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          UN
          <LcHighlight style={{ padding: "0 18px 7px" }}>ÉVÉNEMENT.</LcHighlight>
        </div>
      </LCMask>
    </div>

    <div
      style={{
        position: "absolute",
        top: 702,
        left: 78,
        width: 924,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {events.map((event, index) => (
        <LCReveal
          key={event.label}
          at={event.at}
          fromX={-40}
          fromY={0}
          style={{ width: "100%" }}
        >
          <div
            style={{
              height: 142,
              borderRadius: 28,
              background:
                index === events.length - 1
                  ? LC.greenSoft
                  : "rgba(255,255,255,0.86)",
              border: `1.5px solid ${
                index === events.length - 1
                  ? "rgba(92,200,100,0.62)"
                  : "rgba(6,6,15,0.09)"
              }`,
              boxShadow:
                index === events.length - 1
                  ? "0 18px 42px rgba(92,200,100,0.16)"
                  : LC.shadowSoft,
              display: "flex",
              alignItems: "center",
              gap: 20,
              padding: "0 24px",
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 19,
                background: index === events.length - 1 ? LC.green : "#F2F5F2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <IconCalendar size={31} color={LC.ink} />
            </div>
            <div
              style={{
                flex: 1,
                fontSize: 36,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                color: LC.ink,
              }}
            >
              {event.label}
            </div>
            <div
              style={{
                height: 38,
                padding: "0 14px",
                borderRadius: 100,
                background:
                  index === events.length - 1
                    ? "rgba(255,255,255,0.72)"
                    : LC.greenMist,
                border: "1px solid rgba(6,6,15,0.06)",
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: LC.greenDark,
              }}
            >
              <IconCheck size={14} color={LC.greenDark} />
              CHAISES
            </div>
          </div>
        </LCReveal>
      ))}
    </div>

    <div style={{ position: "absolute", top: 1206, left: 84 }}>
      <LcFootnote at={25.8}>LA MÊME DEMANDE, À CHAQUE ÉVÉNEMENT.</LcFootnote>
    </div>
  </AbsoluteFill>
);

export const SceneBiz1Model: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={26.76} tone="green">
        LE MODÈLE
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 308, left: 78, width: 930 }}>
      <LCMask at={26.9}>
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
          TU PAIES
        </div>
      </LCMask>
      <LCMask at={27.5}>
        <div
          style={{
            marginTop: 2,
            fontSize: 132,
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
      at={28.55}
      fromY={40}
      fromScale={0.97}
      style={{ position: "absolute", top: 748, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 320,
          borderRadius: 36,
          background: LC.ink,
          boxShadow: "0 38px 82px rgba(6,6,15,0.24)",
          padding: "0 34px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -90,
            width: 330,
            height: 330,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.22,
          }}
        />
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: 30,
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconChair size={64} color={LC.ink} />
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
            ENSUITE
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              color: LC.white,
            }}
          >
            ELLES TRAVAILLENT
          </div>
          <div
            style={{
              marginTop: 2,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.055em",
              color: LC.green,
            }}
          >
            POUR TOI.
          </div>
        </div>
        <div
          style={{
            fontSize: 170,
            lineHeight: 0.7,
            fontWeight: 800,
            color: LC.green,
            opacity: 0.9,
          }}
        >
          ∞
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1188, left: 84 }}>
      <LcFootnote at={29.55}>UN ACHAT. UNE LOCATION. POUR TOUJOURS.</LcFootnote>
    </div>
  </AbsoluteFill>
);
