import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCCounter, LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconCheck } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneAffiliation: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -24,
        top: 150,
        fontSize: 390,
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
      <LcLabel at={18.55} tone="green">
        LE VRAI LEVIER
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={18.78}>
        <div
          style={{
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.045em",
            wordSpacing: "0.1em",
            color: LC.ink,
          }}
        >
          LE MARKETING
        </div>
      </LCMask>
      <LCMask at={19.12}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 8px",
            fontSize: 103,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.065em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          D’AFFILIATION.
        </div>
      </LCMask>
      <LCMask at={20.88}>
        <div
          style={{
            marginTop: 12,
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.04em",
            color: LC.ink,
          }}
        >
          C’EST ÇA QUI PAIE LE PLUS.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={21.5}
      fromY={26}
      style={{
        position: "absolute",
        top: 592,
        left: 78,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      {[
        { label: "TU RECOMMANDES", active: false },
        { label: "TU GAGNES", active: true },
      ].map((item, index) => (
        <React.Fragment key={item.label}>
          <div
            style={{
              height: 64,
              padding: "0 18px",
              borderRadius: 100,
              background: item.active ? LC.ink : "rgba(255,255,255,0.9)",
              border: `1px solid ${
                item.active ? LC.ink : "rgba(6,6,15,0.09)"
              }`,
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: item.active ? LC.white : LC.muted,
            }}
          >
            {item.active ? <IconCheck size={17} color={LC.green} /> : null}
            {item.label}
          </div>
          {index === 0 ? <IconArrow size={22} color={LC.greenDark} /> : null}
        </React.Fragment>
      ))}
    </LCReveal>

    <LCReveal
      at={22.55}
      fromY={32}
      fromScale={0.98}
      style={{ position: "absolute", top: 724, left: 70, width: 940 }}
    >
      <div
        style={{
          minHeight: 246,
          borderRadius: 34,
          background: LC.ink,
          boxShadow: "0 34px 78px rgba(6,6,15,0.22)",
          padding: "28px 32px 30px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -70,
            top: -100,
            width: 280,
            height: 280,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.24,
          }}
        />
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.52)",
          }}
        >
          OBJECTIF AFFILIATION
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
            color: LC.white,
          }}
        >
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: LC.green,
              paddingBottom: 14,
            }}
          >
            JUSQU’À
          </span>
          <LCCounter
            at={23.5}
            to={10000}
            duration={1.4}
            style={{
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.065em",
              color: LC.white,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: LC.green,
          }}
        >
          FCFA PAR JOUR
        </div>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1032, left: 84 }}>
      <LcFootnote at={24.9}>
        TU PARTAGES. TU GAGNES.{" "}
        <LcHighlight style={{ padding: "0 8px 2px" }}>SANS STOCK.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
