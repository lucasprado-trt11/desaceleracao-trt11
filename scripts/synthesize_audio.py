"""Gera as narrações MP3 com o Kokoro (modelo neural de código aberto, roda offline).

Pré-requisitos (feitos uma vez, ver README): venv em scripts/.tts com `kokoro-onnx` e `soundfile`,
e os arquivos kokoro-v1.0.onnx e voices-v1.0.bin em scripts/.tts/models.
Uso: scripts/.tts/Scripts/python.exe scripts/synthesize_audio.py [--force] [--voice pf_dora] [--speed 0.88]
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
TTS = ROOT / "scripts" / ".tts"
MANIFEST = ROOT / "scripts" / ".audio" / "manifest.json"
OUT = ROOT / "public" / "audio"
SR = 24000

ap = argparse.ArgumentParser()
ap.add_argument("--force", action="store_true")
ap.add_argument("--voice", default="pf_dora")
ap.add_argument("--speed", type=float, default=0.88)  # um pouco mais lento: voz calma
ap.add_argument("--only", default="")
args = ap.parse_args()

kokoro = Kokoro(str(TTS / "models" / "kokoro-v1.0.onnx"), str(TTS / "models" / "voices-v1.0.bin"))


def speak(text: str) -> np.ndarray:
    """Fala o texto frase a frase, com respiros curtos entre elas."""
    parts = [s.strip() for s in re.split(r"(?<=[.!?:])\s+", text.strip()) if s.strip()]
    chunks = []
    for i, s in enumerate(parts):
        audio, sr = kokoro.create(s, voice=args.voice, speed=args.speed, lang="pt-br")
        assert sr == SR
        chunks.append(audio)
        if i < len(parts) - 1:
            chunks.append(silence(0.35))
    return np.concatenate(chunks) if chunks else silence(0)


def silence(sec: float) -> np.ndarray:
    return np.zeros(int(max(sec, 0) * SR), dtype=np.float32)


def dur(a: np.ndarray) -> float:
    return len(a) / SR


def build(item: dict) -> np.ndarray:
    kind = item["kind"]
    if kind == "text":
        return speak(item["text"])

    intro, outro = speak(item["intro"]), speak(item["outro"])
    if kind == "breath":
        # cada fase dura exatamente "s" segundos: a palavra + o silêncio que completa
        words = {w: speak(w + ".") for w, _ in item["phases"]}
        cycle = sum(s for _, s in item["phases"])
        fixed = dur(intro) + 2.5 + 1.0 + dur(outro)
        cycles = max(1, round((item["total"] - fixed) / cycle))
        out = [intro, silence(2.5)]
        for _ in range(cycles):
            for w, s in item["phases"]:
                a = words[w]
                out += [a, silence(max(0.4, s - dur(a)))]
        out += [silence(1.0), outro]
        return np.concatenate(out)

    # steps: distribui o tempo restante igualmente entre os passos
    steps = [speak(s) for s in item["steps"]]
    speech = dur(intro) + sum(dur(s) for s in steps) + dur(outro)
    gap = max(3.0, (item["total"] - speech - 2.5) / len(steps))
    out = [intro, silence(2.5)]
    for s in steps:
        out += [s, silence(gap)]
    out += [outro]
    return np.concatenate(out)


def finish(a: np.ndarray) -> np.ndarray:
    """Normaliza o volume (suave, sem picos) e aplica entrada/saída graduais."""
    peak = float(np.max(np.abs(a))) or 1.0
    a = a * (0.8 / peak)
    n = int(0.25 * SR)
    a[:n] *= np.linspace(0, 1, n, dtype=np.float32)
    a[-n:] *= np.linspace(1, 0, n, dtype=np.float32)
    return a


ffmpeg = subprocess.check_output(["node", "-e", "console.log(require('ffmpeg-static'))"], cwd=ROOT, text=True).strip()
OUT.mkdir(parents=True, exist_ok=True)
tmp = ROOT / "scripts" / ".audio" / "wav"
tmp.mkdir(parents=True, exist_ok=True)

for item in json.loads(MANIFEST.read_text(encoding="utf-8")):
    name = item["file"]
    if args.only and args.only not in name:
        continue
    mp3 = OUT / f"{name}.mp3"
    if mp3.exists() and not args.force:
        print(f"ok   {name}")
        continue
    audio = finish(build(item))
    wav = tmp / f"{name}.wav"
    sf.write(wav, audio, SR)
    subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "48k", str(mp3)], check=True)
    wav.unlink()
    print(f"gera {name}  {len(audio) / SR:6.1f}s  {mp3.stat().st_size / 1e6:.1f} MB", flush=True)
sys.exit(0)
