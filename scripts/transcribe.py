#!/usr/bin/env python3
"""Transcrit <slug>.mp3 avec AssemblyAI et sauvegarde transcripts/levelcash-<slug>.json.

Usage:
  python scripts/transcribe.py voix25
"""
import argparse
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://api.assemblyai.com/v2"


def read_env_key(name, env_name):
    import os

    if os.environ.get(env_name):
        return os.environ[env_name].strip()
    env_file = ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8", errors="replace").splitlines():
            if line.startswith(name + "="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    sys.exit(f"Cle {name} introuvable (.env ou {env_name})")


def api(method, url, key, data=None, content_type="application/json", raw=False):
    headers = {"authorization": key}
    if not raw:
        headers["content-type"] = content_type
    req = urllib.request.Request(url, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            body = r.read()
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:500]
        sys.exit(f"AssemblyAI HTTP {e.code} sur {url}: {detail}")
    return json.loads(body.decode("utf-8"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug", help="ex: voix25 (lit <slug>.mp3 a la racine)")
    ap.add_argument("--lang", default="fr")
    ap.add_argument("--poll", type=int, default=5)
    args = ap.parse_args()

    key = read_env_key("assembly_ai_apikey", "ASSEMBLYAI_API_KEY")
    src = ROOT / f"{args.slug}.mp3"
    if not src.exists():
        sys.exit(f"Source introuvable: {src}")

    print(f"upload {src.name} ({src.stat().st_size / 1024:.0f} KB)...")
    up = api("POST", BASE + "/upload", key, data=src.read_bytes(), content_type="application/octet-stream", raw=True)
    audio_url = up["upload_url"]

    created = api(
        "POST",
        BASE + "/transcript",
        key,
        data=json.dumps({"audio_url": audio_url, "language_code": args.lang}).encode("utf-8"),
    )
    tid = created["id"]
    print(f"transcription {tid} en cours...")

    while True:
        time.sleep(args.poll)
        t = api("GET", f"{BASE}/transcript/{tid}", key)
        status = t.get("status")
        if status == "completed":
            break
        if status == "error":
            sys.exit("Transcription en erreur: " + str(t.get("error")))
        print(f"  status={status}")

    out = ROOT / "transcripts" / f"levelcash-{args.slug}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(t, ensure_ascii=False, indent=2), encoding="utf-8")
    words = t.get("words") or []
    last_end = words[-1]["end"] if words else 0
    print(f"ecrit: {out.relative_to(ROOT)} | mots={len(words)} | audio_duration={t.get('audio_duration')} | dernier_mot_fin={last_end} ms")


if __name__ == "__main__":
    main()
