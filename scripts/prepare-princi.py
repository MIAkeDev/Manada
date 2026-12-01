"""Remove the poster behind the user's princi photo, without generating pixels."""
from pathlib import Path
from PIL import Image, ImageFilter
import cv2
import numpy as np

root = Path(__file__).resolve().parents[1]
source = Image.open(root/'img/princi.jpeg').convert('RGB').crop((270,280,790,865))
image = cv2.resize(np.array(source),(320,320)).astype(np.float32)/255
image = (image-np.array([.485,.456,.406]))/np.array([.229,.224,.225])
model = cv2.dnn.readNetFromONNX(str(root/'.sites-runtime/u2netp.onnx'))
model.setInput(image.transpose(2,0,1)[None].astype(np.float32))
prediction = model.forward()[0,0]
prediction = (prediction-prediction.min())/(prediction.max()-prediction.min())
alpha = Image.fromarray((np.clip((prediction-.32)/.55,0,1)*255).astype('uint8')).resize(source.size,Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(.5))
array = np.array(alpha)
rgb = np.array(source).astype(np.float32)
yy,xx = np.indices((source.height,source.width))
flag = (xx>300)&(xx<400)&(yy>280)&(yy<390)
poster_red = (rgb[:,:,0]>130) & (rgb[:,:,0]>rgb[:,:,1]*3) & (rgb[:,:,0]>rgb[:,:,2]*3) & ~flag
array[poster_red] = 0
array[340:480,:25] = 0
count,labels,stats,_ = cv2.connectedComponentsWithStats((array>100).astype('uint8'),connectivity=8)
if count>1:
    main = 1+np.argmax(stats[1:,cv2.CC_STAT_AREA])
    array *= cv2.dilate((labels==main).astype('uint8'),np.ones((3,3),np.uint8))
alpha = Image.fromarray(array)
photo=source.convert('RGBA'); photo.putalpha(alpha)
photo=photo.crop(alpha.point(lambda p:255 if p>65 else 0).getbbox())
photo.save(root/'public/assets/coach/princi-medio-cuerpo.webp',quality=96)
background=Image.new('RGBA',photo.size,'#153b55');background.alpha_composite(photo)
background.save(root/'.sites-runtime/princi-check.png')
print('User princi photo prepared with original face and proportions.')
