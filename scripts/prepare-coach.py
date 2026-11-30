"""Prepare the supplied coach photographs, retaining the original photo pixels."""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageFilter

root = Path(__file__).resolve().parents[1]
out = root / 'public/assets/coach'
out.mkdir(parents=True, exist_ok=True)
source = Image.open(root / 'img/pincipal.png').convert('RGB').crop((260,115,475,690))
scaled = cv2.resize(np.array(source), (320,320)).astype(np.float32) / 255
scaled = (scaled-np.array([.485,.456,.406]))/np.array([.229,.224,.225])
model = cv2.dnn.readNetFromONNX(str(root / '.sites-runtime/u2netp.onnx'))
model.setInput(scaled.transpose(2,0,1)[None].astype(np.float32))
prediction = model.forward()[0,0]
prediction = (prediction-prediction.min())/(prediction.max()-prediction.min())
alpha = Image.fromarray((np.clip((prediction-.55)/.3,0,1)*255).astype('uint8')).resize(source.size, Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(.5))
alpha_array = np.array(alpha)
count, labels, stats, _ = cv2.connectedComponentsWithStats((alpha_array > 80).astype('uint8'), connectivity=8)
if count > 1:
    foreground = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    keep = cv2.dilate((labels == foreground).astype('uint8'), np.ones((3,3),np.uint8))
    alpha = Image.fromarray(alpha_array * keep)
rgba = source.convert('RGBA')
rgba.putalpha(alpha)
portrait = rgba.crop(alpha.point(lambda p:255 if p>80 else 0).getbbox())
portrait.save(out/'julio-cesar.webp', quality=96)
portrait.crop((0,0,portrait.width,min(330,portrait.height))).save(out/'julio-cesar-medio-cuerpo.webp', quality=96)
images = {
 'tna.webp': 'Captura de pantalla 2026-11-30 160814.png',
 'certificado.webp': 'Captura de pantalla 2026-11-30 160851.png',
 'moquegua.webp': 'Captura de pantalla 2026-11-30 160749.png',
 'tactica.webp': 'Captura de pantalla 2026-11-30 160929.png',
 'manada.webp': 'equipo.jpg',
}
for name, filename in images.items():
    image = Image.open(root/'img'/filename).convert('RGB')
    if name == 'tna.webp': image = image.crop((250,95,550,455))
    image.thumbnail((800,900),Image.Resampling.LANCZOS)
    image.save(out/name, quality=90)
print('Principal and four Captura photos prepared, plus the supplied Manada team photo.')
