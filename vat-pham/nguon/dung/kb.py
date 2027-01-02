import bpy, numpy as np, os, math
from scipy.interpolate import CubicSpline, make_interp_spline
from scipy.spatial import cKDTree
T='/home/user/k/tex/'
CM=dict(futon=6,sashiko=4,hishi=6,hakama=3,da_den=6,da_cham=6,da_khoi=6,da_trang=6,day=2,tre=12,tre_hun_khoi=12,carbon=3,vai_moc=3)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def img(p,nc=False):
    i=bpy.data.images.load(p,check_existing=True)
    if nc: i.colorspace_settings.name='Non-Color'
    return i
def mat(name,tex=None,color=None,rough=.5,metal=0,coat=0,sheen=0,ns=1.,tint=None,ntex=None,otex=None,two=False,alpha=False,sss=0):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes.get('Principled BSDF'); L=nt.links
    b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.06
    b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Sheen Roughness'].default_value=.4
    if color: b.inputs['Base Color'].default_value=(*color,1)
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.01,.004,.002)
    if tex:
        path=tex if tex.startswith('/') else T+tex+'_c.jpg'
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(path)
        if tint:
            x=nt.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1
            L.new(t.outputs[0],x.inputs[6]); x.inputs[7].default_value=(*tint,1); L.new(x.outputs[2],b.inputs['Base Color'])
        else: L.new(t.outputs[0],b.inputs['Base Color'])
        if alpha: L.new(t.outputs[1],b.inputs['Alpha'])
        nt_=ntex or (tex if not tex.startswith('/') else None)
        if nt_:
            p=nt_ if nt_.startswith('/') else T+nt_.replace('_hun_khoi','')+'_n.png'
            n=nt.nodes.new('ShaderNodeTexImage'); n.image=img(p,True); q=nt.nodes.new('ShaderNodeNormalMap'); q.inputs[0].default_value=ns
            L.new(n.outputs[0],q.inputs[1]); L.new(q.outputs[0],b.inputs['Normal'])
        o_=otex or (tex if not tex.startswith('/') else None)
        if o_:
            p=T+o_.replace('_hun_khoi','')+'_orm.jpg'; o=nt.nodes.new('ShaderNodeTexImage'); o.image=img(p,True); s=nt.nodes.new('ShaderNodeSeparateColor')
            L.new(o.outputs[0],s.inputs[0]); L.new(s.outputs[1],b.inputs['Roughness'])
    m['cm']=CM.get(tex,1.) if tex else 1.
    return m
def mesh(name,V,F,uv=None,mt=None,smooth=True,mi=None,mats=None):
    me=bpy.data.meshes.new(name); me.from_pydata((np.asarray(V)*.01).tolist(),[],[list(map(int,f)) for f in F]); 
    if uv is not None:
        l=me.uv_layers.new(name='UVMap'); vi=np.zeros(len(me.loops),int); me.loops.foreach_get('vertex_index',vi)
        l.data.foreach_set('uv',np.asarray(uv)[vi].ravel())
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    for m in (mats or [mt]):
        if m: me.materials.append(m)
    if mi is not None: me.polygons.foreach_set('material_index',mi)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    me.validate(); me.update(); return o
def nrmz(a): return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
def gnormals(P):
    du=np.gradient(P,axis=0); dv=np.gradient(P,axis=1); return nrmz(np.cross(du,dv))
def guv(P,cm,u0=0,v0=0):
    # uv theo chiều dài thật: U dọc trục 1, V dọc trục 0
    a=np.concatenate([np.zeros((1,P.shape[1])),np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=-1),0)]); b=np.concatenate([np.zeros((P.shape[0],1)),np.cumsum(np.linalg.norm(np.diff(P,axis=1),axis=-1),1)],1)
    return np.stack([(b+u0)/cm,(a.mean(1,keepdims=True)*np.ones_like(a)+v0)/cm],-1)
def faces(nu,nv,off=0,flip=False,cu=False,cv=False):
    i,j=np.meshgrid(np.arange(nu if cu else nu-1),np.arange(nv if cv else nv-1),indexing='ij'); i=i.ravel();j=j.ravel()
    a=i*nv+j; b=((i+1)%nu)*nv+j; c=((i+1)%nu)*nv+(j+1)%nv; d=i*nv+(j+1)%nv
    f=np.stack([a,b,c,d],-1)+off; return f[:,::-1] if flip else f
def sheet(name,P,th,mt,mback=None,cm=None,flip=False,uv=None,ncols=None,rnd=True):
    """tấm vải dày: mặt ngoài P, dày th về phía trong (mép bo)"""
    N=gnormals(P)*(-1 if flip else 1); cm=cm or mt['cm']; uv=guv(P,cm) if uv is None else uv
    nu,nv=P.shape[:2]; Q=P-N*(th if np.ndim(th)==0 else th[...,None])
    V=np.concatenate([P.reshape(-1,3),Q.reshape(-1,3)]); U=np.concatenate([uv.reshape(-1,2)]*2)
    F=[faces(nu,nv,0,flip),faces(nu,nv,nu*nv,not flip)]; mi=[np.zeros(len(F[0]),int),np.full(len(F[1]),1 if mback else 0)]
    b=[i*nv for i in range(nu)]+[(nu-1)*nv+j for j in range(1,nv)]+[i*nv+nv-1 for i in range(nu-2,-1,-1)]+[j for j in range(nv-2,0,-1)]
    b=np.array(b); c=np.roll(b,-1); k=nu*nv; s=np.stack([b,b+k,c+k,c],-1); s=s[:,::-1] if flip else s
    F.append(s); mi.append(np.zeros(len(s),int))
    return mesh(name,V,np.concatenate(F),U,None,mi=np.concatenate(mi),mats=[mt]+([mback] if mback else []))
def spline(p,n,closed=False,k=3):
    p=np.asarray(p,float)
    if closed: p=np.concatenate([p,p[:1]])
    d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1)**.5)])
    cs=CubicSpline(d,p,bc_type='periodic' if closed else 'natural')
    t=np.linspace(0,d[-1],4000); q=cs(t); a=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))])
    s=np.linspace(0,a[-1],n+1)[:-1] if closed else np.linspace(0,a[-1],n)
    return np.stack([np.interp(s,a,q[:,i]) for i in range(3)],-1)
def frames(C,closed=False,up=None):
    t=nrmz(np.roll(C,-1,0)-np.roll(C,1,0)) if closed else nrmz(np.gradient(C,axis=0))
    if up is not None:
        n=nrmz(up-(up*t).sum(-1,keepdims=True)*t); return t,n,np.cross(t,n)
    n=np.zeros_like(C); a=np.array([0,0,1.]) if abs(t[0][2])<.9 else np.array([1.,0,0]); n[0]=nrmz(a-a@t[0]*t[0])
    for i in range(1,len(C)):
        v=n[i-1]-n[i-1]@t[i]*t[i]; n[i]=nrmz(v)
    return t,n,np.cross(t,n)
def sweep(name,C,sec,mt,closed=False,up=None,cap=True,scale=None,csec=True,cm=None,uvr=1.):
    """quét tiết diện sec (n,2): toạ độ (theo pháp up, theo ngang)"""
    C=np.asarray(C,float); sec=np.asarray(sec,float); t,n,b=frames(C,closed,up); m=len(C);k=len(sec)
    s=np.ones(m) if scale is None else np.asarray(scale)
    S=sec[None]*(s[:,None,None] if s.ndim==1 else s[:,None,:])
    P=C[:,None]+n[:,None]*S[...,0:1]+b[:,None]*S[...,1:2]
    cm=cm or mt['cm']; L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))])
    sc=np.concatenate([sec,sec[:1]]) if csec else sec; W=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(sc,axis=0),axis=1))])
    if csec: P=np.concatenate([P,P[:,:1]],1)
    if closed: P=np.concatenate([P,P[:1]],0); L=np.append(L,L[-1]+np.linalg.norm(C[0]-C[-1]))
    kk=P.shape[1]; uv=np.stack([np.broadcast_to(W,(len(P),kk))*uvr/cm,np.broadcast_to(L[:,None],(len(P),kk))/cm],-1)
    F=[faces(len(P),kk)]; V=P.reshape(-1,3); U=uv.reshape(-1,2)
    if cap and csec and not closed:
        for e,ix in((0,0),(1,len(P)-1)):
            c=len(V); V=np.concatenate([V,P[ix].mean(0,keepdims=True)]); U=np.concatenate([U,U[ix*kk:ix*kk+1]])
            f=[[ix*kk+j,ix*kk+j+1,c] for j in range(kk-1)]; f=np.array(f)[:,::-1] if e==0 else np.array(f); F.append(np.concatenate([f,f[:,2:]],1))
    FF=[list(dict.fromkeys(map(int,f))) for a in F for f in a]
    o=mesh(name,V,FF,U,mt); weldseam(o); return o
def weldseam(o):
    import bmesh
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
def circ(r,n=10,e=1.): a=np.arange(n)*2*np.pi/n; return np.stack([r*np.cos(a),r*e*np.sin(a)],-1)
def tube(name,C,r,mt,n=10,e=1.,closed=False,**k): return sweep(name,C,circ(1,n,e),mt,closed,scale=np.broadcast_to(r,(len(C),)),**k)
def stitches(name,C,N,mt,step=.8,ln=.5,r=.06,ang=0):
    """đường chỉ: từng mũi con nhộng nằm trên đường cong"""
    L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]); Vs=[];Fs=[];n0=0
    prof=[(-.5,.0),(-.42,.8),(0,1),(.42,.8),(.5,.0)]
    for c in np.arange(step/2,L[-1],step):
        i=min(np.searchsorted(L,c),len(C)-1); p=np.array([np.interp(c,L,C[:,q]) for q in range(3)]); t=nrmz(C[min(i+1,len(C)-1)]-C[max(i-1,0)]); n=N[i]; b=nrmz(np.cross(t,n)); d=nrmz(t*math.cos(ang)+b*math.sin(ang)); b=np.cross(d,n)
        for a,rr in prof:
            for q in range(5):
                w=q*2*np.pi/5; Vs.append(p+d*a*ln+(b*math.cos(w)+n*math.sin(w))*r*max(rr,.05))
        for a in range(4):
            for q in range(5): Fs.append([n0+a*5+q,n0+a*5+(q+1)%5,n0+a*5+5+(q+1)%5,n0+a*5+5+q])
        n0+=25
    if not Vs: return
    return mesh(name,np.array(Vs),Fs,np.zeros((len(Vs),2)),mt)
def join(name,obs):
    obs=[o for o in obs if o]; bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); obs[0].name=name; obs[0].data.name=name; return obs[0]
def lights(k=1.,bg=(.8,.82,.85),bgs=.5):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(*bg,1); b.inputs[1].default_value=bgs
    for loc,e,s,c in(((-1.6,-2,2.2),70,1.2,(1,.96,.9)),((2.2,-1.2,1.4),28,1.5,(.85,.92,1)),((.6,2.2,2.2),60,1.,(1,1,1))):
        l=bpy.data.lights.new('l','AREA'); l.energy=e*k; l.size=s; l.color=c; o=bpy.data.objects.new('l',l); o.location=loc; bpy.context.scene.collection.objects.link(o); aim(o,(0,0,0))
def aim(o,t):
    from mathutils import Vector
    o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def cam(loc,tgt,lens=50):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); o.location=loc; c.lens=lens; bpy.context.scene.collection.objects.link(o); aim(o,tgt); return o
def floor(z,col=(.75,.76,.78)):
    s=100; o=mesh('san',[(-s*5,-s*5,z),(s*5,-s*5,z),(s*5,s*5,z),(-s*5,s*5,z)],[[0,1,2,3]],None,mat('san',color=col,rough=.7)); return o
def render(path,c,w=900,h=760,spp=48,view='AgX',exp=0):
    s=bpy.context.scene; s.camera=c; s.render.engine='CYCLES'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.max_bounces=5
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.filepath=path; s.view_settings.view_transform=view; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=exp; s.render.image_settings.file_format='PNG'
    bpy.ops.render.render(write_still=True)
