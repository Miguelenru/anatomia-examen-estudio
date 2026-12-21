#!/usr/bin/env python3
"""Generate neural TTS explanations for Protocolo de espalda cards (edge-tts + ffmpeg)."""

from __future__ import annotations

import asyncio
import json
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
PROTOCOL_DATA = ROOT / "js" / "protocol-data.js"
OUT_DIR = ROOT / "assets" / "audio" / "protocol"
MANIFEST_PATH = OUT_DIR / "manifest.json"

VOICE = "es-ES-XimenaNeural"
RATE = "-10%"
FFMPEG_ARGS = ["-ac", "1", "-ar", "44100", "-b:a", "64k"]

SCHEME_SPOKEN = {
    "SP": "Esquema solo paravertebral.",
    "EC": "Esquema completo.",
    "C": "Esquema circular.",
}

TAG_RE = re.compile(r"<[^>]+>")


def strip_html(html: str) -> str:
    text = TAG_RE.sub(" ", html or "")
    text = (
        text.replace("&nbsp;", " ")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&amp;", "&")
        .replace("&quot;", '"')
    )
    text = re.sub(r"\s+", " ", text).strip()
    return text


def list_items_text(block_html: str) -> str:
    items = re.findall(r"<li>([\s\S]*?)</li>", block_html, flags=re.I)
    if items:
        parts = [strip_html(item) for item in items if strip_html(item)]
        return " ".join(parts)
    return strip_html(block_html)


def parse_body_sections(body_html: str) -> list[tuple[str, str]]:
    tx_match = re.search(r'<div class="tx">([\s\S]*?)</div>', body_html)
    if not tx_match:
        return []
    sections = []
    for m in re.finditer(
        r"<section[^>]*>\s*<h3>([^<]+)</h3>([\s\S]*?)</section>", tx_match.group(1), flags=re.I
    ):
        title = strip_html(m.group(1))
        body = list_items_text(m.group(2))
        if title and body:
            sections.append((title, body))
    return sections


def build_speech_text(card: dict) -> str:
    parts: list[str] = []

    parts.append(f"Paso {card['protocolNum']}.")
    if card.get("ficha"):
        parts.append(f"{card['ficha']}.")
    title = (card.get("title") or "").strip()
    if title:
        parts.append(f"{title}.")

    scheme = card.get("scheme")
    if scheme in SCHEME_SPOKEN:
        parts.append(SCHEME_SPOKEN[scheme])
    elif not scheme:
        parts.append("Manipulación de miembros.")

    side = strip_html(card.get("sideHtml") or "")
    side = re.sub(r"^[■▪•]\s*", "", side).strip()
    if side:
        parts.append(side if side.endswith((".", "!", "?")) else f"{side}.")

    body = card.get("bodyHtml") or ""
    fig = re.search(r"<figcaption>([^<]+)</figcaption>", body, flags=re.I)
    if fig:
        cap = strip_html(fig.group(1))
        if cap:
            parts.append(cap if cap.endswith((".", "!", "?")) else f"{cap}.")

    posture = re.search(r'alt="Postura de la mano: ([^"]+)"', body)
    if posture:
        parts.append(f"Postura de la mano: {posture.group(1).strip()}.")

    for section_title, section_body in parse_body_sections(body):
        text = section_body
        if not text.endswith((".", "!", "?")):
            text = f"{text}."
        parts.append(f"{section_title}. {text}")

    speech = " ".join(p for p in parts if p).strip()
    speech = re.sub(r"\s+", " ", speech)
    return speech


def load_protocol_cards() -> list[dict]:
    raw = PROTOCOL_DATA.read_text(encoding="utf-8")
    m = re.search(r"export const PROTOCOL_CARDS = (\[[\s\S]*\]);", raw)
    if not m:
        raise SystemExit(f"Could not parse {PROTOCOL_DATA}")
    return json.loads(m.group(1))


def transcode_mp3(src: Path, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-i",
        str(src),
        *FFMPEG_ARGS,
        str(dest),
    ]
    subprocess.run(cmd, check=True)


def probe_duration_sec(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return round(float(out), 2)


async def synthesize_one(card_id: str, text: str, tmp_path: Path, out_path: Path) -> None:
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
    await communicate.save(str(tmp_path))
    transcode_mp3(tmp_path, out_path)
    if out_path.stat().st_size < 512:
        raise RuntimeError(f"{out_path} is too small")
    probe_duration_sec(out_path)


async def main() -> int:
    cards = load_protocol_cards()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest: dict[str, dict] = {}
    tmp = OUT_DIR / "_tts_raw.mp3"

    for card in cards:
        card_id = card["id"]
        text = build_speech_text(card)
        if not text:
            raise SystemExit(f"Empty speech text for {card_id}")
        out_path = OUT_DIR / f"{card_id}.mp3"
        print(f"Synthesizing {card_id} ({len(text)} chars)...")
        await synthesize_one(card_id, text, tmp, out_path)
        manifest[card_id] = {
            "file": f"{card_id}.mp3",
            "text": text,
            "durationSec": probe_duration_sec(out_path),
        }

    if tmp.exists():
        tmp.unlink()

    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {len(cards)} files to {OUT_DIR} and {MANIFEST_PATH.name}")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))