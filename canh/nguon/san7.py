# Sân 7: Sàn gỗ giữa rừng trúc, sương sớm
from ngoaitroi import *
TT=dict(ten='Rừng trúc',phoi=.05,phoi_web=1.5,nen=[.66,.76,.66],suong=dict(mau=[.66,.76,.66],day=.026),ban_kinh_bong=11,nhan_sang=.6,la_sang=[.75,.95,.62],mau_phu=dict(la_tre_canh=[.80,.95,.62]),hat_roi=dict(hop=[-13,0,-13,13,9,13],so=70,mau=[.62,.70,.30],co=.07,roi=.35,gio=.25))
MAY=[((-5.4,-8.8,1.8),(4.6,3.6,1.9),58),((6.4,-5.6,1.65),(-7.6,2.6,1.7),56),((-3.4,-1.8,1.6),(10,.7,1.8),56)]
S=6.75; Z0=-.42
def cao(X,Y):
    r=np.maximum(np.abs(X),np.abs(Y)); e=np.clip((r-10)/16,0,1); path=np.exp(-(Y/2.2)**4)*(X<0); return Z0+(e**1.3*2.2*(1+.5*np.sin(X*.13+Y*.09))+.10*np.sin(X*.9)*np.sin(Y*.8)*np.clip((r-7.5)/2,0,1))*(1-.9*path)
def cay_tre(name,G,seed,H=14.,r0=.052,chi_than=False):
    q=np.random.default_rng(seed); k=Khoi(name); v=.30; z=[-.3]; nut=[]
    while z[-1]<H: 
        zz=z[-1] if not nut else nut[-1]; zz+=v*(1+.5*min(1,zz/5)) if zz>0 else .42; 
        if zz>=H: break
        nut.append(zz); z+=[zz-.018,zz,zz+.018] if zz<6 or not NHE else [zz]
    z.append(H); z=np.array(z); b=q.uniform(0,6.28); cong=q.uniform(.6,1.9); C=np.stack([math.cos(b)*cong*(z/H)**3+.05*np.sin(z*.5+b),math.sin(b)*cong*(z/H)**3,z-.25*cong*(z/H)**4],-1); r=r0*np.clip(1-.12*z/H-.75*(z/H)**3,.08,1); ns=np.array([any(abs(zz-a)<1e-6 for a in nut) for zz in z]); r=r*np.where(ns,1.10,1.); t=np.where(ns,1.7,1.)*(.8+.35*np.clip(z/7,0,1)); w=9 if not NHE else 8; mt=G['than_tre']; n=12
    nn=(max(5,n//2) if NHE else n)+1; k.tube(C,r,mt,n,np.repeat(t,nn),False,True)
    if not chi_than:
        for i in range(24 if NHE else 34):
            h=4.6+(H-4.6)*q.random()**.75; a=q.uniform(0,6.28); p=np.array([np.interp(h,z,C[:,j]) for j in range(3)]); d=np.array([math.cos(a),math.sin(a),q.uniform(-.1,.55)]); L=q.uniform(.9,1.7)*(1.15-.45*h/H); the(k,p,d,(q.normal(0,.5),q.normal(0,.5),1),L*.95,L,G['la_tre_c'],q.uniform(.75,1.2),q.uniform(.2,.6)); e=np.array([math.cos(a+1.1),math.sin(a+1.1),-.1]); the(k,p+d*L*.4,e,(0,0,1),L*.7,L*.75,G['la_tre_c'],q.uniform(.7,1.1),.5)
    return k.done(60)
def rao_tre(k,a,b,h,G,seed=0):
    """hàng rào tre chẻ đan mắt cáo"""
    a=np.asarray(a,float);b=np.asarray(b,float); L=np.linalg.norm((b-a)[:2]);u=(b-a)/L; m=G['tre_kho']; Z=np.array([0,0,1.]); n=int(L/.26); ro=mat('day_den',color=(.02,.018,.015),rough=.9)
    for i in range(int(L/1.8)+1): p=a+u*min(L,i*1.8); k.cyl(p-Z*.1,p+Z*(h+.05),.035,.035,m,10,1.)
    for s in(-1,1):
        for i in range(-int(h/.26),n+1):
            x0=i*.26; x1=x0+h; t0=max(0,-x0/h); t1=min(1,(L-x0)/h); 
            if t1-t0<.05: continue
            z=lambda t:t if s>0 else 1-t; k.cyl(a+u*(x0+h*t0)+Z*h*z(t0),a+u*(x0+h*t1)+Z*h*z(t1),.009,.009,m,5,R.uniform(.8,1.2),False,False)
    for zz in(.05,h-.02): k.cyl(a+Z*zz,b+Z*zz,.026,.026,m,8,1.05)
    for i in range(int(L/.9)): p=a+u*(.45+.9*i)+Z*(h-.02); k.cyl(p-u*.02,p+u*.02,.030,.030,ro,8,1.)
def build():
    reset(); G=vln(); rr=np.random.default_rng(77); G['deck']=mat('go_deck_tre','go_xam',color=(.80,.70,.56)); G['than_tre']=mat('than_tre',color=(.105,.185,.040),rough=.35); G['tre_kho']=mat('tre_kho',color=(.46,.36,.17),rough=.5); G['la_tre_c']=mat('la_tre_canh','la_tre_canh',alpha=True,rough=.55,trans=.5,color=(1.05,1.1,.95)); G['mai_rom']=mat('mai_rom','rom',color=(.62,.50,.34)); G['trang_tuong']=G['xam']; m=G['xam']; Z=np.array([0,0,1.])
    k=Khoi('san_dau'); k.san(-S,S,-S,S,0,.16,G['deck'],tv=.12,L=(2.6,4.),gap=.003,cham=.004); k.vach(.0005); k.done()
    k=Khoi('khung_san')
    for s in(-1,1):
        k.beam((-S-.14,s*(S+.07),-.09),(S+.14,s*(S+.07),-.09),.14,.18,m,ch=.012); k.beam((s*(S+.07),-S,-.09),(s*(S+.07),S,-.09),.14,.18,m,ch=.012); k.quad((-S,s*(S-.1),Z0),(2*S,0,0),(0,0,.36),G['den']); k.quad((s*(S-.1),-S,Z0),(0,2*S,0),(0,0,.36),G['den'])
        for a in np.linspace(-S,S,8): k.box((a,s*(S+.02),Z0+.06),(.36,.36,.24),G['da'],ch=.04); k.box((s*(S+.02),a,Z0+.06),(.36,.36,.24),G['da'],ch=.04)
        k.box((s*(S+.48),0,Z0+.12),(.62,1.9,.26),G['da'],ch=.05,axis=1)
    k.done()
    G['reu_tre']=mat('reu_tre','reu',color=(.78,.74,.52)); dat_nen(G,cao,G['reu_tre'],S=46,name='dat_trong_tre'); nui_xa(G,[(43,13,1.,(.055,.085,.030)),(60,20,1.3,(.12,.17,.09))])
    # lối đá bước, đèn đá, bể nước
    k=Khoi('loi_da'); x=-S-1.3; i=0
    while x>-34: y=.42*(-1)**i+rr.normal(0,.08); h=float(cao(np.array(x),np.array(y))); a=np.linspace(0,2*np.pi,11)[:-1]; r=rr.uniform(.36,.50); q=r*(1+.13*np.sin(3*a+i)+rr.normal(0,.05,10)); V=[(x+q[j]*math.cos(a[j]),y+q[j]*math.sin(a[j])*.85,h+.075) for j in range(10)]; Vb=[(p[0]+(p[0]-x)*.05,p[1]+(p[1]-y)*.05,h-.08) for p in V]; k.add(V+Vb,[list(range(10))]+[[10+j,10+(j+1)%10,(j+1)%10,j] for j in range(10)],np.array([(p[0]/1.6,p[1]/1.6) for p in V+Vb]),G['da'],rr.uniform(.95,1.25)); x-=rr.uniform(.74,.88); i+=1
    k.done()
    d0=den_da('den_da',G,1.85); P=[(-8.2,8.3),(8.3,8.4),(-8.3,-8.2),(8.2,-8.3),(-11.5,-2.),(-16.5,2.2),(-22,-2.)]; G['P']=P; d0.location=(*P[0],float(cao(*map(np.array,P[0])))-.03)
    for p in P[1:]: inst(d0,(*p,float(cao(*map(np.array,p)))-.03),rr.uniform(0,6))
    # hàng rào tre hai bên lối và quanh sân
    k=Khoi('hang_rao'); q=9.3; zz=Z0+.02
    for a,b in(((-q,q),(q,q)),((-q,-q),(q,-q)),((-q,-q),(-q,-2.1)),((-q,2.1),(-q,q))): rao_tre(k,(*a,zz),(*b,zz),.95,G)
    k.done()
    # cổng gỗ mái rơm phía -x
    k=Khoi('cong'); x=-q
    for y in(-1.75,1.75): k.cyl((x,y,Z0-.1),(x,y,2.75),.10,.09,m,16); k.beam((x+.55,y,Z0),(x+.02,y,1.5),.08,.10,m)
    for zz2 in(2.35,2.72): k.beam((x,-2.3,zz2),(x,2.3,zz2),.14,.14,m)
    mai_ngoi(k,(x,0),2.78,1.15,2.75,.06,2.2,.85,G,G['mai_rom'],.12,.24,.2,False,G['mai_rom'],G['mai_rom']); k.beam((x,-2.4,3.66),(x,2.4,3.66),.30,.20,G['mai_rom'],ch=.06,tone=.7); [k.cyl((x-.42,y,3.72),(x+.42,y,3.72),.05,.05,G['tre_kho'],8,1.) for y in np.linspace(-2,2,5)]; k.done()
    # đình nghỉ mái rơm phía +x (chính điện)
    k=Khoi('dinh_nghi'); cx=10.9; w=1.7; dd=2.9; zf=.12
    k.san(cx-w,cx+w,-dd,dd,zf,.15,m,along='x',seg=2); 
    for s in(-1,1): k.beam((cx-w,s*dd,zf-.10),(cx+w,s*dd,zf-.10),.08,.16,m); k.beam((cx+s*w,-dd,zf-.10),(cx+s*w,dd,zf-.10),.08,.16,m)
    for x_ in(cx-w+.1,cx+w-.1):
        for y in(-dd+.1,0,dd-.1):
            if y==0 and x_<cx: continue
            k.cyl((x_,y,Z0),(x_,y,2.6),.085,.08,m,14)
    for s in(-1,1): k.beam((cx-w,s*(dd-.1),2.52),(cx+w,s*(dd-.1),2.52),.12,.16,m); k.beam((cx+s*(w-.1),-dd-.2,2.60),(cx+s*(w-.1),dd+.2,2.60),.12,.16,m)
    mai_ngoi(k,(cx,0),2.66,w+.85,dd+.85,.10,dd-w+.3,1.75,G,G['mai_rom'],.10,.30,.15,False,G['mai_rom'],G['mai_rom']); k.beam((cx,-dd+w-.7,4.42),(cx,dd-w+.7,4.42),.38,.24,G['mai_rom'],ch=.08,tone=.7); [k.cyl((cx-.5,y,4.50),(cx+.5,y,4.50),.055,.055,G['tre_kho'],8,1.) for y in(-1.4,-.7,0,.7,1.4)]
    xw=cx+w-.1; k.quad((xw+.02,dd-.1,zf+.02),(0,-2*dd+.2,0),Z*2.4,mat('vua_dat','vua',color=(.72,.62,.46))); G['chu']=mat('chu_kendo','chu_kendo',alpha=True,rough=.8,vc=False); tranh(k,(xw-.10,.32,zf+.52),(0,-1,0),.64,1.6,G,G['chu']); gia_shinai(k,(xw-.1,-.75,zf),(0,-1,0),G,7,1.4); den_giay(k,(cx-.9,-2.2,zf),G); den_giay(k,(cx-.9,2.2,zf),G); ghe(k,(cx+.9,1.75,zf),math.pi/2,G,1.6,.40); k.done(); bogu((cx+1.0,.85,zf),-math.pi/2); bogu((cx+1.0,-.35,zf),-math.pi/2) if 0 else None
    # trúc
    T=[cay_tre('truc%d'%i,G,i,[14.5,12.8,15.6,13.6,12.][i],[.060,.050,.068,.055,.046][i]) for i in range(5)]
    for o in T: o.location=(0,0,-200)
    pos=[]; n=0; tries=0
    while n<(760 if NHE else 900) and tries<40000:
        tries+=1; a=rr.uniform(0,6.283); r=9.9+24*rr.random()**1.35; x,y=r*math.cos(a)*1.12,r*math.sin(a)*1.05
        if max(abs(x),abs(y))<9.8 or (x<0 and abs(y)<1.7+.0*x) or (x>8 and abs(y)<4.3 and x<14.4): continue
        sd=(x*DEN[0]+y*DEN[1])/math.hypot(*DEN[:2]); wd=abs(x*DEN[1]-y*DEN[0])/math.hypot(*DEN[:2])
        if sd>0 and wd<6 and r<24 and int(wd*1.3+sd*.0)%2==0: continue
        if any((x-p)**2+(y-q_)**2<.36**2 for p,q_ in pos): continue
        pos.append((x,y)); n+=1; inst(T[rr.integers(5)],(x,y,float(cao(np.array(x),np.array(y)))-.05),rr.uniform(0,6.28),rr.uniform(.88,1.12),rr.normal(0,.035),rr.normal(0,.035))
    F=[bui_dx('dx%d'%i,G,i,12,.6) for i in range(2)]; H=[hon_da('da%d'%i,G,50+i,((1.1,.8,.6),(.7,.6,.4))[i]) for i in range(2)]
    for o in F+H: o.location=(0,0,-200)
    for i in range(230):
        a=rr.uniform(0,6.28); r=9.7+12*rr.random()**1.4; x,y=r*math.cos(a)*1.1,r*math.sin(a)*1.05
        if max(abs(x),abs(y))<9.6 or (x<0 and abs(y)<1.6) or (x>8 and abs(y)<4 and x<14): continue
        inst(F[i%2] if i%4 else H[rr.integers(2)],(x,y,float(cao(np.array(x),np.array(y)))),rr.uniform(0,6.28),rr.uniform(.7,1.5))
    # lá trúc khô
    k=Khoi('la_rung_tre'); lk=mat('la_tre_kho',color=(.40,.31,.13),rough=.8)
    for i in range(5200):
        x,y=rr.uniform(-15,15,2); on=max(abs(x),abs(y))<S+.1
        if on and rr.random()<(.975 if max(abs(x),abs(y))<5.4 else .86): continue
        if S+.1<=max(abs(x),abs(y))<S+.2: continue
        z=(.004 if on else float(cao(np.array(x),np.array(y)))+.012); a=rr.uniform(0,6.28); l=rr.uniform(.045,.075); u=np.array([math.cos(a),math.sin(a),rr.normal(0,.10)])*l; v=np.array([-math.sin(a),math.cos(a),0])*l*.13; c=np.array([x,y,z+.004]); k.add([c-u,c+v,c+u,c-v],[[0,1,2,3]],np.zeros((4,2)),lk,np.array([1,1,1])*rr.uniform(.6,1.4))
    k.done(180); return G
DEN=(-10,13,17)
def sang():
    nen((.66,.86,.62),1.35); den('SUN',DEN,(0,0,0),24,(1,.88,.60),ang=.010)
    for x,y in P_(): den('POINT',(x,y,float(cao(np.array(x),np.array(y)))+1.36),e=12,col=(1,.60,.28),size=.06)
    for y in(-2.2,2.2): den('POINT',(10.0,y,.45),e=16,col=(1,.62,.30),size=.08)
    den('AREA',(9.6,0,2.3),(12.4,0,1.1),26,(1.,.80,.55),1.,4.)
def P_(): return [(-8.2,8.3),(8.3,8.4),(-8.3,-8.2),(8.2,-8.3),(-11.5,-2.),(-16.5,2.2),(-22,-2.)]
def chi_anh():
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,8)); o=bpy.context.object; o.scale=(100,100,22); o['nguoi']=1; m=bpy.data.materials.new('suong'); m.use_nodes=True; nt=m.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF']); v=nt.nodes.new('ShaderNodeVolumeScatter'); v.inputs['Density'].default_value=.0062; v.inputs['Anisotropy'].default_value=.5; v.inputs['Color'].default_value=(.90,1,.88,1); nt.links.new(v.outputs[0],nt.nodes['Material Output'].inputs['Volume']); o.data.materials.append(m)
