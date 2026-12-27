import numpy as np, base64, io, os
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
R=12.0 # svg-Einheiten Reichweite
order=['logo','berg1','berg2','berg3','berg4','aehren','brot1','brot2','brot3','teller','rebe','krug1','krug2','krug3','krug4','stuehle','tafel','leuchter','fenster','hafen']
def sdf(a,ppu):
    m=a>.5
    d=np.where(m,edt(m)-.5,-(edt(~m)-.5))/ppu
    return np.clip(d/R*.5+.5,0,1)
out=[];tot=0
for n in order:
    if n=='logo':
        L=Image.open('/home/user/timi/kunden/kogan/material/logo-kogan-website.png').convert('RGBA');al=L.split()[3]
        print(L.size)
        h=1178; w=round(L.width*h/L.height) # 230 von 250 Einheiten
        al=al.resize((w,h),Image.LANCZOS)
        C=Image.new('L',(2048,1280),0)
        cx=187/370*w; cy=205/413*h
        C.paste(al,(round(1024-cx),round(640-cy)))
        a=1-np.asarray(C)/255. # Papier=1, Ornament = Loch
    else: a=np.asarray(Image.open(f'png/{n}.png').convert('L'))/255.
    f=sdf(a,5.12)
    im=Image.fromarray((f*255).astype('uint8')).resize((1024,640),Image.BOX)
    b=io.BytesIO(); im.save(b,'WEBP',quality=97,method=6); tot+=len(b.getvalue())
    out.append(f'"{n}":"data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"')
D='/home/user/timi/kunden/kogan/material/prototyp-kino/assets'; os.makedirs(D,exist_ok=True)
open(D+'/schichten.js','w').write('/* Papierschichten als Distanzfelder (WebP, 1024x640), selbst gezeichnet; "logo" stammt unveraendert aus logo-kogan-website.png */\nwindow.KOGAN_SCHICHTEN={'+',\n'.join(out)+'};')
print(tot)
