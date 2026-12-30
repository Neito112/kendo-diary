# Bộ điều khiển người: tư thế bằng IK, mặt bằng đơn vị cơ mặt MakeHuman (CC0), nội suy theo mốc thời gian.
import sys,os,math,glob; import numpy as np, bpy
from mathutils import Matrix, Vector
from scipy.spatial import cKDTree
HERE=os.path.dirname(os.path.abspath(__file__)); D=math.radians
nrm=lambda v:np.asarray(v,float)/max(np.linalg.norm(v),1e-9)
def rot(ax,a):
    ax=nrm(ax); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+math.sin(a)*K+(1-math.cos(a))*K@K
def ypr(y=0,p=0,r=0):
    """độ. y>0 quay về bên trái của mình, p>0 cúi, r>0 nghiêng sang trái của mình (mặt nhìn -Y)"""
    return rot([0,0,1],D(y))@rot([1,0,0],D(p))@rot([0,1,0],D(r))
def basis(a,b): a=nrm(a); c=nrm(np.cross(a,b)); return np.stack([a,np.cross(c,a),c],-1)
TG=HERE+'/mh/makehuman/data/targets/expression/units/asian/'
def _obj():
    V=[l.split()[1:4] for l in open(HERE+'/mh/makehuman/data/3dobjs/base.obj') if l.startswith('v ')]; return np.array(V,float)
_B=None
def getco(o): a=np.zeros(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',a); return a.reshape(-1,3)
def setco(o,V): o.data.vertices.foreach_set('co',V.ravel()); o.data.update()
SW=('Root',)
class Nguoi:
    def __init__(s,who,name,outfit=('keikogi','hakama'),low=False):
        global _B
        if _B is None: _B=_obj()
        with bpy.data.libraries.load(f'{HERE}/{who}.blend') as (a,b): b.objects=[n for n in a.objects if n in(who+'_xuong','than_nguoi','mat','mi','long_may','rang','toc') or n in [x+('_choi' if low else '') for x in outfit]]
        s.o={}; s.name=name
        for o in b.objects:
            bpy.context.scene.collection.objects.link(o); k=o.name.split('.')[0].replace('_choi',''); 
            if o.type=='ARMATURE': s.arm=o; k='arm'
            s.o[k]=o; o.name=name+'_'+k
        for i in bpy.data.images:
            if not i.packed_file and '/tex/' in i.filepath: i.filepath=HERE+'/tex/'+os.path.basename(i.filepath.replace('\\','/'))
            if i.name.startswith('op_') : i.filepath=HERE+f"/tex_{'nam' if 'ghost' in i.name else 'nu'}.png"
        s.J={b.name:(np.array(b.head_local)*100,b.parent.name if b.parent else None) for b in s.arm.data.bones}; s.rest={b.name:b.matrix_local.copy() for b in s.arm.data.bones}
        s.order=[]; 
        def add(n):
            if n in s.order: return
            if s.J[n][1]: add(s.J[n][1])
            s.order.append(n)
        for n in s.J: add(n)
        s.k=s.J['head'][0][2]/158.; s._face(); s.cur={}
        # giấu da nằm dưới áo quần để khỏi lòi ra khi cử động
        t=s.o['than_nguoi']; gi={g.index:g.name for g in t.vertex_groups}; v=t.vertex_groups.new(name='thay'); P=s.P0*100/s.k; ne=s.J['neck_01'][0][2]/s.k
        for q in t.data.vertices:
            w=sum(g.weight for g in q.groups if g.group in gi and gi[g.group].startswith(('upperarm','spine','pelvis','thigh','clavicle'))); x,y,z=P[q.index]
            if w<.6 or (z>ne-26 and abs(x)<2+(z-ne+26)*.42 and y<3) or z>ne-3: v.add([q.index],1,'REPLACE')
        m=t.modifiers.new('mask','MASK'); m.vertex_group='thay'; t.modifiers.move(len(t.modifiers)-1,0)
        # bàn tay phủ kín bằng kote thì để nguyên
    def _face(s):
        P=getco(s.o['than_nguoi']); B=_B[:len(P)]; B=np.stack([B[:,0],-B[:,2],B[:,1]],-1)
        hz=P[:,2]>s.J['head'][0][2]*.01+.02; k=np.linalg.norm(P[hz]-P[hz].mean(0),axis=1).mean()/np.linalg.norm(B[hz]-B[hz].mean(0),axis=1).mean()
        s.P0=P; s.U={}
        for f in glob.glob(TG+'*.target'):
            dv=np.zeros_like(P)
            for l in open(f):
                q=l.split()
                if len(q)==4 and q[0][0]!='#' and int(q[0])<len(P): x,y,z=map(float,q[1:]); dv[int(q[0])]=(x*k,-z*k,y*k)
            s.U[os.path.basename(f)[:-7]]=dv
        s.fol={}
        kt=cKDTree(P)
        for n in('mi','long_may'):
            V=getco(s.o[n]); d,i=kt.query(V,k=6 if n=='long_may' else 3); w=1/(d+.0005); w/=w.sum(1,keepdims=True); s.fol[n]=(V,i,w)
        s.teeth=getco(s.o['rang']); e=getco(s.o['mat']); s.eyes=e; s.el=e[:,0]>0; s.ec=[ (e[m].max(0)+e[m].min(0))/2 for m in(s.el,~s.el)]
        T=s.teeth; zc=np.median(T[:,2]); s.low=T[:,2]<zc; s.fcur=None
    def face(s,F,ex=0,ey=0):
        """F: {đơn vị: 0..1}; ex: mắt liếc sang trái của mình (độ), ey: ngước lên"""
        key=(tuple(sorted((k,round(v,3)) for k,v in F.items())),round(ex,1),round(ey,1))
        if key==s.fcur: return
        s.fcur=key; dv=np.zeros_like(s.P0)
        for k,v in F.items():
            if abs(v)>1e-3:
                if k in s.U: dv+=v*s.U[k]
                else:
                    a,b=k.split('-',1)
                    for q in('left','right'): dv+=v*s.U[f'{a}-{q}-{b}']
        setco(s.o['than_nguoi'],s.P0+dv)
        for n,(V,i,w) in s.fol.items(): setco(s.o[n],V+(dv[i]*w[...,None]).sum(1))
        op=F.get('mouth-open',0); T=s.teeth.copy(); 
        jaw=dv[np.abs(s.P0-[0,s.P0[:,1].min(),0]).argmin()] if 0 else None
        T[s.low,2]-=op*s.jaw(); setco(s.o['rang'],T)
        E=s.eyes.copy()
        for m,c in((s.el,s.ec[0]),(~s.el,s.ec[1])): E[m]=(E[m]-c)@(rot([0,0,1],D(ex))@rot([1,0,0],D(-ey))).T+c
        setco(s.o['mat'],E)
    def jaw(s):
        if not hasattr(s,'_j'):
            U=s.U['mouth-open']; s._j=-U[:,2].min()*.62
        return s._j
    # ---- xương
    def solve(s):
        for n in s.order:
            h,p=s.J[n]
            if p: s.T[n]=s.T[p]+s.R[p]@(h-s.J[p][0]); s.R[n]=s.R[p]@s.L[n] if n in s.L else (s.fix[n] if n in s.fix else s.R[p])
            else: s.T[n]=h+s.root; s.R[n]=np.eye(3)
            if n=='pelvis': s.T[n]=h+s.pel; s.R[n]=s.pR
    def limb(s,a,b,c,tgt,pole):
        h=lambda n:s.J[n][0]; A=s.T[a]; l1=np.linalg.norm(h(b)-h(a)); l2=np.linalg.norm(h(c)-h(b)); d=tgt-A; L=min(np.linalg.norm(d),(l1+l2)*.998); L=max(L,abs(l1-l2)+4); d=nrm(d); q=(l1*l1+L*L-l2*l2)/(2*L); hh=math.sqrt(max(l1*l1-q*q,0)); pl=nrm(pole-(pole@d)*d); B=A+d*q+pl*hh; C=A+d*L
        u0,v0=h(b)-h(a),h(c)-h(b); n0=np.cross(u0,v0); u1,v1=B-A,C-B; n1=np.cross(u1,v1)
        s.fix[a]=basis(u1,np.cross(n1,u1))@basis(u0,np.cross(n0,u0)).T; s.fix[b]=basis(v1,np.cross(n1,v1))@basis(v0,np.cross(n0,v0)).T; s.solve()
    def frame(s,sd):
        h=lambda n:s.J[n][0]; w=h('hand_'+sd); return basis(h('middle_01_'+sd)-w,h('index_01_'+sd)-h('pinky_01_'+sd))
    def curl(s,sd,c,th=.4,idx=None):
        H=s.frame(sd); sg=1 if sd=='l' else -1; am=np.array([1.05,1.35,.75])*c
        for fi in('index','middle','ring','pinky'):
            R=s.R['hand_'+sd]; a_=am if not(fi=='index' and idx is not None) else np.array([1.05,1.35,.75])*idx
            for k,a in enumerate(a_): n=f'{fi}_0{k+1}_{sd}'; R=rot(s.R['hand_'+sd]@H[:,1],-sg*a)@R; s.fix[n]=R
        R=s.R['hand_'+sd]
        for k,a in enumerate((.45*th,.5*th,.55*th)):
            n=f'thumb_0{k+1}_{sd}'; R=rot(s.R['hand_'+sd]@((H[:,0]*.9+H[:,1]*.35) if k==0 else (H[:,1]*.55+H[:,0]*.5)),sg*a if k==0 else -sg*a)@R; s.fix[n]=R
    def pose(s,c):
        """c: từ điển tham số. Xem MAC. Đơn vị cm và độ, hệ thân người: x>0 bên trái của mình, -y phía trước."""
        k=s.k; g=lambda n:c.get(n,MAC[n]); a=lambda n:np.asarray(g(n),float)
        s.R={};s.T={};s.L={};s.fix={}; s.root=np.zeros(3); s.pel=a('hong')*k; s.pR=ypr(*a('hong_xoay')); 
        sp=a('lung'); 
        for n,f in(('spine_01',.3),('spine_02',.3),('spine_03',.4)): s.L[n]=ypr(*(sp*f))
        s.L['neck_01']=ypr(*(a('dau')*.4)); s.L['head']=ypr(*(a('dau')*.6))
        for sd,sg in(('l',1),('r',-1)): v=a('vai_'+sd); s.L['clavicle_'+sd]=rot([0,1,0],D(-sg*v[0]))@rot([0,0,1],D(-sg*v[1]))   # nhún lên, đưa ra trước
        s.solve()
        for sd,sg in(('l',1),('r',-1)):
            f=a('chan_'+sd); yaw,heel=g('chan_xoay_'+sd),g('got_'+sd)
            j=s.J['foot_'+sd][0]; b=s.J['ball_'+sd][0]; ff=nrm((b-j)*[1,1,0]); y0=math.atan2(ff[0],-ff[1]); Rz=rot([0,0,1],D(yaw)-y0*1.)
            pit=math.asin(min(heel/16,.95)); Rf=Rz@rot([1,0,0],pit); tgt=np.array([f[0]*k,f[1]*k,j[2]+f[2]*k+heel*k]); s.limb('thigh_'+sd,'calf_'+sd,'foot_'+sd,tgt,Rz@np.array([sg*.1,-1,0.])); s.fix['foot_'+sd]=Rf; s.fix['ball_'+sd]=Rz
        s.solve(); s.sword=None
        U=s.R['spine_03']; C=s.T['spine_03']   # khung ngực
        ik=g('kiem')     # None | '2' hai tay | 'l' | 'r'
        if ik=='2':
            hd=nrm(a('kiem_huong')); gl=a('kiem_tay')*k; 
            if g('kiem_theo_nguc'): gl=C+U@(gl-s.J['spine_03'][0]); hd=U@hd
            s.sword=(gl,hd)
            for sd,G in(('l',gl),('r',gl+hd*g('kiem_cach')*k)):
                sg=1 if sd=='l' else -1; f=np.array([.12*-sg,-.62,-.62]); side=np.cross(hd,[0,0,1.]); f=nrm(np.cross(np.cross(hd,nrm(np.array([sg*-.28,-1*max(hd[2],.2)-.35,-.75*abs(hd[1])-.1]))),hd))
                s.hand(sd,G,f,hd,nrm(np.array([.85*sg,.2,-.6+g('kiem_khuyu')])),grip=1); s.curl(sd,1.,1.)
        for sd,sg in(('l',1),('r',-1)):
            if ik=='2': continue
            p=a('tay_'+sd)*k; fd=a('ngon_'+sd); td=a('cai_'+sd); pl=a('khuyu_'+sd)
            if g('tay_theo_nguc_'+sd): p=C+U@(p-s.J['spine_03'][0]); fd,td,pl=U@fd,U@td,U@pl
            s.hand(sd,p,fd,td,pl); s.curl(sd,g('nam_'+sd),g('ngoncai_'+sd),c.get('tro_'+sd))
            if ik==sd:
                H=s.R['hand_'+sd]@s.frame(sd); pal=H[:,2]*(1 if sd=='l' else -1)*1; G=s.T['hand_'+sd]+H[:,0]*7.6*k+s.palm(sd)*2.9*k; s.sword=(G,nrm(H[:,1]*g('kiem_dau')))
        s.solve(); s._apply()
    def palm(s,sd):
        H=s.frame(sd); sg=1 if sd=='l' else -1; return s.R['hand_'+sd]@(-nrm(np.cross(H[:,1],H[:,0]))*sg)
    def hand(s,sd,p,f,t,pole,grip=0):
        H=s.frame(sd); f=nrm(f); t=nrm(np.asarray(t)-(np.asarray(t)@f)*f); R=basis(f,t)@H.T; sg=1 if sd=='l' else -1
        if grip: pal=-nrm(np.cross(H[:,1],H[:,0]))*sg; p=p-R@(H[:,0]*7.6*s.k+pal*2.9*s.k)
        s.limb('upperarm_'+sd,'lowerarm_'+sd,'hand_'+sd,p,np.asarray(pole,float)); s.fix['hand_'+sd]=R; s.solve()
    def _apply(s):
        W={}
        for n in s.order:
            M=np.eye(4); M[:3,:3]=s.R[n]; M[:3,3]=(s.T[n]-s.R[n]@s.J[n][0])*.01; W[n]=Matrix(M.tolist())@s.rest[n]
        for n in s.order:
            p=s.J[n][1]; b=s.arm.pose.bones[n]; b.matrix_basis=(s.rest[n].inverted()@(s.rest[p]@W[p].inverted()@W[n])) if p else s.rest[n].inverted()@W[n]
    def place(s,x,y,face=0): s.arm.matrix_world=Matrix.Translation((x,y,0))@Matrix.Rotation(D(face),4,'Z')
    def wpt(s,bone,off=(0,0,0)): 
        """điểm trên xương, toạ độ thế giới"""
        return s.arm.matrix_world@Vector((s.T[bone]+s.R[bone]@np.asarray(off,float))*.01)
    def wmat(s,p,R):
        M=np.eye(4); M[:3,:3]=R; M[:3,3]=np.asarray(p)*.01; return s.arm.matrix_world@Matrix(M.tolist())
MAC=dict(hong=(0,0,-.6),hong_xoay=(0,0,0),lung=(0,2,0),dau=(0,-2,0),vai_l=(0,0),vai_r=(0,0),chan_l=(10,1,0),chan_r=(-10,1,0),chan_xoay_l=9,chan_xoay_r=-9,got_l=0,got_r=0,
 tay_l=(28,-6,84),tay_r=(-28,-6,84),ngon_l=(.05,-.18,-1),ngon_r=(-.05,-.18,-1),cai_l=(-.25,-1,.1),cai_r=(.25,-1,.1),khuyu_l=(.55,.9,0),khuyu_r=(-.55,.9,0),tay_theo_nguc_l=1,tay_theo_nguc_r=1,nam_l=.32,nam_r=.32,ngoncai_l=.4,ngoncai_r=.4,
 kiem=None,kiem_tay=(.3,-24,104),kiem_huong=(0,-math.cos(D(21)),math.sin(D(21))),kiem_cach=25.5,kiem_khuyu=0,kiem_theo_nguc=0,kiem_dau=1,ex=0,ey=0,x=0,y=0,huong=0)
MAT0={'mouth-open':0}
# nét mặt dựng sẵn, tên tiếng Việt
NET=dict(
 khong={}, nghiem={'eyebrows-down':.45,'mouth-compression':.35,'eye-slit':.15},
 soc={'eyebrows-up':.9,'eyebrows-inner-up':.4,'eye-opened-up':1.,'mouth-open':.45,'mouth-parling':.3},
 ghe={'eyebrows-down':.7,'eyebrows-inner-up':.5,'eye-slit':.6,'nose-left-elevation':.9,'nose-right-elevation':.9,'nose-compression':.6,'mouth-depression':.7,'mouth-elevation':.4},
 nin={'eyebrows-inner-up':.35,'mouth-compression':.9,'mouth-corner-puller':.25,'eye-slit':.25,'nose-dilatation':.5},
 cuoi={'mouth-corner-puller':.85,'mouth-parling':.35,'eye-slit':.35,'eyebrows-extern-up':.3},
 cuoi_to={'mouth-corner-puller':1.,'mouth-open':.6,'mouth-parling':.6,'eye-slit':.6,'eyebrows-up':.4},
 gao={'mouth-open':1.,'mouth-parling':.6,'mouth-retraction':.4,'eyebrows-down':.8,'eye-slit':.5,'nose-elevation':.4},
 meu={'eyebrows-inner-up':1.,'mouth-depression':.9,'mouth-elevation':.5,'eye-slit':.2},
 nhin_ngang={'eyebrows-left-up':.7,'eyebrows-right-down':.5,'eye-slit':.35,'mouth-compression':.3},
 nham={'eye-closure':1.})
