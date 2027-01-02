import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
D='/tmp/claude-0/s/705758326057/scratchpad/dl17/'
O='/tmp/claude-0/s/705758326057/scratchpad/work17/'
jobs=[('on-drc.png','ed24-hero-on-gold-standard',True),
      ('17604_0ff647fea053.webp','ed24-hero-scitec-whey-pro',True),
      ('w-p80.webp','ed24-hero-weider-protein-80',False),
      ('w-bar.webp','ed24-hero-weider-60-bar',False),
      ('classic-freist.png','ed24-hero-classic-whey',False)]
for src,name,shadow in jobs:
  im=Image.open(D+src).convert('RGBA'); a=np.array(im).astype(np.float32)
  al=a[:,:,3]
  if shadow:
    solid=al>=235
    solid=ndimage.binary_fill_holes(solid)
    lab,n=ndimage.label(solid); sizes=ndimage.sum(solid,lab,range(1,n+1)); solid=lab==(1+int(np.argmax(sizes)))
    keep=ndimage.binary_dilation(solid,iterations=2)
    # Nur unten (Schattenbereich) streng abschneiden, sonst weiche Kanten lassen
    ys=np.where(solid.any(1))[0]; y1=ys[-1]; ycut=int(ys[0]+(y1-ys[0])*0.85)
    m=np.ones_like(al,bool); m[ycut:]=keep[ycut:]
    al=np.where(m,al,0)
    # Kantenpixel unter der Dose: Alpha nicht über Nachbarn
    a[:,:,3]=al
  # Randfarbe entsäumen: halbtransparente Pixel bekommen Farbe des nächsten deckenden Pixels
  op=a[:,:,3]>=250
  idx=ndimage.distance_transform_edt(~op,return_distances=False,return_indices=True)
  semi=(a[:,:,3]>0)&(a[:,:,3]<250)
  for c in range(3):
    ch=a[:,:,c]; ch[semi]=ch[idx[0],idx[1]][semi]*0.35+ch[semi]*0.65
  bb=Image.fromarray(a[:,:,3].astype(np.uint8)).getbbox()
  out=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).crop(bb)
  w,h=out.size; p=max(2,int(max(w,h)*0.012))
  can=Image.new('RGBA',(w+2*p,h+2*p),(0,0,0,0)); can.paste(out,(p,p)); out=can
  mx=1400
  if max(out.size)>mx:
    s=mx/max(out.size); out=out.resize((round(out.size[0]*s),round(out.size[1]*s)),Image.LANCZOS)
  out.save(O+name+'.png',optimize=True)
  out.save(O+name+'.webp',quality=86,method=6)
  s=700/max(out.size)
  if s<1: out.resize((round(out.size[0]*s),round(out.size[1]*s)),Image.LANCZOS).save(O+name+'-700.webp',quality=82,method=6)
  print(name,out.size)
