"""Gera as narrações MP3: voz neural (Edge, pt-BR) + trilha ambiente original sintetizada aqui.

- A voz vem do serviço neural da Microsoft (pacote `edge-tts`): só os textos dos roteiros são enviados,
  uma vez; cada fala fica em cache em scripts/.audio/cache.
- A música é gerada do zero (acordes suaves, sinos esparsos e reverberação): não há amostra de terceiros,
  logo não há direitos autorais envolvidos.
- A música abaixa levemente quando a voz fala e tem entrada e saída graduais.

Uso (venv em scripts/.tts com edge-tts, numpy e soundfile):
    scripts/.tts/Scripts/python.exe scripts/synthesize_audio.py [--force] [--only nome] [--voice pt-BR-FranciscaNeural]
"""
import argparse
import asyncio
import hashlib
import json
import re
import subprocess
from pathlib import Path

import edge_tts
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "scripts" / ".audio" / "manifest.json"
CACHE = ROOT / "scripts" / ".audio" / "cache"
OUT = ROOT / "public" / "audio"
SR = 24000
LEAD, TAIL = 2.0, 3.0  # segundos só de música no começo e no fim (contam na duração total)

ap = argparse.ArgumentParser()
ap.add_argument("--force", action="store_true")
ap.add_argument("--only", default="")
ap.add_argument("--voice", default="pt-BR-FranciscaNeural")
ap.add_argument("--rate", default="-10%")
ap.add_argument("--music", type=float, default=0.035, help="nível RMS da música (voz ~0.12)")
args = ap.parse_args()

FFMPEG = subprocess.check_output(["node", "-e", "console.log(require('ffmpeg-static'))"], cwd=ROOT, text=True).strip()
CACHE.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------- voz
async def _fetch(text: str) -> bytes:
    data = b""
    async for ch in edge_tts.Communicate(text, args.voice, rate=args.rate).stream():
        if ch["type"] == "audio":
            data += ch["data"]
    return data


def fetch(text: str) -> bytes:
    for attempt in range(4):
        try:
            data = asyncio.run(_fetch(text))
            if data:
                return data
        except Exception as e:  # rede instável: tenta de novo
            print("  tentativa", attempt + 1, "falhou:", e)
    raise RuntimeError(f"sem áudio para: {text!r}")


def decode(mp3: bytes) -> np.ndarray:
    p = subprocess.run([FFMPEG, "-loglevel", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"], input=mp3, capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32).copy()


def silence(sec: float) -> np.ndarray:
    return np.zeros(int(max(sec, 0) * SR), dtype=np.float32)


def dur(a: np.ndarray) -> float:
    return len(a) / SR


def utter(sentence: str) -> np.ndarray:
    key = hashlib.sha1(f"{args.voice}|{args.rate}|{sentence}".encode()).hexdigest()
    f = CACHE / f"{key}.mp3"
    if not f.exists():
        f.write_bytes(fetch(sentence))
    a = decode(f.read_bytes())
    # corta silêncio das pontas que o serviço adiciona
    idx = np.where(np.abs(a) > 0.01)[0]
    return a[idx[0] : idx[-1] + 1] if len(idx) else a


def speak(text: str) -> np.ndarray:
    parts = [s.strip() for s in re.split(r"(?<=[.!?:])\s+", text.strip()) if s.strip()]
    out = []
    for i, s in enumerate(parts):
        out.append(utter(s))
        if i < len(parts) - 1:
            out.append(silence(0.55))
    return np.concatenate(out)


def build_voice(item: dict) -> np.ndarray:
    kind = item["kind"]
    if kind == "text":
        return np.concatenate([silence(LEAD), speak(item["text"]), silence(TAIL)])
    intro, outro = speak(item["intro"]), speak(item["outro"])
    if kind == "breath":
        words = {w: utter(w + ".") for w, _ in item["phases"]}
        cycle = sum(s for _, s in item["phases"])
        fixed = LEAD + dur(intro) + 2.5 + 1.0 + dur(outro) + TAIL
        cycles = max(1, round((item["total"] - fixed) / cycle))
        out = [silence(LEAD), intro, silence(2.5)]
        for _ in range(cycles):
            for w, s in item["phases"]:
                a = words[w]
                out += [a, silence(max(0.4, s - dur(a)))]
        out += [silence(1.0), outro, silence(TAIL)]
        return np.concatenate(out)
    steps = [speak(s) for s in item["steps"]]
    speech = dur(intro) + sum(dur(s) for s in steps) + dur(outro)
    gap = max(3.0, (item["total"] - speech - 2.5 - LEAD - TAIL) / len(steps))
    out = [silence(LEAD), intro, silence(2.5)]
    for s in steps:
        out += [s, silence(gap)]
    out += [outro, silence(TAIL)]
    return np.concatenate(out)


# ---------------------------------------------------------------- música
def music_loop(seconds: int = 96) -> np.ndarray:
    """Trilha ambiente estéreo, sem emendas (circular). Tom de ré maior: acordes abertos e lentos."""
    rng = np.random.default_rng(11)
    n = seconds * SR
    t_all = np.arange(n) / SR
    mix = np.zeros(n, dtype=np.float64)

    def hz(name: str) -> float:
        notes = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}
        m = re.match(r"([A-G]#?)(\d)", name)
        semitone = notes[m.group(1)] + 12 * (int(m.group(2)) + 1) - 69
        return 440.0 * 2 ** (semitone / 12)

    prog = [
        ["D3", "A3", "E4", "F#4"], ["B2", "F#3", "C#4", "D4"], ["G2", "D3", "B3", "F#4"], ["A2", "E3", "B3", "C#4"],
        ["D3", "A3", "E4", "F#4"], ["F#2", "C#3", "A3", "E4"], ["G2", "D3", "A3", "B3"], ["A2", "E3", "B3", "D4"],
    ]
    seg = seconds / len(prog)  # 12 s por acorde
    ramp = 5.0  # entrada/saída longas: os acordes se fundem
    for i, chord in enumerate(prog):
        start = i * seg - ramp / 2
        length = seg + ramp
        m = int(length * SR)
        t = np.arange(m) / SR
        env = np.minimum(1, np.minimum(t, length - t) / ramp)
        env = np.sin(env * np.pi / 2) ** 2
        sig = np.zeros(m)
        for f in chord:
            f0 = hz(f)
            for d in (-0.002, 0.0, 0.002):
                ph = rng.uniform(0, 2 * np.pi)
                ff = f0 * (1 + d)
                sig += np.sin(2 * np.pi * ff * t + ph) + 0.22 * np.sin(2 * np.pi * 2 * ff * t + ph) + 0.06 * np.sin(2 * np.pi * 3 * ff * t + ph)
        sig *= env * (0.88 + 0.12 * np.sin(2 * np.pi * 0.06 * t + rng.uniform(0, 6)))
        idx = (np.arange(m) + int(start * SR)) % n
        np.add.at(mix, idx, sig)

    mix += 0.6 * np.sin(2 * np.pi * hz("D2") * t_all)  # base grave

    # sinos suaves e esparsos (pentatônica de ré), com decaimento longo
    scale = [hz(x) for x in ("D5", "E5", "F#5", "A5", "B5", "D6")]
    pos = 4.0
    while pos < seconds - 6:
        f = scale[rng.integers(len(scale))]
        m = int(5 * SR)
        t = np.arange(m) / SR
        bell = np.sin(2 * np.pi * f * t) * np.exp(-t / 1.6) * (1 - np.exp(-t / 0.02)) + 0.2 * np.sin(2 * np.pi * 2.01 * f * t) * np.exp(-t / 0.9)
        idx = (np.arange(m) + int(pos * SR)) % n
        np.add.at(mix, idx, 0.045 * bell)
        pos += rng.uniform(7.0, 12.0)

    # filtro suave (tira brilho) + reverberação estéreo circular
    spec = np.fft.rfft(mix)
    freqs = np.fft.rfftfreq(n, 1 / SR)
    spec *= 1 / (1 + (freqs / 2200.0) ** 4)
    out = []
    for ch in range(2):
        ir_len = int(3.2 * SR)
        tt = np.arange(ir_len) / SR
        ir = rng.standard_normal(ir_len) * np.exp(-tt / 1.1)
        ir[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
        ir /= np.sqrt(np.sum(ir**2))
        wet = np.fft.irfft(spec * np.fft.rfft(ir, n), n)
        dry = np.fft.irfft(spec, n)
        out.append(0.45 * dry + 0.9 * wet)
    stereo = np.stack(out, axis=1)
    stereo -= stereo.mean(axis=0)
    stereo /= np.sqrt(np.mean(stereo**2))
    return stereo.astype(np.float32)


def music_for(n: int, loop: np.ndarray) -> np.ndarray:
    reps = int(np.ceil(n / len(loop)))
    return np.tile(loop, (reps, 1))[:n].copy()


def smooth_env(voice: np.ndarray, win: float = 0.9) -> np.ndarray:
    a = np.abs(voice)
    k = int(win * SR)
    c = np.cumsum(np.insert(a, 0, 0))
    avg = (c[k:] - c[:-k]) / k
    avg = np.concatenate([np.full(k // 2, avg[0]), avg, np.full(len(a) - len(avg) - k // 2, avg[-1])])[: len(a)]
    return np.clip(avg / 0.06, 0, 1)


def master(voice: np.ndarray, loop: np.ndarray) -> np.ndarray:
    voice = voice * (0.85 / (np.max(np.abs(voice)) or 1.0))
    mus = music_for(len(voice), loop) * args.music
    duck = 1 - 0.5 * smooth_env(voice)
    mus *= duck[:, None]
    fin, fout = int(4 * SR), int(5 * SR)
    mus[:fin] *= np.linspace(0, 1, fin)[:, None]
    mus[-fout:] *= np.linspace(1, 0, fout)[:, None]
    mixed = mus + voice[:, None]
    peak = np.max(np.abs(mixed))
    if peak > 0.95:
        mixed *= 0.95 / peak
    return mixed.astype(np.float32)


# ---------------------------------------------------------------- execução
OUT.mkdir(parents=True, exist_ok=True)
tmp = ROOT / "scripts" / ".audio" / "wav"
tmp.mkdir(parents=True, exist_ok=True)
loop = music_loop()

for item in json.loads(MANIFEST.read_text(encoding="utf-8")):
    name = item["file"]
    if args.only and args.only not in name:
        continue
    mp3 = OUT / f"{name}.mp3"
    if mp3.exists() and not args.force:
        print(f"ok   {name}")
        continue
    mixed = master(build_voice(item), loop)
    wav = tmp / f"{name}.wav"
    sf.write(wav, mixed, SR)
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "64k", str(mp3)], check=True)
    wav.unlink()
    print(f"gera {name:48s} {len(mixed) / SR:6.1f}s  {mp3.stat().st_size / 1e6:.1f} MB", flush=True)
