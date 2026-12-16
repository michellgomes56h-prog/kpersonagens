#!/usr/bin/env python3
"""Gera as imagens de prévia do WhatsApp (1200x630) em public/og/<nome-do-arquivo>.jpg.

A foto aparece INTEIRA (sem corte) no centro, sobre um fundo desfocado da própria foto.
Rode de novo sempre que entrar um personagem novo em data/personagens.ts:
    python3 scripts/gerar-og.py
"""
import re
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ARQUIVOS = re.findall(r'arquivo: "([^"]+)"', (RAIZ / "data" / "personagens.ts").read_text())
SAIDA = RAIZ / "public" / "og"
SAIDA.mkdir(parents=True, exist_ok=True)
L, A = 1200, 630

for nome in ARQUIVOS:
    foto = ImageOps.exif_transpose(Image.open(RAIZ / "public" / "personagens" / nome)).convert("RGB")
    fundo = ImageOps.fit(foto, (L, A), Image.LANCZOS).filter(ImageFilter.GaussianBlur(28))
    fundo = Image.blend(fundo, Image.new("RGB", (L, A), "white"), 0.25)
    # contain: a foto inteira, com uma margem pequena
    margem = 24
    caixa = (L - 2 * margem, A - 2 * margem)
    f = foto.copy()
    f.thumbnail(caixa, Image.LANCZOS)
    quadro = Image.new("RGB", (f.width + 16, f.height + 16), "white")
    quadro.paste(f, (8, 8))
    fundo.paste(quadro, ((L - quadro.width) // 2, (A - quadro.height) // 2))
    fundo.save(SAIDA / (Path(nome).stem + ".jpg"), quality=82, optimize=True, progressive=True)

print(len(ARQUIVOS), "imagens em", SAIDA)
