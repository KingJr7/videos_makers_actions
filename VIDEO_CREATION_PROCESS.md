# Processus complet de création de vidéos LevelCash

Ce document décrit l'ensemble du pipeline pour produire des vidéos TikTok LevelCash à partir de fichiers audio `voixNN.mp3`.

---

## 1. Architecture globale

- **Repo** : `KingJr7/videos_makers_actions` (branche `main`)
- **Workflow GitHub Actions** : `.github/workflows/render.yml` (ID `443913704`)
- **Rendu** : Remotion (React) → MP4 H.264 1080×1920 @ 30fps CRF 18
- **Audio** : loudnorm -16 LUFS / -1.5 dBTP / LRA 11 → WAV 48kHz mono
- **Stockage** : fichiers dans `out/voixNN.mp4`, sources audio dans `public/levelcash/voixNN_norm.wav`
- **Secrets** : `.env` contient `github_pat` + `assembly_ai_apikey` (jamais commit)

---

## 2. Structure du code

```
src/
├── index.ts                    # Point d'entrée Remotion (enregistre toutes les compositions)
├── Root.tsx                    # Enregistre LevelCashVoix3 à LevelCashVoix17
├── levelcash/
│   ├── theme.ts                # Couleurs, polices, constantes (LC.bg, LC.ink, LC.green, LC_FONT)
│   ├── components/
│   │   ├── Motion.tsx          # LCReveal, LCMask, LCCounter, LCFade, useLcSpring
│   │   ├── LcCaptions.tsx      # Légendes animées (bottom: 326, maxWidth: 940, fontSize: 50)
│   │   ├── LcSfx.tsx           # SFX (cues {at, src, volume})
│   │   ├── LcBg.tsx            # Fond animé (numéros fantômes)
│   │   ├── LcChrome.tsx        # Barre de progression, horodatage
│   │   └── Icons.tsx           # IconCash, IconPhone, IconCheck, IconSpark, IconSend, IconStar...
│   ├── data/
│   │   ├── voixNN.pages.json   # Pages de légendes (générées auto depuis transcript)
│   │   └── voixNN.promo.json   # Config promo + cues SFX
│   ├── promoNN/                # Un dossier par vidéo (scènes dédiées, duplication assumée)
│   │   ├── PromoDirectVideo.tsx    # Orchestrateur (SCENES, SceneGate, audio, SFX, captions)
│   │   ├── Video.tsx               # Wrapper qui charge config/pages via staticFile
│   │   └── scenes/
│   │       ├── Hook.tsx
│   │       ├── Subscribe.tsx
│   │       ├── HowTo.tsx
│   │       ├── Platform1.tsx / Platform2.tsx / Platform.tsx  # Contenu métier
│   │       └── Final.tsx
│   └── voixNN/
│       ├── timing.ts           # export const LC##_DURATION = ###; export const LC##_FPS = 30;
│       └── Video.tsx           # Composition Remotion (PromoVideoNN + config/pages)
public/
├── levelcash/
│   └── voixNN_norm.wav         # Audio normalisé (tracké dans git)
├── sfx/
│   ├── bg_music.mp3            # Musique de fond (vol 0.075, fade 45s in/out)
│   ├── swoosh.mp3
│   ├── swoosh_transition.mp3
│   ├── pop.mp3
│   ├── mouse_click.mp3
│   └── riser-sweep-001.mp3
voixNN.mp3                      # Audio source (tracké dans git)
transcripts/
└── levelcash-voixNN.json       # Transcription AssemblyAI (words[{start,end,text}], audio_duration)
out/
└── voixNN.mp4                  # Masters finaux
scripts/                        # Toolkit de production (Python 3, sans dependance externe)
├── normalize_audio.py          # loudnorm 2 passes → public/levelcash/<slug>_norm.wav
├── transcribe.py               # AssemblyAI → transcripts/levelcash-<slug>.json
├── gen_pages.py                # pages de légendes → src/levelcash/data/<slug>.pages.json
└── render.py                   # dispatch GitHub Actions + attente + artifact + QA
```

---

## 3. Pipeline détaillé

### 3.1. Normalisation audio (loudnorm 2 passes)

```bash
# Pass 1 : mesurer
ffmpeg -y -hide_banner -i voixNN.mp3 \
  -af "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json" \
  -ar 48000 -ac 1 /tmp/vNN_pass1.wav 2>&1 | grep -A 8 '"input_i"'

# Extraire measured_I, measured_TP, measured_LRA, measured_thresh
# Pass 2 : normaliser linéaire
ffmpeg -y -v error -i voixNN.mp3 \
  -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=...:measured_TP=...:measured_LRA=...:measured_thresh=...:offset=0:linear=true:print_format=summary" \
  -ar 48000 -ac 1 -c:a pcm_s16le public/levelcash/voixNN_norm.wav

# Vérification
ffmpeg -hide_banner -i public/levelcash/voixNN_norm.wav -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "Input Integrated|Input True Peak"
# Cible : ~-16.1 à -16.9 LUFS, -1.5 dBTP (sortie finale ~-4.1 dBTP après encodage)
```

Raccourci : `python scripts/normalize_audio.py voixNN` (2 passes automatiques, vérification, durée et nombre de frames suggérés).

### 3.2. Transcription AssemblyAI

```python
# Upload fichier → POST /v2/upload
# Transcription → POST /v2/transcript {audio_url, language_code:"fr"}
# Poll toutes les 5s jusqu'à "completed"
# Sauvegarder → transcripts/levelcash-voixNN.json
# Champs utiles : words[{start,end,text}], audio_duration
```

Raccourci : `python scripts/transcribe.py voixNN` (upload, création, polling, sauvegarde).

### 3.3. Génération pages captions

```python
# Règles de regroupement :
# - ≥12 mots
# - Ponctuation finale (./?!): ≥5 mots
# - Virgule: ≥10 mots
# - Gap ≥550ms: ≥4 mots
# - Durée ≥3200ms: ≥6 mots
# Sortie : src/levelcash/data/voixNN.pages.json
# Format : {index, start, end, nextStart, words:[{text,start,end}]}
# Correction : si dernière page = 1 mot → déplacer vers page précédente
```

Implémentation de référence (validée sur voix13, 16→24) : `python scripts/gen_pages.py voixNN --write`.

### 3.4. Création scènes (promoNN/)

- Copier `promo14/` → `promoNN/` (template fonctionnel)
- Adapter textes dans chaque scène :
  - `Hook.tsx` : accroche + compteur 2000/5000
  - `Subscribe.tsx` : "BUSINESS" / "& INVESTISSEMENT" / "tous les jours..."
  - `HowTo.tsx` : "GOOGLE" / "TAPE LEVELCASH" / "CLIC PREMIER LIEN"
  - `Platform1.tsx` / `Platform2.tsx` / `Platform.tsx` : contenu métier (affiliation, machines, WhatsApp, accessible...)
  - `Final.tsx` : CTA commentaire + card "LevelCash sur Google"
- **Exports** : `SceneHook`, `SceneSubscribe`, `SceneHowTo`, `ScenePlatform1/2/Platform`, `SceneFinal`
- **Imports** : `LC, LC_FONT` depuis `../../theme`, composants Motion, Icons, Ui

### 3.5. Orchestrateur (PromoDirectVideo.tsx)

```tsx
const SCENES = {
  hook:       { from: 0,     to: X.XX },
  subscribe:  { from: X.XX,  to: Y.YY },
  platform1:  { from: Y.YY,  to: Z.ZZ },  // ou platform / platform1+2
  platform2:  { from: Z.ZZ,  to: W.WW },  // si 2 plateformes
  howto:      { from: W.WW,  to: V.VV },
  final:      { from: V.VV,  to: TOTAL_SECONDS },
};

const SceneGate = ({fromFrame, toFrame, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({ frame: frame - fromFrame, fps, config:{damping:26,stiffness:150,mass:0.7}, durationInFrames: 16 });
  return <AbsoluteFill style={{opacity: enter, transform: `scale(${1.018 - 0.018 * enter})`}}>{children}</AbsoluteFill>;
};

// Dans le composant principal :
<SceneGate fromFrame={Math.round(bounds.from * fps)} toFrame={Math.round(bounds.to * fps)}>
  {scene}
</SceneGate>
```

### 3.6. Config promo (voixNN.promo.json)

```json
{
  "slug": "voixNN",
  "audio": "levelcash/voixNN_norm.wav",
  "duration": FRAMES_TOTAL,
  "fps": 30,
  "sfx": [
    {"at": 0.15, "src": "sfx/swoosh.mp3", "volume": 0.14},
    {"at": SCENE_BOUNDARY, "src": "sfx/swoosh_transition.mp3", "volume": 0.16},
    {"at": KEY_REVEAL, "src": "sfx/pop.mp3", "volume": 0.12},
    {"at": HOWTO_CLICK, "src": "sfx/mouse_click.mp3", "volume": 0.12},
    {"at": FINAL_RISER, "src": "sfx/riser-sweep-001.mp3", "volume": 0.09}
  ]
}
```
- `bg_music.mp3` géré dans PromoDirectVideo (fade in 0-45, vol 0.075, fade out duration-90 à duration)

### 3.7. Timing & Composition

```ts
// src/levelcash/voixNN/timing.ts
export const LC##_DURATION = FRAMES_TOTAL;  // round(audio_duration * 30)
export const LC##_FPS = 30;
```

```tsx
// src/levelcash/voixNN/Video.tsx
import { PromoVideoNN } from "../promoNN/Video";
import config from "../data/voixNN.promo.json";
import pages from "../data/voixNN.pages.json";

export const LevelCashVoixNNVideo: React.FC = () => (
  <PromoVideoNN config={config} pages={pages} />
);
```

### 3.8. Enregistrement dans Root.tsx

```tsx
import { LevelCashVoixNNVideo } from "./levelcash/voixNN/Video";
import { LC##_DURATION, LC##_FPS } from "./levelcash/voixNN/timing";

// Dans les compositions :
<Composition
  id="LevelCashVoixNN"
  component={LevelCashVoixNNVideo}
  durationInFrames={LC##_DURATION}
  fps={LC##_FPS}
  width={1080}
  height={1920}
/>
```

---

## 4. Rendu GitHub Actions

### 4.1. Dispatch workflow

```python
import json, urllib.request

data = json.dumps({
  "ref": "main",
  "inputs": {
    "composition": "LevelCashVoixNN",
    "output_name": "voixNN",
    "scale": "1",
    "crf": "18",
    "concurrency": "4",
    "frames": ""
  }
}).encode()

req = urllib.request.Request(
  "https://api.github.com/repos/KingJr7/videos_makers_actions/actions/workflows/443913704/dispatches",
  data=data, method="POST"
)
req.add_header("Authorization", f"Bearer {GITHUB_PAT}")
req.add_header("Accept", "application/vnd.github+json")
req.add_header("Content-Type", "application/json")
urllib.request.urlopen(req, timeout=30)
```

### 4.2. Attendre completion + télécharger artifact

```python
# 1. Poll runs jusqu'à status=completed
# 2. GET /repos/.../actions/runs/{run_id}/artifacts → trouver "rendered-XX"
# 3. GET /repos/.../actions/artifacts/{artifact_id}/zip avec User-Agent
#    → récupérer header Location (URL signée Azure)
# 4. curl -fL --retry 3 -o out/voixNN.zip "{Location}"  # SANS auth header
# 5. unzip → out/voixNN.mp4
```

### 4.3. Vérification finale

```bash
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration,codec_name -of csv=p=0 out/voixNN.mp4
ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate,channels -of csv=p=0 out/voixNN.mp4
ffmpeg -hide_banner -i out/voixNN.mp4 -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "Input Integrated|Input True Peak"
# Cibles : 1080×1920, 30fps, durée ≈ audio_duration, -16.1 à -16.9 LUFS, -4.1 dBTP
```

Raccourci intégral : `python scripts/render.py LevelCashVoixNN --name voixNN` (dispatch, attente, téléchargement dans `out/`, QA ffprobe + loudnorm). Options : `--frames 0-2105`, `--scale`, `--crf`, `--concurrency`, `--run-id`.

---

## 5. Checklist nouvelle vidéo

- [ ] `voixNN.mp3` placé à la racine
- [ ] Normalisation audio → `public/levelcash/voixNN_norm.wav` (commit)
- [ ] Transcription AssemblyAI → `transcripts/levelcash-voixNN.json`
- [ ] Génération pages → `src/levelcash/data/voixNN.pages.json`
- [ ] Dossier `src/levelcash/promoNN/` créé (copie promo14 + adaptation textes)
- [ ] Config `src/levelcash/data/voixNN.promo.json` (durée en frames, cues SFX)
- [ ] Timing `src/levelcash/voixNN/timing.ts` (frames = round(audio_sec * 30))
- [ ] Composition `src/levelcash/voixNN/Video.tsx`
- [ ] Enregistrement dans `src/Root.tsx`
- [ ] Commit + push (inclure `voixNN.mp3`, `voixNN_norm.wav`, transcript, pages, promo, timing, video, Root)
- [ ] Dispatch workflow → attendre → télécharger artifact
- [ ] Vérification `ffprobe` + `loudnorm` sur `out/voixNN.mp4`
- [ ] Nettoyage fichiers temporaires

---

## 6. Points d'attention / Erreurs fréquentes

| Problème | Cause | Solution |
|----------|-------|----------|
| `Minified React #130` | Import `LcMask`/`LcReveal` en minuscule | Utiliser `LCMask`, `LCReveal`, `LCCounter`, `LCFade` (majuscule) |
| Export mismatch | `SceneInvest` vs `ScenePlatform1` | Vérifier que l'export correspond à l'import dans PromoDirectVideo |
| Import `LcBg` wrong | `./scenes/LcBg` | Doit être `../components/LcBg` |
| Import Video wrong | `PromoVideoNN` | Doit être `PromoDirectVideoNN` (nom exact de l'export) |
| Durée frames incorrecte | Arrondi mal fait | `round(audio_duration * 30)` |
| Scene boundary > duration | Scenes vont plus loin que duration | OK si clampé par composition, mais aligner si possible |
| Rendu local timeout 33s | Environnement sans GPU / ressources limitées | Normal, tester sur GitHub Actions |
| Artifact download 403 | User-Agent manquant | Ajouter `User-Agent: Mozilla/5.0` sur requête API GitHub |
| Logs 401 | PAT envoyé à Azure | Récupérer Location header SANS le suivre, puis `curl` SANS auth |

---

## 7. Commandes utiles

```bash
# Normalisation rapide (copier-coller en changeant NN)
ffmpeg -y -hide_banner -i voixNN.mp3 -af "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json" -ar 48000 -ac 1 /tmp/vNN_pass1.wav 2>&1 | grep -A 8 '"input_i"'
# → noter measured_* puis :
ffmpeg -y -v error -i voixNN.mp3 -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=...:measured_TP=...:measured_LRA=...:measured_thresh=...:offset=0:linear=true:print_format=summary" -ar 48000 -ac 1 -c:a pcm_s16le public/levelcash/voixNN_norm.wav

# Vérification audio final
ffmpeg -hide_banner -i out/voixNN.mp4 -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "Input Integrated|Input True Peak"

# Test local 1 frame (si besoin)
npx remotion render src/index.ts LevelCashVoixNN out/test-NN --frames=0 --sequence

# Nettoyage
rm -rf out/test-* /tmp/qa_*.png out/*.zip
```

---

## 8. Historique versions

| Vidéo | Durée | Frames | Scènes | Spécificité |
|-------|-------|--------|--------|-------------|
| voix3-12 | ~48-52s | ~1440-1560 | 6-7 | Missions/Withdraw/Referral |
| voix13 | 50.4s | 1511 | 6 | Promo directe, WhatsApp emphasis |
| voix14 | 38.4s | 1153 | 6 | Investissement, SceneGate motion, 17 SFX |
| voix15 | 33.2s | 997 | 6 | Business secret, affiliation + machines |
| voix16 | 35.6s | 1069 | 5 | Myth busting, WhatsApp + accessible |
| voix17 | 29.7s | 892 | 5 | 5000/jour, WhatsApp + zéro expérience |
| voix18 | 32.2s | 966 | 5 | Affiliation, carte preuve 600 000 F |
| voix19 | 29.6s | 889 | 5 | 2000 → 5000/jour, affiliation |
| voix20 | 62.2s | 1866 | 7 | 3 business ridicules + affiliation LevelCash |
| voix21 | 38.7s | 1161 | 6 | Business mystérieux, affiliation + WhatsApp |
| voix22 | 32.4s | 973 | 5 | 2000 → 5000/jour, lancement 2027 |
| voix23 | 28.1s | 843 | 4 | 100k générés sans boutique ni produit |
| voix24 | 42.8s | 1285 | 7 | Investir 2000, machines/bourse, réseau WhatsApp |
| voix25 | 42.5s | 1276 | 7 | Téléphone qui ne rapporte rien, affiliation + WhatsApp, 2000 → 5000/jour |
| voix26 | 87.3s | 2620 | 11 | 3 business ennuyeux : montage vidéo + location de chaises (veillées/cérémonies) + LevelCash |
| voix27 | 59.1s | 1773 | 11 | Partie 2 (2 business) : mini encadreur IA (cours généré, exemples réutilisés) + LevelCash |
| voix28 | 46.8s | 1403 | 8 | 100% LevelCash : 3 étapes (2000 FCFA → Google/LevelCash → sondages+missions+WhatsApp affiliation), Mobile Money |
| voix29 | 43.2s | 1296 | 7 | 2000 francs dépensés en scroll → LevelCash, sondages/missions, affiliation WhatsApp, Mobile Money |
| voix30 | 54.4s | 1632 | 9 | Partie 3 des business ennuyeux : location de baffles + LevelCash |
| voix31 | 44.4s | 1332 | 7 | Capital de lancement surestimé → 2000 FCFA, LevelCash sans local ni stock |
| voix32 | 45.7s | 1370 | 8 | Les 2 façons de gagner sur LevelCash : missions et affiliation WhatsApp |
| voix33 | 43.3s | 1298 | 8 | Étudiants : missions, affiliation WhatsApp et retraits Mobile Money |
| voix34 | 48.8s | 1464 | 9 | Location de parasols aux vendeurs + LevelCash |
| voix35 | 41.7s | 1250 | 7 | 3 freins aux revenus du téléphone → capital, WhatsApp et LevelCash |
| voix45 | 59.0s | 1769 | 11 | Partie 4 des business ennuyeux : location de thermos & balances + LevelCash |
| voix46 | 55.8s | 1675 | 11 | Partie 4 : location de machines à coudre & défroissage vapeur + LevelCash |
| voix47 | 56.5s | 1694 | 11 | Partie 4 : glaçons & batteries externes + LevelCash |
| voix48 | 64.6s | 1937 | 11 | Partie 4 : location de friteuses/réchauds & barbe à papa + LevelCash |
| voix49 | 61.2s | 1836 | 11 | Partie 4 : lavage de tapis/matelas & motos à domicile + LevelCash |
| voix50 | 63.7s | 1910 | 11 | Partie 4 : collecte de bouteilles vides & location de ventilateurs rechargeables + LevelCash |
| voix51 | 64.6s | 1937 | 11 | Partie 4 : salle de jeux vidéo & location de perceuses et petits outils + LevelCash |
| voix52 | 76.2s | 2287 | 11 | Partie 4 : location de vidéoprojecteurs et d'écrans & location de nappes, rideaux et bâches décoratives + LevelCash |
| voix53 | 78.3s | 2350 | 11 | Partie 4 : location de comptes de streaming & location de sono, baffles et consoles de jeux + LevelCash |
| voix54 | 94.7s | 2842 | 11 | Partie 4 : valideur de panier & vente de stockage Apple + LevelCash |

**Correctifs 2026-12-22** : `voix14` (audio `voix14_norm.wav` re-normalisé depuis `voix14.mp3`, `LC14_DURATION` 1511 → 1153) et `voix15` (`voix15.pages.json` régénéré depuis son transcript). Toolkit `scripts/` ajouté.

---

*Document généré le 2026-12-14, mis à jour le 2026-12-28. À mettre à jour à chaque évolution du pipeline.*
