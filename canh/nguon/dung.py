# Bộ đồ nghề dựng cảnh. Đơn vị mét. x, y nằm ngang, z lên (Blender). Đổi sang game: (x, z, -y).
# Gốc toạ độ = giữa sân. Kiếm sĩ đỏ y=-1.4 nhìn +y, trắng y=+1.4. Chính điện (shomen) ở +x.
import bpy, numpy as np, math, os
from mathutils import Vector, Matrix
HERE=os.path.dirname(os.path.abspath(__file__)); T=HERE+'/tex/'
R=np.random.default_rng(5)
NHE=bool(os.environ.get('NHE'))  # bản nhẹ cho trình duyệt: ít cạnh hơn, cùng hình dáng
SIZE=dict(ngoi_hai=1.2,da_ghep=5.,vua_min=2.,vua=2.,giay=.6,chieu=.45,da=1.6,soi=1.2,reu=1.6,dat=2.,mai=1.,dong=1.,vai=.1,rom=.3,sashiko=.04,gach=1.2,ngoi=1.2,co=1.6,tuyet=2.,btong=2.,cat=2.)
WOOD=('go_san','go_moc','go_toi','go_xam')
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); M.clear()
M={}
def img(p,nc):
    i=bpy.data.images.load(p,check_existing=True)
    if nc: i.colorspace_settings.name='Non-Color'
    return i
def mat(name,tex=None,color=(1,1,1),rough=None,metal=0,ns=1.,emit=0,alpha=False,coat=0,two=False,trans=0,vc=True):
    """vật liệu glTF chuẩn: ảnh màu x màu đỉnh, ảnh nhám, ảnh pháp tuyến"""
    if name in M: return M[name]
    m=bpy.data.materials.new(name); M[name]=m; m.use_nodes=True; nt=m.node_tree; L=nt.links; b=nt.nodes['Principled BSDF']; N=nt.nodes.new
    b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=.6 if rough is None else rough; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    m['tex']=tex or ''; m['ma']=[*map(float,color)]; m['nh']=-1. if rough is None else float(rough); m['kl']=float(metal); m['ph']=float(emit); m['tr']=int(bool(alpha)); src=None
    if tex:
        p=T+tex+'_c.png' if os.path.exists(T+tex+'_c.png') else T+tex+'_c.jpg'
        t=N('ShaderNodeTexImage'); t.image=img(p,False); src=t.outputs[0]
        if alpha: L.new(t.outputs[1],b.inputs['Alpha'])
        if os.path.exists(T+tex+'_n.png'):
            n=N('ShaderNodeTexImage'); n.image=img(T+tex+'_n.png',True); q=N('ShaderNodeNormalMap'); q.inputs[0].default_value=ns; L.new(n.outputs[0],q.inputs[1]); L.new(q.outputs[0],b.inputs['Normal'])
        if rough is None and os.path.exists(T+tex+'_r.jpg'):
            r=N('ShaderNodeTexImage'); r.image=img(T+tex+'_r.jpg',True); s=N('ShaderNodeSeparateColor'); L.new(r.outputs[0],s.inputs[0]); L.new(s.outputs[1],b.inputs['Roughness'])
    def mul(a,c):
        x=N('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; L.new(a,x.inputs[6])
        if isinstance(c,tuple): x.inputs[7].default_value=(*c,1)
        else: L.new(c,x.inputs[7])
        return x.outputs[2]
    if src is None: v=N('ShaderNodeRGB'); v.outputs[0].default_value=(*color,1); src=v.outputs[0]
    elif tuple(color)!=(1,1,1): src=mul(src,tuple(color))
    if vc: src=mul(src,(1.35,1.35,1.35)); a=N('ShaderNodeVertexColor'); a.layer_name='Mau'; src=mul(src,a.outputs[0])
    L.new(src,b.inputs['Base Color'])
    if emit: L.new(src,b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    if trans:  # giấy, lá: cho sáng xuyên (chỉ để tả trong ảnh dựng)
        tr=N('ShaderNodeBsdfTranslucent'); L.new(src,tr.inputs[0]); mx=N('ShaderNodeMixShader'); mx.inputs[0].default_value=trans; o=nt.nodes['Material Output']; L.new(b.outputs[0],mx.inputs[1]); L.new(tr.outputs[0],mx.inputs[2])
        if alpha: tp=N('ShaderNodeBsdfTransparent'); m2=N('ShaderNodeMixShader'); L.new(t.outputs[1],m2.inputs[0]); L.new(tp.outputs[0],m2.inputs[1]); L.new(mx.outputs[0],m2.inputs[2]); L.new(m2.outputs[0],o.inputs[0]); b.inputs['Alpha'].default_value=1; [L.remove(l) for l in list(L) if l.to_socket==b.inputs['Alpha']]
        else: L.new(mx.outputs[0],o.inputs[0])
    m.use_backface_culling=False
    return m
def nz(a): a=np.asarray(a,float); return a/max(np.linalg.norm(a),1e-12)
class Khoi:
    """gom lưới theo nhóm: mỗi nhóm một vật, nhiều vật liệu"""
    def __init__(s,name): s.name=name; s.V=[];s.F=[];s.U=[];s.C=[];s.mi=[];s.mats=[];s.n=0;s.X=None;s.sm=[]
    def add(s,V,F,U,mt,col=1.,smooth=False):
        """V (n,3), F list, U theo góc mặt (list cùng dạng F) hoặc theo đỉnh"""
        V=np.asarray(V,float)
        if s.X is not None: V=V@s.X[0].T+s.X[1]
        if mt not in s.mats: s.mats.append(mt)
        k=s.mats.index(mt); s.V.append(V); U=np.asarray(U,float); c=np.asarray(col,float)
        for i,f in enumerate(F):
            s.F.append([int(q)+s.n for q in f]); s.mi.append(k); s.sm.append(smooth)
            s.U.extend(U[i] if U.ndim==3 else U[list(f)])
            for q in f: s.C.append(c[q] if c.ndim>=1 and len(c)==len(V) else c)
        s.n+=len(V)
    def at(s,p=(0,0,0),rz=0,sc=1,R3=None):
        c,q=math.cos(rz),math.sin(rz); s.X=(np.array([[c,-q,0],[q,c,0],[0,0,1.]])*sc if R3 is None else R3*sc,np.asarray(p,float)); return s
    def end(s): s.X=None; return s
    # ---- khối cơ bản
    def beam(s,a,b,w,h,mt,up=(0,0,1),ch=.006,tone=None,uvw=None,caps=True):
        """thanh gỗ từ a tới b, bề ngang w, cao h (theo up), vát cạnh ch"""
        a=np.asarray(a,float);b=np.asarray(b,float); L=np.linalg.norm(b-a); t=(b-a)/L; up=np.asarray(up,float)
        if abs(t@nz(up))>.98: up=np.array([1.,0,0])
        n=nz(up-(up@t)*t); r=np.cross(n,t); w2,h2=w/2,h/2; c=min(ch,w2*.45,h2*.45)
        S=np.array([(w2-c,-h2),(w2,-h2+c),(w2,h2-c),(w2-c,h2),(-w2+c,h2),(-w2,h2-c),(-w2,-h2+c),(-w2+c,-h2)]); e=min(c,L*.2)
        if NHE: return s._beam_nhe(a,t,n,r,L,w,h,c,mt,tone,caps)
        Q=[];
        for q,z,sh in((0,0,c),(1,e,0),(2,L-e,0),(3,L,c)): SS=S.copy(); SS=np.sign(SS)*np.maximum(np.abs(SS)-sh,0) if sh else SS; Q.append(a+t*z+SS[:,:1]*r+SS[:,1:]*n)
        V=np.concatenate(Q); F=[];U=[]; wood=mt['tex'] in WOOD; sc=SIZE.get(mt['tex'],1.); zz=[0,e,L-e,L]; v0=R.random()
        per=np.concatenate([[0],np.cumsum(np.linalg.norm(np.roll(S,-1,0)-S,axis=1))]); st={}
        for j in range(8):
            j2=(j+1)%8; wd=per[j+1]-per[j]; big=j%2==1 
            if wood:
                if big: k0=R.integers(0,8)/8; o=R.random()*max(0,.125-wd/1.6); f=min(1,.123*1.6/wd); u0,u1=k0+o+.001,k0+o+.001+wd*f/1.6; last=u1
                else: u0,u1=(0.01,0.012)
                vs=3.2
            else: u0,u1=per[j]/sc,per[j+1]/sc; vs=sc
            for k in range(3):
                F.append([k*8+j,k*8+j2,k*8+8+j2,k*8+8+j]); U.append([(u0,v0+zz[k]/vs),(u1,v0+zz[k]/vs),(u1,v0+zz[k+1]/vs),(u0,v0+zz[k+1]/vs)])
        F=[f[::1] for f in F]
        tone=(R.normal(1,.09) if wood else 1.) if tone is None else tone
        s.add(V,F,np.array(U),mt,tone)
        if caps:
            for k,rev in((0,1),(3,0)):
                f=list(range(8)); f=f[::-1] if rev else f; P=S/ (1.6 if wood else sc); V2=Q[k]; g=np.array(P)*.5+[.05,v0]
                s.add(V2,[f],g,mt,tone*.72 if wood else tone)
    def _beam_nhe(s,a,t,n,r,L,w,h,c,mt,tone,caps):
        big=min(w,h)>=.10; w2,h2=w/2,h/2; S=np.array([(w2-c,-h2),(w2,-h2+c),(w2,h2-c),(w2-c,h2),(-w2+c,h2),(-w2,h2-c),(-w2,-h2+c),(-w2+c,-h2)]) if big else np.array([(w2,-h2),(w2,h2),(-w2,h2),(-w2,-h2)]); k=len(S)
        m=max(1,min(24,int(round(L/.75)))) if L>.6 else 1; wood=mt['tex'] in WOOD; sc=SIZE.get(mt['tex'],1.); v0=R.random(); V=[];F=[];U=[]; tone=(R.normal(1,.09) if wood else 1.) if tone is None else tone
        for j in range(k):
            p,q=S[j],S[(j+1)%k]; wd=np.linalg.norm(q-p); side=wd>.03 or not big
            if wood: f=min(1,.123*1.6/max(wd,1e-6)); u0=R.integers(0,8)/8+.001+R.random()*max(0,.122-wd/1.6); u1=u0+wd*f/1.6; vs=3.2
            else: u0,u1=0,wd/sc; vs=sc
            b=len(V)
            for i in range(m+1): z=L*i/m; V+=[a+t*z+p[0]*r+p[1]*n,a+t*z+q[0]*r+q[1]*n]; U+=[(u0,v0+z/vs),(u1,v0+z/vs)]
            F+=[[b+2*i,b+2*i+1,b+2*i+3,b+2*i+2] for i in range(m)]
        s.add(V,F,U,mt,tone)
        if caps and min(w,h)>.02:
            for z,rev in((0,1),(L,0)): f=list(range(k)); s.add([a+t*z+p[0]*r+p[1]*n for p in S],[f[::-1] if rev else f],S/(1.6 if wood else sc)*.5+[.05,v0],mt,tone*.72 if wood else tone)
    def box(s,c,d,mt,ch=.006,tone=None,axis=None):
        """hộp tâm c, kích thước d; thớ chạy theo cạnh dài nhất"""
        c=np.asarray(c,float); d=np.asarray(d,float); k=int(np.argmax(d)) if axis is None else axis; e=np.zeros(3); e[k]=d[k]/2
        o=[i for i in range(3) if i!=k]; up=np.zeros(3); up[o[1]]=1
        s.beam(c-e,c+e,d[o[0]],d[o[1]],mt,up,ch,tone)
    def cyl(s,a,b,r0,r1,mt,n=20,tone=None,capa=True,capb=True,ns=1,fn=None):
        a=np.asarray(a,float);b=np.asarray(b,float); L=np.linalg.norm(b-a); s.tube([a+(b-a)*k/ns for k in range(ns+1)],np.linspace(r0,r1,ns+1),mt,n,tone,capa,capb,fn)
    def tube(s,C,r,mt,n=12,tone=None,capa=True,capb=True,fn=None,e=1.,uvs=None):
        if NHE and fn is None: n=max(5,n//2) if n>5 else 4
        if NHE and fn is not None: n=max(12,n//2)
        C=np.asarray(C,float); m=len(C); r=np.broadcast_to(r,(m,)); t=np.gradient(C,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True)
        up=np.array([0,0,1.]) if abs(t[0][2])<.9 else np.array([1.,0,0]); N=[nz(up-(up@t[0])*t[0])]
        for i in range(1,m): N.append(nz(N[-1]-(N[-1]@t[i])*t[i]))
        N=np.array(N); B=np.cross(t,N); a=np.arange(n+1)*2*np.pi/n; rr=np.repeat(r[:,None],n+1,1)
        if fn is not None: rr=rr*fn(a[None],np.arange(m)[:,None])
        P=C[:,None]+rr[...,None]*(np.cos(a)[None,:,None]*N[:,None]+e*np.sin(a)[None,:,None]*B[:,None]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))])
        wood=mt['tex'] in WOOD; sz=uvs or (((1.,2.) if mt['tex']=='vo' else None)); per=2*np.pi*r.max()
        if wood: k=max(1,round(per/1.6*8))/8; u=a/(2*np.pi)*k+R.integers(0,8)/8; v=L/3.2+R.random()
        elif sz: k=max(1,round(per/sz[0])); u=a/(2*np.pi)*k; v=L/sz[1]+R.random()
        else: q=SIZE.get(mt['tex'],1.); u=a/(2*np.pi)*per/q; v=L/q
        U=np.stack(np.broadcast_arrays(u[None],v[:,None]),-1).reshape(-1,2); V=P.reshape(-1,3); w=n+1
        F=[[i*w+j,i*w+j+1,i*w+w+j+1,i*w+w+j] for i in range(m-1) for j in range(n)]
        tone=(R.normal(1,.08) if wood else 1.) if tone is None else tone
        if np.ndim(tone)==1 and len(tone)!=len(V) and len(tone)>3: tone=np.asarray(tone).reshape(m,-1)[:,:w].ravel()
        s.add(V,F,U,mt,tone,True)
        for on,i,rev in((capa,0,1),(capb,m-1,0)):
            if on and r[i]>.0015: f=list(range(n)); s.add(P[i,:n],[f[::-1] if rev else f],(P[i,:n]-C[i])[:,:2]*.5+.3,mt,(np.max(tone) if np.ndim(tone) else tone)*.75)
    def quad(s,o,u,v,mt,sc=None,tone=1.,off=None,nu=1,nv=1,cf=None,both=False):
        """mặt phẳng gốc o, cạnh u, v; uv theo mét thật; cf(p)->màu đỉnh"""
        o,u,v=(np.asarray(q,float) for q in(o,u,v)); lu,lv=np.linalg.norm(u),np.linalg.norm(v); z=sc or SIZE.get(mt['tex'],1.); zz=(1.6,3.2) if mt['tex'] in WOOD else (z,z); off=R.random(2) if off is None else np.asarray(off)
        if NHE: nu,nv=max(nu,min(40,int(math.ceil(lu/.6)))),max(nv,min(40,int(math.ceil(lv/.6))))
        I,J=np.meshgrid(np.linspace(0,1,nu+1),np.linspace(0,1,nv+1),indexing='ij'); V=o+I.reshape(-1,1)*u+J.reshape(-1,1)*v; U=np.stack([I.ravel()*lu/zz[0],J.ravel()*lv/zz[1]],-1)+off; w=nv+1
        F=[[i*w+j,(i+1)*w+j,(i+1)*w+j+1,i*w+j+1] for i in range(nu) for j in range(nv)]
        if NHE:  # mặt đơn luôn quay về giữa cảnh để nướng sáng đúng mặt
            q=o+u/2+v/2; m=np.cross(u,v)
            if s.X is not None: q=s.X[0]@q+s.X[1]; m=s.X[0]@m
            if m@(np.array([0,0,1.5])-q)<0: F=[f[::-1] for f in F]
        s.add(V,F,U,mt,tone if cf is None else cf(V),nu*nv>1)
    def lathe(s,prof,p,mt,n=28,tone=1.,sq=None,smooth=True):
        """tiện tròn: prof [(r,z)]; sq=số cạnh nếu là đa giác"""
        pr=np.asarray(prof,float); n=max(8,n//2) if NHE else n; k=sq or n; a=(np.arange(k+1)+(.5 if sq else 0))*2*np.pi/k; V=np.stack([pr[:,None,0]*np.cos(a)+p[0],pr[:,None,0]*np.sin(a)+p[1],np.repeat(pr[:,1:2],k+1,1)+p[2]],-1); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(pr,axis=0),axis=1))]); q=SIZE.get(mt['tex'],1.)
        U=np.stack(np.broadcast_arrays(a[None]*pr[:,0].max()/q,L[:,None]/q),-1).reshape(-1,2); w=k+1
        s.add(V.reshape(-1,3),[[i*w+j,i*w+j+1,i*w+w+j+1,i*w+w+j] for i in range(len(pr)-1) for j in range(k)],U,mt,tone,smooth and not sq)
    def grid(s,P,mt,U,tone=1.,smooth=True):
        a,b=P.shape[:2]; s.add(P.reshape(-1,3),[[i*b+j,(i+1)*b+j,(i+1)*b+j+1,i*b+j+1] for i in range(a-1) for j in range(b-1)],np.asarray(U).reshape(-1,2),mt,tone if np.ndim(tone)==0 or np.shape(tone)==(3,) else (np.asarray(tone).reshape(-1) if np.ndim(tone)==2 else np.asarray(tone).reshape(-1,3)),smooth)
    # ---- sàn ván: từng tấm riêng, khe thật, không lặp vân
    def san(s,x0,x1,y0,y1,z,bw,mt,L=(2.6,3.9),along='y',gap=.0012,tv=.10,wear=None,seg=.6,dz=.0004,cham=.0022):
        if NHE: cham=max(cham,.0035); seg=min(max(seg,.8),1.2)
        if along=='x': u0,u1,v0,v1=y0,y1,x0,x1
        else: u0,u1,v0,v1=x0,x1,y0,y1
        n=round((u1-u0)/bw); bw=(u1-u0)/n; VV=[];FF=[];UU=[];CC=[];off=0
        if NHE: return s._san_nhe(u0,u1,v0,v1,z,bw,n,mt,L,along,tv,wear,seg)
        for i in range(n):
            a=u0+i*bw; v=v0-R.uniform(0,L[0]); 
            while v<v1:
                e=v+R.uniform(*L); p,q=max(v,v0),min(e,v1); v=e
                if q-p<.02: continue
                k=max(1,int(round((q-p)/seg))); ys=np.linspace(p+gap,q-gap,k+1); tz=R.normal(0,dz); xs=np.array([a+gap*.5,a+cham,a+bw-cham,a+bw-gap*.5]); hs=np.array([-cham,0,0,-cham])*.22+tz
                strip=R.integers(0,8)/8+R.random()*max(0,.125-bw/1.6)*.98; vo=R.random(); fl=R.random()<.5; t=np.clip(R.normal(1,tv),.72,1.3); hue=R.normal(0,.03)
                for j,yy in enumerate(ys):
                    for m,(xx,hh) in enumerate(zip(xs,hs)):
                        VV.append((xx,yy,z+hh) if along=='y' else (yy,xx,z+hh)); UU.append((strip+((bw-(xx-a)) if fl else (xx-a))/1.6,vo+(yy-p)/3.2)); w=1. if wear is None else wear(*(VV[-1][:2])); dk=(.6 if NHE else .35) if m in(0,3) else 1; CC.append((t*w*dk*(1+hue),t*w*dk,t*w*dk*(1-hue)))
                for j in range(k):
                    for m in range(3): o=off+j*4+m; f=[o,o+1,o+5,o+4]; FF.append(f if along=='y' else f[::-1])
                for j,rv in((0,0),(k,1)): pass
                off+=(k+1)*4
        s.add(VV,FF,UU,mt,np.array(CC),False); s.add([(x0,y0,z-.012),(x1,y0,z-.012),(x1,y1,z-.012),(x0,y1,z-.012)],[[0,1,2,3]],np.zeros((4,2)),mat('khe_san',color=(.012,.008,.005),rough=.95),1.)
    def _san_nhe(s,u0,u1,v0,v1,z,bw,n,mt,L,along,tv,wear,seg):
        """sàn cho trình duyệt: không cắt khe thật (khe mảnh bị rỗ hạt khi nhìn xa), ghi khoảng cách tới mép tấm vào kênh alpha của màu đỉnh, nap-canh.js vẽ khe từ đó"""
        VV=[];FF=[];UU=[];CC=[];off=0; b2=bw/2
        for i in range(n):
            a=u0+i*bw; v=v0-R.uniform(0,L[0])
            while v<v1:
                e=v+R.uniform(*L); p,q=max(v,v0),min(e,v1); v=e
                if q-p<.02: continue
                ys=[p,(p+q)/2,q] if q-p<2.2*b2 else [p,*np.linspace(p+b2,q-b2,max(1,int(round((q-p-bw)/seg)))+1),q]; m=len(ys)
                strip=R.integers(0,8)/8+R.random()*max(0,.125-bw/1.6)*.98; vo=R.random(); fl=R.random()<.5; t=np.clip(R.normal(1,tv),.72,1.3); hue=R.normal(0,.03)
                for j,yy in enumerate(ys):
                    for x_ in(0.,b2,bw):
                        P=(a+x_,yy,z) if along=='y' else (yy,a+x_,z); w=1. if wear is None else wear(P[0],P[1]); VV.append(P); UU.append((strip+((bw-x_) if fl else x_)/1.6,vo+(yy-p)/3.2)); CC.append((t*w*(1+hue),t*w,t*w*(1-hue),1. if x_==b2 and 0<j<m-1 else 0.))
                for j in range(m-1):
                    o=off+j*3; c=o+4 if j<m-2 else o+1   # đường chéo luôn đi qua đỉnh giữa, nếu không góc tấm bị tô đen
                    fs=[(o,o+1,c),(o,c,o+3),(o+1,o+2,c),(o+2,o+5,c)] if c==o+4 else [(o,c,o+3),(c,o+4,o+3),(c,o+5,o+4),(c,o+2,o+5)]
                    if 0<j<m-2: fs=[(o,o+1,o+4,o+3),(o+1,o+2,o+5,o+4)]
                    for f in fs: FF.append(list(f) if along=='y' else list(f)[::-1])
                off+=m*3
        s.add(VV,FF,UU,mt,np.array(CC),False); q=[(u0,v0,z-.004),(u1,v0,z-.004),(u1,v1,z-.004),(u0,v1,z-.004)]; q=q if along=='y' else [(b,a_,c) for a_,b,c in q][::-1]; s.add(q,[[0,1,2,3]],np.array([(.02,0),(.1,0),(.1,.5),(.02,.5)]),mt,.8)  # lót dưới, che kẽ giữa các tấm
    def vach(s,z,half=5.,lw=.08,mt=None):
        """vạch sân luật FIK: cạnh ngoài 2*half (tính cả vạch), dấu giữa 35 cm, vạch đứng 50 cm cách tâm 1.4 m"""
        mt=mt or mat('vach',color=(.86,.85,.80),rough=.7,emit=.12); h=.002; h2=half-lw/2
        def bar(c,l,w,rz):
            X=s.X; ca,sa=math.cos(rz),math.sin(rz); n=max(1,int(l/.5)); a=np.linspace(-l/2,l/2,n+1); P=[(c[0]+q*ca-k*sa,c[1]+q*sa+k*ca,z+h) for q in a for k in(-w/2,w/2)]; s.add(P,[[2*i,2*i+2,2*i+3,2*i+1] for i in range(n)],np.zeros((len(P),2)),mt,1.)
        for k in(-1,1): bar((0,k*h2),2*half,lw,0); bar((k*h2,0),2*half-2*lw,lw,math.pi/2); bar((0,k*1.4),.5,.05,0)
        bar((0,0),.35,.05,math.pi/4); bar((0,0),.35,.05,-math.pi/4)
    def done(s,ang=32,parent=None):
        me=bpy.data.meshes.new(s.name); me.from_pydata(np.concatenate(s.V).tolist(),[],s.F)
        l=me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv',np.asarray(s.U,float).ravel()); 
        A4=np.array([c[3] if np.shape(c)==(4,) else 1. for c in s.C]); C=np.array([np.broadcast_to(c[:3] if np.shape(c)==(4,) else c,3) for c in s.C],float); C=np.concatenate([np.clip(C,0,4)/1.35,A4[:,None]],1); a=me.color_attributes.new('Mau','FLOAT_COLOR','CORNER'); a.data.foreach_set('color',C.astype('f').ravel())
        for m in s.mats: me.materials.append(m)
        me.polygons.foreach_set('material_index',s.mi); me.polygons.foreach_set('use_smooth',s.sm)
        me.update(); 
        if any(s.sm): me.set_sharp_from_angle(angle=math.radians(ang)) if ang<180 else None; me.polygons.foreach_set('use_smooth',s.sm)
        o=bpy.data.objects.new(s.name,me); bpy.context.scene.collection.objects.link(o); return o
# màu đỉnh lưu chia 1.35 để giữ được tông sáng hơn 1; vật liệu bù lại bằng cách nhân 1.35 vào ảnh dựng
def inst(o,p,rz=0,sc=1.,rx=0,ry=0,name=None):
    k=bpy.data.objects.new(name or o.name,o.data); k.location=p; k.rotation_euler=(rx,ry,rz); k.scale=(sc,)*3 if np.ndim(sc)==0 else sc; bpy.context.scene.collection.objects.link(k); return k
def aim(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def den(kind,loc,to=(0,0,0),e=100,col=(1,1,1),size=1.,sy=None,ang=.01,spot=1.,name='den'):
    l=bpy.data.lights.new(name,kind); l.energy=e; l.color=col; o=bpy.data.objects.new(name,l); o.location=loc; bpy.context.scene.collection.objects.link(o); aim(o,to)
    if kind=='AREA':
        l.size=size
        if sy: l.shape='RECTANGLE'; l.size_y=sy
    if kind=='SUN': l.angle=ang
    if kind=='SPOT': l.spot_size=spot; l.spot_blend=.6; l.shadow_soft_size=size
    if kind=='POINT': l.shadow_soft_size=size
    return o
def nen(col,k):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=k; return w
def may(loc,to,fov=58,name='may'):
    c=bpy.data.cameras.new(name); c.sensor_fit='VERTICAL'; c.angle=math.radians(fov); c.clip_end=400; c.clip_start=.03; o=bpy.data.objects.new(name,c); o.location=loc; bpy.context.scene.collection.objects.link(o); aim(o,to); return o
def may_tran(side=1,gap=2.8): # đúng công thức máy quay của game (Match.cpp UpdateCamera), người đỏ
    z=1+.1*(gap-2.2); return may((1.8*z*side,-1.4-1.2*z,1.25+1.2*z),(0,-1.4+gap*.6,1.18),58,'may_tran')
def nguoi(pos=((0,-1.4),(0,1.4)),who=('nam','nu')):
    if not os.path.exists(HERE+'/nguoi.blend'):  # không có người mẫu thì dùng cột cao 1.75 m để đo tỉ lệ
        for p in pos: bpy.ops.mesh.primitive_cylinder_add(radius=.22,depth=1.75,location=(p[0],p[1],.875)); bpy.context.object['nguoi']=1
        return
    with bpy.data.libraries.load(HERE+'/nguoi.blend') as (a,b): b.collections=['nguoi_'+w for w in who]
    for c,p,face in zip(b.collections,pos,(math.pi,0)):
        e=bpy.data.objects.new('nguoi',None); e.location=(*p,0) if len(p)==2 else p; e.rotation_euler=(0,0,face); bpy.context.scene.collection.objects.link(e)
        for o in c.objects: o.parent=e; bpy.context.scene.collection.objects.link(o); o['nguoi']=1
def chup(path,c,w=1280,h=720,spp=64,exp=0.,look='AgX - Medium High Contrast',bounces=6,mist=None,vol=0,clamp=6):
    s=bpy.context.scene; s.camera=c; s.render.engine='CYCLES'; y=s.cycles; y.samples=spp; y.use_denoising=True; y.max_bounces=bounces; y.diffuse_bounces=4; y.glossy_bounces=3; y.transparent_max_bounces=24; y.sample_clamp_indirect=clamp; y.caustics_reflective=False; y.caustics_refractive=False; y.use_adaptive_sampling=True; y.adaptive_threshold=.03; y.volume_bounces=vol
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.filepath=path; s.view_settings.view_transform='AgX'; s.view_settings.look=look; s.view_settings.exposure=exp; s.render.image_settings.file_format='PNG'; s.render.use_persistent_data=True
    bpy.ops.render.render(write_still=True)
def tamgiac(): return sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.data.objects if o.type=='MESH' and 'nguoi' not in o)
