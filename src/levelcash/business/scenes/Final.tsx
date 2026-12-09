import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconComment, IconSend } from "../../components/Icons";
import { LcFootnote, LcLabel } from "../../components/Ui";

export const SceneFinal: React.FC<{
  from: number;
  questionAt: number;
}> = ({ from, questionAt }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -6,
        top: 150,
        fontSize: 420,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.08em",
        color: LC.green,
        opacity: 0.09,
      }}
    >
      ?
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.1} tone="green">
        À TOI
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.22}>
        <div
          style={{
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            color: LC.ink,
          }}
        >
          DIS-MOI.
        </div>
      </LCMask>
      <LCMask at={Math.max(from + 0.7, questionAt - 0.2)}>
        <div
          style={{
            marginTop: 8,
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: LC.muted,
          }}
        >
          LEQUEL T’A CAPTIVÉ ?
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={from + 0.75}
      fromY={26}
      style={{ position: "absolute", top: 670, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 190,
          boxSizing: "border-box",
          borderRadius: 32,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: LC.shadowSoft,
          padding: "24px 26px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 18,
            background: LC.greenSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconComment size={30} color={LC.greenDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.17em",
              color: LC.faint,
            }}
          >
            EN COMMENTAIRE
          </div>
          <div
            style={{
              marginTop: 4,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: LC.ink,
            }}
          >
            RÉPONDS 1, 2 OU 3.
          </div>
        </div>
        <div style={{ display: "flex", gap: 7 }}>
          {["1", "2", "3"].map((n) => (
            <div
              key={n}
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: LC.green,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 800,
                color: LC.ink,
              }}
            >
              {n}
            </div>
          ))}
        </div>
        <IconSend size={22} color={LC.greenDark} />
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 918, left: 84 }}>
      <LcFootnote at={from + 1.15}>
        JE LIS TOUS LES COMMENTAIRES.
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
