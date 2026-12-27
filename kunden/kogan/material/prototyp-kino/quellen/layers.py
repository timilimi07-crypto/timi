# Papierschichten: weiss = Papier, schwarz = Loch. viewBox 400x250, Ursprung (Licht) in der Mitte, 100 = 1 Einheit
import math, random, json, os
os.makedirs('svg',exist_ok=True)
W="#fff";B="#000"
def P(pts,close=True): return "M"+"L".join(f"{x:.2f},{y:.2f}" for x,y in pts)+("Z" if close else "")
def path(d,f=W,extra=""): return f'<path d="{d}" fill="{f}" {extra}/>'
def rect(x,y,w,h,f=W): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}"/>'
def circ(x,y,r,f=W): return f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r:.2f}" fill="{f}"/>'
def ell(x,y,a,b,f=W,r=0): return f'<ellipse cx="{x:.2f}" cy="{y:.2f}" rx="{a:.2f}" ry="{b:.2f}" fill="{f}" transform="rotate({r:.1f} {x:.2f} {y:.2f})"/>'
def line(d,w,f=W): return f'<path d="{d}" fill="none" stroke="{f}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def leaf(x,y,l,b,r,f=W,vein=None):
    s=f'<g transform="translate({x:.2f} {y:.2f}) rotate({r:.1f})"><path d="M0,0C{l*.3},{-b} {l*.75},{-b*.8} {l},0C{l*.75},{b*.8} {l*.3},{b} 0,0Z" fill="{f}"/>'
    if vein: s+=f'<path d="M{l*.18},0L{l*.8},0" stroke="{vein}" stroke-width="{max(.55,b*.14):.2f}" stroke-linecap="round"/>'
    return s+'</g>'
def g(t,s): return f'<g transform="{t}">{s}</g>'
full=rect(-300,-200,600,400)
def pine(x,y,h,w):
    s=''; n=5
    for i in range(n):
        t=i/n; yy=y-h+h*t*.86; ww=w*(.28+.72*(i+1)/n)
        s+=path(f"M{x},{yy:.1f}L{x+ww/2:.1f},{yy+h*.3:.1f}Q{x},{yy+h*.24:.1f} {x-ww/2:.1f},{yy+h*.3:.1f}Z")
    return s+rect(x-w*.05,y-h*.15,w*.1,h*.2)
def ridge(pts,rough,seed,depth=5):
    random.seed(seed)
    for k in range(depth):
        out=[pts[0]]
        for a,b in zip(pts,pts[1:]):
            m=((a[0]+b[0])/2,(a[1]+b[1])/2+random.uniform(-1,1)*rough*.55**k)
            out+=[m,b]
        pts=out
    return P(pts+[(300,300),(-300,300)])
def vine(d,leaves,grapes):
    s=line(d,2.2)
    for x,y,r,sz in leaves:
        # Weinblatt: fuenf Lappen
        q=''
        for a,l in ((-105,.62),(-55,.86),(0,1),(55,.86),(105,.62)):
            q+=leaf(0,0,sz*l,sz*.3*l,a,W,B)
        s+=g(f"translate({x} {y}) rotate({r})",q)
    for x,y,sc in grapes:
        rows=[4,5,4,4,3,2,1]
        for i,n in enumerate(rows):
            for j in range(n): s+=circ(x+(j-(n-1)/2)*5.4*sc,y+i*4.9*sc,2.45*sc)
        s+=line(f"M{x},{y-9*sc}L{x},{y}",1.6*sc)
    return s
L={}
# ---------- Szene 1: Kaukasus. Sonne (0,0)
L['berg4']=path(ridge([(-300,34),(-200,20),(-150,-6),(-118,12),(-80,-30),(-52,2),(-24,20),(8,27),(40,16),(78,-36),(112,2),(150,-14),(200,24),(300,34)],10,3))
# Schneeflanken als Schnitte
def flank(x,y,w,h,s=1):
    return path(f"M{x},{y}l{s*w*.3},{h*.35}l{-s*w*.16},{h*.06}l{s*w*.34},{h*.42}l{-s*w*.36},{-h*.32}l{s*w*.06},{-h*.1}Z",B)
L['berg4']+=flank(-79,-20,26,44)+flank(79,-26,30,50)+flank(-149,4,22,30)+flank(151,-4,24,32)+flank(66,-6,16,34,-1)+flank(-92,-4,16,30,-1)
L['berg3']=path(ridge([(-300,58),(-190,38),(-140,20),(-96,44),(-50,36),(-10,52),(34,46),(92,22),(136,42),(176,26),(300,54)],11,9))+flank(-139,30,24,34)+flank(93,31,26,36)+flank(177,37,20,28)
def turm(x,y,h,w):
    s=path(f"M{x-w/2},{y}L{x-w*.42},{y-h}L{x+w*.42},{y-h}L{x+w/2},{y}Z")+rect(x-w*.6,y-h-w*.5,w*1.2,w*.55)
    s+=path(f"M{x-w*.66},{y-h-w*.5}L{x},{y-h-w*1.05}L{x+w*.66},{y-h-w*.5}Z")
    for i in range(3): s+=rect(x-w*.36+i*w*.29,y-h-w*.32,w*.15,w*.26,B)
    s+=rect(x-w*.07,y-h*.72,w*.14,w*.32,B)+rect(x-w*.07,y-h*.42,w*.14,w*.32,B)
    return s
L['berg2']=path("M-300,72C-220,66 -170,60 -120,66C-70,72 -30,84 20,78C70,72 100,58 150,62C200,66 250,72 300,70L300,300L-300,300Z")
L['berg2']+=turm(-62,74,42,13)+turm(-84,70,30,11)+turm(-40,80,28,10)+turm(66,72,48,14)+turm(88,66,32,11)+turm(134,64,26,10)+turm(-150,64,24,9)
L['berg2']+=path("M-54,80l0,-12l9,-7l9,7l0,12Z")+path("M96,70l0,-11l10,-7l10,7l0,11Z")
random.seed(4)
s=path("M-300,96C-200,84 -130,92 -70,104C-20,113 40,113 90,102C150,90 220,88 300,96L300,300L-300,300Z")
for x,h in [(-196,100),(-172,128),(-150,92),(-128,70),(-108,46),(-90,32),(94,30),(110,48),(130,76),(152,104),(174,134),(196,98)]:
    s+=pine(x,112,h,h*.42)
L['berg1']=s
# ---------- Szene 2: Schiffchen, Eigelb = Licht (0,0); Boot schraeg gelegt
def boat(a,b,rot,f=W,n=90,wob=0,seed=1):
    random.seed(seed); ph=[random.uniform(0,6.3) for _ in range(4)]
    pts=[]
    for i in range(n):
        t=2*math.pi*i/n; c=math.cos(t); s_=math.sin(t)
        x=a*c; y=b*s_*(1-abs(c)**3.2*.45)
        k=1+wob*(math.sin(5*t+ph[0])+.6*math.sin(9*t+ph[1]))
        pts.append((x*k,y*k))
    # Zipfel an den Enden
    return g(f"rotate({rot})",path(P(pts),f))
R=-18
zip_=''.join(g(f"rotate({R}) scale({s_},1)",path("M88,-13C104,-10 116,-9 124,-3C128,1 124,6 116,6C106,8 98,11 88,14Z")) for s_ in (1,-1))
krust=boat(101,52,R)+zip_
# Teigfalten am Rand als Schnitte
sch=''
for i in range(26):
    t=2*math.pi*(i+.5)/26
    if abs(math.cos(t))>.93: continue
    x=101*math.cos(t); y=52*math.sin(t)*(1-abs(math.cos(t))**3.2*.45)
    sch+=line(f"M{x*.93:.1f},{y*.92:.1f}Q{x*.88+2:.1f},{y*.86:.1f} {x*.85:.1f},{y*.80:.1f}",1.5,B)
L['brot1']=krust+g(f"rotate({R})",sch)+boat(73,33,R,B,120,.012,5)
L['brot2']=boat(92,46,R)+boat(52,24.5,R,B,140,.03,8)
L['brot3']=boat(88,44,R)+boat(27,20,R,B,120,.035,12)
# Teller: Lochkranz
s=circ(0,0,120)+circ(0,0,30,B)
for i in range(48):
    a=360*i/48; s+=g(f"rotate({a})",leaf(107,0,13,2.5,0,B))
for i in range(96):
    a=2*math.pi*i/96; s+=circ(102*math.cos(a),102*math.sin(a),.95,B)
L['teller']=s
def aehre(x,y,l,r,sc=1):
    s=line(f"M0,0C4,{-l*.4} -4,{-l*.7} 0,{-l}",1.9*sc)
    for i in range(9):
        yy=-l+i*7.2*sc
        for sd in (-1,1): s+=leaf(0,yy+3*sc,12*sc,3.1*sc,-90+sd*30)
        if i<6:
            for sd in (-1,1): s+=line(f"M0,{yy}L{sd*(9+i)*sc},{yy-19*sc}",.6*sc)
    s+=leaf(0,-7*sc,12*sc,3.1*sc,-90)if 0 else ''
    s+=leaf(0,-l*.25,34*sc,3,-60)+leaf(0,-l*.12,30*sc,3,-125)
    return g(f"translate({x} {y}) rotate({r})",s)
L['aehren']=''.join(aehre(*a) for a in [(-205,150,170,8,1.2),(-180,150,132,14,1.05),(-152,150,98,20,.95),(-222,150,215,3,1.25),(205,150,176,-8,1.2),(178,150,126,-15,1.05),(150,150,90,-22,.95),(226,150,220,-3,1.25)])+path("M-300,300L-300,96C-240,92 -180,102 -110,110C-50,117 50,117 110,110C180,102 240,92 300,96L300,300Z")
# ---------- Szene 3: Qvevri in der Erde, Wein leuchtet bei (0,0)
def krug(k,f=B,dy=0):
    if k<1: return f'<g transform="translate(0 {4*(1-k):.1f}) scale({k})">{krug(1,f)}</g>' 
    pts=f"M{-15*k},{-74}C{-15*k},{-66} {-17*k},{-60} {-30*k},{-50}C{-54*k},{-34} {-58*k},{0} {-46*k},{30}C{-36*k},{58} {-12*k},{82*min(1,k+.05)} 0,{92*min(1,k+.03)}C{12*k},{82*min(1,k+.05)} {36*k},{58} {46*k},{30}C{58*k},{0} {54*k},{-34} {30*k},{-50}C{17*k},{-60} {15*k},{-66} {15*k},{-74}Z"
    return path(pts,f)
boden=path("M-300,-74C-230,-78 -160,-70 -90,-74L90,-74C160,-78 230,-70 300,-74L300,300L-300,300Z")
rng=''
random.seed(21)
stein=''
for _ in range(90):
    x=random.uniform(-195,195);y=random.uniform(-58,120)
    if abs(x)<66 or (abs(abs(x)-122)<40 and y<62 and y>-62): continue
    stein+=ell(x,y,random.uniform(1.6,5),random.uniform(1,2.4),B,random.uniform(-25,25))
klein=lambda k:''.join(g(f"translate({x} {y}) scale({s})",krug(k)) for x,y,s in ((-122,-20,.62),(122,-20,.62)))
L['krug1']=boden+krug(1)+klein(1)+stein+rect(-21,-81,42,7.5)+rect(-15,-82,30,9,B)
L['krug2']=boden+krug(.86)+klein(.8)+line("M-24,-46Q0,-40 24,-46",1.6,W)
L['krug3']=boden+krug(.7)+klein(.58)
# Wein: Papier mit Wellen-Fenster
L['krug4']=boden+krug(.6)+path("M-60,-16C-40,-22 -22,-8 0,-14C22,-20 40,-8 60,-14L60,-60L-60,-60Z")
# Rebe oben
L['rebe']=path("M-300,-300L300,-300L300,-112C200,-104 120,-118 0,-114C-120,-110 -200,-120 -300,-108Z")+vine("M-210,-108C-150,-92 -100,-118 -60,-104M210,-112C160,-90 110,-120 58,-106M-150,-104C-160,-84 -176,-78 -184,-66M150,-102C164,-86 172,-80 186,-70",
 [(-172,-94,100,26),(-128,-101,70,24),(-84,-106,95,20),(-186,-66,120,20),(170,-92,80,26),(126,-104,110,23),(82,-108,85,20),(188,-68,60,20)],[(-150,-88,1.15),(-104,-96,.9),(150,-90,1.2),(104,-98,.88)])
# ---------- Szene 4: Tafel, Kerzenflamme (0,0)
def bogen(x,w,top,bot): return path(f"M{x-w/2},{bot}L{x-w/2},{top+w/2}A{w/2},{w/2} 0 0 1 {x+w/2},{top+w/2}L{x+w/2},{bot}Z",B)
L['fenster']=full+bogen(-118,74,-112,60)+bogen(0,96,-122,60)+bogen(118,74,-112,60)
for x,w,t in ((-118,74,-112),(0,96,-122),(118,74,-112)):
    L['fenster']+=rect(x-1,t,2,200)+rect(x-w/2,t+w/2-1,w,2)+rect(x-w/2,-14,w,2)
# Hafen: Masten hinter dem Fenster
s=path("M-300,46L300,46L300,300L-300,300Z")
for x,h,w in ((-138,74,30),(-104,56,24),(-30,84,34),(30,64,26),(104,82,32),(138,54,22)):
    s+=line(f"M{x},46L{x},{46-h}",1.7)+line(f"M{x},{48-h}L{x-w*.6},42M{x},{48-h}L{x+w*.6},42",.6)+line(f"M{x},{30}L{x+w*.62},{28}",2.2)
    s+=path(f"M{x-w*.75},38C{x-w*.4},52 {x+w*.4},52 {x+w*.8},36L{x+w*.7},56L{x-w*.6},56Z")
L['hafen']=s
# Kronleuchter
s=line("M0,-200L0,-104",2.2)+ell(0,-100,5,7)+ell(0,-88,3.2,5)
for a in (-1,1):
    for r,yy in ((60,-84),(36,-78),(14,-76)):
        s+=line(f"M0,{-90}C{a*r*.3},{-66} {a*r*.9},{-64} {a*r},{yy}",2)+path(f"M{a*r-5},{yy}L{a*r+5},{yy}L{a*r+3},{yy+4}L{a*r-3},{yy+4}Z")+rect(a*r-1.5,yy-11,3,11)+leaf(a*r,yy-11,8,2.3,-90)
        s+=line(f"M{a*r},{yy+4}L{a*r},{yy+8}",.7)+ell(a*r,yy+11,1.7,3.2)
for i in range(-9,10):
    x=i*6.2; y=-70+10*(1-(x/60)**2)
    s+=circ(x,y+3,1.35)
s+=ell(0,-62,3.4,4.5)+ell(0,-54,1.8,3.6)
L['leuchter']=g("translate(0,-6)",s)
# Tisch mit Silhouetten; Kerze unter der Flamme
def karaffe(x,y,s=1): return g(f"translate({x} {y}) scale({s})",path("M-5,-52L5,-52L4,-46C4,-34 15,-28 15,-12C15,-4 11,0 6,0L-6,0C-11,0 -15,-4 -15,-12C-15,-28 -4,-34 -4,-46Z")+path("M4,-45C16,-46 20,-32 13,-24L10,-26C15,-32 12,-41 4,-40Z")+ell(0,-14,8,5.4,B))
def glas(x,y,s=1): return g(f"translate({x} {y}) scale({s})",path("M-7,-32C-9,-20 -6,-14 -1,-13L-1,-2L-7,0L7,0L1,-2L1,-13C6,-14 9,-20 7,-32Z")+path("M-5.6,-26C-6.4,-20 -4,-16 0,-16C4,-16 6.4,-20 5.6,-26Z",B))
def schale(x,y,w,h): return path(f"M{x-w},{y-h}C{x-w*.9},{y-h*.2} {x-w*.4},{y-h*.14} {x-w*.3},{y}L{x+w*.3},{y}C{x+w*.4},{y-h*.14} {x+w*.9},{y-h*.2} {x+w},{y-h}Z")
def chink(x,y,s=1): return g(f"translate({x} {y}) scale({s})",path("M-15,0C-17,-9 -8,-13 -3,-17C-4,-20 -3,-23 0,-23C3,-23 4,-20 3,-17C8,-13 17,-9 15,0Z")+line("M-2,-15C-4,-10 -8,-6 -9,-2M0,-15L0,-2M2,-15C4,-10 8,-6 9,-2",.9,B))
T=58
s=path(f"M-300,{T}L300,{T}L300,300L-300,300Z")
s+=rect(-3.6,13,7.2,T-13)+path(f"M-9,{T-10}L9,{T-10}L6,{T-4}L14,{T}L-14,{T}L-6,{T-4}Z")+line("M0,8L0,14",1.1)
s+=karaffe(-46,T,1.05)+glas(-24,T,.86)+glas(27,T,.86)
s+=schale(-84,T,20,11)+chink(-94,T-9,.8)+chink(-76,T-9,.8)+chink(-85,T-16,.8)
s+=path(f"M44,{T-6}L96,{T-6}L90,{T}L50,{T}Z")+path(f"M47,{T-7}C52,{T-18} 88,{T-18} 93,{T-7}Z")+''.join(line(f"M{x},{T-14}l5,5",1,B) for x in (56,64,72,80))
s+=karaffe(118,T,1.2)+glas(142,T,.92)+schale(170,T,18,12)+''.join(circ(170+x,T-13-yy,5) for x,yy in((-10,0),(0,1),(10,0),(-5,8),(5,8)))
s+=glas(-114,T,.95)+schale(-146,T,22,10)+''.join(circ(-146+x,T-12-yy,4.4) for x,yy in((-13,0),(-4,0),(5,0),(13,0),(-8,7),(1,7),(9,7)))+karaffe(-184,T,1.1)
# Tischtuch-Kante: Zackenspitze mit Loechern
for i in range(-22,23):
    x=i*14; s+=leaf(x,T+12,7,1.9,-90,B)+circ(x+7,T+9,1.1,B)
L['tafel']=s
# Stuehle vorn, Luecke in der Mitte
def stuhl(x,y,s=1):
    q=path("M-26,150L-27,-6C-34,-40 -18,-58 0,-62C18,-58 34,-40 27,-6L26,150Z")+path("M-19,-10C-24,-36 -12,-47 0,-50C12,-47 24,-36 19,-10C12,-5 -12,-5 -19,-10Z",B)
    q+=path("M-15,-13C-18,-33 -9,-41 0,-44C9,-41 18,-33 15,-13C9,-9 -9,-9 -15,-13Z")
    for yy,xx in ((-32,0),(-24,-6),(-24,6),(-17,0)): q+=circ(xx,yy,1.3,B)
    return g(f"translate({x} {y}) scale({s})",q)
L['stuehle']=''.join(stuhl(x,108,s) for x,s in ((-172,1.15),(-102,1.1),(102,1.1),(172,1.15)))+path("M-300,119L300,119L300,300L-300,300Z")
for k,v in L.items():
    open(f'svg/{k}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -125 400 250" width="2048" height="1280"><rect x="-200" y="-125" width="400" height="250" fill="#000"/>{v}</svg>')
print(list(L))
