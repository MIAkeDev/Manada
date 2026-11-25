"""Prepare supplied images. Segmentation changes alpha, never photo pixels.

Requires Pillow, numpy, OpenCV and the u2netp.onnx segmentation model at
.sites-runtime/u2netp.onnx. Assets are already prepared for normal development.
Model: https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx
"""
from pathlib import Path
from collections import deque
import cv2
import numpy as np
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
out = root / 'public' / 'assets'
out.mkdir(parents=True, exist_ok=True)
photo = Image.open(root / 'img' / 'equipo.jpg').convert('RGB')
photo.crop((610,340,1536,845)).save(out / 'cancha.webp', quality=88)
scaled = cv2.resize(np.array(photo), (320,320)).astype(np.float32) / 255.0
scaled = (scaled - np.array([.485,.456,.406])) / np.array([.229,.224,.225])
model = cv2.dnn.readNetFromONNX(str(root / '.sites-runtime/u2netp.onnx'))
model.setInput(scaled.transpose(2,0,1)[None].astype(np.float32))
prediction = model.forward()[0,0]
prediction = (prediction - prediction.min()) / (prediction.max() - prediction.min())
prediction = np.clip((prediction - .08) / .88, 0, 1)
alpha = Image.fromarray((prediction * 255).astype(np.uint8)).resize(photo.size, Image.Resampling.LANCZOS)
rgba = photo.convert('RGBA')
rgba.putalpha(alpha)
rgba.save(out / 'equipo.webp', quality=94)

logo = Image.open(root / 'img' / 'logo.png').convert('RGBA')
protected = Image.new('L', logo.size, 0)
ImageDraw.Draw(protected).polygon([(86,88),(139,75),(192,89),(190,127),(175,160),(140,178),(106,163),(91,133)], fill=255)
pixels = logo.load()
w, h = logo.size
seen = set()
queue = deque([(0,0)])
while queue:
    x,y = queue.popleft()
    if (x,y) in seen or not (0 <= x < w and 0 <= y < h):
        continue
    seen.add((x,y))
    r,g,b,a = pixels[x,y]
    if min(r,g,b) < 238 or protected.getpixel((x,y)):
        continue
    pixels[x,y] = (r,g,b,0)
    queue.extend(((x+1,y),(x-1,y),(x,y+1),(x,y-1)))
logo.crop((42,38,244,209)).save(out / 'logo.png')
print('Supplied photo and logo prepared. No generated imagery.')
