import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconComment, IconSend } from "../../components/Icons";
import { LcFootnote, LcHighlight, LcLabel } from "../../components/Ui";

export const SceneNetwork: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -14,
        top: 150,
        fontSize: 420,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.09em",
        color: LC.green,
        opacity: 0.08,
      }}
    >
      @
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={29.45} tone="green">
        LE POINT FORT
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={29.62}>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            wordSpacing: "0.06em",
            color: LC.ink,
          }}
        >
          TON RÉSEAU.
        </div>
      </LCMask>
      <LCMask at={30.5}>
        <div
          style={{
            marginTop: 2,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 22,
            padding: "0 20px 8px",
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.06em",
            boxShadow: "0 22px 48px rgba(92,200,100,0.22)",
          }}
        >
          WHATSAPP.
        </div>
      </LCMask>
      <LCMask at={32.75}>
        <div
          style={{
            marginTop: 14,
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: LC.ink,
          }}
        >
          PEUT TE FAIRE GAGNER PLUS.
        </div>
      </LCMask>
    </div>

    <LCReveal
      at={30.75}
      fromY={30}
      fromScale={0.98}
      style={{ position: "absolute", top: 678, left: 70, width: 940 }}
    >
      <div
        style={{
          height: 386,
          borderRadius: 34,
          background: "rgba(255,255,255,0.94)",
          border: "1px solid rgba(6,6,15,0.09)",
          boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
          padding: "24px 28px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 16,
            borderBottom: "1px solid rgba(6,6,15,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 11,
                background: LC.green,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconComment size={19} color={LC.ink} />
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: LC.ink,
              }}
            >
              CONTACTS WHATSAPP
            </span>
          </div>
          <span
            style={{
              height: 28,
              padding: "0 12px",
              borderRadius: 100,
              background: LC.greenSoft,
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: LC.greenDark,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: LC.green,
              }}
            />
            RÉSEAU ACTIF
          </span>
        </div>

        <LCReveal
          at={31.15}
          fromX={-24}
          fromY={0}
          style={{ marginTop: 20, display: "flex" }}
        >
          <div
            style={{
              maxWidth: 520,
              background: LC.greenMist,
              border: "1px solid rgba(6,6,15,0.06)",
              borderRadius: "22px 22px 22px 6px",
              padding: "14px 18px",
              fontSize: 20,
              fontWeight: 600,
              color: LC.ink,
            }}
          >
            Tu utilises LevelCash ?
          </div>
        </LCReveal>

        <LCReveal
          at={31.8}
          fromX={24}
          fromY={0}
          style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}
        >
          <div
            style={{
              maxWidth: 540,
              background: LC.green,
              borderRadius: "22px 22px 6px 22px",
              padding: "14px 18px",
              fontSize: 20,
              fontWeight: 700,
              color: LC.ink,
              boxShadow: "0 12px 28px rgba(92,200,100,0.18)",
            }}
          >
            Oui, et je gagne avec mon réseau.
          </div>
        </LCReveal>

        <LCReveal
          at={33.3}
          fromY={18}
          style={{
            position: "absolute",
            left: 28,
            right: 28,
            bottom: 24,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              height: 58,
              padding: "0 18px",
              borderRadius: 100,
              background: LC.ink,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: LC.white,
            }}
          >
            <IconArrow size={17} color={LC.green} />
            GAIN SUPPLÉMENTAIRE
          </div>
          <IconSend size={22} color={LC.greenDark} />
        </LCReveal>
      </div>
    </LCReveal>

    <div style={{ position: "absolute", top: 1116, left: 84 }}>
      <LcFootnote at={33.85}>
        PLUS TON RÉSEAU EST ACTIF,{" "}
        <LcHighlight style={{ padding: "0 6px 2px" }}>PLUS TU GAGNES.</LcHighlight>
      </LcFootnote>
    </div>
  </AbsoluteFill>
);
