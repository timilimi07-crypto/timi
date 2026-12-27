"""Papierlaternen: ausgeschnittene Motive im Sechseck, dahinter Licht. L = Loch (schwarz), P = Papier (weiss)."""
import math
L,P='#000','#fff'
def kreis(x,y,r,f=L): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{f}"/>'
def ell(x,y,a,b,r=0,f=L): return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{a}" ry="{b}" fill="{f}"'+(f' transform="rotate({r} {x:.1f} {y:.1f})"' if r else '')+'/>'
def w(d,f=L): return f'<path d="{d}" fill="{f}"/>'
def l(d,b=3,f=P): return f'<path d="{d}" fill="none" stroke="{f}" stroke-width="{b}" stroke-linecap="round" stroke-linejoin="round"/>'
def g(t,s): return f'<g transform="{t}">{s}</g>'
def blatt(x,y,la,b,r,f=L,ader=True):
    s=w(f'M0,0C{la*.3:.1f},{-b} {la*.75:.1f},{-b*.8:.1f} {la},0C{la*.75:.1f},{b*.8:.1f} {la*.3:.1f},{b} 0,0Z',f)
    if ader: s+=l(f'M{la*.15:.1f},0H{la*.8:.1f}',1.6,P if f==L else L)
    return g(f'translate({x} {y}) rotate({r})',s)
def po(r,a): a=math.radians(a); return r*math.cos(a),r*math.sin(a)
def ring(n,r,f): return ''.join(f(*po(r,360*i/n-90),360*i/n-90) for i in range(n))

M={}
# Granatapfel
s=w('M-14,-44L-22,-66L-9,-56L0,-70L9,-56L22,-66L14,-44Z')+kreis(0,2,48)
for i in range(6):
    a=60*i-90; s+=l('M0,2L%.1f,%.1f'%(po(48,a)[0],po(48,a)[1]+2),3.4)
    for r,d in((22,30),(35,17),(35,43)): x,y=po(r,a+d); s+=ell(x,y+2,4.6,6.4,round(a+d+90),P)
M['vorspeisen']=s
# Suppenschale mit Dampf
s=w('M-58,4H58C56,40 34,56 14,58V64H-14V58C-34,56 -56,40 -58,4Z')+l('M-46,18H46',2.6)
s+=''.join(w(f'M{x},24l6,8l-6,8l-6,-8Z',P) for x in(-30,-10,10,30))
s+=''.join(l(f'M{x},-8C{x-14},-22 {x+14},-32 {x},-48C{x-7},-56 {x-3},-62 {x},-66',6,L) for x in(-24,0,24))
M['suppen']=s
# Tomatenscheibe mit Basilikum
s=blatt(26,-26,48,17,-52)+blatt(-26,-26,48,17,232)+blatt(0,-34,44,15,-90)+kreis(0,14,52,P)+kreis(0,14,47)+kreis(0,14,39,P)
for i in range(6): s+=g(f'translate(0 14) rotate({60*i})',w('M0,-6C-15,-16 -14,-34 0,-35C14,-34 15,-16 0,-6Z')+ell(-4,-24,2,3.4,0,P)+ell(5,-20,2,3.4,0,P))
M['salate']=s
# Schiffchen mit Ei
boot='M-80,3C-74,-5 -66,-6 -60,-14C-42,-38 -22,-44 0,-44C22,-44 42,-38 60,-14C66,-6 74,-5 80,3C74,9 66,8 60,14C42,38 22,44 0,44C-22,44 -42,38 -60,14C-66,8 -74,9 -80,3Z'
def schiff(k=1):
    s=w(boot)+w('M-50,0C-42,-20 -24,-31 0,-31C24,-31 42,-20 50,0C42,20 24,31 0,31C-24,31 -42,20 -50,0Z',P)
    s+=w('M-43,0C-38,-13 -28,-20 -16,-23C-6,-28 8,-22 18,-24C30,-20 38,-12 43,0C38,14 26,20 14,23C4,27 -8,21 -20,23C-32,17 -40,10 -43,0Z')
    s+=kreis(-13,1,14.5,P)+kreis(-13,1,11.8)+l('M-20,-3C-18,-7 -14,-8 -11,-7',2.2)
    s+=g('translate(17 -3) rotate(24)',f'<rect x="-8" y="-7" width="16" height="13" rx="1.5" fill="{P}"/><rect x="-5.4" y="-4.4" width="10.8" height="7.8" fill="{L}"/>')+kreis(6,14,2,P)+kreis(27,11,1.8,P)+kreis(4,-16,1.8,P)
    return g(f'rotate(-16) scale({k})',s+''.join(l(f'M{x},{-y}L{x*.9:.0f},{-y+7}M{x},{y}L{x*.9:.0f},{y-7}',2.4) for x,y in((-44,31),(-24,39),(0,42),(24,39),(44,31))))
def aehre(x,y,r): return g(f'translate({x} {y}) rotate({r})',l('M0,0V-34',2.4,L)+''.join(blatt(0,-10-7*i,12,3.6,a,L,False) for i in range(4) for a in(-150,-30))+blatt(0,-34,13,3.6,-90,L,False))
M['teiggerichte']=g('translate(0 -14)',schiff(.94))+aehre(-26,72,-24)+aehre(0,76,0)+aehre(26,72,24)
# Spieße
def spiess(r):
    s=l('M-70,0H74',3.6,L)+kreis(-74,0,5.5)
    for i,x in enumerate((-48,-24,0,24,48)): s+=(f'<rect x="{x-10}" y="-12" width="20" height="24" rx="5" fill="{L}"/>'+l(f'M{x-4},-6V6M{x+4},-6V6',2) if i%2==0 else ell(x,0,7,15)+l(f'M{x},-9V9',2))
    return g(f'rotate({r})',s)
M['hauptgerichte']=g('translate(0 -23) scale(1.1 1.35)',spiess(-14))+g('translate(0 27) scale(1.1 1.35)',spiess(-14))
# Fisch
s=w('M-62,0C-42,-34 10,-40 38,0C10,40 -42,34 -62,0Z')+w('M36,0L68,-28C60,-8 60,8 68,28Z')+kreis(-40,-6,5,P)+l('M-26,-20C-18,-8 -18,8 -26,20',3)
s+=''.join(l(f'M{x},{-7+dy}C{x+7},{-4+dy} {x+7},{4+dy} {x},{7+dy}',2.4) for x,dy in((-10,-11),(-10,6),(4,-14),(4,0),(4,14),(18,-6),(18,8)))
s+=''.join(l(f'M{-48+i*32},58q8,-9 16,0t16,0',3.4,L) for i in range(3))
M['kinder']=s
# Weinkrug mit Reben
krug='M-13,-62H13V-54C13,-46 40,-36 40,-6C40,28 16,52 0,68C-16,52 -40,28 -40,-6C-40,-36 -13,-46 -13,-54Z'
M['weine']=w(krug)+l('M-39,-8C-22,-18 -14,2 4,-8C18,-16 26,-8 39,-8',4)
# Flasche und Glas
s=w('M-34,-66H-18V-40C-18,-30 -8,-26 -8,-10V62H-44V-10C-44,-26 -34,-30 -34,-40Z')+l('M-34,-52H-18',2.6)+w('M-38,4H-14V36H-38Z',P)+g('translate(-26 20) scale(.42)',w('M0,-23L20,-11.5V11.5L0,23L-20,11.5V-11.5Z'))
s+=w('M8,-10H50L44,62H14Z')+l('M11,10H47',3)+''.join(kreis(x,y,r,P) for x,y,r in((22,46,3.2),(34,38,2.6),(26,28,2.4),(37,22,3),(30,54,2)))
M['getraenke']=s
# Kchatschapuri-Formen
rand=''.join(l('M%.1f,%.1fL%.1f,%.1f'%(*po(56,a),*po(48,a+6)),2.4) for a in range(0,360,20))
M['imeruli']=kreis(0,0,58)+rand+ring(8,8,lambda x,y,a:l('M%.1f,%.1fQ%.1f,%.1f %.1f,%.1f'%(x,y,*po(24,a+30),*po(36,a+14)),3))+kreis(0,0,5,P)
fl=[(-20,-18,13,9,20),(12,-24,11,7,-15),(24,2,10,12,10),(-4,4,14,10,-20),(-28,14,9,8,0),(4,28,15,9,8),(28,26,6,5,0),(-14,34,6,5,0),(-6,-36,7,5,0),(-34,-4,5,6,0)]
M['megruli']=kreis(0,0,58)+rand+kreis(0,0,44,P)+kreis(0,0,41)+''.join(ell(x,y,a,b,r,P) for x,y,a,b,r in fl)+''.join(ell(x,y,a*.5,b*.5,r) for x,y,a,b,r in fl if a>8)
M['adjaruli']=schiff(1.02)
def feige(x,y,r): return g(f'translate({x:.1f} {y:.1f}) rotate({r:.0f})',w('M0,-17C5,-10 14,-4 14,5C14,14 7,17 0,17C-7,17 -14,14 -14,5C-14,-4 -5,-10 0,-17Z',P)+w('M0,-8C3,-4 8,0 8,5C8,10 4,12 0,12C-4,12 -8,10 -8,5C-8,0 -3,-4 0,-8Z')+''.join(kreis(a,b,1.3,P) for a,b in((-3,3),(3,3),(0,8),(0,-1))))
M['kogan']=kreis(0,0,58)+rand+kreis(0,0,45,P)+kreis(0,0,42)+ring(5,25,lambda x,y,a:feige(x,y,a+90))+ell(0,0,6,5,20,P)
# Chinkali
s=w('M-11,-40C-15,-58 -9,-68 0,-68C9,-68 15,-58 11,-40Z')+w('M-13,-36C-20,-14 -66,-6 -68,28C-68,50 -34,54 0,54C34,54 68,50 68,28C66,-6 20,-14 13,-36Z')
for e in(-52,-34,-17,0,17,34,52): s+=l(f'M{e*.17:.1f},-33C{e*.25:.1f},-12 {e*.9:.1f},-8 {e},{30-abs(e)*.18:.0f}',2.8)
s+=l('M-4,-62V-44M4,-62V-44',2.2)+l('M-60,68H60',5,L)
M['chinkali']=s
# Tafel (Supra)
s=w('M-70,18H70L60,30C40,24 20,36 0,30C-20,24 -40,36 -60,30Z')+l('M-48,34V66M48,34V66',6,L)+w('M-4,-24H4V14H-4Z')+w('M0,-54C9,-42 9,-32 0,-28C-9,-32 -9,-42 0,-54Z')
s+=w('M-62,4H-22C-24,14 -60,14 -62,4Z')+w('M-56,0C-54,-14 -30,-14 -28,0Z')+w('M22,4H62C60,14 24,14 22,4Z')+''.join(kreis(x,y,5) for x,y in((32,-3),(42,-3),(52,-3),(37,-12),(47,-12)))
M['supra']=s
# Zwei Gläser (Tamada)
def glas(x,r): return g(f'translate({x} 4) rotate({r})',w('M-20,-46H20C22,-18 12,-4 3,0V34H16V40H-16V34H-3V0C-12,-4 -22,-18 -20,-46Z')+l('M-19,-30C-8,-36 6,-24 19,-31',3))
M['tamada']=glas(-27,14)+glas(27,-14)+''.join(l('M%.1f,%.1fL%.1f,%.1f'%(po(12,a)[0],po(12,a)[1]-54,po(22,a)[0],po(22,a)[1]-54),3.4,L) for a in(-140,-90,-40))
# Hafen (Impressum)
s=w('M-2,-68H2V26H-2Z')+w('M8,-58C34,-34 44,-10 46,16H8Z')+w('M-8,-44C-26,-24 -36,-4 -40,16H-8Z')+w('M-54,28H56C50,44 40,50 30,50H-32C-42,50 -50,42 -54,28Z')
s+=''.join(l(f'M{-64+i*32},64q8,-9 16,0t16,0',3.6,L) for i in range(4))+''.join(kreis(x,39,3.4,P) for x in(-24,0,24))
M['hafen']=s
# Schlüsselloch (Datenschutz)
s=kreis(0,-14,20)+w('M-9,0H9L18,48H-18Z')+ring(12,46,lambda x,y,a:g(f'translate({x*1.18:.1f} {y*1.18:.1f}) rotate({a:.0f})',w('M-8,0L0,-3.4L12,0L0,3.4Z')))
M['schloss']=s
# Leerer Stuhl (404)
s=w('M-30,14V-32C-30,-58 30,-58 30,-32V14Z')+w('M-20,8V-30C-20,-46 20,-46 20,-30V8Z',P)+''.join(kreis(x,y,3.2) for x,y in((0,-32),(-9,-20),(9,-20),(0,-8),(-9,2),(9,2)))+w('M-38,18H38V30H-38Z')+l('M-32,34V68M32,34V68',7,L)
M['stuhl']=s

HEX='0,-115.5 100,-57.7 100,57.7 0,115.5 -100,57.7 -100,-57.7'
def laterne(n,klasse='',alt=''):
    rahmen=''
    for i in range(6):  # Lochkranz am Rand, sechs Seiten wie im Logo-Rahmen
        rahmen+=g(f'rotate({60*i})',''.join(f'<path d="M{x},-89l5,-2.6l5,2.6l-5,2.6Z" fill="{L}"/>' for x in(-41,-27,-13,1,15,29))+kreis(0,-103,0.01) if 0 else g('rotate(30)',''.join(f'<path d="M{x},-86.5l5,-2.6l5,2.6l-5,2.6Z" fill="{L}"/>' for x in(-40,-26.4,-12.8,.8,14.4,28))))
    rolle=f'role="img" aria-label="{alt}"' if alt else 'aria-hidden="true"'
    return f'''<svg class="laterne {klasse}" viewBox="-100 -115.5 200 231" {rolle}><defs><radialGradient id="g-{n}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="104"><stop offset="0" stop-color="#ffe6a6"/><stop offset=".34" stop-color="#ffb648"/><stop offset=".72" stop-color="#f2411a"/><stop offset="1" stop-color="#fd0202"/></radialGradient><radialGradient id="p-{n}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="116"><stop offset="0" stop-color="#8e0912"/><stop offset="1" stop-color="#4a050d"/></radialGradient><mask id="m-{n}" maskUnits="userSpaceOnUse" x="-100" y="-116" width="200" height="232"><polygon points="{HEX}" fill="{P}"/>{rahmen}{M[n]}</mask><filter id="s-{n}" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.6" flood-color="#22030a" flood-opacity=".7"/></filter></defs><polygon points="{HEX}" fill="#6b0b10"/><polygon class="licht" points="{HEX}" fill="url(#g-{n})"/><g filter="url(#s-{n})"><polygon points="{HEX}" fill="url(#p-{n})" mask="url(#m-{n})"/></g></svg>'''
if __name__=='__main__':
    import sys
    open(sys.argv[1],'w').write('<body style="background:#FAF1EE;margin:0;display:grid;grid-template-columns:repeat(6,200px);gap:14px">'+''.join(laterne(n) for n in M))
