"""Remove only the connected blue background of the supplied high-res logo."""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
logo = Image.open(root / 'img/logo-nuevo-original.png').convert('RGBA')
pixels = np.array(logo)
colour = pixels[0,0,:3].astype(np.int16)
background = (np.max(np.abs(pixels[:,:,:3].astype(np.int16) - colour), axis=2) < 22).astype(np.uint8)
_, labels = cv2.connectedComponents(background, connectivity=4)
pixels[labels == labels[0,0], 3] = 0
logo = Image.fromarray(pixels)
logo = logo.crop(logo.getbbox())
logo.thumbnail((720,720), Image.Resampling.LANCZOS)
logo.save(root / 'public/assets/logo.png')

# Remove unused transparent margins so CSS can size the team consistently.
team = Image.open(root / 'public/assets/equipo.webp').convert('RGBA')
bbox = team.getchannel('A').point(lambda p: 255 if p > 70 else 0).getbbox()
team.crop(bbox).save(root / 'public/assets/equipo-recortado.webp', quality=95)
print('High-resolution supplied logo has transparent background; team crop ready.')
