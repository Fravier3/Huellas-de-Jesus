#!/usr/bin/env python3
"""Empaqueta el arte original 3D de Huellas de Jesús para iPhone y Android.

Uso: python3 scripts/make-icons.py <archivo de arte cuadrado>
Requiere ImageMagick (convert). Este script no genera ni modifica el diseño.
Las dos huellas están dentro de la zona segura circular del arte original.
"""
import argparse
import shutil
import subprocess
from pathlib import Path

DIST = Path(__file__).resolve().parents[1] / "dist"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("original", type=Path)
args = parser.parse_args()
source = args.original.resolve(strict=True)
for side, file in ((180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")):
    temp = DIST / (file + ".tmp")
    subprocess.run(
        ["convert", str(source), "-colorspace", "sRGB", "-alpha", "off",
         "-filter", "Lanczos", "-resize", f"{side}x{side}^", "-gravity", "center",
         "-extent", f"{side}x{side}", "-strip", "-dither", "FloydSteinberg",
         "-colors", "256", f"PNG8:{temp}"],
        check=True,
    )
    temp.replace(DIST / file)
shutil.copyfile(DIST / "icon-512.png", DIST / "icon-maskable-512.png")
