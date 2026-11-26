"""Keep the user's supplied cutout and convert its white exterior to alpha."""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
source = Image.open(root / 'img/equipo-recorte-usuario.png').convert('RGBA')
pixels = np.array(source)
rgb = pixels[:,:,:3].astype(np.int16)
neutral = ((rgb.max(axis=2)-rgb.min(axis=2) <= 5) & (rgb.min(axis=2) >= 90)).astype('uint8')
_, labels = cv2.connectedComponents(neutral, connectivity=4)
exterior = labels == labels[0,0]

# Retain white shoes where their white pixels meet the flattened background.
protected = Image.new('L', source.size, 0)
draw = ImageDraw.Draw(protected)
draw.polygon([(613,512),(627,516),(630,530),(634,547),(636,557),(631,563),(616,563),(609,558),(609,548),(612,530)], fill=255)
draw.polygon([(582,510),(598,512),(601,530),(604,549),(601,560),(591,562),(578,557),(577,548),(580,529)], fill=255)
exterior &= np.array(protected) == 0

# Neutral gray exterior is the supplied soft black shadow against white.
# Convert it to translucent black; leave the people and their layout intact.
pixels[exterior,3] = 255 - rgb[exterior].min(axis=1)
pixels[exterior,:3] = 0
Image.fromarray(pixels).save(root / 'public/assets/equipo-usuario.png')
print('Supplied cutout preserved with transparent exterior.')
