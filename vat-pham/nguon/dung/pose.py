from kb import *
def rot(ax,a):
    ax=nrmz(np.asarray(ax,float)); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+math.sin(a)*K+(1-math.cos(a))*K@K
def basis(a,b): a=nrmz(a); c=nrmz(np.cross(a,b)); return np.stack([a,np.cross(c,a),c],-1)
class Pose:
    def __init__(s,J):
        s.J=J; s.R={n:np.eye(3) for n in J}; s.order=[]; 
        def add(n):
            if n in s.order: return
            if J[n][2]: add(J[n][2])
            s.order.append(n)
        for n in J: add(n)
        s.T={n:J[n][0].copy() for n in J}; s.fix={}
    def h(s,n): return s.J[n][0]
    def solve(s):
        for n in s.order:
            p=s.J[n][2]
            if p:
                if n not in s.fix: s.R[n]=s.R[p]
                s.T[n]=s.T[p]+s.R[p]@(s.h(n)-s.h(p))
            if n in s.fix: s.R[n]=s.fix[n]
    def mats(s,names): return [(s.R[n],s.T[n]-s.R[n]@s.h(n)) for n in names]
    def skin(s,V,w,names):
        o=np.zeros_like(V)
        for k,(R,t) in enumerate(s.mats(names)): o+=w[:,k:k+1]*(V@R.T+t)
        return o
    def unskin(s,V,w,names):
        A=np.zeros((len(V),3,3)); b=np.zeros((len(V),3))
        for k,(R,t) in enumerate(s.mats(names)): A+=w[:,k,None,None]*R; b+=w[:,k:k+1]*t
        return np.linalg.solve(A,(V-b)[...,None])[...,0]
    def limb(s,a,b,c,tgt,pole):
        """IK hai đoạn: a gốc, b khớp giữa, c đầu cuối"""
        A=s.T[a]; l1=np.linalg.norm(s.h(b)-s.h(a)); l2=np.linalg.norm(s.h(c)-s.h(b)); d=tgt-A; L=min(np.linalg.norm(d),(l1+l2)*.9995); d=nrmz(d); q=(l1*l1+L*L-l2*l2)/(2*L); hh=math.sqrt(max(l1*l1-q*q,0)); pl=nrmz(pole-(pole@d)*d); B=A+d*q+pl*hh; C=A+d*L
        u0,v0=s.h(b)-s.h(a),s.h(c)-s.h(b); n0=np.cross(u0,v0); u1,v1=B-A,C-B; n1=np.cross(u1,v1)
        s.fix[a]=basis(u1,np.cross(n1,u1))@basis(u0,np.cross(n0,u0)).T
        if a.startswith('upperarm'):   # tách vung và xoắn
            du=s.fix[a]; Rp=s.R[s.J[a][2]]; x=nrmz(Rp@u0); y=nrmz(u1); ax=np.cross(x,y); sw=rot(ax,math.atan2(np.linalg.norm(ax),x@y))@Rp if np.linalg.norm(ax)>1e-6 else Rp
            D=du@sw.T; g=math.atan2(np.array([D[2,1]-D[1,2],D[0,2]-D[2,0],D[1,0]-D[0,1]])@y/2,(np.trace(D)-1)/2); s.fix[a]=rot(y,g*.25)@sw; s.fix['upperarm_twist_01_'+a[-1]]=du
        s.fix[b]=basis(v1,np.cross(n1,v1))@basis(v0,np.cross(n0,v0)).T; s.solve(); return B
def handframe(P,sd):
    w=P.h('hand_'+sd); f=nrmz(P.h('middle_01_'+sd)-w); s_=P.h('index_01_'+sd)-P.h('pinky_01_'+sd); return basis(f,s_)  # cột: ngón, phía ngón cái, pháp
def curl(P,sd,am,thumb=(.35,.5,.5),spread=0):
    H=handframe(P,sd); sg=1 if sd=='l' else -1
    for fi in('index','middle','ring','pinky'):
        R=P.R['hand_'+sd]
        for k,a in enumerate(am):
            n=f'{fi}_0{k+1}_{sd}'; ax=P.R['hand_'+sd]@H[:,1]; R=rot(ax,-sg*a)@R; P.fix[n]=R
    R=P.R['hand_'+sd]
    for k,a in enumerate(thumb):
        n=f'thumb_0{k+1}_{sd}'; ax=P.R['hand_'+sd]@(H[:,0]*.9+H[:,1]*.35); R=rot(ax,sg*a)@R if k==0 else rot(P.R['hand_'+sd]@(H[:,1]*.55+H[:,0]*.5),-sg*a)@R; P.fix[n]=R
    P.solve()
def chudan(J,k=1.):
    P=Pose(J); P.solve(); pel=J['pelvis'][0]; 
    # chân: phải trước, trái sau gót nhấc
    P.T0=None; dz=-2.6*k
    P.J=dict(J); 
    root=[n for n in P.order if P.J[n][2] is None or P.J[n][2]==''][0]
    # hạ hông
    def shift(off):
        P.R[root]=np.eye(3); base=P.h(root)+off; P.T[root]=base
        for n in P.order:
            p=P.J[n][2]
            if p:
                P.R[n]=P.fix.get(n,P.R[p]); P.T[n]=P.T[p]+P.R[p]@(P.h(n)-P.h(p))
            elif n in P.fix: P.R[n]=P.fix[n]
    P.solve=lambda: shift(np.array([0,-1.0,dz]))
    P.fix['spine_01']=rot([1,0,0],math.radians(2)); P.solve()
    fr=nrmz(J['ball_r'][0]-J['foot_r'][0]); 
    for sd,tx,ty,heel in(('r',-6.2*k,-20*k,0.6),('l',6.2*k,19*k,5.2)):
        a0=J['foot_'+sd][0]; f=(J['ball_'+sd][0]-a0)*[1,1,0]; yaw=math.atan2(f[0],-f[1]); Rz=rot([0,0,1],-yaw) if 1 else np.eye(3)
        # hướng thẳng trước
        ff=Rz@nrmz(f); Rz=rot([0,0,1],math.atan2(-ff[0],-ff[1])*-1)@Rz if abs(ff[0])>.02 else Rz
        L=np.linalg.norm((J['ball_'+sd][0]-a0)[:2]); pit=math.asin(min(heel/(L+4),.9)); Rf=rot([1,0,0],pit)@Rz
        tgt=np.array([tx,ty,a0[2]+heel]); P.limb('thigh_'+sd,'calf_'+sd,'foot_'+sd,tgt,np.array([.12*(1 if sd=='l' else -1),-1,0.])); P.fix['foot_'+sd]=Rf; P.fix['ball_'+sd]=rot([1,0,0],pit*.05)@Rz; P.solve()
    # kiếm: nắm trái trước rốn một nắm tay, mũi hướng cổ họng
    nav=(J['spine_01'][0][2]+J['spine_02'][0][2])/2+dz-6; el=math.radians(21); h=np.array([0,-math.cos(el),math.sin(el)])
    gl=np.array([.3,-23.5*k**.5-.5,nav+1]); gr=gl+h*25.5
    for sd,g,pole in(('l',gl,[.12,.1,-1.]),('r',gr,[-.05,.15,-1.])):
        sg=1 if sd=='l' else -1; inn=-sg
        f=nrmz(np.array([inn*.18,-.66,-.62] if sd=='r' else [inn*.30,-.60,-.66])); s1=nrmz(h-(h@f)*f+np.array([0,0,.0])); H=handframe(P,sd); G=basis(f,s1); Rh=G@H.T
        c0=J['hand_'+sd][0]+H[:,0]*(8.3*k)+(-sg)*0; nrm_=H[:,2]; 
        # phía lòng bàn tay
        palm=-nrmz(np.cross(H[:,1],H[:,0]))*sg; off=Rh@(H[:,0]*7.6*k+palm*2.9*k)
        w=g-off; P.limb('upperarm_'+sd,'lowerarm_'+sd,'hand_'+sd,w,np.array(pole)); P.fix['hand_'+sd]=Rh; P.solve(); curl(P,sd,(1.05,1.35,.75),(.45,.5,.55))
    P.sword=(gl,h); return P
def apply(ao,P):
    from mathutils import Matrix
    bpy.context.view_layer.update()
    for n in P.order:
        b=ao.pose.bones[n]; R=P.R[n]; M=np.eye(4); M[:3,:3]=R; M[:3,3]=(P.T[n]-R@P.h(n))*.01; b.matrix=Matrix(M.tolist())@b.bone.matrix_local; bpy.context.view_layer.update()
