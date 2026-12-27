import numpy as np
# Halbe Silhouette (rechts), Einheit: halbe Spannweite = 1, +y = Flugrichtung
R=[(0,.262),(.008,.252),(.016,.238),(.026,.222),(.031,.200),(.034,.178),(.050,.150),(.10,.140),(.20,.150),(.32,.158),(.44,.150),(.58,.118),(.74,.068),(.89,.008),(1.0,-.052),
   (.985,-.056),(.87,-.026),(.72,.018),(.58,.050),(.44,.068),(.32,.068),(.21,.052),(.12,.034),(.072,.012),(.060,-.03),(.050,-.08),(.040,-.120),(.037,-.150),(.036,-.180),(.024,-.204),(0,-.212)]
def cr(P,n=10):
    P=np.array(P,float);out=[]
    Q=np.vstack([P[0]*[-1,1] if 0 else P[1]*[-1,1],P,P[-2]*[-1,1]])
    for i in range(1,len(Q)-2):
        p0,p1,p2,p3=Q[i-1:i+3]
        if abs(p1[0]-1)<1e-9 or abs(p2[0]-1)<1e-9: # Spitze scharf
            for t in np.linspace(0,1,n,endpoint=False): out.append(p1+(p2-p1)*t)
            continue
        for t in np.linspace(0,1,n,endpoint=False):
            out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    out.append(P[-1]);return np.array(out)
def outline():
    r=cr(R);l=r[::-1][1:-1]*[-1,1];return np.vstack([r,l])
if __name__=="__main__":
    from PIL import Image,ImageDraw
    from scipy.ndimage import distance_transform_edt as edt
    o=outline();W,H=2080,1040;s=800
    im=Image.new('L',(W,H));ImageDraw.Draw(im).polygon([(W/2+x*s,H/2-y*s) for x,y in o],fill=255)
    a=np.array(im)>127;d=(edt(~a)-edt(a))/s
    v=np.clip((d+.06)/.31,0,1)*255
    Image.fromarray(v.astype('uint8')).resize((520,260),Image.BOX).save('sdf.png',optimize=True)
    im.resize((1040,520)).save('wing_prev.png')
    r=o[::3];print('M'+'L'.join(f'{x*500:.0f} {-y*500:.0f}' for x,y in r)+'Z',file=open('wing.path','w'))
