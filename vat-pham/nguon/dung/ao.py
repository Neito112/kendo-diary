from kb import *
from scipy.spatial import ConvexHull
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1
import body,pose
TOR=('spine_01','spine_02','spine_03','clavicle_l','clavicle_r','pelvis')
def dress(who):
    r=body.make(who); k=body.CFG[who]['H']/174.; P=pose.chudan(r['J'],k); r['P1']=P.skin(r['P'],r['wm'],r['names']); r['pose']=P; r['k']=k; return r
def wsum(r,ns): ns=list(ns)+['upperarm_twist_01_'+n[-1] for n in ns if n in('upperarm_l','upperarm_r')]; return r['wm'][:,[r['names'].index(n) for n in ns]].sum(1)
def hullray(E,c,d):
    a=E[:,:3]@d.T; b=-(E[:,:3]@c+E[:,3])[:,None]; t=np.where(a>1e-6,b/np.maximum(a,1e-6),1e9); return t.min(0)
def torso(r):
    V=r['P1']; k=r['k']; nk=r['pose'].T['neck_01']; m=(wsum(r,TOR)>.14)&(V[:,2]<nk[2]+3*k)&(V[:,2]>72*k); E=ConvexHull(V[m]).equations; r['E']=E; m2=(wsum(r,TOR)>.62)&(V[:,2]<nk[2]+3*k)&(V[:,2]>72*k); E2=ConvexHull(V[m2]).equations; zl,zh=V[m2][:,2].min()+1.5,V[m2][:,2].max()-1.5
    cy=V[m][:,1].mean(); zc=nk[2]-22*k; rows=[]; 
    lv=[(z,0.) for z in np.linspace(80*k,zc,34)]+[(zc,f) for f in np.linspace(0,math.radians(86),44)[1:]]
    th=np.linspace(0,2*np.pi,129)+np.pi/2
    for z,f in lv:
        d=np.stack([np.cos(th)*math.cos(f),np.sin(th)*math.cos(f),np.full(len(th),math.sin(f))],-1); c=np.array([0,cy,z]); t=hullray(E,c,d); w_=np.clip(((z if f==0 else z+22*k*math.sin(f)*.9)-(nk[2]-27*k))/(15*k),0,1); w_=w_*w_*(3-2*w_); t=t*w_+hullray(E2,np.array([0,cy,np.clip(z,zl,zh)]),d)*(1-w_); rows.append(c+d*t[:,None])
    G=np.array(rows); N=nrmz(G-np.array([0,cy,0])*[1,1,0]-np.stack([0*G[...,0],0*G[...,0],np.minimum(G[...,2],zc)],-1))
    of=np.interp(np.arange(len(G)),[0,10,22,34,50,77],[.35,.5,1.5,1.4,.9,.7])[:,None,None]; G=G+N*of; G[:,:-1]=gf(G[:,:-1],(1.6,1.6,0),mode=('nearest','wrap','nearest')); G[:,-1]=G[:,0]; return G,cy,zc
def surf(G,N): 
    return cKDTree(G.reshape(-1,3)),G.reshape(-1,3),N.reshape(-1,3)
def snap(kd,Q,off,sm=2):
    t,g,n=kd; d,i=t.query(Q,k=6); w=1/(d+.05); w/=w.sum(1,keepdims=True); p=(g[i]*w[...,None]).sum(1); nn=nrmz((n[i]*w[...,None]).sum(1)); nn=nrmz(g1(nn,sm,axis=0)); return g1(p,1.2,axis=0)+nn*off,nn
def keikogi(r,tint=None,name='keikogi',tx='sashiko'):
    k=r['k']; rg=np.random.default_rng(5); M1=mat('vai_ao'+name,tex=tx,sheen=.05,tint=tint); M2=mat('vai_ao_thoi'+name,tex='hishi' if tx=='sashiko' else tx,sheen=.05,tint=tint); Mc=mat('co_ao'+name,tex='hakama' if tx=='sashiko' else tx,tint=tint,sheen=.05); O=[]
    G,cy,zc=torso(r); P=r['pose']; nk=P.T['neck_01']; zn=nk[2]+1.5*k; zv=zn-24*k; W=7.6*k
    N=gnormals(G); s=np.sign((N*(G-[0,cy,zc])).sum(-1).mean()); N=N*s
    # nếp vải nhẹ
    fold=gf(rg.standard_normal(G.shape[:2]),(7,2.2),mode=('nearest','wrap'))*6*.35; fold[:,-1]=fold[:,0]; ff=np.linspace(1.2,.15,G.shape[0])[:,None]; G=G+N*(fold*ff)[...,None]; r['Gao']=G[:,:-1]
    kd=surf(G[:,:-1],N[:,:-1]); uv=guv(G,4); x,y,z=G[...,0],G[...,1],G[...,2]
    front=y<nk[1]-1*k; wv=W*np.clip((z-zv)/(zn-zv),0,1.3); hole=(front&(np.abs(x)<wv-.8)&(z>zv))|((~front)&((x/(W-1.2))**2+((y-nk[1]-0*k)/(5.3*k))**2<1)&(z>zc+5))
    F=faces(*G.shape[:2],flip=s<0); hf=hole.ravel()[F].any(1); F=F[~hf]; zb=G.reshape(-1,3)[F].mean(1)[:,2]; mi=(zb<zc-8*k).astype(int)
    V=G.reshape(-1,3); IN=V-N.reshape(-1,3)*.25; n=len(V); o=mesh('ao_than',np.concatenate([V,IN]),np.concatenate([F,F[:,::-1]+n]),np.concatenate([uv.reshape(-1,2)]*2),None,mi=np.concatenate([mi,mi]),mats=[M1,M2]); weldseam_keep(o); O.append(('than',o))
    # cổ áo
    def path(sg,low):
        zz=np.linspace(zn+.5*k,zv,26); f=np.stack([sg*W*(zz-zv)/(zn-zv),np.full(26,cy-30.),zz],-1); q=np.linspace(zv,zv-low,16)[1:]; f2=np.stack([-sg*W*(zv-q)/(zn-zv)*.75,np.full(15,cy-30.),q],-1); f=np.concatenate([f,f2])
        # chiếu theo tia ngang
        gr=G[:,:-1].reshape(-1,3); fr=gr[gr[:,1]<cy]; kk=cKDTree(fr[:,[0,2]]); d,i=kk.query(f[:,[0,2]],k=5); w=1/(d+.1); w/=w.sum(1,keepdims=True); f[:,1]=(fr[i][:,:,1]*w).sum(1)
        a=np.linspace(np.pi/2,0.12,14)[:-1]; bk=np.stack([sg*(W+.2)*np.cos(a),nk[1]+.4*k+5.6*k*np.sin(a),np.full(len(a),zn+.5*k)],-1); return np.concatenate([bk,f])
    for sg,low,off in((-1,14*k,.35),(1,34*k,.8)):
        C=spline(path(sg,low),110); C2,nn=snap(kd,C,off,3); C2[:26]=C2[:26]*.6+C[:26]*.4+nn[:26]*.3; w=2.5*k; sec=[(.28,-w),(.38,-w*.5),(.38,w*.5),(.28,w),(-.22,w),(-.22,-w)]
        o=sweep('co_ao',C2,sec,Mc,up=nn); O.append(('than',o))
    # mép vạt trái đè phải
    # tay áo
    for sd,sg in(('l',1),('r',-1)):
        S,E,H=P.T['upperarm_'+sd],P.T['lowerarm_'+sd],P.T['hand_'+sd]; ua=nrmz(E-S); st=S-ua*1.0*k+np.array([-sg*6.5*k,1.0,1.4*k]); C=spline([st,S+ua*6*k,E-ua*4*k+[0,0,-.4],E+(H-E)*.22,E+(H-E)*.50],44); t,_,_=frames(C); dn=np.array([0,0,-1.]); dn=nrmz(dn-(t@dn)[:,None]*t); dn=nrmz(g1(dn,4,axis=0)); b=np.cross(t,dn)
        a=np.linspace(0,2*np.pi,49); q=np.linspace(0,1,44); up=np.interp(q,[0,.25,.6,1],[4.9,3.9,3.7,4.0])*k; lo=np.interp(q,[0,.2,.6,1],[10.,12.0,13.6,14.6])*k; wd=np.interp(q,[0,.25,.6,1],[5.9,4.5,4.5,4.9])*k
        c,s_=np.cos(a),np.sin(a); hh=np.where(c>0,lo[:,None],up[:,None])*c; ph=np.clip((q-.12)/.3,0,1)[:,None]; bop=1-.52*ph*np.clip(c,0,1)[None]**1.5   # ống vải phẳng: dưới thuôn thành nếp gấp
        nep=ph*(.55*np.sin(9*q[:,None]+3.2*a+sg)+.4*np.sin(15*q[:,None]-2.*a))*k*np.clip(.35+c,0,1); T=C[:,None]+dn[:,None]*hh[...,None]+b[:,None]*((wd[:,None]*bop+nep)*s_)[...,None]
        o=mesh('ao_tay_'+sd,T.reshape(-1,3),faces(44,49),(guv(T,4)).reshape(-1,2),M1); weldseam(o); r.setdefault('truc_tay',{})[sd]=(C,ua); O.append(('tay_'+sd,o))
    return O
def vat_ao(r,name='keikogi'):
    """vạt áo dưới eo, chỉ hiện khi không mặc hakama"""
    k=r['k']; P=r['pose']; zt=P.T['spine_01'][2]+1.5*k; zb=P.T['pelvis'][2]-27*k; zs=np.linspace(zt,zb,40); V=r['P1'][wsum(r,('pelvis','spine_01','spine_02','thigh_l','thigh_r'))>.6]; G=r['Gao'].reshape(-1,3); cy=G[:,1].mean(); c=np.array([0,cy]); rg=np.random.default_rng(8)
    a0=-np.pi/2-.42; th=np.linspace(a0,a0+2*np.pi+.62,150); pv=np.zeros(150); R=[]
    for z in zs:
        A=np.concatenate([V[np.abs(V[:,2]-z)<2*k][:,:2],G[np.abs(G[:,2]-z)<1.5*k][:,:2]] if z>P.T['pelvis'][2]-8*k else [V[np.abs(V[:,2]-z)<2*k][:,:2]]); pv=np.maximum(poly_at(A,th,c),pv); R.append(pv)
    q=np.linspace(0,1,40)[:,None]; R=gf(np.array(R),(3,2),mode='nearest')+.8+1.6*q; R+=gf(rg.standard_normal(R.shape),(14,3.2),mode='nearest')*14*.45*q; R+=.75*np.clip((th-(a0+2*np.pi-.25))/.25,0,1)
    Q=np.stack([c[0]+R*np.cos(th),c[1]+R*np.sin(th),np.repeat(zs[:,None],150,1)],-1); Mv=mat('vai_ao_thoi'+name,tex='hishi',sheen=.05); fl=(gnormals(Q)[20,75]*np.array([np.cos(th[75]),np.sin(th[75]),0])).sum()<0
    return sheet('vat_ao',Q,.3,Mv,flip=fl)
def weldseam_keep(o): weldseam_uv(o)
def weldseam_uv(o):
    import bmesh
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6); 
    lo=[v for v in bm.verts if not v.link_faces]; bmesh.ops.delete(bm,geom=lo,context='VERTS'); bm.to_mesh(o.data); bm.free()
def getco(o): a=np.zeros(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',a); return a.reshape(-1,3)*100
def setco(o,V): o.data.vertices.foreach_set('co',(V*.01).ravel()); o.data.update()
def sim(o,cols,pin,frames_=45,mass=.35,bend=2.,ten=25,shrink=0):
    s=bpy.context.scene; g=o.vertex_groups.new(name='pin'); 
    for i,w in enumerate(pin):
        if w>0: g.add([i],float(w),'REPLACE')
    for c in cols:
        if 'col' not in c.modifiers: m=c.modifiers.new('col','COLLISION'); c.collision.thickness_outer=.004; c.collision.cloth_friction=12
    m=o.modifiers.new('cl','CLOTH'); q=m.settings; q.quality=8; q.mass=mass; q.tension_stiffness=ten; q.compression_stiffness=ten; q.shear_stiffness=ten*.4; q.bending_stiffness=bend; q.tension_damping=8; q.compression_damping=8; q.vertex_group_mass='pin'; q.pin_stiffness=1; q.shrink_min=shrink
    m.collision_settings.distance_min=.004; m.collision_settings.collision_quality=3; m.point_cache.frame_end=frames_
    for f in range(1,frames_+1): s.frame_set(f)
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); a=np.zeros(len(e.data.vertices)*3); e.data.vertices.foreach_get('co',a); V=a.reshape(-1,3)*100; o.modifiers.remove(m); o.vertex_groups.remove(g); s.frame_set(1); setco(o,V)
def muot(o,n=2):
    """là phẳng nếp vụn sau khi thả vải"""
    m=o.modifiers.new('m','SMOOTH'); m.factor=.5; m.iterations=n; bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='m')
def solid(o,th):
    m=o.modifiers.new('s','SOLIDIFY'); m.thickness=th*.01; m.offset=-1; m.use_even_offset=False; bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='s')
def poseddummy(r):
    V=r['P1'].copy(); P=r['pose']   # bắp tay thu nhỏ: phần này được giấu dưới áo, để vải rủ chứ không ôm cơ
    for sd in'lr':
        S,E=P.T['upperarm_'+sd],P.T['lowerarm_'+sd]; u=nrmz(E-S); w=np.clip(wsum(r,('upperarm_'+sd,)),0,1)[:,None]; t=np.clip((V-S)@u,0,None)[:,None]; V=V+(S+u*t-V)*w*.38
    o=mesh('than_tam',V,r['F'],None,None); return o
def poly_at(H,th,c):
    """bán kính bao lồi H (n,2) theo góc th quanh c"""
    e=ConvexHull(H).equations; d=np.stack([np.cos(th),np.sin(th)],-1); a=e[:,:2]@d.T; b=-(e[:,:2]@c+e[:,2])[:,None]; return np.where(a>1e-6,b/np.maximum(a,1e-6),1e9).min(0)
def hakama(r,tint=None,name='hakama'):
    k=r['k']; V=r['P1']; O=[]; Mh=mat('vai_hakama'+name,tex='hakama',sheen=.04,tint=tint); P=r['pose']; zt=P.T['spine_01'][2]+6.5*k; zb=4.4*k; zcr=50*k
    L=wsum(r,('thigh_l','calf_l','foot_l','ball_l')); R=wsum(r,('thigh_r','calf_r','foot_r','ball_r')); T=wsum(r,TOR); nz=66; zs=np.linspace(zt,zb,nz); nth=321; rg=np.random.default_rng(11); parts=[]
    RR={}; 
    for sd,sg,w in(('l',1,L),('r',-1,R)):
        sel=np.where((w>.35)|((T>.4)&(V[:,0]*sg>-.3)&(V[:,2]>zcr)))[0]; S=V[sel]; prev=None; rings=[]
        for z in zs:
            q=S[np.abs(S[:,2]-z)<2.2*k][:,:2]
            if len(q)<4: q=prev/1.0
            ease=(1.4+.6*min(max(zt-8*k-z,0)/(30*k),1))*k; a=np.linspace(0,2*np.pi,13)[:-1]; q=(q[:,None]+ease*np.stack([np.cos(a),np.sin(a)],-1)[None]).reshape(-1,2)
            if z<13*k and prev is not None: q=prev.copy()
            u_=min(max((zt-9*k-z)/(zt-9*k-zb),0),1); mx=q[:,0].mean(); hw=(q[:,0].max()-q[:,0].min())/2
            if u_<=0: yr0=q[:,1].max(); yh=S[S[:,2]<14*k][:,1].max()+(7 if sd=='l' else 15)*k
            else: q=np.concatenate([q,[[mx+a_*hw*.72,yr0+(yh-yr0)*u_] for a_ in(-1,0,1)]])
            if z>zcr: q=np.concatenate([q[q[:,0]*sg>-.2],[[0,q[:,1].min()],[0,q[:,1].max()]]])
            if prev is not None:
                c=prev.mean(0); q=np.concatenate([q,c+(prev-c)*1.0012])
            h=ConvexHull(q); prev=q[h.vertices]; rings.append(prev)
        RR[sd]=rings
    th=np.linspace(-np.pi/2,np.pi/2,nth)   # mặt trước giữa -> hông -> sau giữa
    ph=np.linspace(np.pi/2,3*np.pi/2,61)
    for sd,sg in(('l',1),('r',-1)):
        cs=np.array([[sg*min(6*k,abs(h[:,0].mean())),h[:,1].mean()] for h in RR[sd]]); cs=g1(cs,4,axis=0)
        def ring(ang): 
            return np.array([np.stack([cs[i][0]+sg*np.cos(ang)*poly_at(h,np.where(sg>0,ang,np.pi-ang),cs[i]),cs[i][1]+np.sin(ang)*poly_at(h,np.where(sg>0,ang,np.pi-ang),cs[i]),np.full(len(ang),z)],-1) for i,(h,z) in enumerate(zip(RR[sd],zs))])
        A=ring(th)
        # kéo mép giữa về x=0 ở phần trên
        up=np.clip((zs-10*k)/(zcr*1.0-10*k),0,1)[:,None]; up=up*up*(3-2*up); 
        A=gf(A,(2.5,3.2,0),mode='nearest')
        e=np.linspace(0,1,nth); pull=np.exp(-(e/.10)**2)+np.exp(-((1-e)/.10)**2); A[...,0]=A[...,0]*(1-up*pull)+sg*.05*up*pull
        N=gnormals(A); N*=np.sign((N[...,0]*sg).mean())
        # nếp xếp trước: bên phải người mặc 3, bên trái 2
        arc=np.concatenate([np.zeros((nz,1)),np.cumsum(np.linalg.norm(np.diff(A,axis=1),axis=-1),1)],1); tot=arc[:,-1:]; s=arc/tot
        q=(zt-zs)[:,None]/(zt-zb); pos=[.05,.155,.26] if sd=='r' else [.10,.205]; D=np.zeros_like(s); wd=.105
        # răng cưa: gấp ngả ra ngoài
        for j,p0 in enumerate(pos):
            u=(s-p0)/wd; D+=np.where((u>=0)&(u<1),(1-u)**1.0,0)*np.where(u<.035,u/.035,1)*(1.1+.9*q)*k
        for p0 in(.80,.90):
            u=(p0-s)/.09; D+=np.where((u>=0)&(u<1),(1-u),0)*np.where(u<.035,u/.035,1)*(.9+.8*q)*k
        wave=gf(rg.standard_normal((nz,nth)),(16,5))*2.2*q**1.6*k; flare=np.sin(s*np.pi*9+sg)*q**2*.25*k*np.sin(np.pi*s)**.5
        lowr=np.where(q>.0,1,1); A2=A+N*(D+wave+flare)[...,None]; 
        # gấu trước cao hơn sau
        hem=np.interp(s,[0,.4,1],[2.2,.6,-1.6])*k; A2[...,2]+=hem*q**3
        uv=np.stack([arc/3,np.broadcast_to((zt-zs)[:,None]/3,arc.shape)],-1); fl=(gnormals(A2)[...,0]*sg).mean()<0; F=faces(nz,nth,flip=fl); o=mesh('hk_ngoai_'+sd,A2.reshape(-1,3),F,uv.reshape(-1,2),Mh); O.append(('hk_'+sd,o))
        i0=0; B=ring(ph); 
        t=np.linspace(0,1,61); B=B+(A2[:,-1:]-B[:,:1])*(1-t)[None,:,None]**2+(A2[:,:1]-B[:,-1:])*t[None,:,None]**2; B=B[i0:]
        # khép dần tại đáy quần
        cl=up[:]**.7; B[...,0]=B[...,0]*(1-cl)+cl*(A2[i0:,-1:,0]*(1-t)+A2[i0:,:1,0]*t)
        w2=gf(rg.standard_normal(B.shape[:2]),(10,3))*8*.5*k; B[...,0]+=w2*np.sin(np.pi*t)*sg; uv=guv(B,3); fl=(gnormals(B)[...,0]*sg).mean()>0; O.append(('hk_'+sd,mesh('hk_trong_'+sd,B.reshape(-1,3),faces(*B.shape[:2],flip=fl),uv.reshape(-1,2),Mh)))
        r.setdefault('hk',{})[sd]=A2
    # dây lưng hakama: hai vòng và nơ trước, tấm koshi-ita sau
    def loop(z,off,n=120):
        a=np.linspace(0,2*np.pi,n+1)[:-1]-np.pi/2; al=np.concatenate([r['hk']['l'][:, :],r['hk']['r'][:, :]],1); i=int(np.argmin(np.abs(zs-z))); H=al[i][:,:2]; c=H.mean(0); R=poly_at(H,a,c); return np.stack([c[0]+np.cos(a)*(R+off),c[1]+np.sin(a)*(R+off),np.full(n,z)],-1),np.stack([np.cos(a),np.sin(a),0*a],-1)
    for z,of,h in((zt-1.9*k,.15,1.9),(zt-4.9*k,.35,1.7)):
        C,n=loop(z,of); O.append(('eo',sweep('dai_hk',C,[(.18,h*k),(.24,0),(.18,-h*k),(-.1,-h*k),(-.1,h*k)],Mh,closed=True,up=n)))
    C,n=loop(zt-4*k,.9); f=C[0]; 
    for sg in(1,-1):
        O.append(('eo',sweep('no_hk',spline([f+[0,-.4,0],f+[sg*3.5,-1.6,1.2],f+[sg*7,-1.0,.2],f+[sg*6.4,-.5,-1.6],f+[sg*3,-.8,-1.2],f+[0,-.4,-.3]],40),[(.12,1.3),(.12,-1.3),(-.08,-1.3),(-.08,1.3)],Mh,up=np.tile([0,-1.,.15],(40,1)))))
        O.append(('eo',sweep('duoi_hk',spline([f+[0,-.5,0],f+[sg*2,-1.3,-4],f+[sg*3.2,-1.6,-11],f+[sg*3.8,-1.7,-18]],30),[(.12,1.4),(.12,-1.4),(-.08,-1.4),(-.08,1.4)],Mh,up=np.tile([0,-1.,.05],(30,1)))))
    O.append(('eo',sweep('nut_hk',spline([f+[0,-1.6,1.6],f+[0,-2.0,0],f+[0,-1.6,-1.6]],12),[(.5,1.2),(.6,0),(.5,-1.2),(-.4,-1.2),(-.4,1.2)],Mh,up=np.tile([0,-1.,0],(12,1)))))
    # koshi-ita
    C,n=loop(zt-2*k,.2); H=C[:,:2]; c=H.mean(0); rows=[]
    for q in np.linspace(0,1,14):
        hw=np.interp(q,[0,1],[.62,.36]); a=np.linspace(np.pi/2-hw,np.pi/2+hw,31); R=poly_at(H,a,c); zq=zt-3.0*k+q*9.5*k; gg=r['Gao'].reshape(-1,3); gg=gg[np.abs(gg[:,2]-zq)<2][:,:2]; R=np.maximum(R,poly_at(gg,a,c)) ; rows.append(np.stack([c[0]+np.cos(a)*(R+1.2+.5*q),c[1]+np.sin(a)*(R+1.2+.5*q),np.full(31,zq)],-1))
    Q=np.array(rows); fl=(gnormals(Q)[...,1]).mean()<0; O.append(('eo',sheet('koshi_ita',Q,.7,Mh,flip=fl)))
    return O
if __name__=='__main__':
    import sys
    who=sys.argv[1] if len(sys.argv)>1 else 'nam'
    reset(); r=dress(who); pose.apply(r['arm'],r['pose']); d=poseddummy(r)
    K=keikogi(r); H=hakama(r)
    for g,o in K:
        if g.startswith('tay'):
            n=len(o.data.vertices); pin=np.zeros(n); pin[:48*4]=1; sim(o,[d],pin); solid(o,.3)
    bpy.data.objects.remove(d,do_unlink=True)
    for g,o in K+H: print(o.name,np.abs(getco(o)).max(0).round())
    for p in r['parts']:
        if 'Cloth' in p.name: p.hide_render=True
    import shinai; from t_put import put; s=shinai.build('thuong'); put(s,*r['pose'].sword)
    floor(0,(.45,.46,.48)); lights(1.)
    for l in [x for x in bpy.data.objects if x.type=='LIGHT']: l.location.z+=1.; aim(l,(0,0,1.2))
    render('ren/a1.png',cam((-1.7,-2.9,1.35),(0,-.15,.88),52),700,950,20); render('ren/a2.png',cam((2.2,2.6,1.4),(0,-.05,.88),52),700,950,20); render('ren/a3.png',cam((.5,-1.7,1.5),(0,-.1,1.25),55),700,950,20)
    from PIL import Image
    W=Image.new('RGB',(2100,950)); [W.paste(Image.open(f'ren/a{i+1}.png').convert('RGB'),(700*i,0)) for i in range(3)]; W.save('/tmp/p.jpg')
