#!/usr/bin/env python3
"""Genere src/levelcash/data/<slug>.pages.json depuis transcripts/levelcash-<slug>.json.

Usage:
  python scripts/gen_pages.py voix25
  python scripts/gen_pages.py voix25 --write
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

RULES = {
    "max_words": 12,
    "sentence_min": 5,
    "comma_min": 10,
    "gap_ms": 550,
    "gap_min": 4,
    "dur_ms": 3200,
    "dur_min": 6,
}

SENTENCE_END = re.compile(r"[.!?\u2026]$")
CLAUSE_END = re.compile(r"[,;:]$")


def build_pages(words, rules=RULES):
    pages, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        n = len(cur)
        text = w["text"].strip()
        nxt_gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else None
        dur = w["end"] - cur[0]["start"]
        close = (
            n >= rules["max_words"]
            or (SENTENCE_END.search(text) and n >= rules["sentence_min"])
            or (CLAUSE_END.search(text) and n >= rules["comma_min"])
            or (nxt_gap is not None and nxt_gap >= rules["gap_ms"] and n >= rules["gap_min"])
            or (dur >= rules["dur_ms"] and n >= rules["dur_min"])
        )
        if close and i + 1 < len(words):
            pages.append(cur)
            cur = []
    if cur:
        pages.append(cur)
    if len(pages) >= 2 and len(pages[-1]) == 1:
        pages[-2].extend(pages[-1])
        pages.pop()
    out = []
    for idx, pg in enumerate(pages):
        nxt = pages[idx + 1][0]["start"] if idx + 1 < len(pages) else pg[-1]["end"]
        out.append(
            {
                "index": idx,
                "start": pg[0]["start"],
                "end": pg[-1]["end"],
                "nextStart": nxt,
                "words": [
                    {
                        "text": w["text"],
                        "start": w["start"],
                        "end": w["end"],
                        "confidence": w.get("confidence"),
                        "speaker": w.get("speaker"),
                    }
                    for w in pg
                ],
            }
        )
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug", help="ex: voix25")
    ap.add_argument("--write", action="store_true", help="ecrit le fichier pages.json")
    args = ap.parse_args()

    transcript = ROOT / "transcripts" / f"levelcash-{args.slug}.json"
    if not transcript.exists():
        sys.exit(f"Transcript introuvable: {transcript}")
    words = json.loads(transcript.read_text(encoding="utf-8"))["words"]
    pages = build_pages(words)

    for pg in pages:
        print(
            "  #%02d %6d-%6d n=%2d : %s"
            % (pg["index"], pg["start"], pg["end"], len(pg["words"]), " ".join(w["text"] for w in pg["words"]))
        )
    print(f"{args.slug}: {len(pages)} pages, {len(words)} mots, fin={pages[-1]['end']} ms")

    if args.write:
        out = ROOT / "src" / "levelcash" / "data" / f"{args.slug}.pages.json"
        with out.open("w", encoding="utf-8", newline="\n") as f:
            json.dump(pages, f, ensure_ascii=False, indent=2)
        print(f"ecrit: {out}")


if __name__ == "__main__":
    main()
