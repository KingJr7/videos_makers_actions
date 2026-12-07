import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCCounter, LCMask, LCReveal } from "../components/Motion";
import { AppWallet, PhoneFrame } from "../components/Phone";
import { IconBattery, IconCheck, IconWallet } from "../components/Icons";
import { LcFootnote, LcLabel, LcRule } from "../components/Ui";

export const SceneProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const bankActive = time >= 29.42;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", top: 220, left: 80 }}>
        <LcLabel at={26.42} tone="green">
          AUJOURD'HUI
        </LcLabel>
      </div>

      <div style={{ position: "absolute", top: 300, left: 72, width: 590 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 12,
            color: LC.ink,
          }}
        >
          <LCCounter
            at={26.48}
            duration={1.15}
            to={5000}
            style={{
              fontSize: 160,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.09em",
            }}
          />
          <span
            style={{
              fontSize: 36,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: LC.ink,
            }}
          >
            FCFA
          </span>
        </div>
        <div style={{ marginTop: 20 }}>
          <LcRule at={27.05} width={92} />
        </div>
        <LCMask at={27.12}>
          <div
            style={{
              marginTop: 22,
              fontSize: 25,
              fontWeight: 700,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              wordSpacing: "0.06em",
              color: LC.muted,
            }}
          >
            GAGNÉ EN RÉPONDANT
            <br />À DES QUESTIONS.
          </div>
        </LCMask>

        <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
          {["MTN MONEY", "AIRTEL MONEY"].map((label) => (
            <LCReveal key={label} at={27.55} fromY={14}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  height: 44,
                  padding: "0 15px",
                  borderRadius: 100,
                  border: "1px solid rgba(6,6,15,0.10)",
                  background: "rgba(255,255,255,0.8)",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                  color: LC.ink,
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
                {label}
              </div>
            </LCReveal>
          ))}
        </div>

        <LCReveal at={28.7} fromY={14}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              marginTop: 24,
              fontSize: 15,
              fontWeight: 700,
              color: LC.greenDark,
            }}
          >
            <IconCheck size={18} color={LC.greenDark} />
            RETRAIT DISPONIBLE
          </div>
        </LCReveal>
      </div>

      <div
        style={{
          position: "absolute",
          left: 620,
          top: 390,
          width: 390,
          height: 690,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(92,200,100,0.17) 0%, rgba(92,200,100,0) 70%)",
        }}
      />
      <div style={{ position: "absolute", top: 390, left: 650, zIndex: 4 }}>
        <LCReveal at={26.35} fromY={70} fromScale={0.95}>
          <PhoneFrame
            style={{ transform: "scale(0.78)", transformOrigin: "top left" }}
          >
            <AppWallet />
          </PhoneFrame>
        </LCReveal>
      </div>

      <LCReveal
        at={29.36}
        fromY={24}
        style={{ position: "absolute", left: 70, top: 828, width: 534 }}
      >
        <div
          style={{
            height: 176,
            borderRadius: 28,
            border: `1.5px solid ${
              bankActive ? "rgba(92,200,100,0.72)" : "rgba(6,6,15,0.09)"
            }`,
            background: bankActive ? LC.greenSoft : "rgba(255,255,255,0.88)",
            boxShadow: bankActive
              ? "0 22px 50px rgba(92,200,100,0.18)"
              : LC.shadowSoft,
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "0 24px",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              background: bankActive ? LC.green : "#F2F5F2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconBattery size={34} color={LC.ink} />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: LC.muted,
              }}
            >
              POUR PAYER TON
            </div>
            <div
              style={{
                marginTop: 5,
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: LC.ink,
              }}
            >
              POWER BANK
            </div>
          </div>
          <IconWallet size={28} color={LC.greenDark} />
        </div>
      </LCReveal>

      <div style={{ position: "absolute", top: 1192, left: 84 }}>
        <LcFootnote at={29.85}>
          RETRAIT MOBILE MONEY · DÈS 100 FCFA
        </LcFootnote>
      </div>
    </AbsoluteFill>
  );
};
