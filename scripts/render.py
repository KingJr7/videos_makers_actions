#!/usr/bin/env python3
"""Lance le rendu GitHub Actions, attend la fin et telecharge le MP4 dans out/.

Usage:
  python scripts/render.py LevelCashVoix25 --name voix25
  python scripts/render.py LevelCashVoix25 --name voix25 --run-id 51163927619

Le PAT est lu depuis .env (github_pat) ou la variable GITHUB_PAT.
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "KingJr7/videos_makers_actions"
WORKFLOW_ID = "443913704"
API = "https://api.github.com/repos/" + REPO


def read_pat():
    if os.environ.get("GITHUB_PAT"):
        return os.environ["GITHUB_PAT"].strip()
    env_file = ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8", errors="replace").splitlines():
            if line.startswith("github_pat="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    sys.exit("github_pat introuvable (.env ou GITHUB_PAT)")


def gh(method, url, pat, data=None, accept="application/vnd.github+json", redirect=True):
    headers = {"Authorization": f"Bearer {pat}", "Accept": accept, "User-Agent": "opencode"}
    if data is not None:
        data = json.dumps(data).encode("utf-8")
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, method=method, headers=headers)

    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None

    opener = urllib.request.build_opener() if redirect else urllib.request.build_opener(NoRedirect)
    return opener.open(req, timeout=120)


def last_run_id(pat):
    with gh("GET", f"{API}/actions/workflows/{WORKFLOW_ID}/runs?per_page=1", pat) as r:
        runs = json.loads(r.read()).get("workflow_runs", [])
    return runs[0]["id"] if runs else 0


def dispatch(pat, inputs, wait_new=60):
    before = last_run_id(pat)
    payload = {"ref": "main", "inputs": inputs}
    with gh("POST", f"{API}/actions/workflows/{WORKFLOW_ID}/dispatches", pat, data=payload) as r:
        r.read()
    deadline = time.time() + wait_new
    while time.time() < deadline:
        time.sleep(2)
        rid = last_run_id(pat)
        if rid > before:
            return rid
    sys.exit("Le run n'apparait pas apres le dispatch")


def wait_run(pat, run_id, timeout_min):
    deadline = time.time() + timeout_min * 60
    while time.time() < deadline:
        with gh("GET", f"{API}/actions/runs/{run_id}", pat) as r:
            run = json.loads(r.read())
        print(f"  status={run['status']} conclusion={run['conclusion']}")
        if run["status"] == "completed":
            return run
        time.sleep(8)
    sys.exit(f"Timeout apres {timeout_min} min (run {run_id})")


def download_artifact(pat, run_id, out_path: Path):
    with gh("GET", f"{API}/actions/runs/{run_id}/artifacts", pat) as r:
        artifacts = json.loads(r.read()).get("artifacts", [])
    arts = [a for a in artifacts if a["name"].startswith("rendered-")]
    if not arts:
        sys.exit(f"Aucun artifact rendered-* pour le run {run_id}")
    art = arts[0]
    print(f"artifact: {art['name']} ({art['size_in_bytes'] / 1024:.0f} KB, id={art['id']})")
    try:
        resp = gh("GET", f"{API}/actions/artifacts/{art['id']}/zip", pat, redirect=False)
        loc = resp.headers.get("Location")
        if not loc:
            sys.exit("Redirection artifact absente")
    except urllib.error.HTTPError as e:
        if e.code in (301, 302, 303, 307, 308):
            loc = e.headers.get("Location")
            if not loc:
                sys.exit("Redirection artifact absente")
        else:
            raise
    req = urllib.request.Request(loc, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=300) as r:
        zbytes = r.read()
    with zipfile.ZipFile(io.BytesIO(zbytes)) as z:
        names = [n for n in z.namelist() if n.lower().endswith(".mp4")]
        if not names:
            sys.exit("Aucun MP4 dans l'artifact")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with z.open(names[0]) as src, open(out_path, "wb") as dst:
            dst.write(src.read())
        print(f"extrait: {names[0]} -> {out_path}")


def qa(path: Path):
    print("--- QA ---")
    try:
        p = subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=codec_name,width,height,r_frame_rate,duration", "-of", "csv=p=0", str(path)],
            capture_output=True, text=True,
        )
        print("video :", (p.stdout or "").strip())
        p = subprocess.run(
            ["ffmpeg", "-hide_banner", "-i", str(path), "-af", "loudnorm=print_format=summary", "-f", "null", "-"],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        for key in ("Input Integrated", "Input True Peak", "Input LRA"):
            m = re.search(re.escape(key) + r":\s+(-?[\d.]+)", p.stderr or "")
            if m:
                print(f"{key}: {m.group(1)}")
    except FileNotFoundError:
        print("ffprobe/ffmpeg absent: QA sautee")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("composition", help="ID Remotion, ex: LevelCashVoix25")
    ap.add_argument("--name", default="", help="nom de sortie sans .mp4 (defaut: composition)")
    ap.add_argument("--scale", default="1")
    ap.add_argument("--crf", default="18")
    ap.add_argument("--concurrency", default="4")
    ap.add_argument("--frames", default="")
    ap.add_argument("--run-id", type=int, default=0, help="suivre un run deja lance")
    ap.add_argument("--timeout", type=int, default=45, help="minutes max d'attente")
    args = ap.parse_args()

    pat = read_pat()
    out_name = args.name or args.composition
    if args.run_id:
        run_id = args.run_id
    else:
        inputs = {
            "composition": args.composition,
            "output_name": out_name,
            "scale": args.scale,
            "crf": args.crf,
            "concurrency": args.concurrency,
            "frames": args.frames,
        }
        run_id = dispatch(pat, inputs)
        print(f"run lance: {run_id} ({args.composition})")

    run = wait_run(pat, run_id, args.timeout)
    if run["conclusion"] != "success":
        sys.exit(f"Rendu echoue: run {run_id} conclusion={run['conclusion']}")
    out_path = ROOT / "out" / f"{out_name}.mp4"
    download_artifact(pat, run_id, out_path)
    qa(out_path)


if __name__ == "__main__":
    main()
