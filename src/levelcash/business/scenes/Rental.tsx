import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconArrow, IconCheck } from "../../components/Icons";
import { LcFootnote, LcLabel } from "../../components/Ui";
import { BusinessIcon } from "../BusinessIcons";
import type { BusinessItem } from "../types";

export const SceneRental: React.FC<{
  item: BusinessItem;
  index: 1 | 2;
  from: number;
  examplesAt: number;
  buyAt: number;
  rentAt: number;
  footnoteAt: number;
}> = ({ item, index, from, examplesAt, buyAt, rentAt, footnoteAt }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + Math.sin(frame / 12) * 0.5;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div
        style={{
          position: "absolute",
          right: -22,
          top: 144,
          fontSize: 400,
          lineHeight: 0.8,
          fontWeight: 800,
          letterSpacing: "-0.09em",
          color: LC.green,
          opacity: 0.08,
        }}
      >
        0{index}
      </div>

      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={from + 0.15} tone="green">
          {item.label}
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 292, left: 78, width: 930 }}>
        <LCMask at={from + 0.3}>
          <div
            style={{
              fontSize: item.title.length > 24 ? 54 : 62,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.055em",
              color: LC.ink,
            }}
          >
            {item.title}
          </div>
        </LCMask>
      </div>

      <LCReveal
        at={from + 1.15}
        fromY={28}
        fromScale={0.98}
        style={{ position: "absolute", top: 500, left: 70, width: 940 }}
      >
        <div
          style={{
            height: 230,
            boxSizing: "border-box",
            borderRadius: 32,
            background: "rgba(255,255,255,0.94)",
            border: "1px solid rgba(6,6,15,0.09)",
            boxShadow: "0 30px 70px rgba(6,6,15,0.10)",
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: LC.faint,
              }}
            >
              LE MATÉRIEL
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.ink,
              }}
            >
              {item.object}
            </div>
            <div
              style={{
                marginTop: 7,
                maxWidth: 600,
                fontSize: 17,
                fontWeight: 600,
                lineHeight: 1.2,
                color: LC.muted,
              }}
            >
              {item.use}
            </div>
            <div
              style={{
                marginTop: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                height: 36,
                padding: "0 12px",
                borderRadius: 100,
                background: LC.greenSoft,
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: LC.greenDark,
              }}
            >
              <IconCheck size={15} color={LC.greenDark} />
              DISPONIBLE À LA LOCATION
            </div>
          </div>

          <div
            style={{
              width: 172,
              height: 172,
              borderRadius: 42,
              background: LC.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 132,
                height: 132,
                borderRadius: "50%",
                border: `1px solid ${LC.green}`,
                opacity: 0.18 + pulse * 0.16,
                transform: `scale(${0.92 + pulse * 0.08})`,
              }}
            />
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 30,
                background: "rgba(92,200,100,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BusinessIcon name={item.icon} size={82} color={LC.green} />
            </div>
          </div>
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 756, left: 80 }}>
        <LcLabel at={Math.max(from + 2.0, examplesAt - 0.35)} tone="dark">
          ILS EN ONT BESOIN
        </LcLabel>
      </div>

      <div
        style={{
          position: "absolute",
          top: 818,
          left: 70,
          width: 940,
          display: "flex",
          gap: 14,
        }}
      >
        {item.examples.map((example, i) => (
          <LCReveal
            key={example}
            at={Math.max(from + 2.15, examplesAt - 0.2) + i * 0.12}
            fromY={24}
            style={{ flex: 1 }}
          >
            <div
              style={{
                height: 104,
                boxSizing: "border-box",
                borderRadius: 24,
                background: "rgba(255,255,255,0.92)",
                border: "1px solid rgba(6,6,15,0.09)",
                boxShadow: LC.shadowSoft,
                padding: "0 14px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: LC.green,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <IconCheck size={17} color={LC.ink} />
              </div>
              <div
                style={{
                  fontSize: example.length > 14 ? 11 : 13,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: "0.03em",
                  color: LC.ink,
                }}
              >
                {example}
              </div>
            </div>
          </LCReveal>
        ))}
      </div>

      <LCReveal
        at={Math.max(from + 2.9, buyAt - 0.45)}
        fromY={30}
        fromScale={0.98}
        style={{ position: "absolute", top: 956, left: 70, width: 940 }}
      >
        <div
          style={{
            height: 166,
            boxSizing: "border-box",
            borderRadius: 30,
            background: LC.ink,
            boxShadow: "0 30px 70px rgba(6,6,15,0.20)",
            padding: "22px 26px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -50,
              top: -100,
              width: 250,
              height: 250,
              borderRadius: "50%",
              border: `1px solid ${LC.green}`,
              opacity: 0.22,
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                height: 30,
                padding: "0 11px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.10)",
                display: "flex",
                alignItems: "center",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              LE MODÈLE
            </div>
            <div
              style={{
                flex: 1,
                height: 1,
                background: "rgba(255,255,255,0.10)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 15,
            }}
          >
            <div
              style={{
                fontSize: 27,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: LC.white,
                lineHeight: 1.05,
              }}
            >
              ACHÈTE
              <br />
              UNE FOIS.
            </div>
            <IconArrow size={27} color={LC.green} />
            <LCReveal
              at={Math.max(from + 3.8, rentAt)}
              fromX={18}
              style={{ textAlign: "right" }}
            >
              <div
                style={{
                  fontSize: 27,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: LC.green,
                  lineHeight: 1.05,
                }}
              >
                LOUE
                <br />
                SOUVENT.
              </div>
            </LCReveal>
          </div>
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 1142, left: 84 }}>
        <LcFootnote at={footnoteAt}>
          LE MÊME MATÉRIEL. PLUSIEURS CLIENTS. LE MÊME REVENU QUI REVIENT.
        </LcFootnote>
      </div>
    </AbsoluteFill>
  );
};
