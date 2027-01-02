# Sân khấu, dòng thời gian, dựng khung hình
import sys; sys.path.insert(0,'/root/w/r')
from rig import *; import sc, random
def se(x): x=min(max(x,0),1); return x*x*x*(x*(x*6-15)+10)
def outb(x): x=min(max(x,0),1)-1; return 1+2.2*x**3+1.2*x*x
class TL:
    """to(t0, dur, tham_số=giá_trị): từ t0 chuyển tới giá trị trong dur giây"""
    def __init__(s,seed=1,tho=1.): s.K={}; s.nk=[(-9,.01,{})]; s.rs=random.Random(seed); s.tho=tho; s.bl=[]; t=s.rs.uniform(.5,2)
    def to(s,t0,dur,net=None,nay=0,**p):
        for k,v in p.items(): s.K.setdefault(k,[]).append((t0,max(dur,1e-3),v,nay))
        if net is not None: s.nk.append((t0,max(dur,1e-3),dict(NET[net]) if isinstance(net,str) else net))
        return s
    def chop(s,*ts): s.bl+=ts; return s
    def val(s,k,t):
        v=MAC.get(k); L=sorted(s.K[k],key=lambda q:q[0]); num=not(v is None or isinstance(v,str)) if k!='kiem' else False
        segs=[q for q in L if q[0]<=t]
        def at(i,t):
            if i<0: return np.asarray(v,float) if num else v
            t0,d,x,n=segs[i]
            if not num: return x
            u=(t-t0)/d
            if u>=1: return np.asarray(x,float)
            a=at(i-1,t0); return a+(np.asarray(x,float)-a)*(outb(u) if n else se(u))
        if k in('tro_l','tro_r'): num=True; v=.3
        return at(len(segs)-1,t)
    def net(s,t):
        def at(i,t):
            t0,d,x=segs[i]; u=se((t-t0)/d)
            if u>=1 or i==0: return x
            a=at(i-1,t0); return {k:a.get(k,0)*(1-u)+x.get(k,0)*u for k in set(a)|set(x)}
        segs=[q for q in sorted(s.nk,key=lambda q:q[0]) if q[0]<=t]; f=dict(at(len(segs)-1,t))
        for b in s.bl:
            u=abs(t-b-.07)/.09
            if u<1: f['eye-closure']=max(f.get('eye-closure',0),1-u*u)
        return f
    def ap(s,ng,t):
        c={k:s.val(k,t) for k in s.K}
        br=math.sin(t*1.7+s.rs.random()*0)*s.tho; g=lambda k:np.asarray(c.get(k,MAC[k]),float)
        c['lung']=g('lung')+[.5*math.sin(t*.9),-.8*br,.4*math.sin(t*.63)]; c['hong']=g('hong')+[.35*math.sin(t*.8),0,.12*br]; c['dau']=g('dau')+[.6*math.sin(t*1.1+1),.4*br,.5*math.sin(t*.7)]
        for q in('vai_l','vai_r'): c[q]=g(q)+[.6*br+.5,0]
        f=c.get('hong'); ng.pose(c); ng.face(s.net(t),float(c.get('ex',0)),float(c.get('ey',0))); ng.place(float(c.get('x',0)),float(c.get('y',0)),float(c.get('huong',0)))
def fixmats():
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        b=m.node_tree.nodes.get('Principled BSDF'); n=m.name
        if b is None: continue
        def flat(c):
            for l in list(b.inputs['Base Color'].links): m.node_tree.links.remove(l)
            b.inputs['Base Color'].default_value=(*c,1)
        if n.startswith('Iris'): flat((.018,.008,.004)); b.inputs['Roughness'].default_value=.35
        if n.startswith('Teeth'):
            q=m.node_tree; lk=b.inputs['Base Color'].links
            if lk and 'nha' not in m: mx=q.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; q.links.new(lk[0].from_socket,mx.inputs[6]); mx.inputs[7].default_value=(.62,.55,.46,1); q.links.new(mx.outputs[2],b.inputs['Base Color']); m['nha']=1
        if n.startswith('Eye') and n[3:4] in('','.'): b.inputs['Roughness'].default_value=.3
def phong(chieu=0):
    """phòng tạm của bản vẽ giao diện, chờ sảnh thật"""
    sc.clear(); sc.world((.25,.32,.45),.5); sc.hall(sunside=1,glow=1.9,gcol=(1,.80,.55),openpanel={(1,3),(1,4),(1,5)}); sc.court()
    sc.rack(-4.6,-9.1,7,0,1.6); 
    sc.light('SUN',(9,2.2,2.9),(0,-.6,0),6,(1,.76,.5),.03); sc.light('AREA',(7.6,-.5,2.2),(-1,0,.9),330,(1,.80,.55),5,2.4); sc.light('AREA',(-6,7.5,4.0),(0,0,.8),260,(.62,.74,1),4); sc.light('AREA',(-6.5,-4,3.2),(0,0,1.2),120,(1,.86,.68),3)
CAM=None
def may(p,to,lens=35,fst=4.,focus=None):
    global CAM
    if CAM is None or CAM.name not in bpy.data.objects:
        c=bpy.data.cameras.new('may'); CAM=bpy.data.objects.new('may',c); bpy.context.scene.collection.objects.link(CAM); bpy.context.scene.camera=CAM
    c=CAM.data; c.lens=lens; CAM.location=p; CAM.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler(); c.dof.use_dof=True; c.dof.aperture_fstop=fst; c.dof.focus_distance=(Vector(focus or to)-Vector(p)).length
def mach(spp=14,W=960,H=540,th=4):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.denoising_quality='FAST'; s.cycles.denoising_prefilter='FAST'; s.cycles.max_bounces=4; s.cycles.diffuse_bounces=2; s.cycles.glossy_bounces=2; s.cycles.transparent_max_bounces=6; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.08; s.cycles.sample_clamp_indirect=4; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.render.use_persistent_data=True; s.render.resolution_x=W; s.render.resolution_y=H; s.render.resolution_percentage=100; s.render.threads_mode='FIXED'; s.render.threads=th; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.25; s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=94
def daoc(ng,k):
    """tách một món (kote_l, men) thành đạo cụ rời: gốc ở khớp, trục x = ngón tay, y = phía ngón cái"""
    o=ng.o[k]; q=o.copy(); q.data=o.data.copy(); bpy.context.scene.collection.objects.link(q); q.parent=None; [q.modifiers.remove(m) for m in list(q.modifiers)]; q.name='dc_'+k
    if k.startswith('kote'): sd=k[-1]; F=ng.frame(sd); c=ng.J['hand_'+sd][0]
    else: F=np.eye(3); c=(getco(q).max(0)+getco(q).min(0))*50
    setco(q,((getco(q)*100-c)@F)*.01); return q
def shinai_(ng):
    from kb import nrmz
def nenroi(cams,W=960,H=540,out='/root/w/out/',spp=40):
    """dựng nền từng góc máy và ảnh toàn cảnh làm nguồn sáng"""
    phong(); mach(spp,W,H); s=bpy.context.scene
    for n,c in cams.items():
        f=f'{out}nen_{n}.jpg'
        if os.path.exists(f): continue
        may(*c); s.render.filepath=f; bpy.ops.render.render(write_still=True)
    if not os.path.exists(out+'moi_truong.exr'):
        c=CAM.data; c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; CAM.location=(0,0,1.3); CAM.rotation_euler=(D(90),0,D(-90)); c.dof.use_dof=False; s.render.resolution_x=512; s.render.resolution_y=256; s.render.image_settings.file_format='OPEN_EXR'; s.view_settings.exposure=0; s.render.filepath=out+'moi_truong.exr'; bpy.ops.render.render(write_still=True)
def sankhau(spp=12,W=960,H=540,th=4):
    """sân khấu nhẹ: chỉ có người, đèn, bóng đổ trên sàn; nền ghép sau"""
    global CAM
    sc.clear(); CAM=None; s=bpy.context.scene
    w=bpy.data.worlds.new('w2'); s.world=w; w.use_nodes=True; n=w.node_tree.nodes; e=n.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load('/root/w/out/moi_truong.exr'); w.node_tree.links.new(e.outputs[0],n['Background'].inputs[0]); n['Background'].inputs[1].default_value=1.15
    sc.light('SUN',(9,2.2,2.9),(0,-.6,0),3.2,(1,.76,.5),.05); sc.light('AREA',(5.4,-2.6,2.6),(0,0,1.1),190,(1,.82,.6),3,2); sc.light('AREA',(-6,7.5,4.0),(0,0,1.),420,(.62,.74,1),3); sc.light('AREA',(-3.8,-4.6,2.5),(0,0,1.2),58,(1,.90,.78),2.2)
    bpy.ops.mesh.primitive_plane_add(size=14); bpy.context.object.is_shadow_catcher=True
    mach(spp,W,H,th); s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.image_settings.compression=30
import importlib
sys.path.append('/root/w/nd')
def kiemtre():
    import kb; kb.T='/root/w/tex/'; import shinai; return shinai.build('thuong')
def datkiem(o,ng):
    g,h=ng.sword; z=nrm(h); up=np.array([0,0,1.]) if abs(z[2])<.93 else np.array([0,1.,0]); y=nrm(up-(up@z)*z); x=np.cross(y,z); o.matrix_world=ng.wmat(np.asarray(g)+z*(37.5-4.2),np.stack([x,y,z],-1))
MAC.update(ko=(30,-20,90),kd=(0,-.5,-.85),kh=(8.5,7,0),cheo=0,tay3=0)
