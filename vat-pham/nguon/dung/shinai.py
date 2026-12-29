from kb import *
# dài toàn phần 120cm trở xuống (cỡ 39). r(z) là bán kính ngoài cm, z=0 ở mặt tsuba, mũi +Z
TY=dict(
 thuong=dict(tsuka=37.5,prof=[(0,1.42),(8,1.42),(20,1.40),(40,1.36),(60,1.31),(82,1.30)],h=(1.30,1.45),tre='tre',da='trang'),
 dobari=dict(tsuka=37.0,prof=[(0,1.48),(7,1.62),(15,1.60),(30,1.44),(55,1.31),(82.5,1.30)],h=(1.28,1.42),tre='tre',da='trang'),
 koto=dict(tsuka=36.5,prof=[(0,1.36),(20,1.37),(45,1.37),(65,1.36),(83,1.35)],h=(1.22,1.34),tre='tre',da='trang'),
 hun_khoi=dict(tsuka=37.5,prof=[(0,1.46),(7,1.56),(16,1.55),(32,1.43),(56,1.32),(82,1.30)],h=(1.28,1.42),tre='tre_hun_khoi',da='trang'),
 carbon=dict(tsuka=37.5,prof=[(0,1.44),(30,1.40),(60,1.33),(82,1.30)],h=(1.30,1.45),tre='carbon',da='trang'))
def build(ty='thuong',name=None):
    q=TY[ty]; L=119.0-q['tsuka']; car=ty=='carbon'; O=[]
    Mb=mat(q['tre'],tex=q['tre'],coat=.35 if car else .12); Md=mat('dot_'+ty,color=(.33,.17,.055) if ty!='hun_khoi' else (.09,.035,.014),rough=.5); Mi=mat('ruot_'+ty,color=(.42,.25,.09) if not car else (.02,.02,.02),rough=.8)
    Ml=mat('da_trang',tex='da_trang'); Mt=mat('day_dan',color=(.80,.62,.22),rough=.6); Mg=mat('tsuba_den',color=(.010,.010,.012),rough=.32,coat=.3); Mc=mat('chi_da',color=(.62,.55,.42),rough=.8)
    z0,p=np.array(q['prof']).T; f=make_interp_spline(z0,p,k=2); r=lambda z:float(f(np.clip(z,0,z0[-1]-.2)))
    nodes=[] if car else [6.5,21,37,54,71.5]
    zs=sorted(set(np.linspace(-3,L-.4,46).round(2))|{round(n+d,2) for n in nodes for d in(-.9,-.4,-.17,-.02,.12,.35,.9)})
    for k in range(4):
        a0=k*np.pi/2+np.pi/4; gap=.045; js=0 if car else [0,.18,-.12,.1][k]
        A=np.linspace(-np.pi/4,np.pi/4,11); V=[];U=[];mi=[]; n=11+3
        for z in zs:
            zz=z+js; R=r(z)
            for nd in nodes:
                d=z-nd; R*=1+.026*math.exp(-(d/.28)**2)-.012*math.exp(-((d-.33)/.22)**2)
            # góc ngoài vê tròn
            m=np.abs(A)/(np.pi/4); rr=R*(1-.045*np.clip((m-.72)/.28,0,1)**2); c=np.stack([rr*np.cos(A),rr*np.sin(A)],-1); s=(1-gap/R/.7); c[:,1]*=s; c[:,0]+=.012
            ri=R*.62; inn=np.array([(ri*.80,ri*.70*s),(ri*.86,0),(ri*.80,-ri*.70*s)]); sec=np.concatenate([c,inn]); ca,sa=math.cos(a0),math.sin(a0)
            V+= [(x*ca-y*sa,x*sa+y*ca,zz) for x,y in sec]; w=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(np.concatenate([sec]),axis=0),axis=1))]); U+=[(t/12+k*.27,zz/12+k*.31) for t in w]
        F=faces(len(zs),n,cv=True); 
        for fa in F:
            i=min(fa)//n; j=fa[0]%n; zc=zs[i]; mi.append(1 if any(-.03<=zc-nd<.1 for nd in nodes) and j<10 else (2 if j>=10 else 0))
        cap=[list(range(n))[::-1],[ (len(zs)-1)*n+j for j in range(n)]]; F=[list(x) for x in F]+cap; mi+=[2,2]
        o=mesh('nan%d'%k,V,F,U,None,mi=mi,mats=[Mb,Md,Mi]); weldseam(o); O.append(o)
    # tsuka-gawa: ống da, đường khâu dưới
    H=q['tsuka']; h0,h1=q['h']; zz=np.linspace(-.75,-H,60); rad=np.interp(-zz,[0,3,H*.55,H-1.5,H-.5,H],[max(r(0),h1)+.10,h1+.06,h0+.10,h0+.11,h0+.07,h0-.35]); rg=np.random.default_rng(2)
    C=np.stack([0*zz,0*zz,zz],-1); O.append(tube('tsuka',C,rad+.012*np.sin(zz*2.1)*np.sin(zz*.7),Ml,n=28,uvr=1))
    O.append(tube('mu_tsuka',np.array([[0,0,-H+.35],[0,0,-H-.05],[0,0,-H-.2]]),np.array([h0+.12,h0+.02,h0-.5]),Ml,n=28))
    C=np.stack([0*zz,-(rad+.0),zz],-1); O.append(stitches('khau_tsuka',C[2:-2],np.tile([0,-1.,0],(56,1)),Mc,step=.62,ln=.55,r=.05,ang=.9))
    O.append(tube('mep_tsuka',np.array([[0,0,-.75],[0,0,-1.15]]),np.array([r(0)+.13]*2),Ml,n=28))
    # tsuba 8.6cm + vòng giữ
    def disc(nm,R0,Rh,z1,th,mt,b=.18):
        pr=[(Rh,z1),(R0-b,z1),(R0-b*.3,z1+b*.35),(R0,z1+th/2),(R0-b*.3,z1+th-b*.35),(R0-b,z1+th),(Rh,z1+th)]; a=np.arange(65)*2*np.pi/64; P=np.array([[(R*math.cos(t),R*math.sin(t),z) for t in a] for R,z in pr]); o=mesh(nm,P.reshape(-1,3),faces(*P.shape[:2]),guv(P,6).reshape(-1,2),mt); weldseam(o); O.append(o)
    disc('tsuba',4.3,1.35,-.62,.62,Mg); disc('tsuba_vien',3.55,2.0,-.66,.70,Mg,.1); disc('tsubadome',2.25,1.2,-2.05,1.35,Mg,.45)
    # sakigawa: chụp da mũi
    e=L; zz=np.array([e-5.6,e-5.55,e-4,e-2,e-.9,e-.35,e-.08,e]); O.append(tube('sakigawa',np.stack([0*zz,0*zz,zz],-1),np.array([r(e)+.02,r(e)+.09,r(e)+.10,r(e)+.09,r(e)+.07,r(e)-.06,r(e)-.42,.15]),Ml,n=28))
    zz=np.linspace(e-5.4,e-.9,20); O.append(stitches('khau_saki',np.stack([0*zz,-(0*zz+r(e)+.10),zz],-1),np.tile([0,-1.,0],(20,1)),Mc,step=.5,ln=.45,r=.045,ang=.9))
    # nakayui: cách mũi khoảng 1/4 thân, quấn 3 vòng
    nz=e*.735; R=r(nz)+.07; t=np.linspace(0,3*2*np.pi,130); C=np.stack([R*np.cos(t),R*np.sin(t),nz+(t/(6*np.pi)-.5)*1.9],-1); O.append(sweep('nakayui',C,[(.06,.33),(.06,-.33),(-.05,-.33),(-.05,.33)],Ml,up=C*[1,1,0]))
    C=spline([(0,R+.05,nz-1.0),(.25,R+.25,nz-.2),(-.2,R+.28,nz+.7),(.1,R+.10,nz+1.5)],24); O.append(tube('nut_nakayui',C,.13,Ml,n=8,e=1.8))
    # tsuru: dây căng ở sống kiếm (+Y)
    zz=np.linspace(-3.2,e-5.2,70); C=np.stack([0*zz,[max(r(max(z,0)),0)+.13 if z>-.7 else np.interp(-z,[0,3.2],[r(0)+.2,h1+.18]) for z in zz],zz],-1); O.append(tube('tsuru',C,.10,Mt,n=8,cm=2))
    for i,z in enumerate((-2.7,-3.05,-3.4)):
        a=np.arange(40)*2*np.pi/40; O.append(tube('quan',np.stack([(h1+.13)*np.cos(a),(h1+.13)*np.sin(a),z+.1*np.sin(a)],-1),.10,Mt,n=8,closed=True))
    O.append(tube('nut_tsuru',spline([(-.4,h1+.2,-3.3),(.1,h1+.45,-2.7),(.45,h1+.25,-3.3),(0,h1+.38,-3.8)],24,True),.11,Mt,closed=True,n=8))
    return join(name or 'shinai_'+ty,O)
if __name__=='__main__':
    reset()
    for i,t in enumerate(TY):
        o=build(t); from mathutils import Matrix; o.data.transform(Matrix.Rotation(math.radians(140),4,'Z')); print(t,len(o.data.vertices),o.dimensions[:]); o.rotation_euler=(0,math.pi/2,0); o.location=((-.20,-i*.115,.045))
    floor(0,(.55,.5,.45)); lights(.5)
    render('ren/sh_a.png',cam((.18,-1.55,1.55),(.18,-.24,0),42),1500,620,40)
    render('ren/sh_b.png',cam((-.05,-.75,.42),(-.12,-.16,.02),52),1300,800,40)
