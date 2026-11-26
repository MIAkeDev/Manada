"""Prepare the supplied court and use the user's finished team cutout."""
from pathlib import Path
from PIL import Image
import runpy

root = Path(__file__).resolve().parents[1]
court = Image.open(root / 'img/cancha-original.png')
court.save(root / 'public/assets/cancha-completa.webp', quality=94)
court.crop((0,350,1122,453)).save(root / 'public/assets/suelo-cancha.webp', quality=94)
runpy.run_path(str(root / 'scripts/use-provided-cutout.py'))
