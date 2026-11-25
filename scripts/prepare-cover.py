"""Compose only the supplied photo pixels; no generated imagery or stretching."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

root = Path(__file__).resolve().parents[1]
Image.open(root / 'img/cancha-original.png').save(root / 'public/assets/cancha-completa.webp', quality=94)
Image.open(root / 'img/cancha-original.png').crop((0,350,1122,453)).save(root / 'public/assets/suelo-cancha.webp', quality=94)
team = Image.open(root / 'public/assets/equipo.webp').convert('RGBA')
alpha = team.getchannel('A').point(lambda p: 255 if p > 65 else 0).filter(ImageFilter.GaussianBlur(.55))
ImageDraw.Draw(alpha).polygon([(0,1360),(28,1370),(24,1540),(0,1560)], fill=0)
team.putalpha(alpha)
selection = Image.new('L', team.size, 0)
ImageDraw.Draw(selection).polygon([(1184,820),(1536,820),(1536,1950),(1135,1950),(1135,1280),(1128,1230),(1142,1120),(1155,1030)], fill=255)
pixels = np.array(team)
mask = np.array(selection) / 255
right = pixels.copy()
right[:,:,3] = (pixels[:,:,3] * mask).astype('uint8')
base = pixels.copy()
base[:,:,3] = (pixels[:,:,3] * (1-mask)).astype('uint8')
canvas = Image.new('RGBA', team.size)
canvas.alpha_composite(Image.fromarray(right), (-125,0))
canvas.alpha_composite(Image.fromarray(base))
bbox = canvas.getchannel('A').point(lambda p: 255 if p > 65 else 0).getbbox()
canvas.crop((bbox[0],bbox[1],max(bbox[2],1365),bbox[3])).save(root / 'public/assets/equipo-portada.webp', quality=96)
print('Supplied court and compact team prepared.')
