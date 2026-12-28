import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { LC, LC_FONT } from "../theme";
import { LCCounter, LCMask, LCReveal } from "../components/Motion";
import {
  IconArrowRight,
  IconBattery,
  IconBolt,
  IconCart,
  IconCash,
  IconCheck,
  IconCloud,
  IconComment,
  IconCurtain,
  IconGamepad,
  IconMonitor,
  IconPhone,
  IconProjector,
  IconSend,
  IconSpark,
  IconSpeaker,
  IconTools,
  IconVideo,
  IconWallet,
  LevelMark,
} from "../components/Icons";
import { LcLabel } from "../components/Ui";

export type SeriesSlug = "voix45" | "voix46" | "voix47" | "voix48" | "voix49" | "voix50" | "voix51" | "voix52" | "voix53" | "voix54";
type ThreeLines = readonly [string, string, string];
export type SeriesCopy = {
  hook: ThreeLines;
  firstIntro: ThreeLines;
  firstDetail: ThreeLines;
  firstSolution: ThreeLines;
  secondIntro: ThreeLines;
  secondDetail: ThreeLines;
  secondSolution: ThreeLines;
  firstDetailSub: string;
  secondDetailSub: string;
  finalQuestion: string;
  answer: string;
  capitalAt: number;
  levelRows: readonly [number, number, number];
  gainAt: number;
  howToRows: readonly [number, number];
};

type SceneProps = { from: number; slug: SeriesSlug };

type RowProps = {
  at: number;
  icon: React.ReactNode;
  title: string;
  sub: string;
};

const Row: React.FC<RowProps> = ({ at, icon, title, sub }) => (
  <LCReveal at={at} fromX={40} fromY={10} fromScale={0.98}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        borderRadius: 22,
        background: "rgba(255,255,255,0.94)",
        border: "1px solid rgba(6,6,15,0.08)",
        boxShadow: "0 18px 44px rgba(6,6,15,0.07)",
        padding: "15px 22px",
      }}
    >
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 14,
          background: LC.greenSoft,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>
          {title}
        </div>
        <div style={{ marginTop: 1, fontSize: 18, fontWeight: 600, color: LC.muted }}>{sub}</div>
      </div>
    </div>
  </LCReveal>
);

const SERIES = {
  voix45: {
    hook: ["3 BUSINESS ENNUYEUX", "MAIS UTILES AU QUARTIER", "LE 3E DEPUIS TON TÉLÉPHONE"],
    firstIntro: ["LOCATION DE", "THERMOS GÉANTS", "ET DISTRIBUTEURS ISOTHERME"],
    firstDetail: ["CAFÉ · THÉ · BOUILLIE", "VENDEURS DU QUARTIER", "BOISSONS GARDÉES CHAUDES"],
    firstSolution: ["QUELQUES MODÈLES", "SOLIDES À LOUER", "AUX COMMERÇANTS DU QUARTIER"],
    secondIntro: ["LOCATION DE", "BALANCES PORTABLES", "ÉLECTRONIQUES"],
    secondDetail: ["PESER LEURS PRODUITS", "SANS ACHETER LEUR BALANCE", "COMMERÇANTS DU MARCHÉ"],
    secondSolution: ["TU TESTES L'IDÉE", "AUPRÈS DES COMMERÇANTS", "DE TON MARCHÉ"],
    firstDetailSub: "Un vendeur peut en avoir besoin toute la journée.",
    secondDetailSub: "Teste le besoin auprès des commerçants du marché.",
    finalQuestion: "THERMOS, BALANCE OU LEVELCASH ?",
    answer: "LEVELCASH",
    capitalAt: 2.75,
    levelRows: [5.05, 7.2, 12.25],
    gainAt: 10.5,
    howToRows: [0.65, 2.3],
  },
  voix46: {
    hook: ["2 BUSINESS OUBLIÉS", "ET LE 3E AVEC TON TÉLÉPHONE", "À TESTER PRÈS DE CHEZ TOI"],
    firstIntro: ["LOCATION DE", "MACHINES À COUDRE", "POUR UNE PETITE RÉPARATION"],
    firstDetail: ["PETITE RÉPARATION", "PAS BESOIN D'ACHETER", "INUTILE D'EN ACHETER UNE"],
    firstSolution: ["TU PEUX COMMENCER", "AVEC UNE MACHINE", "BIEN ENTRETENUE"],
    secondIntro: ["DÉFROISSAGE", "À LA VAPEUR", "POUR UNE TENUE PRÊTE"],
    secondDetail: ["TENUE À PRÉPARER", "BOUTIQUE OU CÉRÉMONIE", "TARIF FIXÉ LOCALEMENT"],
    secondSolution: ["TU AS LE MATÉRIEL", "TU FIXES TON TARIF", "ET TESTES LA DEMANDE"],
    firstDetailSub: "Une machine entretenue pour des réparations ponctuelles.",
    secondDetailSub: "Un service à proposer dans ton quartier.",
    finalQuestion: "LEQUEL TU TESTERAIS ?",
    answer: "LE DÉFROISSAGE",
    capitalAt: 2.7,
    levelRows: [5.0, 8.2, 11.7],
    gainAt: 10.5,
    howToRows: [0.3, 2.35],
  },
  voix47: {
    hook: ["3 IDÉES SURPRENANTES", "À TESTER DANS TON QUARTIER", "LA DERNIÈRE AVEC TON TÉLÉPHONE"],
    firstIntro: ["VENTE DE", "SACHETS DE GLAÇONS", "POUR LES BOISSONS FRAÎCHES"],
    firstDetail: ["VENDEURS DE JUS", "BOISSONS À GARDER FRAÎCHES", "DEMANDE PRÈS DE CHEZ TOI"],
    firstSolution: ["SACHETS DE GLAÇONS", "COMMENCE PETIT", "VÉRIFIE LA DEMANDE LOCALE"],
    secondIntro: ["LOCATION DE", "BATTERIES EXTERNES", "LOIN D'UNE PRISE"],
    secondDetail: ["ÉTUDIANTS · VOYAGEURS", "JOURNÉE LOIN D'UNE PRISE", "BATTERIE CHARGÉE À EMPRUNTER"],
    secondSolution: ["L'IDÉE EST SIMPLE", "UNE BATTERIE CHARGÉE", "PUIS TE LA RAPPORTENT"],
    firstDetailSub: "Commence petit et vérifie les demandes près de toi.",
    secondDetailSub: "Annonce clairement les modalités de retour.",
    finalQuestion: "QUELLE IDÉE EST LA PLUS SIMPLE ?",
    answer: "LES BATTERIES",
    capitalAt: 2.55,
    levelRows: [4.5, 6.6, 10.4],
    gainAt: 9.25,
    howToRows: [0.3, 2.35],
  },
  voix48: {
    hook: ["3 BUSINESS ENNUYEUX", "UTILES POUR LE QUARTIER", "LE 3E DEPUIS TON TÉLÉPHONE"],
    firstIntro: ["LOCATION DE", "FRITEUSES & RÉCHAUDS", "POUR VENDEURS ET ÉVÉNEMENTS"],
    firstDetail: ["BEIGNETS · BROCHETTES", "PETITS PLATS À SERVIR", "ÉQUIPEMENT PONCTUEL"],
    firstSolution: ["UNE FRITEUSE", "UN RÉCHAUD ENTRETENU", "À PROPOSER AUTOUR DE TOI"],
    secondIntro: ["LOCATION DE", "BARBE À PAPA", "MACHINE POUR ANNIVERSAIRES ET FÊTES"],
    secondDetail: ["ANNIVERSAIRES", "FÊTES D'ÉCOLE", "UNE MACHINE QUI ATTIRE DU MONDE"],
    secondSolution: ["UNE SEULE MACHINE", "SUCRE & BÂTONNETS", "TU FIXES TON TARIF LOCAL"],
    firstDetailSub: "Un équipement ponctuel pour une fête ou un événement.",
    secondDetailSub: "Pour les anniversaires, les écoles et les fêtes de quartier.",
    finalQuestion: "FRITEUSE, BARBE À PAPA OU LEVELCASH ?",
    answer: "LEVELCASH",
    capitalAt: 3.0,
    levelRows: [5.8, 7.7, 13.75],
    gainAt: 11.15,
    howToRows: [0.85, 2.55],
  },
  voix49: {
    hook: ["2 SERVICES OUBLIÉS", "LE 3E AVEC TON TÉLÉPHONE", "À TESTER PRÈS DE CHEZ TOI"],
    firstIntro: ["LAVAGE DE", "TAPIS & MATELAS", "RÉCUPÉRATION PUIS LIVRAISON"],
    firstDetail: ["TAPIS OU MATELAS", "SOUVENT TACHÉS", "PERSONNE NE SAIT OÙ LES LAVER"],
    firstSolution: ["TU LES RÉCUPÈRES", "TU LES LAVES", "TU SÈCHES PUIS TU LIVRES PROPRE"],
    secondIntro: ["LAVAGE DE", "MOTOS À DOMICILE", "TU VIENS AVEC TON MATÉRIEL"],
    secondDetail: ["LIVREURS · CLIENTS", "PAS TOUJOURS LE TEMPS", "TU VIENS AVEC TON MATÉRIEL"],
    secondSolution: ["TU TE DÉPLACES", "SEAU, BROSSE, SAVON", "TU FIXES TON TARIF LOCAL"],
    firstDetailSub: "Un service que beaucoup de familles cherchent autour d'elles.",
    secondDetailSub: "Seau, brosse et savon : tu fixes ton tarif localement.",
    finalQuestion: "LEQUEL TU TESTERAIS ?",
    answer: "LE LAVAGE DE TAPIS",
    capitalAt: 3.28,
    levelRows: [5.35, 7.45, 13.1],
    gainAt: 10.85,
    howToRows: [1.0, 2.3],
  },
  voix50: {
    hook: ["3 IDÉES INATTENDUES", "À ESSAYER AUTOUR DE TOI", "LA DERNIÈRE DEPUIS TON TÉLÉPHONE"],
    firstIntro: ["COLLECTE DE", "BOUTEILLES VIDES", "TRIER PUIS REVENDRE AUX RECYCLEURS"],
    firstDetail: ["BOUTIQUES · MAISONS", "BOUTEILLES USAGÉES", "RECYCLEURS PRÈS DE CHEZ TOI"],
    firstSolution: ["QUELQUES SACS", "UN PETIT STOCKAGE", "TRIER PUIS REVENDRE"],
    secondIntro: ["LOCATION DE", "VENTILATEURS", "RECHARGEABLES POUR LES COUPURES"],
    secondDetail: ["FORTES CHALEURS", "COUPURES DE COURANT", "VENDEURS · ÉTUDIANTS · ÉVÉNEMENTS"],
    secondSolution: ["DEUX OU TROIS", "APPAREILS CHARGÉS", "LOUER À LA JOURNÉE · CONDITIONS CLAIRES"],
    firstDetailSub: "Commence petit et vérifie que des recycleurs en achètent.",
    secondDetailSub: "Deux ou trois appareils chargés pour commencer.",
    finalQuestion: "LAQUELLE EST LA PLUS SIMPLE ?",
    answer: "LES BOUTEILLES",
    capitalAt: 2.6,
    levelRows: [4.7, 6.55, 11.1],
    gainAt: 8.85,
    howToRows: [0.95, 2.65],
  },
  voix51: {
    hook: ["3 BUSINESS ENNUYEUX", "À TESTER DANS TON QUARTIER", "LE 3E DEPUIS TON TÉLÉPHONE"],
    firstIntro: ["OUVERTURE D'UNE", "SALLE DE JEUX", "CONSOLES · ÉCRAN · MANETTES"],
    firstDetail: ["PRÈS D'UNE ÉCOLE", "JEUNES SANS CONSOLE", "TARIF CLAIR PAR PARTIE OU PAR TEMPS"],
    firstSolution: ["DEUX CONSOLES", "ÉCRAN & MANETTES", "LOCAL SIMPLE PRÈS D'UNE ÉCOLE"],
    secondIntro: ["LOCATION DE", "PERCEUSES & OUTILS", "POUR PETITS TRAVAUX ET RÉPARATIONS"],
    secondDetail: ["ÉTAGÈRE À FIXER", "PETITE RÉPARATION", "PAS BESOIN D'ACHETER UNE PERCEUSE"],
    secondSolution: ["UN OUTIL ENTRETENU", "MÈCHES & CAUTION", "LOCATION À LA JOURNÉE AUTOUR DE TOI"],
    firstDetailSub: "Un local simple, près d'une école ou d'un quartier passant.",
    secondDetailSub: "Un outil bien entretenu, des mèches et une caution.",
    finalQuestion: "SALLE DE JEUX, PERCEUSE OU LEVELCASH ?",
    answer: "LA SALLE DE JEUX",
    capitalAt: 3.0,
    levelRows: [5.65, 7.22, 13.43],
    gainAt: 10.9,
    howToRows: [1.0, 2.6],
  },
  voix52: {
    hook: ["2 LOCATIONS SIMPLES", "POUR CÉRÉMONIES & FÊTES", "LE 3E DEPUIS TON TÉLÉPHONE"],
    firstIntro: ["LOCATION DE", "VIDÉOPROJECTEURS", "ÉCRANS POUR RÉUNIONS & CÉRÉMONIES"],
    firstDetail: ["RÉUNIONS · ÉGLISES", "FORMATIONS · FÊTES", "BESOIN D'UN PROJECTEUR ET D'UN ÉCRAN"],
    firstSolution: ["UN PROJECTEUR", "ÉCRAN & CÂBLES", "LIVRAISON, INSTALLATION & CAUTION"],
    secondIntro: ["LOCATION DE", "NAPPES & RIDEAUX", "BÂCHES DÉCORATIVES POUR CÉRÉMONIES"],
    secondDetail: ["MARIAGES · FÊTES", "DEUILS · CÉRÉMONIES", "DES TABLES ET UNE SALLE À HABILLER"],
    secondSolution: ["NAPPES & RIDEAUX", "BÂCHES DÉCORATIVES", "QUELQUES COLORIS, CAUTION & LAVAGE"],
    firstDetailSub: "Pour montrer images, vidéos ou documents pendant une réunion.",
    secondDetailSub: "Nappes, rideaux et bâches dans deux ou trois coloris.",
    finalQuestion: "PROJECTEUR, NAPPES OU LEVELCASH ?",
    answer: "LES NAPPES",
    capitalAt: 3.0,
    levelRows: [5.73, 7.3, 13.67],
    gainAt: 11.1,
    howToRows: [1.0, 2.86],
  },
  voix53: {
    hook: ["2 IDÉES SANS LOCAL", "STREAMING & SONO", "LE 3E EST LE MEILLEUR"],
    firstIntro: ["LOCATION DE", "COMPTES STREAMING", "PLUSIEURS PROFILS AU MOIS"],
    firstDetail: ["ABONNEMENT", "MULTI-ÉCRANS", "PLUSIEURS PROFILS À LOUER AU MOIS"],
    firstSolution: ["UN ABONNEMENT", "PLUSIEURS PROFILS", "PRIX CLAIR PAR PROFIL, PETITE MARGE"],
    secondIntro: ["LOCATION DE", "SONO & CONSOLES", "PAS BESOIN DE LOCAL POUR LOUER"],
    secondDetail: ["MARIAGES · SOIRÉES", "FÊTES D'ÉGLISE", "BESOIN D'UNE SONO ET D'UNE CONSOLE"],
    secondSolution: ["SONO, BAFFLES", "MICROS & CONSOLE", "CAUTION, LIVRAISON & INSTALLATION"],
    firstDetailSub: "Un abonnement multi-écrans, plusieurs profils loués au mois.",
    secondDetailSub: "Pour anniversaires, mariages, soirées ou fêtes d'église.",
    finalQuestion: "STREAMING, SONO OU LEVELCASH ?",
    answer: "LEVELCASH",
    capitalAt: 3.25,
    levelRows: [10.48, 12.05, 17.58],
    gainAt: 15.06,
    howToRows: [1.23, 3.2],
  },
  voix54: {
    hook: ["CAPITAL QUASI ZÉRO", "JUSTE TON TÉLÉPHONE", "LA 3E EST LE BEST DES BEST"],
    firstIntro: ["VALIDEUR", "DE PANIERS", "0 FRANC DE CAPITAL, JUSTE TON TÉLÉPHONE"],
    firstDetail: ["CLIENTS SANS CARTE", "SHEIN · AMAZON", "LE CLIENT CHOISIT LE SITE"],
    firstSolution: ["TU VALIDES", "LE PANIER", "TU GARDES TA COMMISSION À CHAQUE PANIER"],
    secondIntro: ["VENTE DE", "STOCKAGE APPLE", "0 FRANC DE CAPITAL, JUSTE TON TÉLÉPHONE"],
    secondDetail: ["ESPACE PLEIN", "STOCKAGE APPLE", "BESOIN DE PLUS D'ESPACE"],
    secondSolution: ["UN ABONNEMENT", "FAMILLE PARTAGÉ", "TU FIXES UN PRIX RAISONNABLE PAR CLIENT"],
    firstDetailSub: "Il configure lui-même ses adresses de facturation et de livraison.",
    secondDetailSub: "Apple permet d'augmenter l'espace en payant.",
    finalQuestion: "VALIDEUR, STOCKAGE OU LEVELCASH ?",
    answer: "LEVELCASH",
    capitalAt: 3.82,
    levelRows: [12.4, 13.98, 19.62],
    gainAt: 17.14,
    howToRows: [1.28, 3.22],
  },
} as const satisfies Record<SeriesSlug, SeriesCopy>;

type IconComponent = React.ComponentType<{ size?: number; color?: string }>;

const INTRO_ICONS: Record<SeriesSlug, readonly [IconComponent, IconComponent]> = {
  voix45: [IconWallet, IconCash],
  voix46: [IconTools, IconSpark],
  voix47: [IconCash, IconBattery],
  voix48: [IconTools, IconSpark],
  voix49: [IconSpark, IconTools],
  voix50: [IconSpark, IconBattery],
  voix51: [IconVideo, IconTools],
  voix52: [IconProjector, IconCurtain],
  voix53: [IconVideo, IconSpeaker],
  voix54: [IconCart, IconCloud],
};

const DETAIL_ICONS: Record<SeriesSlug, readonly [IconComponent, IconComponent]> = {
  voix45: [IconWallet, IconCash],
  voix46: [IconTools, IconSpark],
  voix47: [IconSpark, IconBattery],
  voix48: [IconTools, IconSpark],
  voix49: [IconSpark, IconTools],
  voix50: [IconSpark, IconBattery],
  voix51: [IconMonitor, IconTools],
  voix52: [IconProjector, IconCurtain],
  voix53: [IconMonitor, IconGamepad],
  voix54: [IconPhone, IconCloud],
};

const Watermark: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 260 }) => (
  <div
    style={{
      position: "absolute",
      right: -12,
      top: 140,
      fontSize: size,
      lineHeight: 0.8,
      fontWeight: 800,
      letterSpacing: "-0.09em",
      color: LC.green,
      opacity: 0.06,
    }}
  >
    {children}
  </div>
);

export const SeriesHook: React.FC<SceneProps> = ({ from, slug }) => {
  const [line1, line2, line3] = SERIES[slug].hook;
  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <Watermark>03</Watermark>
      <div style={{ position: "absolute", top: 218, left: 80 }}>
        <LcLabel at={from + 0.05} tone="green">BUSINESS PEU CONNUS</LcLabel>
      </div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.25}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}>{line1}</div>
        </LCMask>
        <LCMask at={from + 1.45}>
          <div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 20px 10px", fontSize: 64, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>{line2}</div>
        </LCMask>
        <LCMask at={from + 2.65}>
          <div style={{ marginTop: 10, fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em", color: LC.muted }}>{line3}</div>
        </LCMask>
      </div>
      <LCReveal at={from + 4.4} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 610, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <IconBolt size={30} color={LC.ink} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>PAS BESOIN D&apos;UNE BOUTIQUE</div>
            <div style={{ marginTop: 4, fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              <span>
                {slug === "voix54" ? "Deux idées à 0 franc. " : "Deux idées locales. "}
                <span style={{ color: LC.green }}>{slug === "voix54" ? "Et LevelCash." : "Une en ligne."}</span>
              </span>
            </div>
          </div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};

export const SeriesSubscribe: React.FC<SceneProps> = ({ from }) => (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <Watermark>ABO</Watermark>
    <div style={{ position: "absolute", top: 218, left: 80 }}>
      <LcLabel at={from + 0.05} tone="green">CHAQUE JOUR</LcLabel>
    </div>
    <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
      <LCMask at={from + 0.2}><div style={{ fontSize: 106, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}>DES IDÉES</div></LCMask>
      <LCMask at={from + 0.55}><div style={{ marginTop: 2, fontSize: 106, fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.055em", color: LC.ink }}>DE BUSINESS</div></LCMask>
      <LCMask at={from + 0.85}><div style={{ marginTop: 14, fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", color: LC.muted }}>tous les jours.</div></LCMask>
    </div>
    <LCReveal at={from + 2.2} fromY={24} fromScale={0.97} style={{ position: "absolute", top: 655, left: 70, width: 940 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, borderRadius: 28, background: "rgba(255,255,255,0.94)", border: "1.5px solid rgba(92,200,100,0.6)", boxShadow: "0 26px 60px rgba(92,200,100,0.16)", padding: "22px 28px" }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconBolt size={30} color={LC.ink} /></div>
        <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink }}>Abonne-toi pour ne rien manquer</div>
      </div>
    </LCReveal>
    <LCReveal at={from + 2.9} fromY={16} fromScale={0.98} style={{ position: "absolute", top: 775, left: 78 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 27, fontWeight: 600, color: LC.muted }}>
        <IconComment size={26} color={LC.greenDark} />
        <span>pour ne rien manquer.</span>
      </div>
    </LCReveal>
  </AbsoluteFill>
);

const businessHeading = (
  slug: SeriesSlug,
  which: "firstIntro" | "firstDetail" | "firstSolution" | "secondIntro" | "secondDetail" | "secondSolution",
): ThreeLines => SERIES[slug][which];

export const SeriesBusinessIntro: React.FC<SceneProps & { which: "firstIntro" | "secondIntro" }> = ({ from, slug, which }) => {
  const [line1, line2, line3] = businessHeading(slug, which);
  const index = which === "firstIntro" ? "01" : "02";
  const IntroIcon = INTRO_ICONS[slug][which === "firstIntro" ? 0 : 1];
  const icon = <IntroIcon size={30} color={LC.greenDark} />;
  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <Watermark>{index}</Watermark>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BUSINESS {index}</LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.35}><div style={{ fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>{line1}</div></LCMask>
        <LCMask at={from + 1.25}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 77, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>{line2}</div></LCMask>
      </div>
      <LCReveal at={from + 2.55} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 565, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "22px 28px", display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(6,6,15,0.4)" }}>L'IDÉE</div>
            <div style={{ marginTop: 4, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: LC.ink, lineHeight: 1.04 }}>{line3}</div>
          </div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};

export const SeriesBusinessDetail: React.FC<SceneProps & { which: "firstDetail" | "secondDetail" }> = ({ from, slug, which }) => {
  const [line1, line2, line3] = businessHeading(slug, which);
  const index = which === "firstDetail" ? "01" : "02";
  const DetailIcon = DETAIL_ICONS[slug][which === "firstDetail" ? 0 : 1];
  const detailIcon = <DetailIcon size={26} color={LC.greenDark} />;
  const detailSub = which === "firstDetail" ? SERIES[slug].firstDetailSub : SERIES[slug].secondDetailSub;
  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <Watermark>{index}</Watermark>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LE BESOIN</LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.4}><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.05em", color: LC.ink }}>{line1}</div></LCMask>
        <LCMask at={from + 1.45}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 70, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>{line2}</div></LCMask>
      </div>
      <LCReveal at={from + 2.65} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 565, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{detailIcon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>LE POINT CLÉ</div>
            <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{line3}</div>
            <div style={{ marginTop: 3, fontSize: 18, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{detailSub}</div>
          </div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};

export const SeriesBusinessSolution: React.FC<SceneProps & { which: "firstSolution" | "secondSolution" }> = ({ from, slug, which }) => {
  const [line1, line2, line3] = businessHeading(slug, which);
  const index = which === "firstSolution" ? "01" : "02";
  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <Watermark>{index}</Watermark>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">LA SOLUTION</LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.35}><div style={{ fontSize: 82, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>{line1}</div></LCMask>
        <LCMask at={from + 1.25}><div style={{ marginTop: 8, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 22px 10px", fontSize: 72, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>{line2}</div></LCMask>
      </div>
      <LCReveal at={from + 2.6} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 565, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCheck size={30} color={LC.ink} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>LE PLAN</div>
            <div style={{ marginTop: 4, fontSize: 29, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.06 }}>{line3}</div>
          </div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};

export const SeriesLevelCash: React.FC<SceneProps> = ({ from, slug }) => {
  const [row1At, row2At, row3At] = SERIES[slug].levelRows;
  const gainAt = SERIES[slug].gainAt;
  return (
  <AbsoluteFill style={{ fontFamily: LC_FONT }}>
    <Watermark>03</Watermark>
    <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">BUSINESS 03 · LEVELCASH</LcLabel></div>
    <div style={{ position: "absolute", top: 295, left: 78, width: 930 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <LCReveal at={from + 0.3} fromY={18} fromScale={0.95}><LevelMark size={72} bg={LC.green} color={LC.ink} radius={20} /></LCReveal>
        <LCMask at={from + 0.35}><div style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>LevelCash</div></LCMask>
      </div>
      <LCMask at={from + 1.35}>
        <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 12 }}>
          <LCCounter at={from + SERIES[slug].capitalAt} duration={0.7} to={2000} style={{ fontSize: 108, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.07em", color: LC.greenDark }} />
          <span style={{ fontSize: 36, fontWeight: 800, color: LC.ink }}>FCFA</span>
          <span style={{ fontSize: 26, fontWeight: 800, color: LC.muted }}>POUR DÉMARRER</span>
        </div>
      </LCMask>
    </div>

    <LCReveal at={from + gainAt - 0.85} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 560, left: 70, width: 940 }}>
      <div style={{ boxSizing: "border-box", borderRadius: 30, background: "linear-gradient(145deg, #06060F, #0E1119)", boxShadow: "0 32px 72px rgba(6,6,15,0.22)", padding: "24px 30px", color: LC.white, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCash size={30} color={LC.ink} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}>JUSQU&apos;À</div>
        <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <LCCounter at={from + gainAt} duration={0.7} to={5000} style={{ fontSize: 58, fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.05em", color: LC.green }} />
            <span style={{ fontSize: 28, fontWeight: 800 }}>FCFA PAR JOUR</span>
          </div>
        </div>
      </div>
    </LCReveal>

      <div style={{ position: "absolute", top: 730, left: 70, width: 940, display: "flex", gap: 10 }}>
      <LCReveal at={from + row1At} fromX={24} fromY={8} fromScale={0.98} style={{ width: 285, flexShrink: 0 }}>
        <div style={{ borderRadius: 18, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", padding: "14px 10px", textAlign: "center", fontSize: 16, fontWeight: 800, color: LC.ink, whiteSpace: "nowrap" }}>SONDAGES · MISSIONS</div>
      </LCReveal>
      <LCReveal at={from + row2At} fromX={24} fromY={8} fromScale={0.98} style={{ width: 310, flexShrink: 0 }}>
        <div style={{ borderRadius: 18, background: LC.greenSoft, border: "1px solid rgba(92,200,100,0.36)", padding: "14px 10px", textAlign: "center", fontSize: 16, fontWeight: 800, color: LC.ink, whiteSpace: "nowrap" }}>AFFILIATION · WHATSAPP</div>
      </LCReveal>
      <LCReveal at={from + row3At} fromX={24} fromY={8} fromScale={0.98} style={{ width: 245, flexShrink: 0 }}>
        <div style={{ borderRadius: 18, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.08)", padding: "14px 10px", textAlign: "center", fontSize: 16, fontWeight: 800, color: LC.ink, whiteSpace: "nowrap" }}>MOBILE MONEY</div>
      </LCReveal>
    </div>
  </AbsoluteFill>
  );
};

export const SeriesHowTo: React.FC<SceneProps> = ({ from, slug }) => {
  const [firstAt, secondAt] = SERIES[slug].howToRows;
  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <Watermark>GO</Watermark>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.05} tone="green">POUR COMMENCER</LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.35}><div style={{ fontSize: 80, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.05em", color: LC.ink }}>GOOGLE</div></LCMask>
        <LCMask at={from + 0.9}><div style={{ marginTop: 4, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 20, padding: "2px 18px 9px", fontSize: 64, fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.04em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>TAPE LEVELCASH</div></LCMask>
      </div>
      <div style={{ position: "absolute", top: 535, left: 70, width: 940, display: "flex", flexDirection: "column", gap: 12 }}>
        <Row at={from + firstAt} icon={<IconPhone size={26} color={LC.greenDark} />} title="Va sur Google" sub="puis tape LevelCash" />
        <Row at={from + secondAt} icon={<IconArrowRight size={26} color={LC.greenDark} />} title="Clique le premier lien" sub="celui de LevelCash" />
      </div>
    </AbsoluteFill>
  );
};

export const SeriesFinal: React.FC<SceneProps> = ({ from, slug }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - from;
  const answer = SERIES[slug].answer;
  const typed = Math.max(0, Math.min(answer.length, Math.floor((t - 0.45) * 17)));
  const question =
    slug === "voix45"
      ? "THERMOS, BALANCE OU LEVELCASH ?"
      : slug === "voix46"
        ? "LEQUEL TU TESTERAIS ?"
        : slug === "voix47"
          ? "QUELLE IDÉE TE TENTE ?"
          : SERIES[slug].finalQuestion;

  return (
    <AbsoluteFill style={{ fontFamily: LC_FONT }}>
      <div style={{ position: "absolute", right: -18, top: 850, fontSize: 300, lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.09em", color: LC.green, opacity: 0.05 }}>?</div>
      <div style={{ position: "absolute", top: 218, left: 80 }}><LcLabel at={from + 0.03} tone="green">À TOI</LcLabel></div>
      <div style={{ position: "absolute", top: 300, left: 78, width: 930 }}>
        <LCMask at={from + 0.08}><div style={{ fontSize: 96, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.055em", color: LC.ink }}>DIS-MOI</div></LCMask>
        <LCMask at={from + 0.25}><div style={{ marginTop: 10, display: "inline-block", background: LC.green, color: LC.ink, borderRadius: 18, padding: "5px 18px 10px", fontSize: 32, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em", boxShadow: "0 20px 44px rgba(92,200,100,0.22)" }}>{question}</div></LCMask>
      </div>
      <LCReveal at={from + 0.3} fromY={24} fromScale={0.98} style={{ position: "absolute", top: 600, left: 70, width: 940 }}>
        <div style={{ boxSizing: "border-box", borderRadius: 30, background: "rgba(255,255,255,0.94)", border: "1px solid rgba(6,6,15,0.09)", boxShadow: "0 26px 64px rgba(6,6,15,0.09)", padding: "24px 28px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 50, background: LC.greenSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconComment size={26} color={LC.greenDark} /></div>
          <div style={{ flex: 1, fontSize: 28, fontWeight: 700, color: LC.ink, letterSpacing: "-0.02em" }}>
            {typed > 0 ? answer.slice(0, typed) : <span style={{ color: LC.faint, fontWeight: 600 }}>Ajouter un commentaire&hellip;</span>}
            <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 4, verticalAlign: "middle", background: LC.green, opacity: Math.floor(t * 2) % 2 === 0 ? 1 : 0 }} />
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: LC.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconSend size={24} color={LC.ink} /></div>
        </div>
      </LCReveal>
    </AbsoluteFill>
  );
};
