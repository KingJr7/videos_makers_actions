import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LC, LC_FONT } from "../theme";
import { LcMask, LcReveal, LCCounter } from "../components/Motion";
import { IconCash, IconCheck, IconComment, IconPhone, IconSearch, IconStar, IconArrowRight } from "../components/Icons";
import { LcLabel, LcFootnote } from "../components/Ui";

export const PromoDirectVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene timing (seconds)
  const SCENES = {
    hook: { from: 0, to: 6.5 },
    intro: { from: 6.5, to: 13 },
    howto: { from: 13, to: 20 },
    missions: { from: 20, to: 31 },
    referral: { from: 31, to: 41 },
    cta: { from: 41, to: 45 },
    final: { from: 45, to: 48.3 },
  };

  const inHook = t >= SCENES.hook.from && t < SCENES.hook.to;
  const inIntro = t >= SCENES.intro.from && t < SCENES.intro.to;
  const inHowto = t >= SCENES.howto.from && t < SCENES.howto.to;
  const inMissions = t >= SCENES.missions.from && t < SCENES.missions.to;
  const inReferral = t >= SCENES.referral.from && t < SCENES.referral.to;
  const inCta = t >= SCENES.cta.from && t < SCENES.cta.to;
  const inFinal = t >= SCENES.final.from && t < SCENES.final.to;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT, backgroundColor: LC.bg }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, background: LC.bg }} />
      <div
        style={{
          position: "absolute",
          right: -18,
          top: 146,
          fontSize: 400,
          lineHeight: 0.8,
          fontWeight: 800,
          letterSpacing: "-0.09em",
          color: LC.green,
          opacity: 0.06,
        }}
      >
        LEVELCASH
      </div>

      {/* HOOK 0-6.5s */}
      {inHook && (
        <LcReveal
          at={SCENES.hook.from}
          fromY={30}
          style={{
            position: "absolute",
            top: 220,
            left: 80,
            width: 940,
            textAlign: "center",
          }}
        >
          <LcMask at={SCENES.hook.from + 0.2}>
            <div
              style={{
                fontSize: 80,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                color: LC.ink,
              }}
            >
              TU SAVAIS ?
            </div>
          </LcMask>
          <LcMask at={SCENES.hook.from + 0.8}>
            <div
              style={{
                marginTop: 18,
                fontSize: 46,
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
                color: LC.muted,
                maxWidth: 900,
                margin: "18px auto 0",
              }}
            >
              GAGNER DE L'ARGENT DEPUIS SON TÉLÉPHONE
            </div>
          </LcMask>
          <LcMask at={SCENES.hook.from + 1.5}>
            <div
              style={{
                marginTop: 24,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <LCCounter
                at={SCENES.hook.from + 1.6}
                duration={1.2}
                to={2000}
                style={{
                  fontSize: 110,
                  fontWeight: 800,
                  lineHeight: 0.85,
                  letterSpacing: "-0.06em",
                  color: LC.green,
                }}
              />
              <div style={{ paddingBottom: 10, fontSize: 28, fontWeight: 800, color: LC.greenDark }}>
                FCFA
              </div>
            </div>
          </LcMask>
          <LcMask at={SCENES.hook.from + 3.0}>
            <div
              style={{
                marginTop: 14,
                fontSize: 34,
                fontWeight: 600,
                color: LC.muted,
              }}
            >
              UN TÉLÉPHONE SUFFIT
            </div>
          </LcMask>
        </LcReveal>
      )}

      {/* INTRO 6.5-13s */}
      {inIntro && (
        <LcReveal
          at={SCENES.intro.from}
          fromY={26}
          style={{ position: "absolute", top: 200, left: 80, width: 940 }}
        >
          <LcMask at={SCENES.intro.from + 0.15}>
            <LcLabel tone="green">ICI ON PARLE BUSINESS</LcLabel>
          </LcMask>
          <LcMask at={SCENES.intro.from + 0.6}>
            <div
              style={{
                marginTop: 22,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.15,
                color: LC.ink,
                maxWidth: 900,
              }}
            >
              MOYENS DE GÉNÉRER DES REVENUS DEPUIS SON TÉLÉPHONE
            </div>
          </LcMask>
          <LcMask at={SCENES.intro.from + 1.4}>
            <div
              style={{
                marginTop: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                padding: "14px 28px",
                borderRadius: 100,
                background: LC.green,
                color: LC.ink,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.05em",
                width: "fit-content",
                margin: "28px auto 0",
                boxShadow: "0 16px 40px rgba(92,200,100,0.35)",
              }}
            >
              <IconStar size={22} color={LC.ink} />
              ABONNE-TOI POUR NE RIEN RATER
            </div>
          </LcMask>
        </LcReveal>
      )}

      {/* HOWTO 13-20s */}
      {inHowto && (
        <LcReveal
          at={SCENES.howto.from}
          fromY={26}
          style={{ position: "absolute", top: 180, left: 80, width: 940 }}
        >
          <LcMask at={SCENES.howto.from + 0.1}>
            <LcLabel tone="ink">COMMENT COMMENCER</LcLabel>
          </LcMask>
          <LcMask at={SCENES.howto.from + 0.5}>
            <div
              style={{
                marginTop: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
              {/* Step 1 */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  width: 880,
                  padding: "18px 24px",
                  borderRadius: 24,
                  background: "rgba(255,255,255,0.9)",
                  border: `1px solid ${LC.faint}`,
                  boxShadow: "0 12px 36px rgba(6,6,15,0.08)",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: LC.green,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconSearch size={28} color={LC.ink} />
                </div>
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 700,
                    color: LC.ink,
                    lineHeight: 1.2,
                  }}
                >
                  OUVRE GOOGLE &amp; RECHERCHE <span style={{ color: LC.green }}>LEVELCASH</span>
                </div>
              </div>
              {/* Step 2 */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  width: 880,
                  padding: "18px 24px",
                  borderRadius: 24,
                  background: "rgba(255,255,255,0.9)",
                  border: `1px solid ${LC.faint}`,
                  boxShadow: "0 12px 36px rgba(6,6,15,0.08)",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: LC.greenSoft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconArrowRight size={28} color={LC.green} />
                </div>
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 700,
                    color: LC.ink,
                    lineHeight: 1.2,
                  }}
                >
                  CLIQUE SUR LE <span style={{ color: LC.green }}>PREMIER RÉSULTAT</span>
                </div>
              </div>
            </div>
          </LcMask>
        </LcReveal>
      )}

      {/* MISSIONS 20-31s */}
      {inMissions && (
        <LcReveal
          at={SCENES.missions.from}
          fromY={26}
          style={{ position: "absolute", top: 160, left: 80, width: 940 }}
        >
          <LcMask at={SCENES.missions.from + 0.1}>
            <LcLabel tone="green">MISSIONS RÉMUNÉRÉES</LcLabel>
          </LcMask>
          <LcMask at={SCENES.missions.from + 0.4}>
            <div
              style={{
                marginTop: 20,
                fontSize: 38,
                fontWeight: 700,
                color: LC.ink,
                maxWidth: 900,
                lineHeight: 1.2,
              }}
            >
              SONDAGES • PETITES TÂCHES • RETRAIT MOBILE MONEY
            </div>
          </LcMask>
          <LcMask at={SCENES.missions.from + 1.0}>
            <div
              style={{
                marginTop: 28,
                display: "flex",
                gap: 18,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {["Sondages", "Micro-tâches", "Tests d'app", "Avis rémunérés"].map((label, i) => (
                <LcReveal
                  key={label}
                  at={SCENES.missions.from + 1.2 + i * 0.18}
                  fromY={20}
                  fromScale={0.96}
                >
                  <div
                    style={{
                      width: 210,
                      padding: "18px 14px",
                      borderRadius: 20,
                      background: "rgba(255,255,255,0.92)",
                      border: `1px solid ${LC.faint}`,
                      boxShadow: "0 10px 28px rgba(6,6,15,0.07)",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: LC.ink,
                        marginBottom: 6,
                      }}
                    >
                      {label}
                    </div>
                    <div style={{ fontSize: 14, color: LC.muted }}>FCFA / tâche</div>
                  </div>
                </LcReveal>
              ))}
            </div>
          </LcMask>
          <LcMask at={SCENES.missions.from + 3.5}>
            <div
              style={{
                marginTop: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: "12px 24px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.95)",
                border: `1px solid ${LC.green}`,
                fontSize: 16,
                fontWeight: 800,
                color: LC.green,
                width: "fit-content",
                margin: "18px auto 0",
              }}
            >
              <IconCheck size={20} color={LC.green} />
              RETRAIT SUR MOBILE MONEY
            </div>
          </LcMask>
        </LcReveal>
      )}

      {/* REFERRAL 31-41s */}
      {inReferral && (
        <LcReveal
          at={SCENES.referral.from}
          fromY={26}
          style={{ position: "absolute", top: 140, left: 80, width: 940 }}
        >
          <LcMask at={SCENES.referral.from + 0.1}>
            <LcLabel tone="green">PARRAINAGE</LcLabel>
          </LcMask>
          <LcMask at={SCENES.referral.from + 0.4}>
            <div
              style={{
                marginTop: 18,
                fontSize: 40,
                fontWeight: 700,
                color: LC.ink,
                maxWidth: 900,
                lineHeight: 1.18,
              }}
            >
              TON RÉSEAU TE RAPPORTE
            </div>
          </LcMask>
          <LcMask at={SCENES.referral.from + 1.0}>
            <div
              style={{
                marginTop: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 40,
              }}
            >
              {/* Referrer */}
              <div
                style={{
                  flex: 1,
                  maxWidth: 380,
                  padding: "28px 22px",
                  borderRadius: 24,
                  background: LC.greenSoft,
                  border: `1px solid ${LC.green}`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 20,
                    background: LC.green,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 14px",
                  }}
                >
                  <IconCash size={36} color={LC.ink} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.15em", color: LC.greenDark }}>
                  TOI (PARRAIN)
                </div>
                <div style={{ marginTop: 8, fontSize: 28, fontWeight: 800, color: LC.ink }}>
                  + COMMISSIONS
                </div>
              </div>
              {/* Arrow */}
              <div style={{ fontSize: 48, color: LC.green, fontWeight: 800 }}>→</div>
              {/* Filleuls */}
              <div
                style={{
                  flex: 1,
                  maxWidth: 380,
                  padding: "28px 22px",
                  borderRadius: 24,
                  background: "rgba(255,255,255,0.95)",
                  border: `1px solid ${LC.faint}`,
                  textAlign: "center",
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 14 }}>
                  {["👤", "👤", "👤"].map((emoji, i) => (
                    <div
                      key={i}
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: "50%",
                        background: LC.greenSoft,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                      }}
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.15em", color: LC.muted }}>
                  TES FILLEULS
                </div>
                <div style={{ marginTop: 8, fontSize: 28, fontWeight: 800, color: LC.ink }}>
                  GAGNENT AUSSI
                </div>
              </div>
            </div>
          </LcMask>
          <LcMask at={SCENES.referral.from + 4.5}>
            <LCCounter
              at={SCENES.referral.from + 4.6}
              duration={1.0}
              to={5000}
              style={{
                display: "block",
                margin: "0 auto",
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: "-0.05em",
                color: LC.green,
              }}
            />
            <div style={{ textAlign: "center", marginTop: 4, fontSize: 16, fontWeight: 800, color: LC.greenDark }}>
              FCFA / JOUR POSSIBLES
            </div>
          </LcMask>
        </LcReveal>
      )}

      {/* CTA 41-45s */}
      {inCta && (
        <LcReveal
          at={SCENES.cta.from}
          fromY={30}
          fromScale={0.96}
          style={{
            position: "absolute",
            top: 280,
            left: 80,
            width: 940,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <LcMask at={SCENES.cta.from + 0.1}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: LC.muted,
                marginBottom: 10,
              }}
            >
              AU LIEU DE LAISSER TON TÉLÉPHONE TE FAIRE PERDRE DU TEMPS
            </div>
          </LcMask>
          <LcMask at={SCENES.cta.from + 0.5}>
            <div
              style={{
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.1,
                color: LC.ink,
                textAlign: "center",
                maxWidth: 880,
              }}
            >
              UTILISE-LE POUR GÉNÉRER DES REVENUS
            </div>
          </LcMask>
          <LcMask at={SCENES.cta.from + 1.2}>
            <div
              style={{
                marginTop: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                padding: "18px 36px",
                borderRadius: 100,
                background: LC.green,
                color: LC.ink,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "0.03em",
                boxShadow: "0 20px 50px rgba(92,200,100,0.4)",
              }}
            >
              <IconPhone size={26} color={LC.ink} />
              OUVRE LEVELCASH MAINTENANT
              <IconArrowRight size={26} color={LC.ink} />
            </div>
          </LcMask>
        </LcReveal>
      )}

      {/* FINAL 45-48.3s */}
      {inFinal && (
        <LcReveal
          at={SCENES.final.from}
          fromY={24}
          style={{ position: "absolute", bottom: 360, left: 80, width: 940, textAlign: "center" }}
        >
          <LcMask at={SCENES.final.from + 0.1}>
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: LC.ink,
                marginBottom: 8,
              }}
            >
              TU CONNAISSAIS DÉJÀ LEVELCASH ?
            </div>
          </LcMask>
          <LcMask at={SCENES.final.from + 0.7}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 24px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.92)",
                border: `1px solid ${LC.faint}`,
                fontSize: 16,
                fontWeight: 700,
                color: LC.muted,
              }}
            >
              <IconComment size={22} color={LC.green} />
              RÉPONDS EN COMMENTAIRE
            </div>
          </LcMask>
          <LcFootnote at={SCENES.final.from + 1.5}>
            <IconCash size={16} color={LC.greenDark} /> 2000 FCFA • UN TÉLÉPHONE • C'EST TOUT
          </LcFootnote>
        </LcReveal>
      )}
    </AbsoluteFill>
  );
};
