import React from "react";
import { AbsoluteFill } from "remotion";
import { LC, LC_FONT } from "../../theme";
import { LCMask, LCReveal } from "../../components/Motion";
import { IconCash, IconCheck, IconComment, IconSpark } from "../../components/Icons";
import { LcLabel } from "../../components/Ui";

const Row: React.FC<{
  at: number;
  icon: React.ReactNode;
  title: string;
  sub: string;
  tag: string;
}> = ({ at, icon, title, sub, tag }) => (
  <LCReveal at={at} fromY={22} fromScale={0.99}>
    <div
      style={{
        boxSizing: "border-box",
        borderRadius: 26,
        background: "rgba(255,255,255,0.94)",
        border: "1px solid rgba(6,6,15,0.09)",
        boxShadow: "0 18px 44px rgba(6,6,15,0.07)",
        padding: "18px 22px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 14,
      }}
    >
      <div
        style={{
          width: 62,
          height: 62,
          borderRadius: 18,
          background: LC.greenMist,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: LC.ink,
            lineHeight: 1.12,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 3,
            fontSize: 15,
            fontWeight: 600,
            color: LC.muted,
          }}
        >
          {sub}
        </div>
      </div>
      <div
        style={{
          background: LC.green,
          borderRadius: 100,
          padding: "7px 13px",
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.04em",
          color: LC.ink,
          flexShrink: 0,
        }}
      >
        {tag}
      </div>
    </div>
  </LCReveal>
);

export const SceneMissions: React.FC<{ from: number }> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <div
      style={{
        position: "absolute",
        right: -18,
        top: 208,
        fontSize: 214,
        lineHeight: 0.8,
        fontWeight: 800,
        letterSpacing: "-0.08em",
        color: LC.green,
        opacity: 0.07,
      }}
    >
      2
    </div>

    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.12} tone="green">
        ÉTAPE 2
      </LcLabel>
    </div>

    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.25}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            color: LC.ink,
          }}
        >
          DES MISSIONS
        </div>
      </LCMask>
      <LCMask at={from + 0.75}>
        <div
          style={{
            marginTop: 4,
            display: "inline-block",
            background: LC.green,
            color: LC.ink,
            borderRadius: 20,
            padding: "2px 18px 9px",
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.05em",
            boxShadow: "0 20px 44px rgba(92,200,100,0.22)",
          }}
        >
          RÉMUNÉRÉES.
        </div>
      </LCMask>
    </div>

    <div style={{ position: "absolute", top: 570, left: 78, width: 924 }}>
      <Row
        at={from + 1.15}
        icon={<IconComment size={32} color={LC.greenDark} />}
        title="Réponds à des sondages"
        sub="Des missions courtes, depuis ton téléphone."
        tag="PAYÉ"
      />
      <Row
        at={from + 1.7}
        icon={<IconSpark size={32} color={LC.greenDark} />}
        title="Fais de petites tâches"
        sub="Chaque action terminée ajoute à tes gains."
        tag="PAYÉ"
      />
      <Row
        at={from + 2.25}
        icon={<IconCash size={32} color={LC.greenDark} />}
        title="Accumule tes gains"
        sub="Ton solde monte au fur et à mesure."
        tag="+ FCFA"
      />
    </div>

    <LCReveal
      at={from + 3.0}
      fromY={14}
      style={{ position: "absolute", top: 1032, left: 78, width: 924 }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          background: LC.ink,
          color: LC.white,
          borderRadius: 100,
          padding: "12px 20px",
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "-0.01em",
        }}
      >
        <IconCheck size={20} color={LC.green} />
        Des missions disponibles une fois ton compte activé.
      </div>
    </LCReveal>
  </AbsoluteFill>
);
