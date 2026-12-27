import math,random,os
D='/home/user/timi/kunden/kogan/material/prototyp-kino/assets/illu/';os.makedirs(D,exist_ok=True)
def wob(cx,cy,r,w,seed,n=80,sy=1):
    random.seed(seed);p=[random.uniform(0,6.28) for _ in range(4)];o=[]
    for i in range(n):
        t=2*math.pi*i/n;k=r*(1+w*(math.sin(3*t+p[0])+.7*math.sin(5*t+p[1])+.4*math.sin(9*t+p[2])))
        o.append(f"{cx+k*math.cos(t):.1f},{cy+k*sy*math.sin(t):.1f}")
    return "M"+"L".join(o)+"Z"
pt=lambda d,f,e='':f'<path d="{d}" fill="{f}" {e}/>'
lay=lambda s,t='',c='s':f'<g filter="url(#{c})"{" transform="+chr(34)+t+chr(34) if t else ""}>{s}</g>'
def leaf(x,y,l,b,r,f): return f'<path transform="translate({x:.1f} {y:.1f}) rotate({r:.0f})" d="M0,0C{l*.3},{-b} {l*.75},{-b*.8} {l},0C{l*.75},{b*.8} {l*.3},{b} 0,0Z" fill="{f}"/>'
def teller(f1='#8d0812',f2='#a80c16',loch='#56050f'):
    s=lay(f'<circle cx="300" cy="300" r="248" fill="{f1}"/>'+''.join(leaf(300+218*math.cos(a),300+218*math.sin(a),22,5,math.degrees(a),loch) for a in [2*math.pi*i/40 for i in range(40)]))
    return s+lay(f'<circle cx="300" cy="300" r="196" fill="{f2}"/>')
def out(n,s):
    open(D+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#22030a" flood-opacity=".55"/></filter><filter id="k" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#22030a" flood-opacity=".5"/></filter></defs>{s}</svg>')
# 1 Kchatschapuri Kogan
s=teller()+lay(pt(wob(300,300,182,.012,3),'#c9621a'))+lay(pt(wob(300,300,158,.018,8),'#f0a53a'))+lay(pt(wob(300,300,140,.03,5),'#ffcf74'))
random.seed(5)
for i in range(13):
    a=random.uniform(0,6.28);r=random.uniform(15,118);s+=lay(pt(wob(300+r*math.cos(a),300+r*math.sin(a),random.uniform(9,17),.09,i,30),'#8fa3a0' if i%3 else '#f4ead6'),c='k')
for i in range(8):
    a=2*math.pi*i/8+.2;r=88 if i%2 else 62;x=300+r*math.cos(a);y=300+r*math.sin(a);q=math.degrees(a)+90
    f='<path d="M0,-34C16,-22 27,-6 24,10C20,26 -20,26 -24,10C-27,-6 -16,-22 0,-34Z" fill="#5a1533"/><path d="M0,-24C12,-14 20,-3 17,9C14,19 -14,19 -17,9C-20,-3 -12,-14 0,-24Z" fill="#f3b9a0"/><path d="M0,-14C8,-8 12,0 11,7C8,14 -8,14 -11,7C-12,0 -8,-8 0,-14Z" fill="#d3303a"/>'+''.join(f'<circle cx="{u}" cy="{v}" r="1.5" fill="#ffe2ae"/>' for u,v in((-5,3),(0,-3),(5,3),(0,7),(-3,-1),(4,-2)))
    s+=lay(f'<g transform="translate({x:.0f} {y:.0f}) rotate({q:.0f})">{f}</g>',c='k')
out('kchatschapuri-kogan',s)
# 2 Chinkali von oben
def chin(x,y,r,rot,seed):
    n=19;q=pt(wob(0,0,r,.012,seed),'#f3dcb8')
    for i in range(n):
        a=2*math.pi*i/n;x1,y1=r*.2*math.cos(a),r*.2*math.sin(a);x2,y2=r*.93*math.cos(a+.34),r*.93*math.sin(a+.34);cx,cy=r*.62*math.cos(a+.02),r*.62*math.sin(a+.02)
        x3,y3=r*.9*math.cos(a+.5),r*.9*math.sin(a+.5)
        q+=f'<path d="M{x1:.1f},{y1:.1f}Q{cx:.1f},{cy:.1f} {x2:.1f},{y2:.1f}L{x3:.1f},{y3:.1f}Q{cx*1.02:.1f},{cy*1.02+1:.1f} {x1:.1f},{y1:.1f}Z" fill="#d9a56a"/>'
    return lay(f'<g transform="translate({x} {y}) rotate({rot})">{q}</g>')+lay(f'<g transform="translate({x} {y}) rotate({rot})">{pt(wob(0,0,r*.27,.05,seed+4,40),"#fff1d8")}<circle r="{r*.09}" fill="#d9a56a"/></g>',c='k')
s=teller()+chin(300,196,72,0,1)+chin(400,268,72,40,2)+chin(362,388,72,80,3)+chin(238,388,72,10,4)+chin(200,268,72,130,5)
random.seed(3);s+=lay(''.join(f'<circle cx="{300+random.gauss(0,16):.0f}" cy="{300+random.gauss(0,16):.0f}" r="2.6" fill="#22030a"/>' for _ in range(16)))
out('chinkali',s)
# 3 Badridjani
s=teller()
def rolle(x,y,r):
    q=pt("M-78,-26C-60,-38 60,-38 78,-26C90,-12 90,12 78,26C60,38 -60,38 -78,26C-90,12 -90,-12 -78,-26Z",'#4a1038')+pt("M-64,-20C-40,-28 30,-29 62,-21L60,-14C30,-21 -40,-20 -62,-12Z",'#7a2558')+pt("M-60,14C-30,22 30,22 60,14L60,18C30,27 -30,27 -60,19Z",'#6a1c4c')
    e='<ellipse cx="78" cy="0" rx="17" ry="27" fill="#e7b98a"/><path d="M78,-17C90,-14 90,14 78,16C68,14 68,-8 77,-9C84,-8 84,7 78,8" fill="none" stroke="#a8672f" stroke-width="5" stroke-linecap="round"/>'
    return lay(f'<g transform="translate({x} {y}) rotate({r})">{q}{e}</g>')
for i,(x,y) in enumerate(((262,190),(330,262),(262,334),(330,406))): s+=rolle(x,y,-14)
random.seed(9)
for i in range(46):
    a=random.uniform(0,6.28);r=170*math.sqrt(random.random());x=300+r*math.cos(a);y=300+r*math.sin(a);s+=lay(f'<g transform="translate({x:.0f} {y:.0f}) rotate({random.randint(0,360)})"><path d="M0,-8C6,-4 7,4 0,7C-7,4 -6,-4 0,-8Z" fill="#ff2b2b"/><circle cx="-1.6" cy="-1" r="1.6" fill="#ffd9c8"/></g>',c='k')
for i in range(12):
    a=random.uniform(0,6.28);r=165*math.sqrt(random.random());x=300+r*math.cos(a);y=300+r*math.sin(a);s+=lay(''.join(leaf(x,y,15,6,q,'#6f9a3a') for q in(20,90,160)),c='k')
out('badridjani',s)
# 4 Mzwadi
s=teller()
random.seed(2)
for x,y,r in((210,400,40),(262,440,34),(392,190,38),(345,150,30)):
    s+=lay(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#f7d9e0" stroke-width="7"/><circle cx="{x}" cy="{y}" r="{r-9}" fill="none" stroke="#c4476b" stroke-width="3.4"/>',c='k')
def spiess(dy):
    q=lay(f'<path d="M36,{300+dy}L566,{300+dy}" stroke="#e9c9a0" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="{300+dy}" r="13" fill="none" stroke="#e9c9a0" stroke-width="6"/>',c='k')
    for i in range(6):
        x=136+i*66;q+=lay(pt(wob(x,300+dy,35,.05,i+dy,40),['#a8481a','#b95a20','#8f3a14'][i%3])+''.join(f'<path d="M{x-22+j*14},{300+dy-20}l12,40" stroke="#3d1008" stroke-width="5" stroke-linecap="round"/>' for j in range(3)))
    return q
s+=f'<g transform="rotate(-24 300 300)">{spiess(-46)}{spiess(46)}</g>'
for i in range(12):
    a=random.uniform(0,6.28);r=170;x=300+r*math.cos(a);y=300+r*math.sin(a);s+=lay(''.join(leaf(x,y,17,6,q,'#6f9a3a') for q in(200,270,330)),c='k')
out('mzwadi',s)
# 5 Adscharuli
s=lay('<rect x="20" y="262" width="560" height="76" rx="38" fill="#56050f"/>')+lay('<circle cx="300" cy="300" r="236" fill="#6b0712"/>')+lay('<circle cx="300" cy="300" r="206" fill="#d5310f"/>')
random.seed(14);pos=[]
while len(pos)<34:
    a=random.uniform(0,6.28);r=172*math.sqrt(random.random());x=300+r*math.cos(a);y=300+r*math.sin(a)
    if all((x-u)**2+(y-v)**2>44**2 for u,v in pos): pos.append((x,y))
    elif random.random()<.002: break
for i,(x,y) in enumerate(pos):
    r=random.randint(0,180)
    q=['<circle r="30" fill="#4a1038"/><circle r="24" fill="#f2dfa8"/><g fill="#b98a3c"><circle cx="-8" cy="-5" r="2.2"/><circle cx="8" cy="-6" r="2.2"/><circle cx="0" cy="9" r="2.2"/><circle cx="-10" cy="7" r="2.2"/><circle cx="11" cy="6" r="2.2"/></g>','<rect x="-24" y="-20" width="48" height="40" rx="9" fill="#ffcf5c"/><path d="M-16,-10L12,-12" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round"/>','<path d="M-30,8C-24,-22 24,-22 30,8C20,-2 -20,-2 -30,8Z" fill="#7fae3a"/>','<path d="M-28,10C-26,-24 26,-24 28,10Z" fill="#ff2a1a"/><path d="M-18,6C-14,-12 14,-12 18,6Z" fill="#ff8a5c"/>'][i%4]
    s+=lay(f'<g transform="translate({x:.0f} {y:.0f}) rotate({r})">{q}</g>',c='k')
for i in range(10):
    a=random.uniform(0,6.28);r=170*math.sqrt(random.random());x=300+r*math.cos(a);y=300+r*math.sin(a);s+=lay(''.join(leaf(x,y,17,6,q,'#c5e07a') for q in(20,90,160)),c='k')
out('adscharuli',s)
