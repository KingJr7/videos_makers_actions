# LevelCash — Guide de style vidéo

**Version :** 1.0 — 1er décembre 2026  
**Projet de référence :** `ntao_videos` — composition Remotion `LevelCash`  
**Format :** TikTok vertical 1080 × 1920, 30 fps  
**Référence validée :** `out/lc-preview.mp4` (preview 540 × 960)  
**Statut :** direction artistique validée, prête à être déclinée sur plusieurs voix off.

---

## 1. ADN visuel

LevelCash fait des vidéos verticales **fintech claire, solaire et produit**. Le fond est blanc, l’encre presque noire, le vert est l’accent de marque. Les compositions doivent paraître simples, nettes et concrètes — comme une application qu’on comprend en une seconde.

Trois principes :

1. **La voix commande.** Les scènes et les sous-titres suivent la narration, jamais l’inverse.
2. **Une idée par plan.** Un titre, une carte, une preuve ou un chiffre. Pas de paragraphe.
3. **Le vert est un signal.** Il souligne le mot important, le chiffre clé, la carte active ou l’action. Il ne doit jamais devenir un fond général.

À éviter absolument :

- esthétique crypto, néon, violet/bleu, 3D glossy ;
- banques grises et corporate ;
- stock photos, emojis, faux téléphone générique ;
- animations lentes, fondus interminables, effets “template” ;
- plus d’une grande surface sombre à l’écran en même temps.

---

## 2. Palette

### Couleurs de base

| Rôle | Hex | Usage |
|---|---|---|
| Fond | `#FFFFFF` | Base de tous les plans |
| Encre | `#06060F` | Texte, contours, carte sombre, logo |
| Vert LevelCash | `#5CC864` | Accent principal, surlignage, CTA, progression |
| Vert médian | `#3EB257` | Détails, états intermédiaires |
| Vert profond | `#1F8A3B` | Petits textes sur fond clair, icônes validées |
| Vert très doux | `#EAF8EC` | Carte active, fond de validation |
| Vert brume | `#F4FBF5` | Variantes de fond |
| Blanc | `#FFFFFF` | Cartes, textes sur sombre |

### Couleurs fonctionnelles

| Rôle | Valeur | Usage |
|---|---|---|
| Séparateur | `rgba(6,6,15,0.10)` | Bordures de cartes |
| Texte secondaire | `rgba(6,6,15,0.58)` | Légendes, descriptions |
| Texte très discret | `rgba(6,6,15,0.34)` | Header, numéros inactifs |
| Ombre douce | `0 12px 34px rgba(6,6,15,0.07)` | Cartes secondaires |
| Ombre principale | `0 24px 70px rgba(6,6,15,0.10)` | Cartes hero |

### Règles de couleur

- Le fond général est **blanc ou blanc verdi**, jamais vert plein.
- Le vert doit occuper **5 à 15 %** de l’image. C’est une signature, pas un aplat.
- Une seule carte sombre `#06060F` par plan, réservée au constat ou à la révélation.
- Les dégradés sont autorisés uniquement pour :
  - le wash de fond blanc → vert très clair ;
  - la carte sombre `#06060F → #0E1119` ;
  - les halos radiaux verts à faible opacité.
- Interdiction des dégradés multicolores, des ombres colorées saturées et du verre dépoli hors sous-titres.

---

## 3. Typographie

### Famille

```css
font-family: "Plus Jakarta Sans", system-ui, sans-serif;
```

Dans Remotion, charger la police avec :

```ts
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const jakarta = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const LC_FONT = jakarta.fontFamily;
```

Toujours utiliser `LC_FONT` depuis `src/levelcash/theme.ts`. Ne pas écrire la famille à la main.

### Poids

- **600** : sous-titres, légendes, texte courant.
- **700** : labels, petits titres, footer.
- **800** : titres, chiffres, CTA, noms de cartes.
- **900** : rarement nécessaire ; préférer 800 pour rester cohérent.

### Échelle de référence

| Élément | Taille | Détails |
|---|---:|---|
| Citation hook | 92 px | `line-height: 0.98`, tracking `-0.05em` |
| Titre de constat | 94 px | Blanc sur carte sombre |
| Mot-clé constat | 132 px | Vert sur carte sombre |
| Titre de liste | 70–72 px | `line-height: 1.04` |
| Titre paradoxe | 70 px | 4–5 lignes maximum |
| Titre de bascule | 104 px | `line-height: 1`, tracking `-0.045em` |
| Chiffre preuve | 160 px | `line-height: 0.9`, tracking `-0.09em` |
| Unité preuve | 36 px | Alignée sur la ligne de base |
| CTA « ÉCRIS » | 84 px | |
| CTA « POWER » | 158 px | Dans une pastille verte |
| CTA « EN COMMENTAIRE. » | 62 px | |
| Label de scène | 14 px | Uppercase, tracking `0.15em` |
| Header | 23 px | Uppercase, tracking `0.13em` |
| Footer / note | 17 px | `font-weight: 600`, couleur muted |
| Sous-titre | 50 px | `font-weight: 600`, actif en 800 |

### Règles typographiques

- **Tout est en majuscules** pour les titres, labels et CTA.
- Les titres ont un `wordSpacing` de **0.10 à 0.14em** pour compenser le tracking serré de Plus Jakarta Sans.
- Ne jamais descendre sous **14 px** pour un texte utile.
- Un titre ne doit pas dépasser **4 lignes** ; au-delà, réduire la taille de 4–6 px ou réécrire.
- Largeur de texte maximale : **930 px**.
- Un highlight vert doit avoir **16–18 px de padding horizontal** et **4–6 px de padding bas** ; le texte ne doit jamais toucher le bord du bloc.
- Les chiffres utilisent des chiffres tabulaires si disponibles. Toujours vérifier que l’unité (FCFA, %, etc.) reste visible et ne passe pas sous un autre élément.

---

## 4. Grille et composition

Base : **1080 × 1920**, 30 fps.

| Zone | Position Y | Contenu |
|---|---:|---|
| Barre de progression | 0–6 | Vert, largeur = avancement |
| Header | 0–118 | Logo + `LEVEL CASH` à gauche, `CONGO-BRAZZAVILLE` à droite |
| Label de scène | ~220 | Pastille ou label discret |
| Titre | 300–620 | Titre principal de la scène |
| Contenu | 390–1000 | Cartes, téléphone, chiffres, listes |
| Preuve / carte basse | 780–1130 | Carte secondaire, preuve, note |
| Footer | 1050–1260 | Note de contexte, source, mention |
| Sous-titres | `bottom: 326` | Boîte glassy, jamais sous l’UI TikTok |

### Marges

- Marges latérales : **72 à 80 px**.
- Aucun texte important au-dessus de **180 px** ou sous **1300 px**.
- Garder le contenu à l’écart du bord droit : l’UI TikTok recouvre une partie de l’écran.
- Les sous-titres sont à `bottom: 326` ; le contenu doit s’arrêter avant environ `y = 1300`.

### Composition type

- Header fixe, très discret.
- Label puis titre en haut à gauche.
- Un seul objet hero au centre ou à droite : téléphone, grande carte, chiffre.
- Une preuve secondaire en bas, jamais concurrente du hero.
- Les éléments peuvent se chevaucher légèrement, mais **aucun texte ne doit être masqué**.

---

## 5. Langage graphique

### Surfaces

**Carte claire standard**

```ts
borderRadius: 26–30;
border: 1px solid rgba(6,6,15,0.09);
background: rgba(255,255,255,0.86–0.92);
boxShadow: 0 12px 34px rgba(6,6,15,0.07);
```

**Carte hero**

```ts
borderRadius: 38;
padding: 54px 56px;
boxShadow: 0 42px 90px rgba(6,6,15,0.24);
background: linear-gradient(145deg, #06060F, #0E1119);
```

**Carte active**

- Fond `#EAF8EC`.
- Bordure `rgba(92,200,100,0.72)`.
- Barre latérale verte de 6 px.
- Ombre verte très légère : `0 20px 46px rgba(92,200,100,0.16)`.
- Icône dans un carré vert.
- Numéro `01`, `02`, `03` à droite.

### Éléments récurrents

- **Pastille de label** : fond blanc translucide, bordure fine, point vert, texte 14 px.
- **Label vert** : fond `#5CC864`, texte encre.
- **Label sombre** : fond encre, point vert, texte blanc.
- **Surlignage** : bloc vert, radius 18, texte encre, padding 16/4.
- **Trait** : 7 px de haut, vert, radius 7, reveal par `scaleX`.
- **Icônes** : traits épais, 18–38 px, encre sur vert, vert profond sur blanc.
- **Logo** : `LevelMark`, carré arrondi encre avec barres verticales ; ne pas redessiner.
- **Téléphone** : `PhoneFrame`, coque encre, écran clair, encoche, ombre profonde. Toujours utiliser le composant existant.

### Background

`LcBg` fournit :

- wash `#FFFFFF → #FCFEFC → #EFFAF1 → #E5F7E8` ;
- deux halos verts radiaux ;
- grille très fine de 72 px ;
- anneaux verts et encre à faible opacité ;
- petits carrés/points verts ;
- mouvement sinusoïdal très lent des anneaux.

Ne pas ajouter d’autres décorations. Le fond doit rester calme.

---

## 6. Mouvement

Le mouvement est **court, précis et affirmé**. On ne “remplit” pas le vide avec de l’animation.

### Ressorts

```ts
export const lcSpring = { damping: 18, stiffness: 150, mass: 0.9 };
export const lcSnap   = { damping: 14, stiffness: 230, mass: 0.7 };
```

### Entrées

- **Titre / ligne** : `LCMask`, translation verticale de `112%` vers `0`.
- **Carte** : `LCReveal`, `fromY` 24–56, parfois `fromX` 46–90, `fromScale` 0.95–0.96.
- **Label** : `LCReveal`, `fromY: 14`.
- **Chiffre** : `LCCounter` sur 1,15 s, easing standard de `interpolate`.
- **Trait** : `LcRule`, reveal par `scaleX` depuis la gauche.
- **CTA** : apparition par masque, puis pulse léger `1 → 1.035 → 1`.

### Rythme

- Le label arrive **0,1 à 0,3 s avant** le premier mot de la phrase.
- Les lignes d’un même titre sont décalées de **0,35 à 0,5 s**.
- Les cartes d’une liste sont décalées de **0,08 à 0,15 s**.
- Ne pas animer chaque mot d’un titre séparément : une ligne = un bloc.
- Chaque scène doit être lisible **au moins 0,6 s** avant la coupe.
- Les coupes entre scènes sont **nettes**, sans crossfade.

### À ne pas faire

- rotations excessives, rebonds élastiques, animations qui retardent la lecture ;
- mouvement permanent sur le texte ;
- zoom lent sur tout l’écran ;
- transitions “slide” génériques entre scènes.

---

## 7. Sous-titres

Les sous-titres sont **brûlés dans la vidéo** et pilotés par `pages.json`.

### Style

- Boîte glassy blanche : `rgba(255,255,255,0.80)`, bordure `rgba(6,6,15,0.09)`, blur 18 px.
- `maxWidth: 940`, `padding: 15px 22px`, radius 24.
- `bottom: 326`, centrée, largeur automatique.
- Police 50 px, poids 600, tracking `-0.035em`, `line-height: 1.18`.
- Tous les mots de la page sont présents pour éviter le reflow :
  - mots futurs : opacité **0.26** ;
  - mots passés : opacité **0.74** ;
  - mot actif : opacité **1**, poids 800, fond vert, radius 12.
- Animation d’entrée de page : spring `damping: 18, stiffness: 190, mass: 0.8`, translation Y 22 px.

### Découpage

- Grouper **2 à 4 mots** par page, selon la respiration de la voix.
- Couper aux ponctuations et aux silences.
- Une page dure généralement **0,8 à 2,2 s**.
- Ne jamais laisser un trou entre deux pages : `nextStart` doit enchaîner.
- En cas de page d’un seul mot, vérifier le rendu : le mot reste centré dans la boîte, c’est volontaire.
- Le texte des sous-titres suit la transcription exacte ; ne pas “corriger” le style oral.

### Placement

- `bottom: 326` pour rester au-dessus de l’UI TikTok.
- Ne jamais déplacer les sous-titres au milieu de l’écran.
- Le contenu principal ne doit pas descendre dans la zone des sous-titres.

---

## 8. Grammaire de scène

La structure de référence comporte 8 beats. Elle peut être adaptée, mais l’ordre narratif doit rester : **hook → constat → tension → bascule → preuve → action**.

| # | Beat | Rôle narratif | Dispositif visuel | Référence |
|---|---|---|---|---|
| 1 | `Quote` | Hook, citation, phrase forte | Grand titre 92 px, 4 lignes, highlight final | 0,0–4,1 s |
| 2 | `Realization` | Constat qui installe le problème | Une seule carte sombre, mot-clé vert | 4,1–7,2 s |
| 3 | `Shortages` | Liste de 3 manques / points | 3 cartes empilées, la carte active s’allume | 7,2–10,9 s |
| 4 | `Complaints` | Paradoxe, accumulation | Titre 4–5 lignes + objet livre/carte | 10,9–14,2 s |
| 5 | `Turn` | Bascule positive, solution | Grand titre + petite carte sombre “découverte” | 14,2–19,4 s |
| 6 | `App` | Démonstration produit | Téléphone + cartes flottantes + interface | 19,4–26,3 s |
| 7 | `Proof` | Preuve chiffrée | Grand chiffre + téléphone + carte de retrait | 26,3–30,2 s |
| 8 | `Cta` | Action finale | “ÉCRIS POWER” + faux champ commentaire | 30,2–34,7 s |

### Proportions réutilisables

Pour une nouvelle voix, garder ces proportions **si la structure narrative est proche** :

| Beat | Part de la durée |
|---|---:|
| Hook | 0–12 % |
| Constat | 12–21 % |
| Liste | 21–31 % |
| Paradoxe | 31–41 % |
| Bascule | 41–56 % |
| App | 56–76 % |
| Preuve | 76–87 % |
| CTA | 87–100 % |

Si l’audio est plus court, **supprimer un beat** plutôt que compresser tous les autres. Si l’audio est plus long, ajouter une carte de liste ou allonger la démo produit. Ne jamais dépasser 3 cartes simultanées.

### Détails par scène

**Quote**

- Label « UN GRAND SAGE A DIT » ou équivalent.
- Grand guillemet vert à 16 % d’opacité en haut à droite.
- 4 lignes maximum, highlight sur le dernier mot.
- Trait + note de contexte sous le titre.

**Realization**

- Une carte sombre, une seule idée.
- Ligne 1 blanche, ligne 2 verte, plus grande.
- Footer discret dans la carte.
- Aucun autre objet à l’écran.

**Shortages**

- Titre « TROIS MANQUES. » ou équivalent.
- Trois cartes visibles dès le début de la liste ; seule la carte active change d’état.
- Icône, label, numéro `01/02/03`.
- Footer avec les trois mots-clés.

**Complaints**

- Titre en 4–5 lignes, reveal ligne par ligne.
- Objet métaphorique à droite (livre, carnet, carte) avec rotation légère.
- Dernier mot surligné en vert.
- Note en bas, jamais dans la zone des sous-titres.

**Turn**

- Label vert « LE BON CÔTÉ ».
- Grand titre 104 px, 4 lignes.
- Dernière ligne surlignée.
- Petite carte sombre de découverte en bas à droite.

**App**

- Téléphone hero à droite ou au centre.
- 1 à 2 cartes flottantes autour du téléphone : `01 RÉPONDS`, `02 GAGNE`.
- Interface interne simple : solde, question, options, validation.
- Les cartes flottantes ne doivent jamais masquer le contenu du téléphone.

**Proof**

- Grand chiffre + unité sur la même ligne de base.
- Le chiffre compte de 0 à la valeur en 1,15 s.
- Trait vert, sous-titre, chips Mobile Money.
- Téléphone à droite avec solde et historique.
- Carte “retrait” en bas, avec état actif vert.
- **Vérifier que l’unité reste entièrement visible et ne passe pas sous le téléphone.**

**CTA**

- Label « À TOI DE JOUER ».
- « ÉCRIS » en 84 px.
- « POWER » en 158 px dans une pastille verte, avec pulse.
- « EN COMMENTAIRE. » en 62 px.
- Faux champ de commentaire, texte tapé `POWER`, curseur clignotant, bouton d’envoi.
- URL `levelcash.app · Congo-Brazzaville` en bas.

---

## 9. Son

### Voix

- La voix est toujours prioritaire.
- Normalisation recommandée :
  - `volume=+6dB` ;
  - `alimiter=limit=0.8:attack=1:release=50:level=false`.
- Source mono 48 kHz, sortie AAC stéréo.
- Cible : **-15 à -16 LUFS intégrés**, true peak **-1 à -3 dBFS**.
- Référence validée : **-15,8 LUFS**, **-2,7 dBFS**.
- Ne jamais appliquer de compression créative qui écrase les consonnes.

### Musique

- Toujours une musique de fond, même très discrète.
- Volume : **0,075**.
- Fade in sur les 45 premières frames, fade out sur les 60 dernières.
- La musique ne doit jamais masquer la voix ; si le morceau est chargé, baisser à 0,055–0,065.
- Pour un MP3 plus long que la musique, boucler la musique ou utiliser un morceau de durée suffisante.

### SFX

- Volume : **0,12 à 0,19**, jamais plus de 0,22.
- Un SFX par événement narratif, pas par mot.
- Familles :

| Événement | Son | Volume |
|---|---|---:|
| Entrée de scène | `sfx/swoosh_transition.mp3` | 0,15–0,18 |
| Pop de carte / label | `sfx/pop.mp3` | 0,12–0,16 |
| Riser avant preuve | `sfx/riser-sweep-001.mp3` | 0,14–0,15 |
| Clic interface | `sfx/mouse_click.mp3` | 0,16–0,18 |
| Impact CTA | `sfx/pop.mp3` | 0,19 |

- Éviter les whooshes longs et les impacts graves qui masquent la voix.
- Les SFX suivent les mots et les cartes, pas une grille BPM.

---

## 10. Production de plusieurs vidéos

### Nommage

Pour chaque nouvelle voix :

```text
public/levelcash/<slug>.mp3              # source
public/levelcash/<slug>_norm.wav         # voix normalisée
transcripts/<slug>.json                  # mots + timestamps
src/levelcash/data/<slug>.pages.json     # pages de sous-titres
out/<slug>_preview.mp4                   # preview rapide
out/<slug>.mp4                           # master
```

Exemple : `public/levelcash/voix3.mp3`, `transcripts/voix3.json`, `src/levelcash/data/voix3.pages.json`.

### Workflow

1. **Déposer le MP3** dans `public/levelcash/`.
2. **Normaliser la voix** avec ffmpeg et vérifier les niveaux.
3. **Transcrire** avec AssemblyAI en conservant les timestamps de chaque mot.
4. **Découper en pages** de 2 à 4 mots, aux ponctuations et silences.
5. **Identifier les 8 beats** dans le texte et calculer les bornes de scène.
6. **Créer un dossier de composition** ou des props dédiées pour ce slug.
7. **Renseigner `LC_DURATION`** à partir de la durée audio, arrondie en frames.
8. **Mapper les scènes** sur les bornes calculées.
9. **Générer des stills** aux frames clés avant tout rendu complet.
10. **Rendre une preview 0.5**, la valider, puis rendre le master.

### Format de données attendu

```ts
type Word = { text: string; start: number; end: number };

type Page = {
  index: number;
  start: number;
  end: number;
  nextStart: number;
  words: Word[];
};
```

`start`, `end` et `nextStart` sont en **millisecondes**. `LcCaptions` convertit la frame courante en millisecondes et sélectionne la dernière page dont `start <= time`.

### Règle d’or

La composition de référence utilise des timings en secondes dans `timing.ts` et `pages.json`. Pour un nouveau MP3, **ne pas réutiliser les mêmes secondes** : recalculer les bornes depuis la nouvelle transcription. Le style reste identique ; le rythme s’adapte à la voix.

---

## 11. Contrôle qualité

### Avant le rendu

- [ ] La voix est normalisée et audible sans saturation.
- [ ] La musique est présente, à 0,075, avec fade in/out.
- [ ] Les SFX sont placés sur les entrées de carte, pas sur chaque mot.
- [ ] Chaque page de sous-titres commence et finit au bon mot.
- [ ] Aucun trou entre deux pages.
- [ ] Le dernier mot de la dernière page est visible avant la fin.

### Stills à vérifier

- [ ] Hook : label + 4 lignes lisibles.
- [ ] Constat : carte sombre, aucun chevauchement.
- [ ] Liste : les 3 cartes sont visibles dès le début de la liste.
- [ ] Paradoxe : livre/objet entièrement visible, dernier mot surligné.
- [ ] Bascule : « UN BON CÔTÉ. » entièrement visible.
- [ ] App : téléphone + cartes flottantes sans masquer l’interface.
- [ ] Preuve : chiffre et unité entièrement visibles, jamais sous le téléphone.
- [ ] CTA : « POWER » dans sa pastille, champ commentaire et bouton visibles.
- [ ] Aucun texte important dans la zone des sous-titres ou sous l’UI TikTok.

### Erreurs connues à ne pas reproduire

- Unité de preuve qui passe sous le téléphone → réduire le chiffre ou décaler l’unité.
- Titre qui déborde de sa largeur → réduire de 4–6 px avant de toucher aux marges.
- Highlight trop serré → padding horizontal 16–18 px.
- Liste vide au début de la scène → toutes les cartes doivent être présentes, seule la carte active change.
- Sous-titres qui “sautent” → conserver tous les mots de la page dans le DOM.
- Rendu qui bloque sur Chrome → utiliser le binaire Playwright et le flag `--browser-executable`.

---

## 12. Commandes

### Studio

```bash
npx remotion studio src/index.ts
```

### Stills de contrôle

```bash
npx remotion still src/index.ts LevelCash out/check.png \
  --frame=855 \
  --scale=0.5 \
  --timeout=120000 \
  --browser-executable=/home/king/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome
```

### Preview rapide

```bash
npx remotion render src/index.ts LevelCash out/lc-preview.mp4 \
  --scale=0.5 \
  --codec=h264 \
  --crf=20 \
  --x264-preset=ultrafast \
  --concurrency=3 \
  --timeout=120000 \
  --browser-executable=/home/king/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome
```

### Master 1080 × 1920

```bash
npx remotion render src/index.ts LevelCash out/levelcash-810.mp4 \
  --scale=0.75 \
  --codec=h264 \
  --crf=18 \
  --x264-preset=ultrafast \
  --jpeg-quality=80 \
  --concurrency=3 \
  --timeout=120000 \
  --browser-executable=/home/king/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome
```

Puis upscale lanczos :

```bash
ffmpeg -y -i out/levelcash-810.mp4 \
  -vf "scale=1080:1920:flags=lanczos" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -c:a copy -movflags +faststart \
  out/levelcash.mp4
```

### Note Chrome

Le binaire système `/usr/bin/google-chrome` peut provoquer un timeout de connexion au navigateur. Toujours passer :

```text
--browser-executable=/home/king/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome
```

Le flag `--timeout=120000` seul ne corrige pas ce problème.

---

## 13. Prompt maître pour une nouvelle voix

À utiliser comme brief de génération :

> Crée une composition Remotion `LevelCash` pour le fichier audio fourni, en respectant strictement `LEVELCASH_STYLE_GUIDE.md`. Garde le fond blanc verdi, l’encre `#06060F`, le vert `#5CC864` et la police Plus Jakarta Sans. Découpe la voix en 8 beats : hook, constat, liste de 3 points, paradoxe, bascule, démo app, preuve chiffrée, CTA. Calcule les timings depuis la transcription réelle, pas depuis la vidéo de référence. Utilise les composants existants (`LcBg`, `LcChrome`, `LcCaptions`, `LcSfx`, `PhoneFrame`, `LevelMark`, `LcLabel`, `LcHighlight`, `LcRule`, `LCReveal`, `LCMask`, `LCCounter`). Ajoute la musique de fond à 0,075 et des SFX discrets. Génère des stills de contrôle avant le rendu, vérifie qu’aucun texte ne passe sous le téléphone ou dans la zone des sous-titres, puis rends une preview 0.5 avant le master.

---

## 14. Référence du projet

### Fichiers

```text
src/levelcash/theme.ts
src/levelcash/timing.ts
src/levelcash/Video.tsx
src/levelcash/data/pages.json
src/levelcash/components/LcBg.tsx
src/levelcash/components/LcChrome.tsx
src/levelcash/components/LcCaptions.tsx
src/levelcash/components/LcSfx.tsx
src/levelcash/components/Motion.tsx
src/levelcash/components/Phone.tsx
src/levelcash/components/Ui.tsx
src/levelcash/components/Icons.tsx
src/levelcash/scenes/*.tsx
```

### Timings de la référence

```ts
export const LC_FPS = 30;
export const LC_DURATION = 1040;

export const LC_T = {
  quote:       { from: 0,   to: 123 },
  realization: { from: 123, to: 216 },
  shortages:   { from: 216, to: 326 },
  complaints:  { from: 326, to: 426 },
  turn:        { from: 426, to: 582 },
  app:         { from: 582, to: 789 },
  proof:       { from: 789, to: 909 },
  cta:         { from: 909, to: 1040 },
};
```

### Sorties de référence

```text
out/lc-preview.mp4       # preview validée 540 × 960
out/lc-proof-fix.png     # contrôle de la scène Proof
out/lc-frames/           # frames de contrôle
```

La DA est validée. Les prochaines vidéos doivent réutiliser les mêmes tokens, composants et règles de mouvement, en recalculant uniquement les timings et le contenu depuis chaque nouvelle voix.
