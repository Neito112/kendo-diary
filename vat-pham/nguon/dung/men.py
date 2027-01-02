from kb import *
def build(pose='doi',nan='bac',lac=(.32,.012,.012),name='men'):
    Mf=mat('futon',tex='futon',sheen=.03); Mn=mat('lot',tex='hakama',sheen=.05); Md=mat('da_cham',tex='da_cham'); Mk=mat('son_den',color=(.006,.006,.008),rough=.22,coat=.6); Mr=mat('son_do_'+name,color=lac,rough=.18,coat=.8)
    Mm=mat('nan_'+nan,color=(.62,.62,.61) if nan=='bac' else (.30,.29,.28),rough=.24,metal=1); Mc=mat('day',tex='day'); Ms=mat('chi',color=(.016,.022,.055),rough=.8); Md2=mat('da_den',tex='da_den')
    O=[]
    half=np.array([(0,-6.8,12.6),(3.8,-6.8,12.1),(6.7,-6.5,10.1),(8.5,-6.1,6.1),(9.0,-6.0,1.7),(8.6,-6.6,-2.7),(7.2,-7.7,-6.8),(4.5,-8.9,-10.4),(0,-9.6,-12.2)])
    full=np.concatenate([half,(half*[-1,1,1])[-2:0:-1]])
    R=spline(full,160,closed=True); ctr=np.array([0,-7,.5])
    t,_,_=frames(R,True); fw=nrmz(np.array([0,-1,-.13])); out=nrmz(np.cross(fw,t)); 
    if ((R-ctr)*out).sum()<0: out=-out
    f=nrmz(np.cross(t,out)); f=np.where((f@fw)[:,None]<0,-f,f)
    def ring(nm,sec,mt,cs=True):
        sec=np.array(sec); P=R[:,None]+out[:,None]*sec[None,:,0:1]+f[:,None]*sec[None,:,1:2]
        if cs: P=np.concatenate([P,P[:,:1]],1)
        P=np.concatenate([P,P[:1]],0); uv=guv(P,mt['cm']); o=mesh(nm,P.reshape(-1,3),faces(*P.shape[:2]),uv.reshape(-1,2),mt); weldseam(o); return o
    O.append(ring('naiwa_do',[(-.75,-1.6),(-.8,-.5),(-.62,.02),(-.2,.3),(.35,.33),(.62,.15),(.6,-1.4)],Mr))
    O.append(ring('menbuchi',[(.45,.05),(.62,.36),(.95,.47),(1.35,.36),(1.85,.0),(2.2,-.5),(2.3,-1.1),(2.0,-1.5),(.5,-1.3)],Mk))
    O.append(ring('vien_chi',[(1.18+.13*math.cos(a),.42+.10*math.sin(a)) for a in np.arange(8)*np.pi/4],Md2))
    # mũi khâu da trên vành
    C=R+out*1.68+f*.2; O.append(stitches('khau_vanh',np.concatenate([C,C[:1]]),np.concatenate([nrmz(f*.8+out*.5)]*1+[nrmz(f*.8+out*.5)[:1]]),Md2,step=1.05,ln=.62,r=.10,ang=.35))
    # vòng đệm trong
    O.append(ring('dem_trong',[(-1.0+1.35*math.cos(a),-3.0+1.6*math.sin(a)) for a in np.arange(14)*2*np.pi/14],Mn))
    # nan: 14 nan ngang, khe nhìn giữa nan 6 và 7 rộng hơn
    zs=[];z=11.0
    for i in range(14): zs.append(z); z-=1.65+(.42 if i==5 else 0)-(.1 if i>9 else 0)
    zc=np.array([12.9,12.0,9,5,1,-3,-7,-10.2,-12.5]); yc=np.array([-7.0,-8.9,-11.9,-13.7,-14.5,-14.6,-13.7,-12.1,-9.7]); yy=lambda z:np.interp(z,zc[::-1],make_interp_spline(zc[::-1],yc[::-1],k=3)(zc[::-1])) if 0 else float(make_interp_spline(zc[::-1],yc[::-1],k=2)(z))
    right=R[R[:,0]>=-1e-6]; right=right[np.argsort(right[:,2])]
    for i,z in enumerate(zs):
        X=np.interp(z,right[:,2],right[:,0])-.15; Y=np.interp(z,right[:,2],right[:,1])+.3; a=np.linspace(-np.pi/2,np.pi/2,33); s=np.sign(np.sin(a))*np.abs(np.sin(a))**.93
        d=Y-yy(z); P=np.stack([X*s,Y-d*np.abs(np.cos(a))**.86,z+.0*a+ .10*np.cos(a)],-1)
        O.append(tube('nan',spline(P,33),0.235,Mm,n=10))
    zz=np.linspace(12.75,-12.3,60); P=np.stack([0*zz,[yy(q)-.12 for q in zz],zz],-1); sec=[(.33*math.cos(a),.42*math.sin(a)) for a in np.arange(12)*2*np.pi/12]
    O.append(sweep('nan_doc',P,sec,Mm,up=np.tile([0,-1.,0],(60,1))))
    # futon
    doi=[[(0,-5.4,14.7),(0,-1,15.7),(0,4.3,15.2),(0,9.6,13.0),(0,13.2,9.9)],[(4.7,-5.3,13.8),(5,-1,14.6),(5.2,4.3,14.1),(5,9.4,12.1),(4.8,12.8,9.1)],[(8.4,-4.9,11.2),(8.9,-1,12.1),(9,4.4,11.6),(8.8,9.3,10.1),(8.3,12.4,7.6)],[(10.0,-4.4,6.3),(10.4,-.5,7),(10.5,4.5,7),(9.5,9.6,6.2),(6.6,13.2,4.8)],[(10.3,-4.4,1.4),(10.8,-.3,1.5),(10.9,4.5,1.3),(9.7,10.0,.8),(6.2,13.7,.2)],[(10.0,-5.1,-3.6),(10.7,-1,-4),(11.1,4,-4),(10.2,9.8,-3.9),(6.8,13.7,-3.8)],[(9.0,-6.4,-8.0),(10.6,-2.5,-8.1),(11.6,3,-7.8),(11.6,8.8,-7.3),(9.4,13.2,-6.8)],[(10.8,-7.9,-10.9),(12.8,-3.6,-10.2),(14.0,2,-9.4),(14.6,7.8,-8.7),(14.6,12.6,-8.2)],[(14.9,-10.2,-12.9),(16.4,-3.8,-12.0),(17.5,2.2,-11.1),(18.2,8.1,-10.2),(18.3,12.9,-9.5)],[(19.6,-11.4,-15.6),(20.7,-4.0,-14.3),(21.8,2.4,-13.1),(22.4,8.4,-12.0),(22.6,13.2,-11.2)],[(26.4,-12.0,-19.0),(27.4,-4.1,-17.4),(28.3,2.5,-16.0),(28.9,8.6,-14.7),(29.1,13.4,-13.8)]]
    if pose=='ban':
        doi[7]=[(9.0,-8.2,-12.9),(11.4,-4.4,-13.4),(13.0,1,-13.6),(13.8,6,-13.6),(14,10.4,-13.4)]
        doi[8]=[(12.6,-10.2,-16.2),(14.8,-5.6,-16.4),(16.6,.0,-16.4),(17.6,5.4,-16.3),(18,10,-16.2)]
        doi[9]=[(17.6,-11.6,-17.6),(19.8,-6.4,-17.7),(21.6,-.6,-17.7),(22.8,5,-17.6),(23.3,9.4,-17.4)]
        doi[10]=[(26.8,-13.6,-18.4),(29,-8.2,-18.5),(30.9,-2.4,-18.5),(32.4,3.2,-18.4),(33.2,7.8,-18.2)]
    G=np.array(doi); G=np.concatenate([(G*[-1,1,1])[:0:-1],G]); d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(G[:,2],axis=0),axis=1))]); 
    e=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(G,axis=1),axis=-1).mean(0))]); S1=CubicSpline(d,G); S2=lambda A:CubicSpline(e,A,axis=1)
    nu,nv=221,45; print('dai futon',d[-1],'rong',e[-1]); ss=np.linspace(0,d[-1],nu); A=S2(S1(ss)); W=e[-1]; r=1.5; P=np.zeros((nu,nv,3)); TT=np.zeros((nu,nv))
    for i,s in enumerate(ss):
        q=min(s,d[-1]-s); a=0 if q>r else r-math.sqrt(max(r*r-(r-q)**2,0)); TT[i]=np.linspace(a,W-a,nv); P[i]=A(TT[i])[i]
    from scipy.ndimage import gaussian_filter as gf
    N=gnormals(P); N=N*np.sign((N[nu//2]@np.array([0,0,1.])).mean()); rg=np.random.default_rng(3); P=P+N*gf(rg.standard_normal((nu,nv)),(9,6))[...,None]*2.0
    U=np.stack([TT/6,np.broadcast_to(ss[:,None]/6,TT.shape)],-1)
    flip=(gnormals(P)[nu//2,nv//2]@np.array([0,0,1.]))<0
    O.append(sheet('men_futon',P,1.0,Mf,Mn,flip=flip,uv=U))
    # viền da
    q=int(nu*.0); mid=nu//2; k=np.where(np.abs(ss-d[-1]/2)>np.interp(6.3,np.arange(11),d[10:]-d[10]))[0]
    back=P[:,-1]-N[:,-1]*.5; lo=k[k<mid]; hi=k[k>mid]
    edge=np.concatenate([(P[lo,0]-N[lo,0]*.5)[::-1],back,(P[hi,0]-N[hi,0]*.5)[::-1]]); 
    # nối các đầu tấm
    e0=(P[0]-N[0]*.5); e1=(P[-1]-N[-1]*.5); edge=np.concatenate([(P[lo,0]-N[lo,0]*.5)[::-1],e0[1:-1],back,e1[::-1][1:-1],(P[hi,0]-N[hi,0]*.5)[::-1]])
    en=np.concatenate([N[lo,0][::-1],N[0][1:-1],N[:,-1],N[-1][::-1][1:-1],N[hi,0][::-1]])
    keep=np.concatenate([[True],np.linalg.norm(np.diff(edge,axis=0),axis=1)>.15]); edge=edge[keep]; en=en[keep]
    O.append(sweep('vien',edge,circ(.62,10,.72),Md,up=en))
    # chỉ may cách mép 1.1cm
    def at(sv,tv): 
        i=np.clip(np.searchsorted(ss,sv),0,nu-1); j=np.clip(np.round((tv-TT[i,0])/(TT[i,-1]-TT[i,0])*(nv-1)).astype(int),0,nv-1); return P[i,j]+N[i,j]*.03,N[i,j]
    a=ss[(ss>1.3)&(ss<d[-1]-1.3)]; c,n=at(a,np.full(len(a),W-1.15)); O.append(stitches('chi1',c,n,Ms,step=.75,ln=.55,r=.07,ang=.5))
    for lohi in(lo,hi):
        a=ss[lohi]; a=a[(a>1.3)&(a<d[-1]-1.3)]; c,n=at(a,np.full(len(a),1.15)); O.append(stitches('chi2',c,n,Ms,step=.75,ln=.55,r=.07,ang=.5))
    for sv in(1.2,d[-1]-1.2):
        b=np.linspace(1.6,W-1.6,60); c,n=at(np.full(60,sv),b); O.append(stitches('chi3',c,n,Ms,step=.75,ln=.55,r=.07,ang=.5))
    # miếng da góc vai
    for sd in(0,1):
        ii=np.where(ss<5.2)[0] if sd==0 else np.where(ss>d[-1]-5.2)[0]; jj=np.arange(int(nv*.62),nv); Q=(P+N*.07)[np.ix_(ii,jj)]; O.append(mesh('da_goc',Q.reshape(-1,3),faces(*Q.shape[:2],flip=flip),guv(Q,6).reshape(-1,2),Md))
    # tsukidare và yojindare
    def dare(nm,w0,w1,L,y0,z0,y1,mt,cur,off):
        ban=pose=='ban'
        n1,n2=60,33; rows=[]
        for i in range(n1):
            q=i/(n1-1); l=q*L; w=w0+(w1-w0)*q**.7; rb=w1*.98; dd=L-l
            if dd<rb*.75: w=min(w,w1*math.sqrt(max(1-((rb*.75-dd)/(rb*.75))**2.4,0.0004)))
            x=np.linspace(-w,w,n2); y=y0+(y1-y0)*(math.sin(q*1.5)/math.sin(1.5))+cur*(x/w1)**2; zz_=z0-l
            if ban: an=min(q*1.9,1.35); zz_=z0-L*(math.sin(min(q*1.9,1.35))/1.9+max(q-1.35/1.9,0)*math.cos(1.35)); y=y0-off-L*((1-math.cos(an))/1.9+max(q-1.35/1.9,0)*math.sin(1.35))+cur*(x/w1)**2
            rows.append(np.stack([x,y,np.full(n2,zz_)],-1))
        Q=np.array(rows); fl=(gnormals(Q)[20,16]@np.array([0,-1,0]))<0; uv=np.stack([Q[...,0]/6,Q[...,2]/6],-1); O.append(sheet(nm,Q,.9,mt,Mn,flip=fl,uv=uv))
        Nq=gnormals(Q)*(-1 if fl else 1); e=np.concatenate([Q[:-1,0],Q[-1,1:-1:4],Q[:-1,-1][::-1]])-np.concatenate([Nq[:-1,0],Nq[-1,1:-1:4],Nq[:-1,-1][::-1]])*.45; e=spline(e[::3],110); O.append(tube(nm+'_vien',e,.5,Md,n=9)); return Q,Nq
    dare('yojindare',8.4,7.6,13.6,-7.4,-11.0 if pose=='doi' else -12.0,-9.0,Mf,2.4,-1.0)
    Q,Nq=dare('tsukidare',4.8,5.2,15.2 if pose=='doi' else 14.2,-9.4,-12.4,-11.6,Mf,1.1,.9)
    # da trang trí trên tsukidare
    q=Q[:20]+Nq[:20]*.08; O.append(mesh('da_tsuki',q[:, 1:-1].reshape(-1,3),faces(20,31,flip=(gnormals(Q)[20,16]@np.array([0,-1,0]))<0),guv(q[:,1:-1],6).reshape(-1,2),Md2))
    for i in(20,24,41,45): O.append(stitches('chi_ts',Q[i,3:-3]+Nq[i,3:-3]*.05,Nq[i,3:-3],Ms,step=.6,ln=.45,r=.07))
    for sgn in(1,-1):
        a=np.linspace(0,1,14); pts=[]
        for u in np.linspace(-1,1,9): i=33; pts.append(Q[int(33+sgn*3.2*(1-abs(u))),int(16+u*11)]+Nq[33,16]*.06)
        O.append(stitches('chi_v',spline(pts,40),np.tile(Nq[33,16],(40,1)),Ms,step=.6,ln=.45,r=.07))
    # dây menhimo bám mặt futon
    out_v=np.concatenate([P.reshape(-1,3),(R+out*2.2)]); out_n=np.concatenate([N.reshape(-1,3),nrmz(out+f*.3)]); kd=cKDTree(out_v)
    def cling(C,rr):
        C=C.copy()
        for _ in range(3):
            _,i=kd.query(C); dd=((C-out_v[i])*out_n[i]).sum(-1); C=C+out_n[i]*(rr-dd)[:,None]
            C[1:-1]=(C[:-2]+C[1:-1]*2+C[2:])/4
        return C
    rr=.36
    for sx in(1,-1):
        for k in(0,1):
            o=.85*k
            A=spline(np.array([(9.3,-9.0,-5.4-o*.3),(10.6,-3.6,-4.6-o),(12.1,3,-2.2-o),(12,8.5,1.2-o),(10.4,11.6,3.4-o),(5.5,14.6,5.2-o),(0.4,14.8,5.4-o)])*[sx,1,1],90); m_=A[:,1]<11.0; A[m_]=cling(A[m_],rr); A=spline(A[::4],90); O.append(tube('himo_duoi',A,rr,Mc,n=9,uvr=1.7))
            B=spline(np.array([(0,-7.9+o*.55,13.9),(2.6,-6.6+o*.7,14.4),(6.6,-3.0+o,13.4),(9.6,3.2+o,10.2),(9.2,8.6+o*.5,7.6-o*.4),(5,14.2,6.1-o*.6),(.4,15.0,5.6-o)])*[sx,1,1],90); m_=B[:,1]<11.0; B[m_]=cling(B[m_],rr); B=spline(B[::4],90); O.append(tube('himo_tren',B,rr,Mc,n=9,uvr=1.7))
        # nơ và đuôi
        O.append(tube('no',spline(np.array([(.3,15.4,5.2),(3.2,16.6,6.4),(5.6,16.4,3.8),(3.6,16.2,2.6),(.2,15.6,5)])*[sx,1,1],50),rr,Mc,n=9,uvr=1.7))
        L=26 if pose=='doi' else 14; O.append(tube('duoi',spline(np.array([(.2,15.6,5),(1.5,16.6,1.2),(2.1,16.2,-8),(2.6+.5*sx,15.9,-L*.72),(2.3,15.8,-L)])*[sx,1,1],60),rr,Mc,n=9,uvr=1.7))
        # chigawa
        c=spline(np.array([(8.3,-8.2,-4.2),(9.9,-9.9,-4.9),(9.7,-10.0,-6.3),(8.0,-8.3,-6.4)])*[sx,1,1],20); O.append(sweep('chigawa',c,[(.11,.55),(.11,-.55),(-.11,-.55),(-.11,.55)],Md2))
    O.append(tube('nut',spline([(-.9,15.4,5.6),(0,16.2,5.9),(.9,15.4,5.2),(0,15.0,4.6)],24,True),.42,Mc,closed=True,uvr=1.7))
    o=join(name,O); return o
if __name__=='__main__':
    import sys
    reset(); o=build('ban'); floor(-20.6,(.8,.86,.95)); lights(.45)
    print(len(o.data.vertices),sum(len(p.vertices)-2 for p in o.data.polygons))
    render('ren/men_a.png',cam((-.60,-.98,.40),(.0,-.02,-.035),62),1000,850,40)
    if 'b' in sys.argv: render('ren/men_b.png',cam((1.3,-.25,.1),(0,0,-.02),70),800,680,32)
