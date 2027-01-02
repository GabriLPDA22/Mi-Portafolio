"""
Final de la escena de ARCH: el arco del icono, a tamaño de edificio, y el nombre en letras doradas sobre
suelo mojado (Blender como módulo de Python, Cycles). Las proporciones del arco salen del icono.

  pip install bpy==5.3.1 fonttools brotli                     # Python 3.13
  python3 scripts/arch-name.py pc 6 todos 32 1 /tmp/nombre    # apaisado, 1280×720; vertical: mv … .84
  python3 scripts/arch-name.py pc 6 todos 8 .3 /tmp/profundidad profundidad

Argumentos: los mismos que en cloister.py. Las texturas, en <salida>/tex (las descarga cloister.py).
"""
import bpy, math, sys, os
from mathutils import Vector
kind, N, which, SPP, SCALE, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3], int(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
DEPTH = len(sys.argv)>7 and sys.argv[7]=='profundidad'
PC = kind=='pc'
os.makedirs(OUT,exist_ok=True)
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from fontTools.ttLib import TTFont
f=TTFont(f'{ROOT}/src/assets/fonts/young-serif.woff2'); f.flavor=None; f.save(f'{OUT}/letra.ttf')
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection

def mat(name,color,metal=0,rough=.4,emit=None,power=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=power
    return m
GOLD=mat('oro',(1,.62,.20),1,.27)
RIM=mat('filo',(.95,.66,.27),1,.34,(1,.52,.12),.5)
# Azul del icono: más claro arriba y casi negro al pie
BLUE=mat('azul',(.002,.020,.14),.0,.38,(.002,.040,.34),1)
n=BLUE.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Specular IOR Level'].default_value=.25
g=n.nodes.new('ShaderNodeNewGeometry'); se=n.nodes.new('ShaderNodeSeparateXYZ'); mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.2; mr.inputs['From Max'].default_value=7; mr.inputs['To Min'].default_value=.12; mr.inputs['To Max'].default_value=1.25
n.links.new(g.outputs['Position'],se.inputs[0]); n.links.new(se.outputs[2],mr.inputs[0]); n.links.new(mr.outputs[0],b.inputs['Emission Strength'])

# ---------- arco (medidas del icono, en píxeles, a metros)
F=2.6/219; SPRING=313
def outline(half,steps=40):
    """Mitad derecha del arco apuntado, del pie a la punta. Los centros son los del borde exterior."""
    r0=329; c=r0-219; r=half+c; top=math.sqrt(r*r-c*c); a1=math.atan2(top,c)
    return [(half*F,0)]+[((r*math.cos(a1*i/steps)-c)*F,(SPRING+r*math.sin(a1*i/steps))*F) for i in range(steps+1)]
def band(name,outer,inner,y0,y1,m,bev):
    o=outline(outer); i=outline(inner)
    pts=o+[(-x,z) for x,z in reversed(o[:-1])]+[(-x,z) for x,z in i]+list(reversed(i[:-1]))
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=(y1-y0)/2-bev; cu.bevel_depth=bev; cu.bevel_resolution=3
    sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1); sp.use_cyclic_u=True
    for p,(x,z) in zip(sp.points,pts): p.co=(x,z,0,1)
    ob=bpy.data.objects.new(name,cu); ob.rotation_euler=(math.radians(90),0,0); ob.location=(0,(y0+y1)/2,0); cu.materials.append(m); col.objects.link(ob)
band('filo',219,202,-.62,.62,RIM,.03)
band('azul',201,135,-.5,.5,BLUE,.02)

# ---------- letras
t=bpy.data.curves.new('ARCH','FONT'); t.font=bpy.data.fonts.load(f'{OUT}/letra.ttf'); t.body='ARCH'; t.align_x='CENTER'; t.extrude=.16; t.bevel_depth=.025; t.bevel_resolution=3; t.space_character=1.02; t.materials.append(GOLD)
to=bpy.data.objects.new('ARCH',t); to.rotation_euler=(math.radians(90),0,0); col.objects.link(to); bpy.context.view_layer.update()
t.size=(8.6 if PC else 5.5)/to.dimensions.x; to.location=(0,-2.7,.03)

# ---------- suelo mojado
def image(path,data):
    i=bpy.data.images.load(path,check_existing=True)
    if data: i.colorspace_settings.name='Non-Color'
    return i
W=mat('suelo',(.02,.025,.04),0,.1); n=W.node_tree; b=n.nodes['Principled BSDF']; l=n.links.new
tc=n.nodes.new('ShaderNodeNewGeometry'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.22,.22,.22); l(tc.outputs['Position'],mp.inputs[0])
di=n.nodes.new('ShaderNodeTexImage'); di.image=image(f'{OUT}/tex/medieval_blocks_03-Diffuse.jpg',False); l(mp.outputs[0],di.inputs[0])
hs=n.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=.4; hs.inputs['Value'].default_value=.20; l(di.outputs[0],hs.inputs['Color']); l(hs.outputs[0],b.inputs['Base Color'])
no=n.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=.55; no.inputs['Detail'].default_value=5; l(tc.outputs['Position'],no.inputs[0])
ra=n.nodes.new('ShaderNodeMapRange'); ra.inputs['From Min'].default_value=.42; ra.inputs['From Max'].default_value=.62; ra.inputs['To Min'].default_value=.035; ra.inputs['To Max'].default_value=.30; l(no.outputs[0],ra.inputs[0]); l(ra.outputs[0],b.inputs['Roughness'])
bu=n.nodes.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.02; l(di.outputs[0],bu.inputs['Height']); l(ra.outputs[0],bu.inputs['Strength']); l(bu.outputs[0],b.inputs['Normal'])
me=bpy.data.meshes.new('suelo'); me.from_pydata([(-60,-30,0),(60,-30,0),(60,70,0),(-60,70,0)],[],[(0,1,2,3)]); me.materials.append(W); col.objects.link(bpy.data.objects.new('suelo',me))

# ---------- luz: la noche azul, focos cálidos a ras de suelo y un contraluz en la bruma
def area(name,loc,to_,size,power,color,size_y=None):
    a=bpy.data.lights.new(name,'AREA'); a.energy=power; a.color=color; a.size=size
    if size_y: a.shape='RECTANGLE'; a.size_y=size_y
    o=bpy.data.objects.new(name,a); o.location=loc; o.rotation_euler=(Vector(to_)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; col.objects.link(o); return o
s=1 if PC else .62
area('izquierda',(-9*s,-8,5),(0,-2.7,1),1.2,520,(1,.72,.42),5)
area('derecha',(9*s,-7,3.5),(0,-2.7,1),1.0,300,(.45,.62,1),5)
area('cenital',(0,-7,9),(0,-2.7,1),7,90,(1,.72,.42),.8)
area('contraluz',(0,5.5,2.2),(0,-3,1.4),3.2,170,(.14,.32,1),4)
area('frente',(0,-25,4.2),(0,-2.7,1.4),15*s,900,(1,.74,.44),3.5)
for x in (-3.3,3.3): area(f'pie{x}',(x,-1.1,.12),(x*.72,0,5),.5,45,(1,.58,.24))
w=bpy.data.worlds.new('noche'); sc.world=w; w.use_nodes=True; n=w.node_tree; bg=n.nodes['Background']
tc=n.nodes.new('ShaderNodeTexCoord'); se=n.nodes.new('ShaderNodeSeparateXYZ'); ramp=n.nodes.new('ShaderNodeValToRGB'); n.links.new(tc.outputs['Generated'],se.inputs[0]); n.links.new(se.outputs[2],ramp.inputs[0])
e=ramp.color_ramp.elements; e[0].position=0; e[0].color=(.0045,.011,.038,1); e[1].position=.55; e[1].color=(.0009,.0022,.009,1)
vo=n.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=70; n.links.new(tc.outputs['Generated'],vo.inputs[0]); cr=n.nodes.new('ShaderNodeValToRGB'); q=cr.color_ramp.elements; q[0].color=(.55,.65,.9,1); q[1].position=.055; q[1].color=(0,0,0,1); n.links.new(vo.outputs['Distance'],cr.inputs[0])
ad=n.nodes.new('ShaderNodeVectorMath'); n.links.new(ramp.outputs[0],ad.inputs[0]); n.links.new(cr.outputs[0],ad.inputs[1]); n.links.new(ad.outputs[0],bg.inputs[0])
fo=bpy.data.materials.new('bruma'); fo.use_nodes=True; n=fo.node_tree; n.nodes.clear(); vs=n.nodes.new('ShaderNodeVolumeScatter'); vs.inputs['Density'].default_value=.02; vs.inputs['Anisotropy'].default_value=.5; ou=n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(vs.outputs[0],ou.inputs['Volume'])
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,1,2.5)); fog=bpy.context.object; fog.scale=(26,15,5); fog.data.materials.append(fo)

# ---------- cámara y render
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); col.objects.link(co); sc.camera=co
RX,RY=(1280,720) if PC else (720,1280)
Y0,Y1=(-19,-13.2) if PC else (-19,-13.2)
cam.sensor_fit='VERTICAL'; cam.angle=math.radians(44 if PC else 58); co.rotation_euler=(math.radians(96),0,0)
for i in range(N): co.location=(0,Y0+(Y1-Y0)*i/(N-1),1.35); co.keyframe_insert('location',frame=i)
for fc in co.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
    for k in fc.keyframe_points: k.interpolation='LINEAR'
sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=SPP; c.use_denoising=not DEPTH; c.denoiser='OPENIMAGEDENOISE'; c.adaptive_threshold=.03; c.max_bounces=6; c.diffuse_bounces=2; c.glossy_bounces=4; c.volume_bounces=0; c.sample_clamp_indirect=5
sc.render.use_persistent_data=True; sc.render.resolution_x,sc.render.resolution_y=RX,RY; sc.render.resolution_percentage=int(SCALE*100)
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.5
sc.render.image_settings.file_format='PNG'
if DEPTH:
    bpy.data.objects.remove(fog)
    m=bpy.data.materials.new('profundidad'); m.use_nodes=True; n=m.node_tree; n.nodes.clear()
    cd=n.nodes.new('ShaderNodeCameraData'); dv=n.nodes.new('ShaderNodeMath'); dv.operation='DIVIDE'; dv.inputs[0].default_value=1; em=n.nodes.new('ShaderNodeEmission'); ou=n.nodes.new('ShaderNodeOutputMaterial')
    n.links.new(cd.outputs['View Z Depth'],dv.inputs[1]); n.links.new(dv.outputs[0],em.inputs[0]); n.links.new(em.outputs[0],ou.inputs[0])
    # Lámina a la altura del arco: el cielo es liso, y así el borde del arco no se muerde al moverse
    q=bpy.data.meshes.new('cielo'); q.from_pydata([(-60,.3,-1),(60,.3,-1),(60,.3,50),(-60,.3,50)],[],[(0,1,2,3)]); col.objects.link(bpy.data.objects.new('cielo',q)); q.materials.append(m)
    sc.view_layers[0].material_override=m; w.node_tree.nodes.clear()
    for o in list(bpy.data.objects):
        if o.type=='LIGHT': bpy.data.objects.remove(o)
    sc.view_settings.look='None'; sc.view_settings.view_transform='Raw'; sc.view_settings.exposure=0; sc.render.image_settings.color_mode='BW'
import time
for i in (range(N) if which=='todos' else [int(x) for x in which.split(',')]):
    f=f'{OUT}/{kind}-{i:03d}.png'
    if os.path.exists(f) and which=='todos': continue
    t0=time.time(); sc.frame_set(i); sc.render.filepath=f; bpy.ops.render.render(write_still=True); print('>>',kind,i,round(time.time()-t0,1),'s',flush=True)
