from PIL import Image,ImageFilter,ImageChops
import numpy as np,os
from scipy.ndimage import gaussian_filter as gf
B='./';P='/home/user/timi/kunden/albatros/material/prototyp-kino/img/'
def go(src,dst,t,q=74):
    if not os.path.exists(B+src):return
    a=np.asarray(Image.open(B+src).convert('RGB')).astype('f')/255;h=a.shape[0]
    if t!='noon':
        m=np.clip((a.min(2)-.80)/.15,0,1) if t=='gold' else np.clip((a.min(2)-.72)/.2,0,1)
        s=min(a.shape[:2])/1080
        gl=sum(w*gf(m,r*s) for r,w in((3,.9),(12,2.2),(46,3.6)));gl*=1.0 if t=='night' else .45
        a=1-(1-a)*np.exp(-gl[...,None]*np.array([1.0,.52,.17]))
        a=a*(1-m[...,None]*.25)+m[...,None]*.25*np.array([1,.86,.6])
    if t=='night' and 'fest' not in dst:
        l=a.mean(2,keepdims=True);a=np.clip(l+(a-l)*1.3,0,1);a=a*(.62+.55*np.clip(l*1.5,0,1))
    if t=='noon':a=a**1.03*np.array([1.02,1,.97])
    Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(P+dst,quality=q,method=6)
for f in 'dm':
    for t,n in(('noon','mittag'),('gold','abend'),('night','nacht')):go(f'r_{f}_{t}.png',f'{n}-{f}.webp',t)
    if os.path.exists(B+f'r_{f}_depth.png'):
        d=Image.open(B+f'r_{f}_depth.png').convert('L').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(4));d.resize((d.width//2,d.height//2)).save(P+f'tiefe-{f}.webp',quality=70)
go('r_low.png','tisch.webp','gold',78);go('r_fest.png','fest.webp','night',76)
