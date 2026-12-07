import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCMask, LCReveal } from "../components/Motion";
import { LcRule } from "../components/Ui";

export const SceneRealization: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div style={{ position: "absolute", top: 224, left: 80 }}>
      <LCReveal at={4.32} fromY={16}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: LC.muted,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: LC.green,
            }}
          />
          ET MAINTENANT...
        </div>
      </LCReveal>
    </div>

    <LCReveal
      at={4.4}
      fromY={56}
      fromScale={0.96}
      style={{ position: "absolute", top: 310, left: 70, width: 940 }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 38,
          background: "linear-gradient(145deg, #06060F 0%, #0E1119 100%)",
          boxShadow: "0 42px 90px rgba(6,6,15,0.24)",
          padding: "54px 56px 46px",
          height: 646,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 440,
            height: 440,
            borderRadius: "50%",
            border: `1px solid ${LC.green}`,
            opacity: 0.2,
            right: -160,
            top: -90,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 12,
            height: 12,
            borderRadius: 4,
            background: LC.green,
            right: 54,
            top: 54,
            transform: "rotate(18deg)",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "rgba(255,255,255,0.52)",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          <span>LE CONSTAT</span>
          <span>01</span>
        </div>

        <div style={{ marginTop: 78 }}>
          <LCMask at={4.42}>
            <div
              style={{
                fontSize: 94,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: "-0.06em",
                wordSpacing: "0.12em",
                color: LC.white,
              }}
            >
              IL AVAIT
            </div>
          </LCMask>
          <LCMask at={5.18}>
            <div
              style={{
                marginTop: 2,
                fontSize: 132,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.07em",
                color: LC.green,
              }}
            >
              RAISON.
            </div>
          </LCMask>
        </div>

        <div
          style={{
            position: "absolute",
            left: 56,
            bottom: 52,
            right: 56,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <LcRule at={5.72} width={78} />
          <span
            style={{
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: "rgba(255,255,255,0.56)",
            }}
          >
            Vivre au Congo, c'est du sérieux.
          </span>
        </div>
      </div>
    </LCReveal>
  </AbsoluteFill>
);
