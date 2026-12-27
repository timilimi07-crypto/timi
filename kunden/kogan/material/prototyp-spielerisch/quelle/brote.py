# Rechnet alle Speisen-Illustrationen (Hoehenfeld + Licht). Keine Fotos.
import numpy as np, os, sys
from PIL import Image
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img')
N=1200; R0=500
rng=np.random.default_rng(7)
yy,xx=np.mgrid[0:N,0:N].astype(np.float32); X=(xx-N/2)/R0; Y=(yy-N/2)/R0
fx=np.fft.rfftfreq(N)[None,:]; fy=np.fft.fftfreq(N)[:,None]; F2=fx**2+fy**2
def blur(a,s): return np.fft.irfft2(np.fft.rfft2(a)*np.exp(-2*np.pi**2*s*s*F2),s=(N,N)).astype(np.float32)
def noise(s):
    n=blur(rng.standard_normal((N,N)),s); return (n-n.mean())/n.std()
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def mix(a,b,t): return a+(b-a)*t[...,None]
def C(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
def ramp(t,stops):
    out=np.zeros(t.shape+(3,),np.float32)+C(stops[0][1])
    for (a,_),(b,c) in zip(stops,stops[1:]): out=mix(out,C(c),ss(a,b,t))
    return out
def normal(h,k):
    gy,gx=np.gradient(h); n=np.stack([-gx*k,-gy*k,np.ones_like(h)],-1); return n/np.linalg.norm(n,axis=-1,keepdims=True)
L=np.array([-.5,-.62,.72]);L/=np.linalg.norm(L); H=L+np.array([0,0,1]);H/=np.linalg.norm(H)
def blur3(c): return np.dstack([blur(c[...,i],2) for i in range(3)])
def light(col,h,k,gloss=.25,pw=30,ao=True):
    n=normal(h,k); d=np.clip(n@L,0,1); s=np.clip(n@H,0,1)**pw
    shade=.42+.82*d
    if ao: shade=shade*np.clip(1+(h-blur(h,22))*.012*k/2.2,.62,1.12)
    g=gloss if np.isscalar(gloss) else gloss[...,None]
    warm=np.stack([shade**.86,shade,shade**1.18],-1)
    return np.clip(col*warm+s[...,None]*g*np.array([1,.96,.86]),0,1)
def save(col,a,name,size=900,shadow=(16,20,20,.42),mar=0):
    a=np.clip(a,0,1)
    if shadow:
        dx,dy,s,o=shadow; sh=np.roll(np.roll(blur(a,s),dy,0),dx,1)*o
        A=a+sh*(1-a); rgb=(col*a[...,None]+np.array([.22,.0,.02])*(sh*(1-a))[...,None])/np.maximum(A,1e-4)[...,None]
    else: A=a; rgb=col
    im=Image.fromarray((np.dstack([np.clip(rgb,0,1),np.clip(A,0,1)])*255).astype(np.uint8))
    im=im.resize((size,size),Image.LANCZOS); im.save(f'{OUT}/{name}.webp',quality=84,method=6,exact=False); print(name,os.path.getsize(f'{OUT}/{name}.webp')//1024,'KB')
th=np.arctan2(Y,X); r=np.hypot(X,Y)
CRUST=[(-1,'#f7dfae'),(-.2,'#f0c67c'),(.35,'#dd9440'),(.8,'#b05f22'),(1.35,'#6d3012')]
def closed(seed,rim=True,crimps=30):
    global rng; rng=np.random.default_rng(seed)
    nb=noise(26);nm=noise(9);nf=noise(2.2);nl=noise(90)
    Rr=1+.012*np.sin(3*th+seed)+.008*np.sin(5*th+1)+.006*np.sin(crimps*th)
    d=r/Rr
    dome=np.sqrt(np.clip(1-np.clip(d,0,1)**5,0,1))*60
    ring=np.exp(-((d-.90)/.055)**2)
    ple=np.abs(np.sin(crimps/2*th+7*(d-.9)))**.7
    h=dome+ring*(10+20*ple)-14*np.exp(-((d-.80)/.03)**2)+nb*3.2*(d<.85)+nm*.8+nf*.22
    br=.25+nb*.33+nl*.22+nm*.1+.55*ring*ple-.35*np.exp(-((d-.80)/.045)**2)+.55*ss(.93,1.01,d)
    # Blasen
    bl=ss(1.0,2.0,noise(15))*(d<.78); h=h+bl*7; br=br+bl*.75
    col=ramp(br,CRUST); a=1-ss(.992,1.0,d)
    return d,h,col,a,br
def cheese(col,h,m,seed,hi=16,brown=.9):
    global rng; rng=np.random.default_rng(seed+100)
    n1=noise(20);n2=noise(7)
    soft=blur(m,5)
    h2=h*(1-soft*.75)+soft*(hi+h.max()*.62)+soft*(n1*2.6+n2*.7)
    t=n1*.55+n2*.25
    cc=ramp(t,[(-1.2,'#fff3cd'),(0,'#fde3a0'),(.7,'#f3bf62'),(1.1,'#d88a35'),(1.6,'#a2551c')]) if brown>.5 else ramp(t,[(-1,'#fff6da'),(.8,'#fbe6b0'),(1.8,'#efc677')])
    return mix(col,cc,soft),h2,soft
def blob(cx,cy,rad,n,j=.18): return np.hypot(X-cx,Y-cy)/rad+n*j
def kogan():
    global rng
    d,h,col,a,br=closed(11,crimps=34)
    n=noise(40); m=1-ss(.74,.80,d+n*.018); col,h,s=cheese(col,h,m,11)
    gl=.18+.32*s; rng=np.random.default_rng(5)
    # Gorgonzola
    nn=noise(10);nv=noise(5)
    for i in range(22):
        an=rng.uniform(0,2*np.pi); q=rng.uniform(.08,.72); rr=rng.uniform(.035,.065)
        b=1-ss(.75,1.05,blob(q*np.cos(an),q*np.sin(an),rr,nn)); 
        c=mix(np.zeros_like(col)+C('#fdf8e6'),np.zeros_like(col)+C('#5f7f86'),ss(.7,1.5,nv)*.9)
        col=mix(col,c,b); h=h+blur(b,3)*11
    # Feigenhaelften als Rosette, acht Blaetter
    nq=noise(3);n6=noise(12);ns=noise(2.6)
    for ringi,(cnt,rad,sz,off) in enumerate([(8,.485,.188,np.pi/8)]):
        for i in range(cnt):
            an=i*2*np.pi/cnt+off+rng.uniform(-.05,.05); cx,cy=rad*np.cos(an),rad*np.sin(an)
            u=(X-cx)*np.cos(an)+(Y-cy)*np.sin(an); v=-(X-cx)*np.sin(an)+(Y-cy)*np.cos(an)
            u=u/sz; v=v/sz*1.12
            w=np.sqrt(np.clip(1-(u/1.05)**2,0,1))*(1-.62*ss(-.1,1.25,-u))  # Stiel nach innen
            e=np.where(np.abs(u)<1.05,np.abs(v)/np.maximum(w,.02),9)+n6*.025
            q=np.maximum(e,0)
            # Radialmass fuer Fruchtfleisch
            pr=np.hypot((u-.12)/.86,v/.80)
            mk=1-ss(.94,1.02,q)
            ang=np.arctan2(v,u-.12)
            skin=C('#4a1532'); pith=C('#f6dcc0'); pulp=C('#c2263a'); deep=C('#8d1230'); seed=C('#f6d58f')
            c=np.zeros_like(col)+pith
            c=mix(c,np.zeros_like(col)+skin,ss(.84,.93,q))
            wob=nq*.045+n6*.05+.018*np.sin(ang*23+n6*2); pk=1-ss(.70,.93,pr+wob); c=mix(c,np.zeros_like(col)+C('#e79a8d'),pk*.8); c=mix(c,np.zeros_like(col)+pulp,1-ss(.55,.82,pr+wob))
            c=mix(c,np.zeros_like(col)+C('#a81a38'),ss(.0,1.1,nq+np.sin(ang*13+n6))*(1-ss(.6,.75,pr))*.55)
            c=mix(c,np.zeros_like(col)+deep,(1-ss(.05,.42,pr*1.0+nq*.07+n6*.05))*.85)
            sd=ss(1.0,1.5,ns)*ss(.15,.3,pr)*(1-ss(.62,.74,pr)); c=mix(c,np.zeros_like(col)+seed,sd*.85)
            char=ss(.8,1.7,n6)*ss(.5,.9,q)*.5; c=mix(c,np.zeros_like(col)+C('#5b2413'),char)
            col=mix(col,c,mk); shd=blur(mk,6)
            h=h*(1-mk)+mk*(h.max()*0+78+6*(1-np.clip(pr,0,1)**2)+sd*3+nq*.5)+shd*3
            gl=gl*(1-mk)+mk*(.3+.35*pk)
    return light(col,h,.17,gl,34),a
def cut(seed,fill,crimps=30,top=False):
    """rundes Brot, Kreuzschnitt oben zeigt die Fuellung"""
    global rng
    d,h,col,a,br=closed(seed,crimps=crimps); gl=.16
    if top:
        n=noise(40); m=1-ss(.76,.82,d+n*.03); col,h,s=cheese(col,h,m,seed,hi=18); gl=.16+.34*s
    if fill:
        n=noise(14); # vier Lippen
        f=np.full_like(r,9.)
        for k in range(6):
            an=np.pi/2+k*np.pi/3; u=X*np.cos(an)+Y*np.sin(an); v=-X*np.sin(an)+Y*np.cos(an)
            w=.115*np.sqrt(np.clip(1-((u-.24)/.32)**2,0,1)); f=np.minimum(f,np.where(w>0.002,np.abs(v)/np.maximum(w,.002),9))
        f=np.minimum(f,r/.17)+n*.05
        m=1-ss(.86,1.0,f); lip=np.exp(-((f-1.12)/.16)**2)
        h=h+blur(lip,3)*13; col=mix(col,np.zeros_like(col)+C('#8f4718'),lip*.45)
        c,fh,g=fill(); col=mix(col,c,m); h=h*(1-m)+m*(44+fh); gl=gl*(1-m)+g*m
    return light(col,h,.17,gl,30),a
def grains(cnt,size,cols,asp=1.6,seed=3,rad=.62):
    g=np.random.default_rng(seed); col=np.zeros((N,N,3),np.float32)+C(cols[0])*.55; hh=np.zeros((N,N),np.float32)
    for _ in range(cnt):
        q=rad*np.sqrt(g.uniform());an=g.uniform(0,6.283);cx,cy=q*np.cos(an),q*np.sin(an);t=g.uniform(0,3.14);s=size*g.uniform(.75,1.2)
        x0,x1=int((cx-s*2)*R0+N/2),int((cx+s*2)*R0+N/2);y0,y1=int((cy-s*2)*R0+N/2),int((cy+s*2)*R0+N/2)
        sl=(slice(max(y0,0),y1),slice(max(x0,0),x1));u=(X[sl]-cx)*np.cos(t)+(Y[sl]-cy)*np.sin(t);v=-(X[sl]-cx)*np.sin(t)+(Y[sl]-cy)*np.cos(t)
        e=(u/s/asp*1.3)**2+(v/s*1.3)**2; m=1-ss(.85,1,e); c=C(cols[g.integers(len(cols))])*g.uniform(.85,1.1)
        col[sl]=mix(col[sl],np.zeros_like(col[sl])+c,m); z=np.sqrt(np.clip(1-e,0,1))*22+g.uniform(0,8); hh[sl]=hh[sl]*(1-m)+m*z
    return col,hh
def f_bohnen(): c,h=grains(520,.036,['#7c2a22','#93382a','#6a231f','#a5543a']); return c,h,.35
def f_fleisch():
    c,h=grains(800,.036,['#6e3a20','#85492a','#a05f38','#5c2e1a','#b4472f'],1.5); return blur3(c),h*.6,.2
def f_kartoffel():
    n=noise(8);n2=noise(20); return ramp(n*.5,[(-1.2,'#fff0bf'),(.4,'#f8dc8f'),(1.4,'#e8b85a')]),n*5+n2*5+8,.25
def f_blatt():
    n=noise(6);n2=noise(9); c=ramp(n2,[(-1.4,'#fff6dc'),(-.35,'#f3ecc4'),(-.05,'#5c7f35'),(1,'#2f5722'),(1.7,'#8e1f3f')]); return c,n*5+n2*5+8,.3
def adjaruli():
    global rng; rng=np.random.default_rng(31)
    nb=noise(26);nm=noise(9);nf=noise(2.2);nl=noise(80);n4=noise(40)
    # Schiffchen: Linse mit gedrehten Spitzen, diagonal
    t=-.62; u=X*np.cos(t)+Y*np.sin(t); v=-X*np.sin(t)+Y*np.cos(t)
    W=.60*np.clip(1-np.abs(u/1.12)**2.1,0,1)**.72+.0; W=W+.055*np.exp(-((np.abs(u)-1.0)/.09)**2)
    q=np.where(np.abs(u)<1.12,np.abs(v)/np.maximum(W,.02),9); a=1-ss(.96,1.0,q)*1.0; a=a*(np.abs(u)<1.115)
    rimc=np.clip(1-((q-.80)/.24)**2,0,1); tip=ss(.72,1.0,np.abs(u))
    h=np.sqrt(rimc)*62*(1-tip)+tip*46*np.sqrt(np.clip(1-q**2,0,1))+nb*2.6+nm*.8+nf*.2+tip*6*np.sin(u*70+v*30)
    br=.3+nb*.33+nl*.25+.5*ss(.72,.98,q)+.3*tip
    col=ramp(br,CRUST); m=(1-ss(.60,.70,q+n4*.03))*(1-ss(.66,.76,np.abs(u)))
    col,h,s=cheese(col,h,m,31,hi=-16,brown=0); gl=.18+.4*s
    ew=blob(.02,.0,.30,n4,.09); wm=1-ss(.86,1.0,ew); col=mix(col,np.zeros_like(col)+C('#fffdf4'),wm*.9); h=h+blur(wm,8)*5; gl=gl+wm*.15
    y=np.hypot(X-.02,Y+.0)/.165; ym=1-ss(.95,1.0,y); col=mix(col,ramp(1-y,[(0,'#f08a10'),(.35,'#fba51c'),(1,'#ffb92e')]),ym); h=h*(1-ym)+ym*(np.median(h[ew<.9])+34*np.sqrt(np.clip(1-y*y,0,1))); gl=gl*(1-ym)+.9*ym
    # Butter
    bu=np.maximum(np.abs((X+.27)*.8+(Y-.22)*.6),np.abs(-(X+.27)*.6+(Y-.22)*.8))/.075; bm=1-ss(.9,1.0,bu); col=mix(col,np.zeros_like(col)+C('#ffe477'),bm); h=h+blur(bm,2)*20; gl=gl*(1-bm)+.35*bm
    return light(col,h,.17,gl,40),a
def chinkali():
    global rng; rng=np.random.default_rng(4)
    nb=noise(30);nm=noise(8);nf=noise(2)
    # Seitenansicht: Knoten oben, Beutel unten. y -0.95..0.85
    ys=np.array([-.98,-.95,-.88,-.78,-.68,-.62,-.55,-.42,-.25,-.02,.22,.45,.62,.74,.80,.83]); ws=np.array([.02,.13,.20,.215,.185,.145,.15,.27,.48,.70,.83,.83,.74,.58,.40,.0])
    yl=np.linspace(-1.2,1.2,2400); from numpy import interp
    wl=interp(yl,ys,ws); k=np.exp(-np.linspace(-3,3,121)**2/2);k/=k.sum(); wl=np.convolve(wl,k,'same'); W=np.interp(Y,yl,wl).astype(np.float32)
    W=W*(1+.015*nb); q=np.where(W>.004,X/np.maximum(W,.004),9); a=(1-ss(.97,1.0,np.abs(q)))*ss(-.965,-.955,Y)*(1-ss(.795,.805,Y))
    z=np.sqrt(np.clip(1-np.clip(np.abs(q),0,1)**2,0,1))
    body=ss(-.72,-.52,Y); ph=np.arcsin(np.clip(q,-1,1)); depth=body*(1-ss(.02,.55,Y))
    pl=np.abs(np.sin(ph*8+1.5*(Y+.6)+.3))**.75
    kn=1-body
    h=z*W*R0*.62+(pl-.6)*depth*46+kn*(np.abs(np.sin(ph*4+Y*16))**.8)*11+nb*2.2+nm*.8+nf*.15
    col=ramp(nb*.10+nm*.05+(1-pl)*depth*.95+.35*ss(.55,.85,Y)+(1-z)*.4,[(-.6,'#fff6df'),(.2,'#f9e6c0'),(.8,'#e9c890'),(1.5,'#cf9f62')])
    out=light(col,h,.055,.34,26)
    return out,a,W
if __name__=='__main__':
    c,a=kogan()
    save(c,a,'brot-kogan',900)
    # gerissene Teile: dieselbe Risskante fuer beide
    rng=np.random.default_rng(77); j=noise(9)*.007+noise(24)*.012
    # Abstand zum Viertel oben rechts (positiv = im Viertel)
    dq=np.minimum(X,-Y)+j
    for name,sd in (('brot-rest',-dq),('brot-stueck',dq)):
        al=a*ss(0,.006,sd); edge=1-ss(.0,.035,sd+noise(5)*.004); lip=1-ss(.0,.014,sd)
        cc=mix(c,np.zeros_like(c)+C('#fff0c6'),edge*.9); cc=mix(cc,np.zeros_like(c)+C('#e9b765'),np.exp(-((sd-.035)/.008)**2)*.6)
        save(cc,al,name,1100)
    for name,f in (('brot-imeruli',lambda:cut(21,None)),('brot-megruli',lambda:cut(22,None,28,True)),('brot-lobiani',lambda:cut(23,f_bohnen)),('brot-chabizgina',lambda:cut(24,f_kartoffel)),('brot-kubdari',lambda:cut(25,f_fleisch,26)),('brot-rueben',lambda:cut(26,f_blatt)),('brot-adjaruli',adjaruli)):
        c,a=f(); save(c,a,name,720)
    c,a,W=chinkali(); save(c,a,'chinkali',720,shadow=None)
    # angebissen: Biss rechts oben am Beutel
    b=np.full_like(r,9.)
    for bx,by,br in ((.80,-.02,.30),(.55,.10,.2),(.82,.24,.30),(.62,-.10,.17)): b=np.minimum(b,np.hypot(X-bx,Y-by)/br)
    rng=np.random.default_rng(9); b=b+noise(9)*.02; hole=1-ss(.97,1.0,b); inner=1-ss(.80,.86,b)
    c2=mix(c,np.zeros_like(c)+C('#fdeac4'),ss(1.12,1.0,b)*1.0); fl,fh=grains(900,.034,['#7d4527','#94552f','#ac6b42','#693720'],1.15,rad=1.0)
    fl=light(blur3(fl),fh*.7,.05,.15); c2=mix(c2,np.zeros_like(c)+C('#e8c48b'),hole*(b<1)); c2=mix(c2,fl,inner)
    # Bruehe glaenzt unten im Biss
    br=inner*ss(.10,.16,Y); c2=mix(c2,np.zeros_like(c)+C('#c9802c'),br*.7); c2=np.clip(c2+(np.exp(-((Y-.13)/.02)**2)*inner*.22)[...,None],0,1)
    o=np.full_like(r,9.)
    for bx,by,rr in ((.92,-.06,.24),(.95,.14,.25),(.94,.34,.24)): o=np.minimum(o,np.hypot(X-bx,Y-by)/rr)
    a2=a*ss(.97,1.02,o+noise(9)*.02)
    save(c2,a2,'chinkali-biss',720,shadow=None)
    ak=a*(1-ss(-.60,-.56,Y+.02*np.sin(X*40))); save(c,ak,'knoten',720,shadow=None)
