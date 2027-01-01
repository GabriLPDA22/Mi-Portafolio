"""
Claustro gótico de ARCH: geometría, piedra, luz, cámara y render (Blender como módulo de Python, Cycles).

  pip install bpy==5.3.1                                          # Python 3.13
  python3 scripts/cloister.py pc 60 todos 18 1 /tmp/claustro      # apaisado, 1280×720
  python3 scripts/cloister.py mv 60 todos 18 .84 /tmp/claustro    # vertical, 604×1075

  python3 scripts/cloister.py pc 60 todos 8 .3 /tmp/profundidad profundidad   # y lo mismo con mv

Argumentos: formato, número de imágenes, cuáles («todos» o 0,30,52), muestras, escala y carpeta de salida.
Las dos series tardan en torno a una hora en 4 núcleos. Después, a WebP en src/assets/cloister/{pc,mv}/NN.webp.
Texturas de piedra de Poly Haven (CC0): se descargan solas la primera vez a <salida>/tex.
"""
import bpy, math, sys, os
from mathutils import Vector
kind, N, which, SPP, SCALE, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3], int(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
HERE=OUT
def textures():
    import json, urllib.request as u
    os.makedirs(f'{OUT}/tex',exist_ok=True)
    get=lambda url: u.urlopen(u.Request(url,headers={'User-Agent':'curl'})).read()
    for a in ('large_sandstone_blocks_01','plastered_stone_wall','medieval_blocks_03'):
        for m in ('Diffuse','Rough'):
            f=f'{OUT}/tex/{a}-{m}.jpg'
            if not os.path.exists(f): open(f,'wb').write(get(json.loads(get(f'https://api.polyhaven.com/files/{a}'))[m]['1k']['jpg']['url']))
textures()
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
# medidas (m): x = ancho, y = profundidad, z = alto
A=1.9; L=3.3; SP=2.55; BAYS=5; K=.55; APEX=SP+math.sqrt(((1+K)*A)**2-(K*A)**2)
def arch(t,a,k=K):           # alto del arco apuntado a distancia t del eje
    r=(1+k)*a; return math.sqrt(max(0,r*r-(min(abs(t),a)+k*a)**2))
def fx(x): return SP+arch(x,A)
B=L/2; GS=(APEX-SP)/arch(0,B)
def gy(y): return SP+GS*arch(y,B)

# ---------- materiales
def img(n,name,noncolor=False):
    t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'{HERE}/tex/{name}.jpg',check_existing=True)
    t.projection='BOX'; t.projection_blend=.25
    if noncolor: t.image.colorspace_settings.name='Non-Color'
    return t
def stone(name,tex,scale,tint,sat=.35,gain=1.,bump=.5,rough=(.55,.95)):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; l=n.links.new; bs=n.nodes['Principled BSDF']
    g=n.nodes.new('ShaderNodeNewGeometry'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale,)*3; l(g.outputs['Position'],mp.inputs[0])
    d=img(n,tex+'-Diffuse'); r=img(n,tex+'-Rough',True)
    for t in (d,r): l(mp.outputs[0],t.inputs[0])
    h=n.nodes.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=gain; l(d.outputs[0],h.inputs['Color'])
    mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; l(h.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(*tint,1)
    l(mx.outputs[2],bs.inputs['Base Color'])
    mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value,mr.inputs['To Max'].default_value=rough; l(r.outputs[0],mr.inputs[0]); l(mr.outputs[0],bs.inputs['Roughness'])
    b=n.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.02; l(d.outputs[0],b.inputs['Height']); l(b.outputs[0],bs.inputs['Normal'])
    return m
WALL=stone('muro','large_sandstone_blocks_01',.5,(1,.96,.9),.15,1.2,.7)
WEB=stone('plementos','large_sandstone_blocks_01',.9,(1,.97,.92),.12,1.1,.45)
RIB=stone('nervio','plastered_stone_wall',.8,(1,.97,.9),.2,6.5,.3,(.5,.85))
def floor_mat():
    m=bpy.data.materials.new('suelo'); m.use_nodes=True; n=m.node_tree; l=n.links.new; bs=n.nodes['Principled BSDF']
    g=n.nodes.new('ShaderNodeNewGeometry'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.pi/4); l(g.outputs['Position'],mp.inputs[0])
    def brick(c1,c2,mo):
        b=n.nodes.new('ShaderNodeTexBrick'); b.offset=0; b.inputs['Scale'].default_value=1.; b.inputs['Brick Width'].default_value=.62; b.inputs['Row Height'].default_value=.62; b.inputs['Mortar Size'].default_value=.007; b.inputs['Mortar Smooth'].default_value=.3
        b.inputs['Color1'].default_value=c1; b.inputs['Color2'].default_value=c2; b.inputs['Mortar'].default_value=mo; l(mp.outputs[0],b.inputs[0]); return b
    ch=n.nodes.new('ShaderNodeTexChecker'); ch.inputs['Scale'].default_value=1/.62; l(mp.outputs[0],ch.inputs[0]); ch.inputs[1].default_value=(.34,.31,.27,1); ch.inputs[2].default_value=(.085,.088,.10,1)
    var=brick((1.1,1.1,1.1,1),(.62,.62,.62,1),(.25,.25,.25,1))
    mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; l(ch.outputs[0],mx.inputs[6]); l(var.outputs[0],mx.inputs[7])
    s=n.nodes.new('ShaderNodeMapping'); s.inputs['Scale'].default_value=(.6,)*3; l(g.outputs['Position'],s.inputs[0]); d=img(n,'large_sandstone_blocks_01-Rough',True); d2=img(n,'plastered_stone_wall-Rough',True); l(s.outputs[0],d2.inputs[0])
    m2=n.nodes.new('ShaderNodeMix'); m2.data_type='RGBA'; m2.blend_type='OVERLAY'; m2.inputs[0].default_value=.55; l(mx.outputs[2],m2.inputs[6]); l(d2.outputs[0],m2.inputs[7]); l(m2.outputs[2],bs.inputs['Base Color'])
    no=n.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=1.3; no.inputs['Detail'].default_value=6; l(g.outputs['Position'],no.inputs[0])
    mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.35; mr.inputs['From Max'].default_value=.68; mr.inputs['To Min'].default_value=.10; mr.inputs['To Max'].default_value=.42; l(no.outputs[0],mr.inputs[0]); l(mr.outputs[0],bs.inputs['Roughness'])
    b=n.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.35; b.inputs['Distance'].default_value=.012; l(var.outputs['Fac'],b.inputs['Height']); b.invert=True
    b2=n.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.12; b2.inputs['Distance'].default_value=.01; l(d2.outputs[0],b2.inputs['Height']); l(b.outputs[0],b2.inputs['Normal']); l(b2.outputs[0],bs.inputs['Normal'])
    return m
FLOOR=floor_mat()
def emit(name,c,s):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; n.nodes.clear(); e=n.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=s; o=n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(e.outputs[0],o.inputs[0]); return m
FLAME=emit('llama',(1,.55,.18),60); GLASS=emit('vidrio',(1,.52,.18),5)
IRON=bpy.data.materials.new('hierro'); IRON.use_nodes=True; p=IRON.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=(.02,.018,.016,1); p.inputs['Metallic'].default_value=.9; p.inputs['Roughness'].default_value=.45

# ---------- geometría
def mesh(name,v,f,mat,smooth=False):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.materials.append(mat); o=bpy.data.objects.new(name,me); col.objects.link(o)
    if smooth: me.shade_smooth()
    return o
def grid(name,fn,nu,nv,mat,smooth=True):
    v=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)]
    return mesh(name,v,[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)],mat,smooth)
def inst(o,dy,dx=0,mir=False):
    c=bpy.data.objects.new(o.name,o.data); c.location=(dx,dy,0); c.scale=(-1 if mir else 1,1,1); col.objects.link(c); c.visible_camera=o.visible_camera; return c
def tube(name,pts,profile,mat,up=None):
    """Barre un perfil (lado, hacia dentro) por una curva plana en vertical; 'dentro' apunta hacia abajo/al eje."""
    v=[];n=len(pts);m=len(profile)
    for i,q in enumerate(pts):
        q=Vector(q); t=(Vector(pts[min(i+1,n-1)])-Vector(pts[max(i-1,0)])).normalized()
        side=up if up else t.cross(Vector((0,0,1))).normalized()
        nn=side.cross(t).normalized()
        if nn.z>0 or (abs(nn.z)<1e-4 and nn.dot(Vector((q.x,q.y,0)))>0): nn=-nn
        for a,b in profile: v.append(tuple(q+side*a+nn*b))
    f=[(i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j) for i in range(n-1) for j in range(m)]
    return mesh(name,v,f,mat)
def prof(w,d):  # moldura: caja, escocia y bocel
    return [(-w,-.03),(-w,d*.35),(-w*.72,d*.45),(-w*.55,d*.62),(-w*.48,d*.85),(-w*.28,d),(w*.28,d),(w*.48,d*.85),(w*.55,d*.62),(w*.72,d*.45),(w,d*.35),(w,-.03)]
def lathe(name,rz,mat,x,y,seg=20):
    v=[(x+r*math.cos(2*math.pi*s/seg),y+r*math.sin(2*math.pi*s/seg),z) for r,z in rz for s in range(seg)]
    o=mesh(name,v,[(i*seg+s,i*seg+(s+1)%seg,(i+1)*seg+(s+1)%seg,(i+1)*seg+s) for i in range(len(rz)-1) for s in range(seg)],mat,True)
    return o
parts=[]
# bóveda de un tramo (y de 0 a L), con la arista exacta porque la malla sigue f=g
def solve(y):  # x del nervio diagonal a la profundidad y
    h=gy(y-B); lo,hi=0,A
    for _ in range(40):
        mid=(lo+hi)/2
        if fx(mid)>h: lo=mid
        else: hi=mid
    return lo
for sgn in (-1,1):
    def side(u,v,s=sgn):   # del nervio a la pared: manda el cañón transversal (alto según y)
        y=v*L; xd=solve(y); return (s*(xd+(A-xd)*u),y,gy(y-B)+.0)
    parts.append(grid('pano-l',side,8,40,WEB))
def mid(u,v):
    y=v*L; xd=solve(y); x=-xd+2*xd*u; return (x,y,fx(x))
parts.append(grid('pano-c',mid,40,40,WEB))
# nervios diagonales
for s in (-1,1):
    pts=[]
    for i in range(49):
        y=L*(.5-.5*math.cos(math.pi*i/48)); xd=solve(y)*(1 if y<B else -1)*s; pts.append((xd,y,min(gy(y-B),fx(xd))-.0))
    parts.append(tube('diagonal',pts,prof(.075,.15),RIB))
# espinazo, formeros y fajón
parts.append(tube('espinazo',[(0,L*i/6,APEX) for i in range(7)],prof(.05,.09),RIB,Vector((1,0,0))))
for s in (-1,1):
    parts.append(tube('formero',[(s*(A-.02),B+B*math.sin(math.pi/2*(i/24-1)) if i<=24 else B+B*math.sin(math.pi/2*(i/24-1)),0) for i in range(49)],[(0,0)]*3,RIB) if False else tube('formero',[(s*(A-.03),B-B*math.cos(math.pi*i/48),gy(-B*math.cos(math.pi*i/48))) for i in range(49)],prof(.07,.1),RIB,Vector((1,0,0))))
def archpts(a,dz=0,n=40,y=0,spring=SP,k=K):
    r=(1+k)*a; T=math.acos(k/(1+k)); P=[(k*a-r*math.cos(T*i/n)-0,y,spring+r*math.sin(T*i/n)+dz) for i in range(n+1)]
    return P+[(-x,yy,z) for x,yy,z in reversed(P[:-1])]
fajon=tube('fajon',archpts(A),prof(.16,.24),RIB,Vector((0,1,0)))
# clave con florón
lathe_boss=lathe('clave',[(0,APEX-.26),(.05,APEX-.255),(.08,APEX-.22),(.15,APEX-.205),(.19,APEX-.16),(.2,APEX-.08),(.17,APEX)],RIB,0,B,24); parts.append(lathe_boss)
# pilar: núcleo y baquetones, basa y capitel
pil=[]
def shaft(x,y,r):
    pil.append(lathe('baqueton',[(r*2.1,0),(r*2.1,.16),(r*1.85,.18),(r*1.9,.23),(r*1.45,.26),(r*1.3,.30),(r*1.5,.335),(r*1.1,.37),(r,.40),(r,SP-.36),(r*1.3,SP-.345),(r*1.3,SP-.315),(r*1.08,SP-.30),(r*1.15,SP-.2),(r*1.6,SP-.1),(r*1.95,SP-.07),(r*1.95,SP),(0,SP)],RIB,x,y))
for x,y,r in ((A-.02,0,.16),(A-.2,0,.075),(A-.12,.17,.06),(A-.12,-.17,.06),(A-.02,.27,.05),(A-.02,-.27,.05)): shaft(x,y,r)
bpy.ops.object.select_all(action='DESELECT')
# muro con ventanal: curva 2D con huecos, da molduras y tracería limpias
def poly(cu,pts):
    s=cu.splines.new('POLY'); s.points.add(len(pts)-1); s.use_cyclic_u=True
    for p,q in zip(s.points,pts): p.co=(q[0],q[1],0,1)
def gothic(cx,a,z0,sp,k=.55,n=18):
    r=(1+k)*a; T=math.acos(k/(1+k)); P=[(cx+k*a-r*math.cos(T*i/n),sp+r*math.sin(T*i/n)) for i in range(n+1)]
    return [(cx-a,z0)]+P+[(2*cx-x,z) for x,z in reversed(P[:-1])]+[(cx+a,z0)]
def circ(cx,cz,r,n=40): return [(cx+r*math.cos(2*math.pi*i/n),cz+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def foil(cx,cz,r,k=4,n=12,rot=0):
    d=r*.5; q=r*.5; P=[]
    for j in range(k):
        a0=rot+2*math.pi*j/k; 
        for i in range(n+1):
            t=a0+math.radians(-90+180*i/n); P.append((cx+d*math.cos(a0)+q*math.cos(t),cz+d*math.sin(a0)+q*math.sin(t)))
    return P
def plate(name,outer,holes,ext,bev,mat,x):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=ext; cu.bevel_depth=bev; cu.bevel_resolution=2
    for h in [outer]+holes: poly(cu,h)
    cu.materials.append(mat); o=bpy.data.objects.new(name,cu); o.rotation_euler=(math.pi/2,0,math.pi/2); o.location=(x,0,0); col.objects.link(o)
    bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.transform(o.matrix_world); bpy.data.objects.remove(o); return mesh_from(name,me)
def mesh_from(name,me): o=bpy.data.objects.new(name,me); col.objects.link(o); return o
SILL=.82; WA=1.08; WS=2.15
wtop=[(0,-.1),(L,-.1),(L,APEX+.3),(0,APEX+.3)]
opening=gothic(B,WA,SILL,WS)
wall=plate('muro',wtop,[opening],.24,.03,WALL,A+.27); parts_r=[wall]
LA=.47
tr=plate('traceria',gothic(B,WA+.04,SILL-.03,WS),[gothic(B-.52,LA-.02,SILL+.05,WS-.18),gothic(B+.52,LA-.02,SILL+.05,WS-.18),foil(B,WS+.77,.36,4,12,math.pi/4)],.045,.03,RIB,A+.24)
parts_r+= [tr]
for e in (-1,0,1): parts_r.append(lathe('parteluz',[(.085,SILL),(.085,SILL+.08),(.055,SILL+.13),(.045,SILL+.16),(.045,WS-.3),(.065,WS-.28),(.05,WS-.25),(.085,WS-.16),(.085,WS-.12)],RIB,A+.13,B+e*1.0,14))
parts_r.append(mesh('alfeizar',[(A-.06,B-1.2,SILL-.09),(A+.5,B-1.2,SILL-.09),(A+.5,B+1.2,SILL-.09),(A-.06,B+1.2,SILL-.09),(A-.03,B-1.2,SILL+.0),(A+.5,B-1.2,SILL+.04),(A+.5,B+1.2,SILL+.04),(A-.03,B+1.2,SILL+.0)],[(0,1,2,3),(4,5,6,7),(0,1,5,4),(3,2,6,7),(0,3,7,4),(1,2,6,5)],RIB))
# repetir tramos
for o in parts: 
    for b in range(1,BAYS): inst(o,b*L)
for o in parts_r+pil:
    n0=BAYS+1 if o in pil else BAYS
    for b in range(n0):
        if b: inst(o,b*L)
        inst(o,b*L,0,True)
for b in range(1,BAYS+1): inst(fajon,b*L)
mesh('suelo',[(-2.4,-.6,0),(2.4,-.6,0),(2.4,BAYS*L+.7,0),(-2.4,BAYS*L+.7,0)],[(0,1,2,3)],FLOOR)
PAVE=stone('patio','medieval_blocks_03',.45,(.8,.8,.85),.1,.9,1.2,(.35,.9))
mesh('patio',[(-40,-20,-.02),(40,-20,-.02),(40,-.1,-.02),(-40,-.1,-.02)],[(0,1,2,3)],PAVE)
mesh('noche',[(-60,-.1,-.05),(60,-.1,-.05),(60,90,-.05),(-60,90,-.05)],[(0,1,2,3)],emit('noche',(.0022,.0055,.020),1))
for st in range(2): mesh('escalon',[(-2.7-st*.3,-.9-st*.3,-.02),(2.7+st*.3,-.9-st*.3,-.02),(2.7+st*.3,-.5,-.02),(-2.7-st*.3,-.5,-.02)],[(0,1,2,3)],RIB)
# fachadas de entrada y salida
def front(y,hw=60):
    cu=bpy.data.curves.new('fachada','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=.2; cu.bevel_depth=.05; cu.bevel_resolution=2
    poly(cu,[(-hw,-.5),(hw,-.5),(hw,45 if hw>5 else APEX+.9),(-hw,45 if hw>5 else APEX+.9)]); poly(cu,gothic(0,A-.12,-.4,SP,K,30)); cu.materials.append(WALL)
    o=bpy.data.objects.new('fachada',cu); o.rotation_euler=(math.pi/2,0,0); o.location=(0,y,0); col.objects.link(o)
    bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.transform(o.matrix_world); bpy.data.objects.remove(o); mesh_from('fachada',me)
front(-.35); front(BAYS*L+.35,2.9)
for y in (-.62,BAYS*L+.05):
    for k,(da,w,d) in enumerate(((.02,.10,.14),(.24,.09,.11),(.44,.07,.09))):
        P=archpts(A+da,0,40,y-.04+k*.02); P=[(P[0][0],P[0][1],0)]+[(P[0][0],P[0][1],SP*i/6) for i in range(1,6)]+P+[(P[-1][0],P[-1][1],SP*i/6) for i in range(5,-1,-1)]
        tube('arquivolta',P,prof(w,d),RIB,Vector((0,1,0)))
# faroles colgados de las claves
import random; random.seed(4)
for b in range(BAYS):
    if b%1: continue
    y=b*L+B; z=3.28
    o=lathe('cadena',[(.008,z+.3),(.008,APEX-.2)],IRON,0,y,6)
    lathe('tapa',[(.012,z+.34),(.03,z+.3),(.05,z+.27),(.15,z+.17),(.155,z+.155),(.12,z+.15)],IRON,0,y,6); lathe('fondo',[(.125,z-.16),(.13,z-.175),(.08,z-.2),(.02,z-.24),(0,z-.26)],IRON,0,y,6)
    for s in range(6):
        a=math.pi*s/3; lathe('varilla',[(.008,z-.17),(.008,z+.16)],IRON,.12*math.cos(a),y+.12*math.sin(a),5)
    lathe('llama',[(0,z-.06),(.022,z-.03),(.026,z+.0),(.014,z+.045),(0,z+.09)],FLAME,0,y,10)
    la=bpy.data.lights.new('farol','POINT'); la.energy=42; la.color=(1,.62,.32); la.shadow_soft_size=.06; lo=bpy.data.objects.new('farol',la); lo.location=(0,y,z-.02); col.objects.link(lo)
# luna a un lado, cielo azul noche
su=bpy.data.lights.new('luna','SUN'); su.energy=9; su.color=(.45,.62,1); su.angle=.012; so=bpy.data.objects.new('luna',su); so.rotation_euler=Vector((.80,-.30,-.86)).to_track_quat('-Z','Y').to_euler(); col.objects.link(so)
w=bpy.data.worlds.new('noche'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.010,.022,.07,1)
n=w.node_tree; bg=n.nodes['Background']; b2=n.nodes.new('ShaderNodeBackground'); b2.inputs[0].default_value=(.0022,.0055,.020,1)
vo=n.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=95; cr=n.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.0; cr.color_ramp.elements[0].color=(.5,.6,.8,1); cr.color_ramp.elements[1].position=.06; cr.color_ramp.elements[1].color=(.0022,.0055,.020,1); tc=n.nodes.new('ShaderNodeTexCoord'); n.links.new(tc.outputs['Generated'],vo.inputs[0]); n.links.new(vo.outputs['Distance'],cr.inputs[0]); n.links.new(cr.outputs[0],b2.inputs[0]); lp=n.nodes.new('ShaderNodeLightPath'); mxs=n.nodes.new('ShaderNodeMixShader'); n.links.new(lp.outputs['Is Camera Ray'],mxs.inputs[0]); n.links.new(bg.outputs[0],mxs.inputs[1]); n.links.new(b2.outputs[0],mxs.inputs[2]); n.links.new(mxs.outputs[0],n.nodes['World Output'].inputs[0])
# bruma dentro del claustro: hace visibles los rayos
fo=bpy.data.materials.new('bruma'); fo.use_nodes=True; n=fo.node_tree; n.nodes.clear(); vs=n.nodes.new('ShaderNodeVolumeScatter'); vs.inputs['Density'].default_value=.034; vs.inputs['Anisotropy'].default_value=.35; ou=n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(vs.outputs[0],ou.inputs['Volume'])
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,BAYS*L/2,2.6)); fb=bpy.context.object; fb.scale=(4.1,BAYS*L+.4,5.3); fb.data.materials.append(fo)
# claridad del fondo, hacia donde se camina
ar=bpy.data.lights.new('fondo','AREA'); ar.energy=90; ar.color=(.30,.48,1); ar.size=5; ao=bpy.data.objects.new('fondo',ar); ao.location=(0,BAYS*L+5,3.2); ao.rotation_euler=(math.radians(-90),0,0); col.objects.link(ao); ao.visible_camera=False
# ---------- cámara y render
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); col.objects.link(co); sc.camera=co
W,H=(1280,720) if kind=='pc' else (720,1280)
Y0,Y1=(-9.4,BAYS*L+1.3) if kind=='pc' else (-9.4,BAYS*L+1.3)
cam.sensor_fit='VERTICAL'; cam.angle=math.radians(56 if kind=='pc' else 70); cam.clip_start=.05
co.rotation_euler=(math.radians(93),0,0)
for i in range(N):
    t=i/(N-1); e=.3*t+.7*t*t if t<1 else 1
    e=.45*t+.55*t*t
    co.location=(0,Y0+(Y1-Y0)*e,1.62); co.keyframe_insert('location',frame=i)
sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=SPP; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.adaptive_threshold=.05; c.volume_bounces=0; c.max_bounces=5; c.diffuse_bounces=3; c.glossy_bounces=2; c.sample_clamp_indirect=4; c.caustics_reflective=c.caustics_refractive=False
c.use_fast_gi=False; sc.render.use_motion_blur=True; sc.render.motion_blur_shutter=.1; sc.render.use_persistent_data=True
sc.render.resolution_x,sc.render.resolution_y=W,H; sc.render.resolution_percentage=int(SCALE*100)
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.6
sc.render.image_settings.file_format='PNG'
import time
# Profundidad: 1/distancia en gris, sin luces. La web la usa para mover la cámara entre imagen e imagen
if len(sys.argv)>7 and sys.argv[7]=='profundidad':
    bpy.data.objects.remove(fb)
    m=bpy.data.materials.new('profundidad'); m.use_nodes=True; n=m.node_tree; n.nodes.clear()
    cd=n.nodes.new('ShaderNodeCameraData'); dv=n.nodes.new('ShaderNodeMath'); dv.operation='DIVIDE'; dv.inputs[0].default_value=1; em=n.nodes.new('ShaderNodeEmission'); ou=n.nodes.new('ShaderNodeOutputMaterial')
    n.links.new(cd.outputs['View Z Depth'],dv.inputs[1]); n.links.new(dv.outputs[0],em.inputs[0]); n.links.new(em.outputs[0],ou.inputs[0])
    # Láminas en los huecos: el cielo es liso, y así el borde de cada ventana se mueve con su muro
    b=BAYS*L
    for name,vs_ in (('izquierda',[(-A-.1,0,0),(-A-.1,b,0),(-A-.1,b,6),(-A-.1,0,6)]),('derecha',[(A+.1,0,0),(A+.1,b,0),(A+.1,b,6),(A+.1,0,6)]),('salida',[(-A-.1,b+.3,-.1),(A+.1,b+.3,-.1),(A+.1,b+.3,6),(-A-.1,b+.3,6)])):
        q=bpy.data.meshes.new(name); q.from_pydata(vs_,[],[(0,1,2,3)]); q.materials.append(m); col.objects.link(bpy.data.objects.new(name,q))
    sc.view_layers[0].material_override=m; w.node_tree.nodes.clear()
    for o in list(bpy.data.objects):
        if o.type=='LIGHT': bpy.data.objects.remove(o)
    c.use_denoising=False; sc.render.use_motion_blur=False; sc.view_settings.look='None'; sc.view_settings.view_transform='Raw'; sc.view_settings.exposure=0; sc.render.image_settings.color_mode='BW'
for i in (range(N) if which=='todos' else [int(x) for x in which.split(',')]):
    f=f'{OUT}/{kind}-{i:03d}.png'
    if os.path.exists(f) and which=='todos': continue
    t0=time.time(); sc.frame_set(i); sc.render.filepath=f; bpy.ops.render.render(write_still=True); print('>>',i,round(time.time()-t0,1),'s',flush=True)
