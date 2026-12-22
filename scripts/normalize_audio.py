#!/usr/bin/env python3
"""Normalise une voix off (loudnorm 2 passes) vers public/levelcash/<slug>_norm.wav.

Cibles: I=-16 LUFS, TP=-1.5 dBTP, LRA=11, 48 kHz mono PCM s16le.

Usage:
  python scripts/normalize_audio.py voix25
"""
import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET = "loudnorm=I=-16:TP=-1.5:LRA=11"


def run(cmd, capture=False):
    return subprocess.run(cmd, capture_output=capture, text=True, encoding="utf-8", errors="replace")


def measure_summary(wav: Path):
    p = run(["ffmpeg", "-hide_banner", "-i", str(wav), "-af", "loudnorm=print_format=summary", "-f", "null", "-"], capture=True)
    text = (p.stderr or "") + (p.stdout or "")
    out = {}
    for key in ("Input Integrated", "Input True Peak", "Input LRA"):
        m = re.search(re.escape(key) + r":\s+(-?[\d.]+)", text)
        if m:
            out[key] = float(m.group(1))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug", help="ex: voix25 (lit <slug>.mp3 a la racine)")
    ap.add_argument("--input", default=None)
    args = ap.parse_args()

    src = Path(args.input) if args.input else ROOT / f"{args.slug}.mp3"
    if not src.exists():
        sys.exit(f"Source introuvable: {src}")
    dst = ROOT / "public" / "levelcash" / f"{args.slug}_norm.wav"
    dst.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as td:
        tmp1 = Path(td) / "pass1.wav"
        p1 = run(["ffmpeg", "-y", "-hide_banner", "-i", str(src), "-af", f"{TARGET}:print_format=json", "-ar", "48000", "-ac", "1", str(tmp1)], capture=True)
        block = re.search(r'\{[^{}]*"input_i"[^{}]*\}', p1.stderr or "", re.S)
        if not block:
            sys.exit("Impossible de lire les mesures loudnorm de la passe 1:\n" + (p1.stderr or "")[-1500:])
        m = json.loads(block.group(0))
        filt = (
            f"{TARGET}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
            f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true:print_format=summary"
        )
        p2 = run(["ffmpeg", "-y", "-v", "error", "-i", str(src), "-af", filt, "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(dst)])
        if p2.returncode != 0:
            sys.exit(f"Echec passe 2 (ffmpeg {p2.returncode})")
        p1.join() if hasattr(p1, "join") else None

    pr = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(dst)], capture=True)
    dur = float((pr.stdout or "0").strip() or 0)
    summary = measure_summary(dst)
    print(f"source   : {src.name}")
    print(f"sortie   : {dst.relative_to(ROOT)}")
    print(f"duree    : {dur:.3f} s -> frames={round(dur * 30)} (a reporter dans timing.ts)")
    print(
        "mesures  : %s LUFS | %s dBTP | LRA %s"
        % (summary.get("Input Integrated"), summary.get("Input True Peak"), summary.get("Input LRA"))
    )
    ok_i = summary.get("Input Integrated") is not None and -17.2 <= summary["Input Integrated"] <= -15.8
    ok_tp = summary.get("Input True Peak") is not None and summary["Input True Peak"] <= -1.0
    if not (ok_i and ok_tp):
        print("ATTENTION: niveaux hors cible (-16.1 a -16.9 LUFS, -1.5 dBTP vise)")
        sys.exit(2)


if __name__ == "__main__":
    main()
