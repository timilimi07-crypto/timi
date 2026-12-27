# python -m pip install bpy numpy scipy pillow (Python 3.13); python scene.py fmt=d|m t=noon|gold|night cam=top|low|fest spp=96 pct=100 out=./r_d_noon; danach post.py
import bpy,sys,json,math,numpy as np
from mathutils import Vector
sys.path.insert(0,'./');from wing import outline
A=dict(a.split('=') for a in sys.argv[1:])
FMT=A.get('fmt','d');TIME=A.get('t','noon');CAM=A.get('cam','top');SPP=int(A.get('spp',48));PCT=int(A.get('pct',50));OUT=A['out']
rng=np.random.default_rng(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;S.render.engine='CYCLES';C=S.cycles;C.samples=SPP;C.use_denoising=True;C.device='CPU';C.max_bounces=12;C.transmission_bounces=12;C.use_adaptive_sampling=True;C.adaptive_threshold=.03
C.sample_clamp_indirect=4
S.render.resolution_percentage=PCT
D=FMT=='d'
S.render.resolution_x,S.render.resolution_y=(1920,1080) if D else (900,1800)
FW,FH=(45,25.3125) if D else (20.4,40.8)
# --- Layout
if D: deck=(3.2,23.4,-13.4,1.3);TC=Vector((12.7,-6.3));SPAN=8.3;TR=math.radians(9);green=(-6.2,6.6,6.2,4.1);flag=(-4.2,7.0)
else: deck=(-10.6,10.6,-16.6,-1.0);TC=Vector((0,-9.0));SPAN=8.9;TR=math.radians(6);green=(2.2,7.6,6.0,4.4);flag=(3.4,8.4)
def mat(name,base=(.8,.8,.8),rough=.6,emit=None,es=0,trans=0,metal=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*base,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Transmission Weight'].default_value=trans
    if emit: b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=es
    return m
def mesh(name,v,f,m,col=None,smooth=False):
    me=bpy.data.meshes.new(name);v=np.asarray(v,'f');f=np.asarray(f,'i')
    me.vertices.add(len(v));me.vertices.foreach_set('co',v.ravel())
    k=f.shape[1];me.loops.add(f.size);me.loops.foreach_set('vertex_index',f.ravel());me.polygons.add(len(f))
    me.polygons.foreach_set('loop_start',np.arange(len(f),dtype='i')*k)
    if col is not None:
        a=me.attributes.new('Col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype('f').ravel())
    me.update();me.validate()
    if smooth: me.polygons.foreach_set('use_smooth',np.ones(len(f),dtype=bool))
    me.materials.append(m);o=bpy.data.objects.new(name,me);S.collection.objects.link(o);return o
def inst(o,loc,rz=0,sc=1,rx=0,ry=0):
    n=bpy.data.objects.new(o.name,o.data);S.collection.objects.link(n);n.location=loc;n.rotation_euler=(rx,ry,rz);n.scale=(sc,)*3 if np.isscalar(sc) else sc;return n
def noise2(x,y,seed,f):
    r=np.random.default_rng(seed);z=0*x
    for i in range(9):
        a=r.uniform(0,6.283);k=f*r.uniform(.6,1.6);z=z+np.sin((x*np.cos(a)+y*np.sin(a))*k+r.uniform(0,6.28))
    return z/5
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def blob(x,y,cx,cy,rx,ry,seed,am=.12):
    a=np.arctan2((y-cy)/ry,(x-cx)/rx);r=np.hypot((x-cx)/rx,(y-cy)/ry);rr=np.random.default_rng(seed)
    w=1+sum(am/(k)*np.sin(k*a+rr.uniform(0,6.28)) for k in range(2,6));return (r-w)*min(rx,ry)
GR=lambda x,y:blob(x,y,*green,3,.10)
B=[(-14.6,6.4,2.2,1.7,5),(-1.6,1.4,2.1,1.0,9),(2.7,9.9,2.3,1.2,12)] if D else [(-6.6,8.8,2.5,3.0,5),(6.9,1.9,2.6,1.25,9)]
def bunk(x,y): return np.min([blob(x,y,*b[:4],b[4],.2) for b in B],0)
def fair(x,y): 
    if D: return np.abs(y-(-7.4+.08*(x+20)+1.0*np.sin(x*.12)))-8.2
    return np.abs(x+1.0-1.5*np.sin(y*.12))-7.6
def h(x,y):
    z=.28*noise2(x,y,1,.22)+.03*noise2(x,y,2,1.1)
    g=GR(x,y);z=z*(1-.7*ss(1.5,-1.5,g))+.32*ss(1.6,-.6,g)
    b=bunk(x,y);z=z-.75*ss(.05,-1.0,b)+.2*np.exp(-((b-.35)/.45)**2)
    dx=np.maximum(np.maximum(deck[0]-x,x-deck[1]),np.maximum(deck[2]-y,y-deck[3]))
    z=z*ss(-.2,2.5,dx)-.12*ss(.6,-.1,dx);return z
# --- Gelände
nx,ny=(1150,660) if D else (560,1000);ex=(38,24) if D else (17,28)
X,Y=np.meshgrid(np.linspace(-ex[0],ex[0],nx),np.linspace(-ex[1],ex[1],ny));x,y=X.ravel(),Y.ravel();Z=h(x,y)
g=GR(x,y);b=bunk(x,y);fa=fair(x,y);n1=noise2(x,y,4,.5);n2=noise2(x,y,5,2.4)
c=lambda r,g_,b_:np.array([r,g_,b_])
rough=c(.050,.098,.022)*(1+.22*n1+.13*n2)[:,None]+c(.028,.016,0)*np.clip(n2+n1*.5,0,1)[:,None]
u=(x*math.cos(.52)+y*math.sin(.52)) if D else (x*math.cos(.9)+y*math.sin(.9))
st=ss(-.25,.25,np.sin(u*math.pi/1.9));fw=(c(.052,.150,.030)*(1-st)[:,None]+c(.100,.222,.050)*st[:,None])*(1+.07*n1+.05*n2)[:,None]
s2=ss(-.3,.3,np.sin((x*math.cos(-.35)+y*math.sin(-.35))*math.pi/.62));gr=(c(.100,.262,.078)*(1-s2)[:,None]+c(.150,.335,.108)*s2[:,None])*(1+.03*n1)[:,None]
sand=c(.74,.62,.43)*(1+.03*n2)[:,None]
def mx(a,b_,t): return a*(1-t[:,None])+b_*t[:,None]
col=mx(rough,fw,ss(.12,-.12,fa+.15*n2));col=mx(col,c(.066,.178,.040)*(1+.08*n2)[:,None],ss(1.35,1.2,g));col=mx(col,gr,ss(.06,-.06,g));col=mx(col,sand,ss(.03,-.05,b))
I=np.arange(nx*ny).reshape(ny,nx);F=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,1:],I[1:,:-1]],-1).reshape(-1,4)
m=mat('ground',rough=.9);nt=m.node_tree;N=nt.nodes;L=nt.links;bs=N['Principled BSDF'];bs.inputs['Specular IOR Level'].default_value=.15
at=N.new('ShaderNodeAttribute');at.attribute_name='Col'
tx=N.new('ShaderNodeTexCoord');ns=N.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=9;ns.inputs['Detail'].default_value=9;ns.inputs['Roughness'].default_value=.8
L.new(tx.outputs['Object'],ns.inputs['Vector']);mr=N.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=.3;mr.inputs['From Max'].default_value=.7;mr.inputs['To Min'].default_value=.62;mr.inputs['To Max'].default_value=1.38;L.new(ns.outputs[0],mr.inputs[0])
mm=N.new('ShaderNodeVectorMath');mm.operation='SCALE';L.new(at.outputs['Color'],mm.inputs[0]);L.new(mr.outputs[0],mm.inputs['Scale']);L.new(mm.outputs[0],bs.inputs['Base Color'])
bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.55;bp.inputs['Distance'].default_value=.05;L.new(ns.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],bs.inputs['Normal'])
mesh('ground',np.c_[x,y,Z],F,m,col,True)
# --- Halme im Rough
nb=(260000 if D else 170000);bx=rng.uniform(-ex[0]*.8,ex[0]*.8,nb);by=rng.uniform(-ex[1]*.8,ex[1]*.8,nb)
dd=np.maximum(np.maximum(deck[0]-bx,bx-deck[1]),np.maximum(deck[2]-by,by-deck[3]))
k=(fair(bx,by)>.1)&(GR(bx,by)>1.3)&(bunk(bx,by)>.12)&(dd>.25);k|=((bunk(bx,by)>.02)&(bunk(bx,by)<.35)&(GR(bx,by)>.5)&(dd>.25));bx,by=bx[k],by[k];n=len(bx);bz=h(bx,by)
a=rng.uniform(0,6.28,n);l=rng.uniform(.10,.34,n);w=.013;t=rng.uniform(.3,1.0,n)*l;a2=rng.uniform(0,6.28,n)
v=np.empty((n,3,3));v[:,0]=np.c_[bx+np.cos(a)*w,by+np.sin(a)*w,bz];v[:,1]=np.c_[bx-np.cos(a)*w,by-np.sin(a)*w,bz];v[:,2]=np.c_[bx+np.cos(a2)*t,by+np.sin(a2)*t,bz+l]
cc=np.repeat(np.c_[rng.uniform(.07,.22,n),rng.uniform(.15,.26,n),rng.uniform(.03,.06,n)],3,0)
def attrmat(name,r=.8,tl=0):
    m=mat(name,rough=r);a=m.node_tree.nodes.new('ShaderNodeAttribute');a.attribute_name='Col';m.node_tree.links.new(a.outputs['Color'],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']);return m
mesh('blades',v.reshape(-1,3),np.arange(n*3).reshape(-1,3),attrmat('blade'),cc)
# --- Bäume (Küstenwald)
def tree(seed,conif=False):
    r=np.random.default_rng(seed);nl=15000
    if conif:
        z=r.uniform(0,1,nl)**.8;arm=r.integers(0,9,nl);ang=arm*.698+z*7+r.normal(0,.17,nl);rad=(1-z)*2.1*r.uniform(.15,1,nl)**.6+.05;P=np.c_[np.cos(ang)*rad,np.sin(ang)*rad,1.2+z*6.0-rad*.25];sz=.085;C0=np.array([.030,.075,.032])
    else:
        nbll=22;ce=np.c_[r.normal(0,1.15,nbll),r.normal(0,1.15,nbll),4.4+r.normal(0,.8,nbll)];i=r.integers(0,nbll,nl);d=r.normal(size=(nl,3));d/=np.linalg.norm(d,axis=1)[:,None];P=ce[i]+d*r.uniform(.75,1.05,nl)[:,None]*(.72+.35*(i%4)/3)[:,None];sz=.10;C0=np.array([.060,.135,.028])*np.array([1,1,1])
        if seed%3==0:C0=np.array([.085,.135,.024])
    d1=r.normal(size=(nl,3));d1[:,2]*=.5;d1/=np.linalg.norm(d1,axis=1)[:,None];d2=np.cross(d1,r.normal(size=(nl,3)));d2/=np.linalg.norm(d2,axis=1)[:,None]
    s=sz*r.uniform(.6,1.4,nl)[:,None];v=np.stack([P-d1*s,P+d2*s*.55,P+d1*s,P-d2*s*.55],1).reshape(-1,3)
    co=np.repeat(C0*r.uniform(.65,1.5,nl)[:,None],4,0);o=mesh('tree%d'%seed,v,np.arange(nl*4).reshape(-1,4),TM,co);return o
TM=attrmat('leaf',.6)
T=[tree(i) for i in range(1,5)]+[tree(20+i,True) for i in range(3)]
for o in T:o.location=(0,0,-60);o.hide_render=False
def forest(pts):
    for px,py,s in pts:
        i=rng.integers(0,7);inst(T[i],(px,py,float(h(np.array([px]),np.array([py]))[0])-.2),rng.uniform(0,6.28),s*rng.uniform(.8,1.15))
P=[]
if D:
    for px in np.arange(-34,36,2.3):
        for r_ in range(4):
            yy=14.7+r_*2.2+1.6*math.sin(px*.21)+rng.normal(0,.5)-(1.5 if px<-19 else 0);P.append((px+rng.normal(0,.5),yy,.95))
    for q in [(-22.6,-13.2,.8),(-20.4,-14.0,.7),(-24.5,8,.9),(-22.6,10.4,.9),(23.6,4.4,.75),(23.0,7.2,.9),(20.4,9.9,.8),(24.6,-14.5,.9),(16.6,11.6,.9)]:P.append(q)
else:
    for px in np.arange(-13,14,2.2):
        for r_ in range(4):P.append((px+rng.normal(0,.4),20.2+r_*2.2+1.0*math.sin(px*.4),.9))
    for q in [(-10.8,14.2,.8),(10.9,15.2,.85),(11.3,12.3,.7),(-11.3,3.4,.72),(11.2,-18.4,.7),(-11,-19.6,.8),(-11.6,17,.9)]:P.append(q)
forest(P)
# --- Terrasse
wood=mat('wood',(.30,.20,.125),.55);nt=wood.node_tree;oi=nt.nodes.new('ShaderNodeAttribute');oi.attribute_name='Col'
tc=nt.nodes.new('ShaderNodeTexCoord');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.2,22,22);nn=nt.nodes.new('ShaderNodeTexNoise');nn.inputs['Scale'].default_value=2.2;nn.inputs['Detail'].default_value=6
nt.links.new(tc.outputs['Object'],mp.inputs[0]);nt.links.new(mp.outputs[0],nn.inputs[0]);r1=nt.nodes.new('ShaderNodeMapRange');r1.inputs[1].default_value=.25;r1.inputs[2].default_value=.75;r1.inputs[3].default_value=.6;r1.inputs[4].default_value=1.35;nt.links.new(nn.outputs[0],r1.inputs[0])
sc_=nt.nodes.new('ShaderNodeVectorMath');sc_.operation='SCALE';nt.links.new(oi.outputs['Color'],sc_.inputs[0]);nt.links.new(r1.outputs[0],sc_.inputs['Scale']);nt.links.new(sc_.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
BF=np.array([[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])
def boxes(name,L_,m,cols=None):
    V=[];F_=[];K=[]
    for i,(x0,x1,y0,y1,z0,z1) in enumerate(L_):
        V+=[(a,b,c_) for a in(x0,x1) for b in(y0,y1) for c_ in(z0,z1)];F_.append(BF+8*i)
        if cols is not None:K+=[cols[i]]*8
    return mesh(name,V,np.vstack(F_),m,np.array(K) if cols is not None else None)
Q=[];K=[];yy=deck[2]
while yy<deck[3]-.05:
    x0=deck[0]
    x1s=sorted(rng.uniform(deck[0]+2,deck[1]-2,3))+[deck[1]]
    for x1 in x1s:
        Q.append((x0+.003,x1-.003,yy,yy+.178,-.1,.062));K.append(np.array([.285,.185,.115])*rng.uniform(.72,1.22)*np.array([1,rng.uniform(.95,1.03),rng.uniform(.9,1.06)]));x0=x1
    yy+=.186
boxes('deckbase',[(deck[0],deck[1],deck[2],deck[3],-.1,.045)],mat('db',(.02,.015,.01),1))
qv=[];qk=[]
for (a0,a1,b0,b1,_,z1),k_ in zip(Q,K):qv+=[(a0,b0,z1),(a1,b0,z1),(a1,b1,z1),(a0,b1,z1)];qk+=[k_]*4
mesh('deck',qv,np.arange(len(qv)).reshape(-1,4),wood,np.array(qk))
boxes('frame',[(deck[0]-.16,deck[1]+.16,deck[2]-.16,deck[2]-.01,-.3,.075),(deck[0]-.16,deck[1]+.16,deck[3]+.01,deck[3]+.16,-.3,.075),(deck[0]-.16,deck[0]-.01,deck[2],deck[3],-.3,.075),(deck[1]+.01,deck[1]+.16,deck[2],deck[3],-.3,.075)],mat('fr',(.10,.075,.055),.6))
# Gehweg aus Platten Richtung Grün
stone=mat('stone',(.42,.41,.38),.85)
if D: path=[(deck[0]-.7-i*.85, 1.0+.62*i+.4*math.sin(i*.7)) for i in range(5)]
else: path=[(-3.4+.5*math.sin(i*.8),-.3+.85*i) for i in range(5)]
boxes('path',[(a-.33,a+.33,b_-.3,b_+.3,-.2,float(h(np.array([a]),np.array([b_]))[0])+.05) for a,b_ in path],stone)
Z0=.066
# --- Kleinkram
import bmesh
def prim(name,fn,m,smooth=True,**k):
    bm=bmesh.new();fn(bm,**k);me=bpy.data.meshes.new(name);bm.to_mesh(me);bm.free()
    if smooth:
        for p_ in me.polygons:p_.use_smooth=True
    me.materials.append(m);o=bpy.data.objects.new(name,me);S.collection.objects.link(o);o.location=(0,0,-50);return o
def lathe(name,pr,m,seg=28):
    V=[];F_=[];n=len(pr)
    for i in range(seg):
        a=i/seg*2*math.pi
        V+=[(r*math.cos(a),r*math.sin(a),z) for r,z in pr]
    for i in range(seg):
        for j in range(n-1):F_.append((i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1))
    o=mesh(name,V,F_,m,smooth=True);o.location=(0,0,-50);return o
linen=mat('linen',(.80,.79,.75),.8);por=mat('por',(.86,.86,.84),.18);steel=mat('steel',(.6,.6,.6),.25,metal=1);glass=mat('glass',(1,1,1),.02,trans=1);glass.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.09;glass.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=1
nap=mat('nap',(.10,.22,.17),.85);chairm=mat('chair',(.055,.085,.07),.5);seatm=mat('seat',(.42,.33,.22),.85);tableM=mat('tw',(.36,.24,.14),.45)
flame=mat('flame',(1,.6,.2),.5,(1,.50,.14),0 if TIME=='noon' else (60 if TIME=='gold' else 330));wax=mat('wax',(.9,.85,.75),.5)
if TIME!='noon': wax.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.45,.12,1);wax.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=1.5
plate=lathe('plate',[(.001,.008),(.075,.008),(.085,.012),(.125,.022),(.135,.024),(.135,.018),(.08,.002),(.001,.0)],por,40)
plate2=lathe('plate2',[(.001,.008),(.05,.008),(.085,.016),(.09,.017),(.085,.01),(.001,.0)],por,32)
gl=lathe('gl',[(.001,.0),(.034,.001),(.034,.004),(.005,.007),(.0045,.085),(.012,.095),(.034,.118),(.040,.145),(.036,.185),(.0345,.185),(.038,.145),(.032,.12),(.010,.098),(.001,.096)],glass,28)
charger=lathe('charger',[(.001,.006),(.165,.006),(.17,.003),(.17,0)],mat('chg',(.05,.13,.10),.35),40)
cup=lathe('cup',[(.001,.0),(.035,.0),(.042,.03),(.045,.075),(.043,.075),(.038,.012),(.001,.010)],glass,24)
cand=lathe('cand',[(.001,0),(.03,0),(.03,.07),(.001,.07)],wax,20);fl=lathe('fl',[(.001,.075),(.009,.088),(.006,.107),(.001,.122)],flame,12)
fork=boxes('fork',[(-.008,.008,-.10,.10,0,.004)],steel);fork.location=(0,0,-50)
napk=boxes('napk',[(-.045,.045,-.09,.09,0,.012)],nap);napk.location=(0,0,-50)
seat=boxes('chair',[(-.22,.22,-.21,.21,.42,.46),(-.21,.21,-.245,-.215,.46,.86),(-.21,-.18,-.21,-.18,0,.42),(.18,.21,-.21,-.18,0,.42),(-.21,-.18,.18,.21,0,.42),(.18,.21,.18,.21,0,.42)],chairm);cush=boxes('cush',[(-.19,.19,-.18,.18,.46,.495)],seatm)
seat.location=cush.location=(0,0,-50)
def at_(p,a,dx,dy):return (p[0]+math.cos(a)*dx-math.sin(a)*dy,p[1]+math.sin(a)*dx+math.cos(a)*dy)
def cover(p,a,z,sm=1):
    """Gedeck; a = Blickrichtung zum Tisch"""
    inst(plate,(*p,z),a);inst(napk,(*p,z+.012),a+rng.normal(0,.06),.8)
    q=at_(p,a,-.175,0);inst(fork,(*q,z),a);q=at_(p,a,.175,0);inst(fork,(*q,z),a)
    q=at_(p,a,.15,.17);inst(gl,(*q,z))
    if rng.random()<.6:q=at_(p,a,.24,.12);inst(cup,(*q,z))
def chair(p,a):
    a+=rng.normal(0,.05);inst(seat,(*p,Z0),a);inst(cush,(*p,Z0),a)
def candle(p,z):inst(cand,(*p,z),0);inst(fl,(*p,z),0)
leafS=mat('sprig',(.10,.20,.09),.7);petal=mat('petal',(.82,.72,.58),.7)
def flowers(p,z,s=1):
    n=70;r=np.random.default_rng(int(abs(p[0]*100))+3);P=np.c_[r.normal(0,.09,n),r.normal(0,.055,n),r.uniform(.02,.14,n)]*s;d1=r.normal(size=(n,3));d1/=np.linalg.norm(d1,axis=1)[:,None];d2=np.cross(d1,r.normal(size=(n,3)));d2/=np.linalg.norm(d2,axis=1)[:,None]
    q=.035*s;V=np.stack([P-d1*q,P+d2*q*.5,P+d1*q,P-d2*q*.5],1).reshape(-1,3)+np.array([*p,z]);mesh('spr',V,np.arange(n*4).reshape(-1,4),leafS)
    for i in range(9):inst(BL,(p[0]+r.normal(0,.08)*s,p[1]+r.normal(0,.05)*s,z+r.uniform(.07,.14)*s),0,r.uniform(.018,.034)*s)
BL=prim('bl',lambda bm:bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1),petal)
tables=[]
if TIME!='night':
    if D: tables=[(6.0,-1.6,0,4),(11.4,-1.5,0,2),(16.2,-1.6,0,4),(21.0,-1.7,math.pi/2,4),(5.7,-6.2,math.pi/2,4),(10.6,-6.3,0,6),(15.6,-6.1,0,4),(20.6,-6.4,0,4),(6.2,-10.8,0,4),(11.0,-10.9,0,4),(16.0,-10.8,0,6),(21.0,-10.7,0,2)]
    else: tables=[(-7.0,-3.8,0,4),(-1.2,-3.9,0,2),(5.4,-3.8,0,4),(-6.8,-8.8,0,4),(.2,-8.9,0,6),(7.2,-8.8,0,4),(-6.9,-13.8,0,4),(-.6,-13.9,0,4),(5.8,-13.8,0,4)]
    for tx_,ty_,a,ns_ in tables:
        a+=rng.normal(0,.02);Lx={2:.42,4:.75,6:1.15}[ns_];Wy=.42;p=(tx_,ty_)
        t_=boxes('tab',[(-Lx,Lx,-Wy,Wy,.70,.74),(-Lx+.06,-Lx+.12,-Wy+.06,-Wy+.12,0,.7),(Lx-.12,Lx-.06,-Wy+.06,-Wy+.12,0,.7),(-Lx+.06,-Lx+.12,Wy-.12,Wy-.06,0,.7),(Lx-.12,Lx-.06,Wy-.12,Wy-.06,0,.7)],tableM);t_.location=(tx_,ty_,Z0);t_.rotation_euler[2]=a
        r_=boxes('run',[(-Lx-.0,Lx+.0,-.15,.15,.74,.744)],linen);r_.location=(tx_,ty_,Z0);r_.rotation_euler[2]=a
        z=Z0+.745;xs={2:[0],4:[-.36,.36],6:[-.74,0,.74]}[ns_]
        for xx in xs:
            for sg in(1,-1):
                q=at_(p,a,xx,-sg*.27);cover(q,a+(0 if sg>0 else math.pi),z);q=at_(p,a,xx,-sg*(.66+rng.uniform(0,.1)));chair(q,a+(0 if sg>0 else math.pi))
        candle(at_(p,a,.05,0),z);flowers(at_(p,a,-.13,.0),z,.7)
else:
    o=outline()*SPAN;ca,sa=math.cos(TR),math.sin(TR);Rm=np.array([[ca,-sa],[sa,ca]]);wo=o@Rm.T+np.array(TC)
    # Tischplatte als Schwinge
    bm=bmesh.new();vs=[bm.verts.new((*p,Z0+.745)) for p in wo];f=bm.faces.new(vs);
    if f.normal.z<0:f.normal_flip()
    r_=bmesh.ops.extrude_face_region(bm,geom=[f]);
    for e in r_['geom']:
        if isinstance(e,bmesh.types.BMVert):e.co.z-=.38
    bm.normal_update();bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('wt');bm.to_mesh(me);me.materials.append(linen);S.collection.objects.link(bpy.data.objects.new('wt',me))
    z=Z0+.746
    # Gedecke entlang der Flügelkanten
    def edge(up):
        r=outline();N_=len(r);r=r[:N_//2+1];tip=int(np.argmax(r[:,0]));e=r[:tip] if up else r[tip:][::-1];return e[(e[:,0]>.085)&(e[:,0]<.86)]
    for sx in(1,-1):
        for up in(True,False):
            e=edge(up)*[sx,1]*SPAN;sgm=np.r_[0,np.cumsum(np.hypot(*np.diff(e,axis=0).T))];o_=np.argsort(sgm)
            for s_ in np.arange(.35,sgm[-1]-.05,.68):
                px=np.interp(s_,sgm,e[:,0]);py=np.interp(s_,sgm,e[:,1]);qx=np.interp(s_+.05,sgm,e[:,0]);qy=np.interp(s_+.05,sgm,e[:,1])
                tn=np.array([qx-px,qy-py]);tn/=np.linalg.norm(tn);nr=np.array([-tn[1],tn[0]]);
                if (nr[1]>0)!=up:nr=-nr
                pw=Rm@np.array([px,py])+np.array(TC);nw=Rm@nr;a=math.atan2(-nw[1],-nw[0])-math.pi/2
                inst(charger,(*(pw-nw*.21),z),a);cover(tuple(pw-nw*.21),a,z+.006);chair(tuple(pw+nw*.26),a)
        for t_ in np.arange(.12,.93,.055):
            r=outline();r=r[:len(r)//2+1];tip=int(np.argmax(r[:,0]));u_=np.interp(t_,r[:tip,0],r[:tip,1]) if 1 else 0;l_=np.interp(t_,r[tip:][::-1][:,0],r[tip:][::-1][:,1])
            pw=Rm@(np.array([sx*t_,(u_+l_)/2])*SPAN)+np.array(TC);(candle if round((t_-.12)/.055)%2==0 else lambda p,z:flowers(p,z,.8))(tuple(pw),z)
    for q in (.19,.12,.03,-.05,-.11,-.165):
        pw=Rm@(np.array([0,q])*SPAN)+np.array(TC);flowers(tuple(pw),z,1.4)
        for s_ in(-.016,.016):pw=Rm@(np.array([s_*1.3,q-.026])*SPAN)+np.array(TC);candle(tuple(pw),z)
# --- Lichterketten
bulbE={'noon':0,'gold':16,'night':120}[TIME];bulb=mat('bulb',(1,.9,.7),.2,(1,.56,.20),bulbE)
bo=prim('bulb',lambda bm:bmesh.ops.create_uvsphere(bm,u_segments=12,v_segments=8,radius=.055),bulb);wire=mat('wire',(.02,.02,.02),.6);pm=mat('post',(.14,.10,.07),.6)
x0,x1,y0,y1=deck[0]+.3,deck[1]-.3,deck[2]+.3,deck[3]-.3;cols_=6 if D else 4;px=np.linspace(x0,x1,cols_);posts=[(a,b_) for a in px for b_ in(y0,y1)]
boxes('posts',[(a-.05,a+.05,b_-.05,b_+.05,0,3.1) for a,b_ in posts],pm)
def cat(p,q,sag=.42):
    n=max(6,int(math.dist(p,q)/.62));W=[]
    for i in range(n+1):
        t=i/n;W.append((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,3.05-sag*4*t*(1-t)))
        if 0<i<n:inst(bo,(W[-1][0],W[-1][1],W[-1][2]-.07))
    cu=bpy.data.curves.new('w','CURVE');cu.dimensions='3D';cu.bevel_depth=.009;sp=cu.splines.new('POLY');sp.points.add(n)
    for i,w_ in enumerate(W):sp.points[i].co=(*w_,1)
    o=bpy.data.objects.new('w',cu);cu.materials.append(wire);S.collection.objects.link(o)
for i in range(cols_-1):cat((px[i],y0 if i%2 else y1),(px[i+1],y1 if i%2 else y0))
cat((x0,y0),(x0,y1),.3);cat((x1,y0),(x1,y1),.3);cat((x0,y1),(x1,y1),.25)
# --- Pflanzkübel
potm=mat('pot',(.09,.10,.09),.7)
def pot(a,b_):
    boxes('p',[(a-.28,a+.28,b_-.28,b_+.28,.0,.5)],potm);t=inst(T[int(rng.integers(0,4))],(a,b_,-.45),rng.uniform(0,6),.27)
for a in np.linspace(deck[0]+.6,deck[1]-.6,7 if D else 4):pot(a+rng.normal(0,.1),deck[2]+.5)
# --- Fahne, Loch, Bälle
fx,fy=flag;fz=float(h(np.array([fx]),np.array([fy]))[0])
white=mat('white',(.85,.85,.85),.4);red=mat('flag',(.93,.60,.06),.6)
bpy.context.view_layer.update()
boxes('pole',[(fx-.022,fx+.022,fy-.022,fy+.022,fz-.1,fz+2.5)],white)
hole=lathe('hole',[(.001,0),(.09,0)],mat('blk',(.004,.004,.004),1),24);hole.location=(fx,fy,fz+.012)
V=[];F_=[];ns_=16
for i in range(ns_+1):
    t=i/ns_;a_=.4;of=.10*math.sin(t*6)*t
    for zz in(2.48-.10*t,1.82+.06*t):V.append((fx+.95*t*math.cos(a_)-of*math.sin(a_),fy+.95*t*math.sin(a_)+of*math.cos(a_)+(.10 if zz<2.2 else 0),fz+zz))
for i in range(ns_):F_.append((2*i,2*i+1,2*i+3,2*i+2))
fo=mesh('flag',V,F_,red,smooth=True)
ball=prim('ball',lambda bm:bmesh.ops.create_icosphere(bm,subdivisions=3,radius=.06 if CAM=='top' else .022),white)
for a,b_ in ((fx-1.3,fy-.7),(fx-3.1,fy-1.6)):inst(ball,(a,b_,float(h(np.array([a]),np.array([b_]))[0])+.05))
# --- Licht
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background'];sun=bpy.data.lights.new('sun','SUN');so=bpy.data.objects.new('sun',sun);S.collection.objects.link(so)
def sdir(az,el):  # Licht kommt aus Azimut (Bildkoordinaten, 0=rechts, 90=oben)
    d=Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)));so.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();return d
R_=math.radians
if TIME=='noon':
    sdir(R_(-62),R_(50));sun.energy=4.6;sun.color=(1,.96,.88);sun.angle=R_(.6);bg.inputs[0].default_value=(.42,.60,.90,1);bg.inputs[1].default_value=.75;S.view_settings.exposure=.0
elif TIME=='gold':
    az=R_(201) if D else R_(196);sdir(az,R_(15 if CAM=='top' else 12));sun.energy=9.5;sun.color=(1,.56,.24);sun.angle=R_(1.0);bg.inputs[0].default_value=(.52,.46,.62,1);bg.inputs[1].default_value=.42;S.view_settings.exposure=.25
else:
    sdir(R_(120),R_(48));sun.energy=.8;sun.color=(.40,.62,1);sun.angle=R_(3);bg.inputs[0].default_value=(.07,.20,.42,1);bg.inputs[1].default_value=.42;S.view_settings.exposure=.6
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast' if TIME!='night' else 'AgX - Punchy'
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co
info={}
if CAM=='top':
    H=62;co.location=(0,0,H);cam.sensor_fit='HORIZONTAL';cam.sensor_width=36;cam.lens=36*H/FW;cam.clip_end=300
    k_=H/(H-.8);info=dict(cx=.5+TC.x*k_/FW,cy=.5-TC.y*k_/FH,half=SPAN*k_/FW,rot=TR)
    kf=H/(H-2.2);info['flag']=(.5+fx*kf/FW,.5-fy*kf/FH)
elif CAM=='low':  # Tisch im Abendlicht, Blick zur 18
    nt.nodes.remove(bg) if 0 else None
    tx=nt.nodes.new('ShaderNodeTexGradient');
    p=Vector((6.75,-3.15,1.55));q=Vector((4.35,1.2,.80));co.location=p;co.rotation_euler=(q-p).to_track_quat('-Z','Y').to_euler();cam.lens=30;cam.dof.use_dof=True;cam.dof.focus_distance=1.35;cam.dof.aperture_fstop=1.6
    S.render.resolution_x,S.render.resolution_y=1500,1500
elif CAM=='fest':
    p=Vector((18.3,-7.0,1.85));q=Vector((13.6,-5.15,.80));co.location=p;co.rotation_euler=(q-p).to_track_quat('-Z','Y').to_euler();cam.lens=28;cam.dof.use_dof=True;cam.dof.focus_distance=2.6;cam.dof.aperture_fstop=1.4
    S.render.resolution_x,S.render.resolution_y=1920,1200
if CAM!='top':
    far=mesh('far',[(-400,-400,-1.4),(400,-400,-1.4),(400,400,-1.4),(-400,400,-1.4)],[(0,1,2,3)],mat('farm',(.05,.12,.03),.9))
    for i in range(170):
        a_=i/170*6.283;rr=44+rng.uniform(0,10);inst(T[i%7],(rr*math.cos(a_),rr*.8*math.sin(a_),-1.2),rng.uniform(0,6),1.35)
    ge=nt.nodes.new('ShaderNodeTexCoord');sx_=nt.nodes.new('ShaderNodeSeparateXYZ');cr_=nt.nodes.new('ShaderNodeValToRGB');nt.links.new(ge.outputs['Generated'],sx_.inputs[0]);nt.links.new(sx_.outputs['Z'],cr_.inputs[0]);nt.links.new(cr_.outputs[0],bg.inputs[0])
    st_=[(0,(1.0,.46,.20)),(.10,(.95,.56,.34)),(.32,(.52,.46,.60)),(1,(.22,.34,.62))] if TIME=='gold' else [(0,(.20,.24,.36)),(.12,(.08,.16,.32)),(1,(.015,.05,.14))]
    el=cr_.color_ramp.elements;el[0].position=0;el[0].color=(*st_[0][1],1);el[1].position=1;el[1].color=(*st_[-1][1],1)
    for p_,c_ in st_[1:-1]:e_=el.new(p_);e_.color=(*c_,1)
    bg.inputs[1].default_value=.9 if TIME=='gold' else .5
if A.get('depth'):
    m=bpy.data.materials.new('dz');m.use_nodes=True;n_=m.node_tree.nodes;n_.clear();ge=n_.new('ShaderNodeNewGeometry');sp=n_.new('ShaderNodeSeparateXYZ');dv=n_.new('ShaderNodeMath');dv.operation='DIVIDE';dv.inputs[1].default_value=7;em=n_.new('ShaderNodeEmission');ou=n_.new('ShaderNodeOutputMaterial');l_=m.node_tree.links
    l_.new(ge.outputs['Position'],sp.inputs[0]);l_.new(sp.outputs['Z'],dv.inputs[0]);l_.new(dv.outputs[0],em.inputs[0]);l_.new(em.outputs[0],ou.inputs[0]);S.view_layers[0].material_override=m;sun.energy=0;bg.inputs[1].default_value=0;S.view_settings.view_transform='Raw';S.view_settings.look='None';S.view_settings.exposure=0
json.dump(info,open(OUT+'.json','w'))
S.render.image_settings.file_format='PNG';S.render.filepath=OUT+'.png';bpy.ops.render.render(write_still=True)
