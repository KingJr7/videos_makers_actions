# NTanova — Guide de style vidéo

**Version :** 1.0 — 1er décembre 2026  
**Projet de référence :** `ntao_videos` — TikTok « menuisier-agenceur »  
**Statut :** direction artistique validée (vert forêt + or, titres serif)

---

## 1. ADN visuel

NTanova fait des vidéos verticales **editorial pop** : un fond vert forêt profond, des cartes crème façon stickers, des accents or, des titres en serif et des labels en sans-serif. Le rendu doit être lisible, chaleureux, artisanal et premium — jamais corporate, jamais générique.

Trois principes :

1. **Vert dominant, or rare.** Le vert structure, l'or attire l'œil sur une seule information à la fois.
2. **Sticker, pas carte UI.** Bords épais, ombre dure, légère rotation, matière papier.
3. **Une idée par élément.** Un sticker = un mot, un chiffre ou une courte phrase. Pas de paragraphes.

---

## 2. Palette

### Couleurs principales

| Rôle | Hex | Usage |
|---|---|---|
| Vert principal | `#1A4337` | Fond principal, aplats |
| Or accent | `#F2B738` | Focus, chiffre clé, mot actif, CTA |
| Crème | `#F7F0E3` | Cartes, texte sur fond sombre |
| Encre vert profond | `#0C241D` | Bordures, ombres, texte sur crème/or |

### Couleurs de support

| Rôle | Hex | Usage |
|---|---|---|
| Vert forêt | `#2F5D4E` | Cartes secondaires, chips |
| Sauge | `#6E8F82` | Cartes douces, anneaux décoratifs |
| Terre cuite | `#B85C3E` | Accent « problème », cartes métier |
| Sable | `#C9B79A` | Petites planètes, étoiles |
| Pêche | `#D8A47F` | Planètes, accents chauds |
| Ambre | `#D99A2B` | Variante d'or plus sombre |
| Vert profond | `#14382E` | Variante de fond |
| Espace | `#102F27` | Fond de la scène « univers » |
| Espace clair | `#1E4A3D` | Sunbursts sur fond espace |

### Règles de couleur

- **Jamais de noir pur ni de blanc pur.** Remplacer par `#0C241D` et `#F7F0E3`.
- Répartition cible : **60–70 % vert**, **20–25 % crème**, **10–15 % or maximum**.
- L'or est un **accent de focus**, pas une couleur de fond généralisée.
- Contraste texte :
  - encre `#0C241D` sur crème, or, sauge et sable ;
  - crème `#F7F0E3` sur vert forêt, terre cuite et vert profond.
- **Ne jamais mettre du texte or sur du crème** (contraste insuffisant). L'or doit être un fond, un aplat ou un mot sur fond sombre.
- Les dégradés sont interdits. Les ombres sont des aplats durs, pas des flous.

---

## 3. Typographie

### Familles

```css
--police-titre: "Source Serif 4", Georgia, serif;
--police-interface: "Nunito Sans", system-ui, sans-serif;
--police-texte: "Nunito Sans", system-ui, sans-serif;
```

Dans Remotion, la famille chargée par `@remotion/google-fonts/SourceSerif4` s'appelle techniquement **`Source Serif Four`**. Utiliser la valeur retournée par `loadFont().fontFamily`, pas une chaîne écrite à la main.

### Poids chargés

- **Source Serif 4 :** 600, 700, 800.
- **Nunito Sans :** 600, 700, 800, 900.

### Rôles

| Élément | Police | Taille indicative | Détails |
|---|---|---|---|
| `?` hero | Source Serif 4 | 410–430 px | Encre, ombre dure, rotation |
| Titre de scène | Source Serif 4 | 72–86 px | Uppercase, `line-height: 0.98`, tracking `-0.02em` |
| Titre long | Source Serif 4 | 58–74 px | Réduire plutôt que serrer |
| Chiffre hero | Source Serif 4 | 190 px | Chiffres tabulaires |
| Chiffre secondaire | Source Serif 4 | 132 px | `88`, années, etc. |
| Badge | Source Serif 4 | 86 px | `2026` |
| Chip / label | Nunito Sans 800 | 38–58 px | Uppercase |
| Label de carte | Nunito Sans 800 | 40–50 px | 2 lignes max |
| Sous-titre | Nunito Sans 900 | 64 px | Uppercase, tracking `-0.015em` |

### Règles

- **Source Serif 4 uniquement pour les titres, les grands chiffres et le `?`.**
- **Nunito Sans pour tout le reste** : chips, labels, cartes, interface, sous-titres.
- Les titres sont en majuscules ; les labels aussi. Le serif apporte l'élégance, le sans-serif la clarté.
- Si un titre déborde : réduire de 4–6 px ou passer à la ligne avant de toucher aux marges.
- Ne pas utiliser d'italique décoratif. La personnalité vient du contraste serif/sans et du sticker.

---

## 4. Composants

### `Sticker`

Composant de base. Toute carte, chip, badge ou titre encadré est un `Sticker`.

```ts
border-radius: 24–34 px
border: 6 px solid #0C241D
box-shadow: 10 px 10 px 0 #0C241D
padding: 12–40 px
font-family: Nunito Sans par défaut
```

- Le `Sticker` est en **Nunito Sans par défaut**.
- Pour un titre ou un grand chiffre, passer explicitement `font={FONT_DISPLAY}`.
- Rotations : **-7° à +7°** pour les cartes, **-3° à +3°** pour les chips.
- Les ombres sont toujours **dures** et de la même couleur que la bordure.
- Les stickers peuvent être dashed pour signifier « autre / à venir / inconnu ».

### `Bg`

Trois variantes :

- **`cream`** (nom historique) : fond vert `#1A4337`, pointillés crème à 7 %, blob or, squiggle crème, étoile terre cuite, anneau sauge, petite étoile sable.
- **`space`** : fond `#102F27`, sunbursts vert forêt, étoiles or/pêche/crème.
- **`yellowDeep`** : variante vert profond `#14382E`.

Motif de points :

```css
radial-gradient(circle, rgba(247,240,227,0.07) 1.6px, transparent 1.7px)
background-size: 20px 20px
```

### `Captions`

- Bandeau vert profond `#0C241D`.
- Bordure or `4 px`.
- Texte crème, mot actif or.
- `font-size: 64 px`, Nunito Sans 900, uppercase.
- `max-width: 960 px`, `bottom: 500 px`.
- `column-gap: 0.3em`, `row-gap: 0.08em`.
- Mot actif : `scale(1.03)` — au-delà, les mots se collent.
- Ombre : `0 10px 0 rgba(12,36,29,0.35)`.

### `Pop`

Entrée standard des éléments :

```ts
spring({ damping: 11, stiffness: 210, mass: 0.7 })
```

Pour les slam-ins de titres :

```ts
spring({ damping: 13, stiffness: 160–180, mass: 0.9 })
```

### Icônes

- Trait épais, 72–88 px.
- Encre sur crème, or et sauge.
- Crème sur vert forêt et terre cuite.
- Les icônes ne doivent jamais être plus fines que la bordure des stickers.

---

## 5. Mise en page verticale

Base : **1080 × 1920**, 30 fps.

| Zone | Position Y | Contenu |
|---|---|---|
| Titre | 210–260 | Titre de scène |
| Sous-titre / chip | 380–480 | Contexte |
| Contenu principal | 600–980 | Cartes, chiffres, interactions |
| CTA / conclusion | 1100–1160 | Dernier sticker |
| Sous-titres | `bottom: 500` | Bandeau caption |

Règles :

- Marges latérales de sécurité : **80 px**.
- Garder le contenu loin de l'interface TikTok : pas de texte important sous 1500 px ni au-dessus de 180 px.
- Maximum **3 cartes** côte à côte (190–240 px de large).
- Les grilles 2×2 utilisent des cartes de **420 × 220 px**.
- Les éléments peuvent se chevaucher, mais le texte ne doit jamais être masqué.
- La composition doit rester lisible sur un écran de 6 pouces, sans zoom.

---

## 6. Animation

Le mouvement est **physique, court et affirmé**. Pas de fondus lents, pas de slides corporate.

### Entrées

- Pop scale : `0.2 → 1` avec spring.
- Titres : `fromScale 2.1–2.4`, `fromRotate -14° à +16°`.
- Cartes : `fromScale 0.2–0.4`, `fromRotate -14° à +14°`.
- Chips : `fromY 16–22`, `fromScale 0.5`.
- Décalage entre cartes d'une même scène : **0.08–0.15 s**.

### Rythme

- Le titre arrive **0.2–0.3 s avant** la voix.
- Les cartes suivent la narration, pas un rythme fixe.
- Chaque scène se termine par un temps de lecture d'au moins **0.6 s**.
- La boucle finale réutilise exactement le hook : le dernier frame doit correspondre au premier.

### Mouvements d'ambiance

- Rotation sinusoïdale lente : ±2–5°.
- Flottement vertical : ±8–16 px.
- Sunburst : rotation très lente, jamais frénétique.
- Les décorations bougent, mais **le texte reste stable**.

---

## 7. Sous-titres

- Découpage **mot par mot**, synchronisé à la voix.
- Chaque mot apparaît avec un spring `damping 12, stiffness 260, mass 0.5`.
- Mot actif en or ; mots déjà dits en crème.
- Le bandeau est volontairement sombre pour detached du fond vert.
- Le bandeau est positionné à `bottom: 500` pour ne pas être caché par l'UI TikTok.

### Point connu

Les mots futurs sont rendus avec `opacity: 0` mais occupent déjà leur largeur. Quand une page commence par un seul mot, ce mot peut donc apparaître à gauche d'un bandeau large. C'est un choix de stabilité (évite le reflow), mais il faut le vérifier sur les pages d'un seul mot.

Si on veut corriger :

- rendre uniquement les mots déjà commencés, et accepter un léger reflow centré ;
- ou réduire la largeur du bandeau aux mots commencés ;
- ou laisser tel quel si le plan est court.

Ne pas changer ce comportement sans vérifier plusieurs pages.

---

## 8. Son

### Voix

- Toujours prioritaire.
- Normalisation type : `volume=+6dB`, `alimiter=limit=0.8:attack=1:release=50:level=false`.
- Mono 48 kHz pour la source, AAC stéréo en sortie.
- Cible de master : **-15 à -16 LUFS intégrés**, **true peak -1 à -3 dBFS**.
- Référence validée : **-15,66 LUFS**, **-2,97 dBFS**.

### SFX

- Volumes très bas : **0.14–0.34**.
- Les SFX soulignent un pop, un chiffre, une carte ; ils ne remplacent pas la voix.
- Éviter les whooshes trop longs et les impacts graves qui masquent les consonnes.

### Musique

- Fond très discret : **0.08**.
- La musique ne doit jamais concurrencer la voix.
- Ducking manuel possible si la musique est plus présente sur une autre vidéo.

### Contrôle

```bash
ffmpeg -i out/video.mp4 -af loudnorm=I=-15:TP=-2:LRA=9 -f null -
ffmpeg -i out/video.mp4 -af volumedetect -f null -
```

---

## 9. Structure narrative type

| Séquence | Temps | Rôle |
|---|---|---|
| Hook | 0–5 s | Question, lieu, spécialité, outils, métier |
| A / C / D | 5–12 s | Orientation, choix par défaut, révélation du vrai métier |
| Univers | 12–15 s | Recontextualisation : bac technique et professionnel |
| Statistiques | 15–21 s | Année, chiffres clés, centres |
| Compétences | 21–28 s | Matières et skills |
| Problème | 28–33 s | Conséquence du choix sans information |
| CTA | 33–38 s | Trois portes, appel à l'action |
| Boucle | 38–40 s | Retour au hook |

Règles d'écriture :

- Une phrase = un sticker.
- Maximum 2 lignes par carte.
- Les chiffres sont les héros : `16 000`, `88`, `2026`.
- Les labels restent courts : `CONGO`, `CANDIDATS`, `CENTRES`, `GESTION`.
- Toujours un ancrage local ou concret dans le hook.
- La CTA doit être une action simple : « Découvre tes filières ».

---

## 10. Technique et rendu

### Stack

- Remotion 4.0.548
- React 19.3.1
- `@remotion/google-fonts`
- Chrome système : `/usr/bin/google-chrome`

### Configuration

```ts
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency(3);
Config.setBrowserExecutable("/usr/bin/google-chrome");
```

### Rendu rapide validé

```bash
npx remotion render src/index.ts TikTok out/tiktok-810.mp4 \
  --concurrency=3 \
  --scale=0.75 \
  --x264-preset=ultrafast \
  --crf=18 \
  --jpeg-quality=80
```

Puis upscale :

```bash
ffmpeg -y -i out/tiktok-810.mp4 \
  -vf "scale=1080:1920:flags=lanczos" \
  -c:v libx264 -preset fast -crf 18 \
  -c:a copy -movflags +faststart out/tiktok.mp4
```

### Contraintes machine

- i5 M460, 4 threads, 3,7 Go RAM, GPU GTX 460M sans CUDA/NVENC.
- `--concurrency=4` provoque des timeouts Chrome et de la pression mémoire.
- **Garder `--concurrency=3`.**
- Ajouter `--timeout=120000` si Chrome met du temps à démarrer.
- Fermer les autres Chromium/Playwright avant un rendu.
- Les stills de contrôle se rendent en `--scale=0.5` pour vérifier la mise en page.

### Format final

- 1080 × 1920
- 30 fps
- H.264 / AAC
- `-movflags +faststart`
- Durée de référence : 40,2 s

---

## 11. Checklist avant rendu

- [ ] Fond `#1A4337`, pas de noir pur.
- [ ] Or `#F2B738` réservé au focus.
- [ ] Cartes crème, bordures et ombres `#0C241D`.
- [ ] Titres en Source Serif 4, labels en Nunito Sans.
- [ ] Aucun texte or sur crème.
- [ ] Titres lisibles sans déborder.
- [ ] Sous-titres dans la zone sûre, mot actif or.
- [ ] Voix dominante, SFX discrets, musique à 0.08.
- [ ] Premier et dernier frame compatibles pour la boucle.
- [ ] Still de contrôle : hook, stats, problème, CTA.
- [ ] Rendu 1080 × 1920, 30 fps, faststart.

---

## 12. Fichiers de référence

- `src/theme.ts` — palette, polices, constantes.
- `src/components/Sticker.tsx` — carte sticker.
- `src/components/Bg.tsx` — fonds et décorations.
- `src/components/Captions.tsx` — sous-titres.
- `src/components/Sfx.tsx` — sound design.
- `src/scenes/` — grammaire des scènes.
- `src/timing.ts` — timings et volumes SFX.
- `src/Video.tsx` — assemblage et mix audio.
- `remotion.config.ts` — rendu Chrome.
- `out/tiktok.mp4` — référence validée.

---

## 13. À faire / à éviter

### À faire

- Garder une seule idée par sticker.
- Utiliser l'or pour guider l'œil.
- Alterner crème, or, vert forêt, sauge et terre cuite.
- Vérifier les contrastes sur mobile.
- Laisser respirer la composition.
- Garder le mouvement court et physique.

### À éviter

- Le noir pur, le blanc pur, les dégradés.
- Les ombres floues.
- Les titres en sans-serif ou les labels en serif.
- Trop d'or à l'écran.
- Les paragraphes dans les cartes.
- Les transitions lentes et les fades mous.
- Les SFX plus forts que la voix.
- Les textes importants dans les zones d'interface TikTok.

---

*Ce guide est la référence pour toutes les prochaines vidéos NTanova. Toute exception doit être justifiée par le contenu, pas par l'envie de varier.*
