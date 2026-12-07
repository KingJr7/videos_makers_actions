import React from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT, lcSnap } from "../theme";
import {
  IconArrow,
  IconBattery,
  IconCheck,
  IconWallet,
  LevelMark,
  SignalBars,
} from "./Icons";

export const PhoneFrame: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      width: 430,
      height: 880,
      borderRadius: 66,
      background: LC.ink,
      padding: 14,
      boxShadow: "0 44px 90px rgba(6,6,15,0.20), 0 12px 30px rgba(6,6,15,0.12)",
      position: "relative",
      fontFamily: LC_FONT,
      ...style,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 53,
        background: "#FBFEFB",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 12,
          left: "50%",
          transform: "translateX(-50%)",
          width: 112,
          height: 30,
          borderRadius: 20,
          background: LC.ink,
          zIndex: 20,
        }}
      />
      {children}
    </div>
  </div>
);

const StatusBar: React.FC = () => (
  <div
    style={{
      position: "relative",
      zIndex: 10,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 28px 0",
      fontSize: 13,
      fontWeight: 700,
      color: LC.ink,
    }}
  >
    <span>9:41</span>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <SignalBars size={11} color={LC.ink} />
      <div
        style={{
          width: 22,
          height: 11,
          borderRadius: 3,
          border: `1.5px solid ${LC.ink}`,
          padding: 1.5,
        }}
      >
        <div
          style={{
            width: "72%",
            height: "100%",
            borderRadius: 1,
            background: LC.ink,
          }}
        />
      </div>
    </div>
  </div>
);

const AppHeader: React.FC = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px 24px 14px",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <LevelMark size={28} radius={8} />
      <span
        style={{
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.02em",
          color: LC.ink,
        }}
      >
        Level Cash
      </span>
    </div>
    <div
      style={{
        width: 30,
        height: 30,
        borderRadius: "50%",
        background: LC.greenSoft,
        border: `1px solid rgba(6,6,15,0.08)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        fontWeight: 800,
        color: LC.greenDark,
      }}
    >
      K
    </div>
  </div>
);

const BottomNav: React.FC<{ active: "missions" | "wallet" }> = ({ active }) => {
  const items = [
    { key: "home", label: "Accueil" },
    { key: "missions", label: "Missions" },
    { key: "wallet", label: "Wallet" },
    { key: "profile", label: "Profil" },
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 78,
        borderTop: `1px solid ${LC.line}`,
        background: "rgba(255,255,255,0.92)",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "0 12px 10px",
      }}
    >
      {items.map((item) => {
        const on = item.key === active;
        return (
          <div
            key={item.key}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              color: on ? LC.greenDark : LC.faint,
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.02em",
            }}
          >
            {item.key === "wallet" ? (
              <IconWallet size={20} color={on ? LC.greenDark : LC.faint} />
            ) : item.key === "missions" ? (
              <IconCheck size={20} color={on ? LC.greenDark : LC.faint} />
            ) : item.key === "home" ? (
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 5,
                  border: `2px solid ${on ? LC.greenDark : LC.faint}`,
                }}
              />
            ) : (
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  border: `2px solid ${on ? LC.greenDark : LC.faint}`,
                }}
              />
            )}
            {item.label}
          </div>
        );
      })}
    </div>
  );
};

export const AppSurvey: React.FC<{
  selectedAt?: number;
  rewardAt?: number;
}> = ({ selectedAt, rewardAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const selected = selectedAt
    ? spring({ frame: frame - selectedAt * fps, fps, config: lcSnap })
    : 0;
  const reward = rewardAt
    ? spring({ frame: frame - rewardAt * fps, fps, config: lcSnap })
    : 0;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <StatusBar />
      <AppHeader />

      <div style={{ padding: "8px 24px 0" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: LC.greenDark,
            }}
          >
            SONDAGE DU JOUR
          </span>
          <span style={{ fontSize: 10, fontWeight: 700, color: LC.faint }}>
            2 / 3
          </span>
        </div>
        <div
          style={{
            height: 5,
            borderRadius: 5,
            background: LC.greenSoft,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: "66%",
              height: "100%",
              background: LC.green,
              borderRadius: 5,
            }}
          />
        </div>

        <div
          style={{
            border: `1px solid ${LC.line}`,
            borderRadius: 20,
            padding: "16px 16px 12px",
            background: LC.white,
            boxShadow: LC.shadowSoft,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: LC.faint }}>
            Question 2
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 21,
              lineHeight: 1.22,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: LC.ink,
            }}
          >
            Quel opérateur utilises-tu le plus ?
          </div>

          <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
            <div
              style={{
                height: 52,
                borderRadius: 14,
                border: `1.5px solid ${
                  selected > 0.05 ? LC.green : LC.line
                }`,
                background: selected > 0.05 ? LC.greenSoft : LC.white,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 14px",
                fontSize: 14,
                fontWeight: 700,
                color: LC.ink,
              }}
            >
              MTN Money
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: selected > 0.05 ? LC.green : "transparent",
                  border: `1.5px solid ${
                    selected > 0.05 ? LC.green : LC.line
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: 0.65 + selected * 0.35,
                }}
              >
                {selected > 0.05 ? (
                  <IconCheck size={13} color={LC.ink} />
                ) : null}
              </div>
            </div>
            <div
              style={{
                height: 52,
                borderRadius: 14,
                border: `1.5px solid ${LC.line}`,
                background: LC.white,
                display: "flex",
                alignItems: "center",
                padding: "0 14px",
                fontSize: 14,
                fontWeight: 700,
                color: LC.muted,
              }}
            >
              Airtel Money
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            fontSize: 11,
            fontWeight: 700,
            color: LC.greenDark,
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: LC.green,
            }}
          />
          + 250 FCFA à la fin du sondage
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 24,
          right: 24,
          bottom: 96,
          borderRadius: 18,
          background: LC.ink,
          color: LC.white,
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: reward,
          transform: `translateY(${(1 - reward) * 18}px) scale(${
            0.94 + reward * 0.06
          })`,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            background: LC.green,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconCheck size={18} color={LC.ink} />
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.62 }}>
            Récompense créditée
          </div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>+ 250 FCFA</div>
        </div>
      </div>

      <BottomNav active="missions" />
    </div>
  );
};

export const AppWallet: React.FC = () => (
  <div style={{ position: "absolute", inset: 0 }}>
    <StatusBar />
    <AppHeader />

    <div style={{ padding: "8px 24px 0" }}>
      <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", color: LC.faint }}>
        SOLDE DISPONIBLE
      </div>
      <div
        style={{
          marginTop: 4,
          fontSize: 46,
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: "-0.05em",
          color: LC.ink,
        }}
      >
        5 000 <span style={{ fontSize: 22, letterSpacing: 0 }}>FCFA</span>
      </div>

      <div
        style={{
          marginTop: 16,
          height: 54,
          borderRadius: 15,
          background: LC.ink,
          color: LC.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          fontSize: 15,
          fontWeight: 800,
        }}
      >
        Retirer
        <IconArrow size={22} color={LC.green} />
      </div>

      <div
        style={{
          marginTop: 24,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.16em",
          color: LC.faint,
          marginBottom: 10,
        }}
      >
        DERNIÈRES ENTRÉES
      </div>

      {[
        ["Sondage quotidien", "+ 250 FCFA"],
        ["Mission vidéo", "+ 750 FCFA"],
        ["Parrainage", "+ 1 000 FCFA"],
      ].map(([label, amount]) => (
        <div
          key={label}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "13px 0",
            borderBottom: `1px solid ${LC.line}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                background: LC.greenSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconCheck size={16} color={LC.greenDark} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: LC.ink }}>
              {label}
            </span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 800, color: LC.greenDark }}>
            {amount}
          </span>
        </div>
      ))}

      <div
        style={{
          marginTop: 22,
          borderRadius: 16,
          background: LC.greenSoft,
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <IconBattery size={30} color={LC.greenDark} />
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: LC.muted }}>
            Objectif
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: LC.ink }}>
            Power bank
          </div>
        </div>
      </div>
    </div>

    <BottomNav active="wallet" />
  </div>
);
