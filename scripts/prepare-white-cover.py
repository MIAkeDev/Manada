"""Extract supplied brand artwork and basketball photo without generating imagery."""
from pathlib import Path
from PIL import Image, ImageDraw
import cv2
import numpy as np

root = Path(__file__).resolve().parents[1]
source = Image.open(root / 'img/portada-blanca-referencia.png').convert('RGB')
out = root / 'public/assets'
art = source.convert('RGBA')
mask = Image.new('L', source.size, 0)
ImageDraw.Draw(mask).polygon([(1400,0),(1774,0),(1774,887),(507,887),(838,287),(1320,118)], fill=255)
alpha_art = np.array(mask).astype(np.float64)
header_fade = np.clip((np.arange(source.height)[:,None]-125)/55,0,1)
right_edge = np.clip((np.arange(source.width)[None,:]-1680)/20,0,1)
alpha_art *= np.maximum(header_fade,right_edge)
art.putalpha(Image.fromarray(alpha_art.astype('uint8')))
art.crop((507,0,1774,887)).save(out / 'balon-aro.webp', quality=96)

logo = source.crop((100,10,305,188)).convert('RGBA')
pixels = np.array(logo)
white = (pixels[:,:,:3].min(axis=2) > 232).astype('uint8')
_, labels = cv2.connectedComponents(white, connectivity=4)
pixels[labels == labels[0,0],3] = 0
Image.fromarray(pixels).save(out / 'logo-portada.png')

# The brand wordmark includes its original type and Basketball lockup.
wordmark = np.array(source.crop((108,264,692,487))).astype(np.float64)
alpha = (255-wordmark.min(axis=2)) / 255
alpha[alpha < .12] = 0
rgb = np.zeros_like(wordmark)
nonzero = alpha > 0
rgb[nonzero] = (wordmark[nonzero] - (1-alpha[nonzero,None])*255) / alpha[nonzero,None]
rgba = np.dstack((np.clip(rgb,0,255),alpha*255)).astype('uint8')
Image.fromarray(rgba).save(out / 'marca-manada.png')
print('Reference artwork, logo and wordmark prepared.')
