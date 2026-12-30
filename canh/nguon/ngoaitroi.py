# Bộ phận ngoài trời: cây, đất, đền, cổng, đèn đá
from bophan import *
def vln():
    G=vl(); G['da']=mat('da','da'); G['soi']=mat('soi','soi'); G['reu']=mat('reu','reu',color=(.66,.62,.6)); G['dat']=mat('dat','dat'); G['vo']=mat('vo','vo'); G['mai']=mat('mai','mai'); G['dongxanh']=mat('dong_xanh','dong')
    G['tung']=mat('la_tung','la_tung',alpha=True,rough=.7,trans=.35,color=(.75,.85,.7)); G['dx']=mat('duong_xi','duong_xi',alpha=True,rough=.6,trans=.4); G['phong_do']=mat('la_phong_do','la_phong_do',alpha=True,rough=.55,trans=.5,color=(1.35,1.25,1.2)); G['phong_xanh']=mat('la_phong_xanh','la_phong_xanh',alpha=True,rough=.55,trans=.5); G['rung']=mat('la_rung','la_rung',alpha=True,rough=.6); G['son']=mat('son_do','go_moc',color=(.62,.11,.05)); return G
def the(k,p,d,up,w,l,mt,tone=1.,cong=.0,n=3):
    """thẻ lá gốc p, dài l theo d, rộng w, cong xuống"""
    p=np.asarray(p,float);d=nz(d);r=nz(np.cross(d,up));V=[];U=[]; n=min(n,2) if NHE else n
    for i in range(n+1): t=i/n; q=p+d*l*t-np.array([0,0,1.])*cong*l*t*t; V+=[q-r*w/2,q+r*w/2]; U+=[(t,0),(t,1)]
    k.add(V,[[2*i,2*i+2,2*i+3,2*i+1] for i in range(n)],U,mt,tone,True)
def than_tung(name,G,r0=.55,H=26,seed=0,la=True,z_la=9.,nc=70):
    """một cây tuyết tùng: thân có múi, gốc xoè, cành khô, tán rủ"""
    nc=nc//2+4 if NHE else nc; rr=np.random.default_rng(seed); k=Khoi(name); z=np.concatenate([np.linspace(-.6,2.2,12),np.linspace(3,H,18)]); fl=1+.75*np.exp(-np.clip(z+.1,0,9)/.55)+.10*np.exp(-np.clip(z,0,9)/3); r=r0*fl*(1-.72*np.clip(z/H,0,1)); a0=rr.uniform(0,6.28,4); C=np.stack([.10*np.sin(z*.13+a0[0])*z/H*2,.10*np.sin(z*.11+a0[1])*z/H*2,z],-1); lob=rr.integers(5,8)
    def fn(a,i): e=np.exp(-np.clip(z[i]+.1,0,9)/.9); return 1+(.05+.17*e)*np.sin(lob*a+a0[2]+.05*z[i])+(.03+.08*e)*np.sin((lob+4)*a+a0[3])+.022*np.sin(19*a+z[i]*.4)
    t=np.repeat((.80+.25*np.clip(z/6,0,1)-.25*np.exp(-np.clip(z,0,9)/.3)),49); k.tube(C,r,G['vo'],48,t,False,False,fn,uvs=(1.,2.))
    for i in range(9):  # cành khô cụt
        h=rr.uniform(2.6,z_la+2); a=rr.uniform(0,6.28); d=np.array([math.cos(a),math.sin(a),rr.uniform(-.1,.3)]); q=np.interp(h,z,r); p=np.array([0,0,h])+d*q*.85; l=rr.uniform(.15,.9); k.tube([p,p+d*l*.5+[0,0,-.02],p+d*l+[0,0,-.07]],[.035,.022,.008],G['vo'],6,.9)
    if la:
        for i in range(nc):
            h=z_la+(H-z_la)*rr.random()**.8; a=rr.uniform(0,6.28); L=(3.7*(1-(h-z_la)/(H-z_la)*.75))*rr.uniform(.7,1.2); d=np.array([math.cos(a),math.sin(a),rr.uniform(-.05,.35)]); p=np.array([0,0,h])+d*np.interp(h,z,r)*.7; C2=[p+d*L*t+np.array([0,0,-.42*L*t*t+.18*L*t]) for t in np.linspace(0,1,6)]; k.tube(C2,np.linspace(.06,.012,6),G['vo'],5,.8,False,False)
            for j in range(9):
                t=rr.uniform(.25,1.); q=p+d*L*t+np.array([0,0,-.42*L*t*t+.18*L*t]); b=a+rr.normal(0,.9); e=np.array([math.cos(b),math.sin(b),rr.uniform(-.65,.05)]); s_=rr.uniform(1.0,1.75)*(1.35 if NHE else 1); the(k,q,e,(rr.normal(0,.5),rr.normal(0,.5),1),s_*.95,s_,G['tung'],rr.uniform(.6,1.15),rr.uniform(.1,.45))
    return k.done(60)
def cay_phong(name,G,seed,mt,H=5.2,rong=3.4,la=520,co=1.,roi=.35):
    rr=np.random.default_rng(seed); k=Khoi(name); tips=[]
    def g(p,d,l,r,lv):
        n=5; P=[p]; 
        for i in range(n): d=nz(d+rr.normal(0,.16,3)+[0,0,.05 if lv<2 else -.03]); p=p+d*l/n; P.append(p)
        k.tube(P,np.linspace(r,r*.62,n+1),G['vo'],[14,9,6,5][lv],1.15 if lv else 1.2,False,lv==3)
        if lv>=2: tips.extend([(q,d) for q in P[2:]])
        if lv<3:
            for i in range([3,4,3][lv]): a=rr.uniform(0,6.28); e=nz(d*.55+np.array([math.cos(a),math.sin(a),rr.uniform(-.1,.35)])*[1.1,1.1,.6]); g(P[-1-(i%2)],e,l*rr.uniform(.62,.85),r*.58,lv+1)
    g(np.array([0,0,-.2]),np.array([rr.normal(0,.15),rr.normal(0,.15),1.]),H*.36,.13,0)
    for i in range(la): p,d=tips[rr.integers(len(tips))]; a=rr.uniform(0,6.28); s_=rr.uniform(.55,.95)*co; e=np.array([math.cos(a),math.sin(a),rr.uniform(-roi,roi*.43)]); the(k,p-e*.1+rr.normal(0,.12,3),e,(rr.normal(0,roi),rr.normal(0,roi),1),s_,s_,mt,rr.uniform(.7,1.2),.18,2)
    return k.done(60)
def bui_dx(name,G,seed,n=16,l=.95):
    rr=np.random.default_rng(seed); k=Khoi(name)
    for i in range(n): a=i*6.283/n+rr.normal(0,.25); e=np.array([math.cos(a),math.sin(a),rr.uniform(.8,1.7)]); L=l*rr.uniform(.75,1.2); the(k,(0,0,-.03),e,(0,0,1),L*.62,L,G['dx'],rr.uniform(.9,1.45),.72,6)
    return k.done(80)
def hon_da(name,G,seed,s=(1,.8,.55),mt=None):
    rr=np.random.default_rng(seed); n,m=(12,8) if NHE else (22,13); a=np.linspace(0,2*np.pi,n+1); b=np.linspace(0,np.pi,m); D=np.stack([np.cos(a)[:,None]*np.sin(b),np.sin(a)[:,None]*np.sin(b),np.broadcast_to(np.cos(b),(n+1,m))],-1); h=np.ones((n+1,m))
    for _ in range(9): v=nz(rr.normal(size=3)); c=rr.uniform(.55,.92); q=D@v; h=np.minimum(h,np.where(q>.05,c/np.maximum(q,.05),9))
    for _ in range(6): v=rr.normal(size=3)*3; h+=.02*np.sin(D@v+rr.uniform(0,6))
    P=D*h[...,None]*np.array(s)*.5; k=Khoi(name); U=np.stack(np.broadcast_arrays(a[:,None]*.5*s[0]/1.6*1.6,b[None]*.5),-1); zt=P[...,2]; k.grid(P[:, ::-1],mt or G['da'],U[:, ::-1],(.72+.28*np.clip(zt/s[2]*2+.6,0,1))[:, ::-1]); return k.done(38)
def den_da(name,G,H=2.0,lua=True):
    """đèn đá kiểu kasuga: đế lục giác, cột, buồng lửa, mái cong"""
    k=Khoi(name); m=G['da']; s=H/2.0; q=6; p=(0,0,0)
    k.lathe([(0,.0),(.40,0),(.40,.10),(.37,.14),(.30,.16),(.27,.24),(.20,.28)],p,m,sq=q); k.lathe([(r*1,z) for r,z in((.125,.26),(.12,.40),(.118,.66),(.140,.70),(.140,.76),(.118,.80),(.115,1.10),(.135,1.16))],p,m,18)
    k.lathe([(.14,1.14),(.20,1.18),(.30,1.27),(.31,1.35),(.24,1.36)],p,m,sq=q)
    for i in range(6):
        a=(i+.5)*math.pi/3; b=a+math.pi/3; r=.20; A=np.array([r*math.cos(a),r*math.sin(a),1.35]); B=np.array([r*math.cos(b),r*math.sin(b),1.35]); k.beam(A,A+[0,0,.30],.055,.055,m,ch=.004)
        k.beam(A+[0,0,.03],B+[0,0,.03],.045,.06,m); k.beam(A+[0,0,.27],B+[0,0,.27],.045,.06,m)
        if i%2 or lua: k.quad(A*[.9,.9,1]+[0,0,.05],(B-A)*.9*np.array([1,1,0]),(0,0,.2),G['giay_den'],tone=1.)
    n=48; a=np.arange(n+1)*2*np.pi/n; ph=np.abs(((a/(np.pi/3)-.5)%1)-.5)*2; cor=np.cos(np.pi/6)/np.cos(((a-np.pi/6+np.pi/6)%(np.pi/3))-np.pi/6); lift=(1-np.abs(((a/(np.pi/3)-.5)%1)-.5)*2); lift=np.abs(((a/(np.pi/3)-.5+.5)%1)-.5)*2; lift=lift**3
    pr=[(.16,1.64,0),(.43,1.60,.055),(.445,1.67,.075),(.32,1.735,.03),(.20,1.80,0),(.10,1.87,0),(.075,1.89,0)]; P=np.array([[(r*c*math.cos(t),r*c*math.sin(t),z+l*u) for t,c,u in zip(a,cor,lift)] for r,z,l in pr]); U=np.stack(np.broadcast_arrays(a[None]*.3,np.linspace(0,.5,len(pr))[:,None]),-1); k.grid(P,m,U,1.)
    k.lathe([(.075,1.87),(.10,1.90),(.10,1.925),(.06,1.94),(.085,1.98),(.09,2.03),(.06,2.09),(.012,2.15),(0,2.16)],p,m,18); o=k.done(35); return o
def torii(k,c,ax,G,W=4.2,H=4.9,mt=None,day=True):
    """cổng torii kiểu myojin; ax là hướng ngang của cổng"""
    c=np.asarray(c,float);u=nz(ax);n=np.cross(u,(0,0,1)); Z=np.array([0,0,1.]); m=mt or G['son']; r=.17*W/4.2
    for s_ in(-1,1):
        a=c+u*s_*(W/2+.13); b=c+u*s_*(W/2)+Z*(H-.55); k.tube([a,(a+b)/2,b],[r*1.08,r,r*.92],m,28,1.); k.cyl(a-Z*.02,a+Z*.30,r*1.45,r*1.38,G['den'],28,1.6); k.cyl(a-Z*.2,a+Z*.05,r*2.1,r*2.,G['da'],24); k.cyl(b-Z*.16,b,r*1.12,r*1.12,m,28,1.)
    k.beam(c-u*(W/2+.75)+Z*(H*.755),c+u*(W/2+.75)+Z*(H*.755),.15,.30,m,ch=.01,tone=1.)
    for s_ in(-1,1):
        for e in(-1,1): k.box(c+u*s_*(W/2+.03+e*(r+.07))+Z*(H*.755+.17),np.abs(u)*.12+np.abs(n)*.2+Z*.06,m,tone=.9)
    X=np.linspace(-1,1,25); L=W/2+1.05
    for (z0,h,w,ext,mm,tn) in((H-.55,.20,.30,0,m,1.),(H-.35,.24,.42,.14,m,.95),(H-.11,.05,.56,.20,G['den'],2.2)):
        S=[(-w/2,z0),(w/2,z0),(w/2*1.03,z0+h),(-w/2*1.03,z0+h)]; P=np.array([[c+u*(x*(L+ext*(1 if j>1 else .6)))+n*S[j%4][0]+Z*(S[j%4][1]+.26*abs(x)**2.6) for j in range(5)] for x in X]); U=np.array([[(j*.03,i*.09) for j in range(5)] for i in range(25)]); k.grid(P,mm,U,tn,False); [k.add(P[i,:4],[[0,1,2,3]],np.zeros((4,2))+.05,mm,tn) for i in(0,-1)]
    k.box(c+Z*(H*.755+.15+(H-.55-H*.755-.15)/2),np.abs(u)*.24+np.abs(n)*.13+Z*(H-.55-H*.755-.15),m,axis=2)
    if day: rope(k,c-u*(W/2-.05)+Z*(H*.755-.22),c+u*(W/2-.05)+Z*(H*.755-.22),.10,G,.16,shide=4,shs=3.2,n=140)
def dien(k,c,rz,G,W=7.2,D=4.6,sang=True):
    """điện thờ mái nagare; mặt trước quay về -x khi rz=0"""
    k.at(c,rz); m=G['xam']; t=G['toi']; zf=1.05; hc=2.75; x0=0; bays=3
    # nền đá, sàn, bậc
    k.box((D/2-.35,0,.12),(D+2.5,W+2.6,.24),G['da'],ch=.03); 
    for y in np.linspace(-W/2-.8,W/2+.8,6):
        for x in(-.85,D+.6): k.beam((x,y,.24),(x,y,zf-.12),.15,.15,m)
    k.san(-1.05,D+.85,-W/2-1.05,W/2+1.05,zf,.17,m,along='x',seg=2)
    for y in(-W/2-1.05,W/2+1.05): k.beam((-1.05,y,zf-.09),(D+.85,y,zf-.09),.08,.17,m)
    k.beam((-1.07,-W/2-1.05,zf-.09),(-1.07,W/2+1.05,zf-.09),.08,.17,m)
    for i in range(5): z=.24+(zf-.24)*(i+.5)/5.5; x=-2.55+i*.30; k.box((x+.15,0,z),(.36,2.7,.07),m,axis=1,ch=.01); 
    for y in(-1.42,1.42): k.beam((-2.55,y,.30),(-1.05,y,zf-.1),.08,.26,m,up=(-.4,0,1))
    # lan can
    for s_ in(-1,1):
        P=[(-1.0,s_*1.55),(-1.0,s_*(W/2+1.0)),(D+.8,s_*(W/2+1.0))]
        for a,b in zip(P[:-1],P[1:]):
            for z,w in((.10,.07),(.42,.05),(.72,.075)): k.beam((*a,zf+z),(*b,zf+z),w,w*.9,m)
            n=max(2,int(math.dist(a,b)/1.1)); 
            for i in range(n+1): q=np.array(a)+(np.array(b)-a)*i/n; k.beam((*q,zf),(*q,zf+.70),.06,.06,m)
        a=(-1.0,s_*1.55); k.cyl((*a,zf-.1),(*a,zf+.86),.07,.07,m,16); k.lathe([(.07,0),(.085,.02),(.085,.05),(.055,.08),(.085,.14),(.075,.20),(.03,.26),(0,.30)],(*a,zf+.86) if k.X is None else (*a,zf+.86),G['dong'],16)
    # cột tròn, xà, đấu củng
    ys=np.linspace(-W/2,W/2,bays+1); xs=(0,D/2,D); 
    for y in ys:
        for x in(0,D): k.cyl((x,y,zf),(x,y,zf+hc),.155,.15,m,24); 
    for x in(0,D):
        k.beam((x,-W/2-.35,zf+hc-.12),(x,W/2+.35,zf+hc-.12),.16,.24,m); k.beam((x,-W/2-.1,zf+2.15),(x,W/2+.1,zf+2.15),.20,.15,m); k.beam((x,-W/2,zf+.08),(x,W/2,zf+.08),.18,.16,m)
        for y in ys: h=dau_cot(k,(x,y,zf+hc),(0,1,0),m,1.)
        k.beam((x,-W/2-1.5,zf+hc+h+.09),(x,W/2+1.5,zf+hc+h+.09),.17,.19,m)
    for y in(-W/2,W/2):
        for z,h_ in((hc-.12,.24),(2.15,.15),(.08,.16)): k.beam((-.35,y,zf+z),(D+.35,y,zf+z),.16,h_,m)
        k.quad((0,y,zf+.1),(D,0,0),(0,0,hc),m,nu=1)
    k.quad((D,-W/2,zf+.1),(0,W,0),(0,0,hc),m)
    # mặt trước: cửa chấn song, trong có đèn
    for i in range(bays):
        a,b=ys[i]+.17,ys[i+1]-.17; w=(b-a)
        for z in(zf+.22,zf+1.0,zf+2.02): k.beam((.02,a,z),(.02,b,z),.06,.09,t)
        for j in range(3): y=a+w*j/2; k.beam((.02,y,zf+.16),(.02,y,zf+2.08),.07,.06,t)
        nx=int(w/.09)
        for j in range(1,nx): y=a+w*j/nx; k.beam((.03,y,zf+1.),(.03,y,zf+2.02),.018,.018,t,ch=.001,caps=False)
        for j in range(1,12): z=zf+1.+1.02*j/12; k.beam((.03,a,z),(.03,b,z),.018,.018,t,ch=.001,caps=False)
        k.quad((.045,a,zf+.24),(0,w,0),(0,0,.74),t); k.quad((.07,a,zf+1.0),(0,w,0),(0,0,1.02),G['giay_den'] if sang else G['giay'],tone=(.42 if sang else 1))
        k.quad((.0,a,zf+2.22),(0,w,0),(0,0,.44),m)
    # mái cong: mặt trước dài, mặt sau ngắn
    zt=zf+hc+h+.18; Y=np.linspace(-1,1,33); ov=W/2+1.75; xr=D*.52; zr=zt+2.55
    def prof(q):  # q 0..1 trước, 1..2 sau
        if q<=1: x=-3.0+(xr+3.0)*q; z=zt-.42+(zr-zt+.42)*(.42*q+.58*q**2.1)
        else: e=q-1; x=xr+(D+1.9-xr)*e; z=zr-(zr-zt+.10)*(1-(1-e)**1.55)
        return x,z
    Q=np.concatenate([np.linspace(0,1,17),np.linspace(1,2,13)[1:]]); lift=.38*np.abs(Y)**3.2; TOP=np.array([[(*[prof(q)[0]],y*(ov+.10*0),prof(q)[1]+l*(.4+.6*abs(q-1))) for y,l in zip(Y,lift)] for q in Q]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(TOP[:,16],axis=0),axis=1))]); U=np.array([[(y*ov,l) for y in Y] for l in L]); th=.26
    k.grid(TOP,G['mai'],U); BOT=TOP.copy(); BOT[...,2]-=th; BOT[...,1]*=.975; BOT[0,:,0]+=.10; BOT[-1,:,0]-=.10; 
    k.grid(BOT[::-1],m,U[::-1]*[1/1.6,1/3.2],.75)
    for i in(0,-1): k.grid(np.array([BOT[i],TOP[i]]),G['mai'],np.array([[(y*ov,0) for y in Y],[(y*ov,th) for y in Y]]),.8,False)
    for j in(0,-1): k.grid(np.array([BOT[:,j],TOP[:,j]]),G['mai'],np.array([[(l,0) for l in L],[(l,th) for l in L]]),.8,False)
    # rui, diềm đầu hồi, nóc
    for y in np.arange(-ov+.25,ov-.2,.30):
        l=.38*abs(y/ov)**3.2; pts=[np.array([prof(q)[0],y,prof(q)[1]-th-.05+l*(.4+.6*abs(q-1))]) for q in(.045,.17,.30,.42)]
        for a,b in zip(pts[:-1],pts[1:]): k.beam(a,b,.065,.085,m,caps=False,tone=.95)
        pts=[np.array([prof(q)[0],y,prof(q)[1]-th-.05+l*(.4+.6*abs(q-1))]) for q in(1.62,1.80,1.95)]
        for a,b in zip(pts[:-1],pts[1:]): k.beam(a,b,.065,.085,m,caps=False)
    for s_ in(-1,1):
        P=[np.array([prof(q)[0],s_*(ov-.10),prof(q)[1]-th-.12+.38*(.4+.6*abs(q-1))]) for q in np.concatenate([np.linspace(.03,1,13),np.linspace(1,1.97,10)[1:]])]
        for a,b in zip(P[:-1],P[1:]): k.beam(a,b+(b-a)*.04,.07,.30,m,caps=False,tone=1.)
        k.lathe([(0,0),(.11,0),(.16,.10),(.08,.30),(.02,.40)],(xr,s_*(ov-.12),zr-th-.62+.1),m,14)
        V=[(prof(q)[0],s_*W/2,prof(q)[1]-th) for q in np.linspace(.42,1.6,13)]; k.add(V+[(D,s_*W/2,zf+hc),(0,s_*W/2,zf+hc)],[list(range(15))],np.array([(q[0]/1.6,q[2]/3.2) for q in V]+[(D/1.6,0),(0,0)]),m,.8)
    zz=zr+.16; k.beam((xr,-ov-.05,zz),(xr,ov+.05,zz),.42,.42,m,ch=.03); k.beam((xr,-ov-.12,zz+.24),(xr,ov+.12,zz+.24),.56,.07,G['dongxanh'],ch=.02)
    for y in np.linspace(-ov*.72,ov*.72,5): k.cyl((xr-.55,y,zz+.42),(xr+.55,y,zz+.42),.135,.135,m,20); [k.cyl((xr+e*.56,y,zz+.42),(xr+e*.53,y,zz+.42),.142,.142,G['dong'],20,1.) for e in(-1,1)]
    for s_ in(-1,1):
        for e in(-1,1): k.beam((xr-e*.75,s_*(ov+.02)+.05*e,zz-.35),(xr+e*.62,s_*(ov+.02)+.05*e,zz+1.35),.07,.24,m)
    # chuông, dây, hòm công đức
    rope(k,(-.62,-1.5,zf+2.42),(-.62,1.5,zf+2.42),.11,G,.10,shide=4,shs=2.6,n=120)
    k.tube([(-.95,0,zf+2.62),(-.95,.01,zf+1.9),(-.95,0,zf+1.15)],[.045,.05,.055],mat('day_chuong',color=(.62,.10,.06),rough=.8),10,1.); k.lathe([(0,.26),(.06,.25),(.13,.18),(.15,.09),(.13,.01),(0,-.02)],(-.95,0,zf+2.60),G['dong'],20)
    k.box((-.55,0,zf+.30),(.55,1.25,.56),t,axis=1,tone=1.5,ch=.02)
    for y in np.linspace(-.52,.52,12): k.beam((-.80,y,zf+.60),(-.30,y,zf+.60),.035,.05,t,tone=1.4)
    k.end()
    return zf
def dat_nen(G,f,mt,S=60,n=90 if NHE else 150,flat=8.,name='dat',seed=2,hole=None,cam=None,sz=None):
    """mặt đất: f(x,y)->cao, lưới dày ở giữa thưa ở xa"""
    t=np.linspace(-1,1,n); g=np.sign(t)*(np.abs(t)**1.9)*S; X,Y=np.meshgrid(g,g,indexing='ij'); Zz=f(X,Y); s=SIZE.get(mt['tex'],1.); P=np.stack([X,Y,Zz],-1); k=Khoi(name); c=1+.18*np.sin(X*.31+1)*np.sin(Y*.27)+.10*np.sin(X*.9)*np.sin(Y*.8+2); k.grid(P,mt,np.stack([X/s,Y/s],-1),c if cam is None else c[...,None]*cam(X,Y)); return k.done(180)
# ---- tuyết
def vltuyet(G):
    G['tuyet']=mat('tuyet','tuyet',color=(.98,1.,1.03)); G['thong_tuyet']=mat('la_thong_tuyet','la_thong_tuyet',alpha=True,rough=.75,trans=.25); return G
def mu_tuyet(k,a,b,w,h,mt,seed=0,step=.22):
    """dải tuyết phủ trên thanh từ a tới b (mặt trên), rộng w, dày h"""
    q=np.random.default_rng(seed); a=np.asarray(a,float);b=np.asarray(b,float); L=np.linalg.norm(b-a); t=(b-a)/L; r=nz(np.cross(t,(0,0,1))); n=max(3,int(L/step)); f=q.uniform(0,6,3); X=np.linspace(0,L,n+1); A=np.linspace(-.12,np.pi+.12,9); P=[]
    for x in X:
        e=min(1,(min(x,L-x)/(h*.9))**.5+.05); hh=h*e*(1+.22*math.sin(x*2.1+f[0])+.13*math.sin(x*5.3+f[1])); ww=w/2*(1.08+.10*math.sin(x*3.7+f[2])); P.append([a+t*x+r*ww*np.sign(math.cos(g))*abs(math.cos(g))**.7+np.array([0,0,hh*math.sin(g)]) for g in A])
    P=np.array(P); k.grid(P,mt,np.array([[(x/2,g*w/4) for g in A] for x in X]),1.)
def dong_tuyet(k,c,r,h,mt,n=20,seed=0):
    """đụn tuyết tròn trên đỉnh vật"""
    q=np.random.default_rng(seed); f=q.uniform(0,6,2); a=np.arange(n+1)*2*np.pi/n; m=7; P=np.array([[ (c[0]+r*s_*(1+.05*math.sin(3*t+f[0]))*math.cos(t),c[1]+r*s_*(1+.05*math.sin(3*t+f[0]))*math.sin(t),c[2]+h*(1-s_**2.6)) for t in a] for s_ in np.linspace(0,1,m)]); k.grid(P,mt,P[...,:2]/2,1.)
def thong_tuyet(name,G,H=7.,seed=0,r0=.13,z_la=.7,nc=60,R0=1.9):
    """cây thông phủ tuyết, cành thấp"""
    rr=np.random.default_rng(seed); k=Khoi(name); z=np.linspace(-.3,H,12); k.tube(np.stack([.06*np.sin(z*.7+seed),.05*np.sin(z*.9),z],-1),np.interp(z,[-.3,0,H],[r0*1.4,r0,.015]),G['vo'],12,.9,False,False)
    for i in range(nc):
        u=(i+.5)/nc; h=z_la+(H-z_la)*u**.9; a=i*2.399+rr.normal(0,.25); L=R0*(1-u)**.8*rr.uniform(.75,1.15)+.25; d=np.array([math.cos(a),math.sin(a),.12-.30*(1-u)]); p=np.array([0,0,h])
        s_=L*1.12; the(k,p,d,(rr.normal(0,.15),rr.normal(0,.15),1),s_*.95,s_,G['thong_tuyet'],rr.uniform(.8,1.1),.22)
        if L>.8: 
            for e in(-1,1): b=a+e*.55; the(k,p+d*L*.32,(math.cos(b),math.sin(b),-.10),(0,0,1),s_*.62,s_*.72,G['thong_tuyet'],rr.uniform(.75,1.1),.25)
    return k.done(60)
# ---- trời, mái ngói, tường thành
def vom_troi(G,tex,manh=1.,r=170.,xoay=0.):
    """vòm trời: chỉ máy quay và phản chiếu thấy, không cản đèn"""
    m=mat(tex,tex,rough=1.,emit=manh,vc=False); k=Khoi('vom_troi'); a=np.linspace(0,2*np.pi,49); e=np.concatenate([[-.14,-.001],np.linspace(0,1,14)**1.3*np.pi/2]); P=np.array([[(r*math.cos(q)*math.cos(t),r*math.sin(q)*math.cos(t),r*math.sin(t)) for t in e] for q in a]); U=np.array([[(q/(2*np.pi)+xoay,min(.998,max(.002,t/(np.pi/2)))) for t in e] for q in a]); k.grid(P,m,U,1.); o=k.done(180); o.visible_shadow=False; o.visible_diffuse=False; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(0,0,0,1); [m.node_tree.links.remove(l) for l in list(m.node_tree.links) if l.to_socket.name=='Base Color' and l.to_node.type=='BSDF_PRINCIPLED']; return o
def mai_ngoi(k,c,z,A0,B0,A1,B1,h,G,mt,lift=.35,day=.16,cong=.55,song=True,duoi=None,bien=None):
    """mái ngói bốn phía từ mép (nửa cạnh A0 x B0) lên (A1 x B1), cao h, góc hếch lên lift"""
    cx,cy=c[:2]; nt,ns=9,17; T=np.linspace(0,1,nt); S_=np.linspace(-1,1,ns); duoi=duoi or G['trang_tuong']; bien=bien or mt
    zf=lambda t,s:z+h*((1-cong)*t+cong*t*t)+lift*abs(s)**3.5*(1-t)**2
    for q in range(4):
        def p(t,s,dz=0,co=0): a=A0+(A1-A0)*t-co; b=B0+(B1-B0)*t-co; x,y=((s*a,-b),(a,s*b),(-s*a,b),(-a,-s*b))[q]; return (cx+x,cy+y,zf(t,s)+dz)
        P=np.array([[p(t,s) for t in T] for s in S_]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P[ns//2],axis=0),axis=1))]); w=A0 if q%2==0 else B0; w1=A1 if q%2==0 else B1; U=np.array([[(s*(w+(w1-w)*t)/1.2,l/1.2) for t,l in zip(T,L)] for s in S_]); k.grid(P,mt,U,1.)
        k.grid(np.array([[p(t,s,-day,.04) for t in T[:5]] for s in S_])[::-1],duoi,np.array([[(s*w/2,t) for t in T[:5]] for s in S_])[::-1],.75); k.grid(np.array([[p(0,s,-day,.04),p(0,s)] for s in S_]),bien,np.array([[(s*w/1.2,0),(s*w/1.2,.1)] for s in S_]),.7,False)
        if song: C=[np.array(p(t,1.,.05)) for t in np.linspace(0,1,8)]; k.tube(C,[.13]+[.10]*7,mt,8,.75,True,True); 
def nha_thap(k,c,z0,tang,G,mt,huong='x'):
    """tháp thành nhiều tầng: tang=[(rộng, sâu, cao tường, chìa mái, cao mái)]; tầng cuối có mái hồi"""
    cx,cy=c; tr=G['trang_tuong']; go=G['go_thanh']; Z=np.array([0,0,1.]); z=z0
    for i,(w,d,h,ov,hm) in enumerate(tang):
        for q,(o,u,L) in enumerate((((-w/2,-d/2),(1,0),w),((w/2,-d/2),(0,1),d),((w/2,d/2),(-1,0),w),((-w/2,d/2),(0,-1),d))):
            o=np.array([cx+o[0],cy+o[1],z]);u=np.array([*u,0.]);n=np.cross(u,Z); wv=[(o,0.),(o+u*L,0.)]
            def ma(p0,wd,ht,m,tone=1.): V=[p0,p0+u*wd,p0+u*wd+Z*ht,p0+Z*ht]; k.add(V,[[0,1,2,3]],np.array([(0,0),(wd/2,0),(wd/2,ht/2),(0,ht/2)]),m,tone)
            ma(o,L,h,tr); ma(o+n*.05,L,h*.30,go); k.beam(o+n*.05+Z*h*.30,o+u*L+n*.05+Z*h*.30,.12,.10,go)
            nc=max(1,int(L/2.6)); 
            for j in range(nc):
                a=L*(j+.5)/nc; ww=min(1.0,L/nc*.45); ma(o+u*(a-ww/2)+n*.02+Z*h*.42,ww,h*.36,G['den']); [k.beam(o+u*(a-ww/2+ww*(e+.5)/4)+n*.05+Z*h*.42,o+u*(a-ww/2+ww*(e+.5)/4)+n*.05+Z*h*.78,.07,.05,tr) for e in range(4)]
        z+=h; cuoi=i==len(tang)-1
        if not cuoi: w2,d2=tang[i+1][:2]; mai_ngoi(k,c,z-.10,w/2+ov,d/2+ov,w2/2+.05,d2/2+.05,hm,G,mt,.30*ov/1.2); z+=hm-.35
        else:
            # mái hiên thấp rồi mái hồi tam giác
            a1,b1=(w/2*.80,d/2*.55); mai_ngoi(k,c,z-.10,w/2+ov,d/2+ov,a1,b1,hm*.42,G,mt,.45*ov/1.2); zz=z-.10+hm*.42; H=hm*.75; nt=7; T=np.linspace(0,1,nt)
            for s in(-1,1):
                P=np.array([[(cx+x*(a1+.35),cy+s*(b1+.25)*(1-t),zz-.12+H*((.55)*t+.45*t*t)) for t in T] for x in(-1,1)]); L=(b1**2+H**2)**.5; k.grid(P[::(-1 if s>0 else 1)],mt,np.array([[(x*a1/1.2,t*L/1.2) for t in T] for x in(-1,1)])[::(-1 if s>0 else 1)],1.)
                V=[(cx+s*a1,cy-b1,zz-.1),(cx+s*a1,cy+b1,zz-.1),(cx+s*a1,cy,zz+H-.12)]; k.add(V,[[0,1,2][::s]],np.array([(0,0),(b1,0),(b1/2,H/2)]),tr,.95); 
                for e in(-1,1): k.beam((cx+s*(a1+.30),cy+e*(b1+.2),zz-.16),(cx+s*(a1+.30),cy,zz+H-.16),.10,.24,go)
            k.beam((cx-a1-.45,cy,zz+H+.06),(cx+a1+.45,cy,zz+H+.06),.34,.42,mt,ch=.06,tone=.8)
            for s in(-1,1): k.tube([(cx+s*(a1+.30),cy,zz+H+.2),(cx+s*(a1+.42),cy,zz+H+.75),(cx+s*(a1+.18),cy,zz+H+1.15),(cx+s*(a1-.05),cy,zz+H+1.45)],[.20,.17,.11,.03],G['vang_mai'],8,1.)
            z=zz+H
    return z
def tuong_da(k,P,z0,z1,doc,G,day=None):
    """tường đá ghép theo đường gấp khúc P (đỉnh tường), chân choãi ra bên phải hướng đi; cong lõm"""
    P=np.asarray(P,float); T=np.linspace(0,1,9); m=G['da_ghep']; tt=0
    N=[nz(np.array([(b-a)[1],-(b-a)[0]])) for a,b in zip(P[:-1],P[1:])]; M=[N[0]]+[(lambda v:v/max(.3,(v@v)/ (np.linalg.norm(v))**1 if 0 else v@a_))( (a_+b_) ) for a_,b_ in zip(N[:-1],N[1:])]+[N[-1]]
    for i,(a,b) in enumerate(zip(P[:-1],P[1:])):
        L=np.linalg.norm(b-a); n=max(2,int(L/2.5)); X=np.linspace(0,1,n+1); G_=[]
        for x in X: p=a+(b-a)*x; mm=M[i]*(1-x)+M[i+1]*x; G_.append([(*(p+mm*doc*(1-t)**1.6),z0+(z1-z0)*t) for t in T])
        k.grid(np.array(G_),m,np.array([[((tt+L*x)/5,(z1-z0)*t*1.06/5) for t in T] for x in X]),1.); tt+=L
    # đá góc xếp so le
    for i in range(1,len(P)-1):
        h=.62; j=0
        while z0+j*h<z1-.05:
            z=z0+(j+.5)*h; t=(z-z0)/(z1-z0); c=P[i]+M[i]*doc*(1-t)**1.6; d1=nz(P[i]-P[i-1]); d2=nz(P[i+1]-P[i]); l1,l2=((1.5,.8) if j%2 else (.8,1.5)); q=c-d1*l1/2+d2*l2/2; 
            sz=np.abs(d1)*l1+np.abs(d2)*l2; k.box((*(q+M[i]*.05),z),(sz[0]+.06,sz[1]+.06,h-.02),G['da'],ch=.04,tone=R.uniform(1.,1.35)); j+=1
def nui_xa(G,L,bo=None,seed=3):
    """dãy núi xa: L=[(bán kính, cao, tần số, màu)]"""
    q=np.random.default_rng(seed); k=Khoi('nui_xa')
    for i,(r,h,f,c) in enumerate(L):
        a=np.linspace(0,2*np.pi,121); ph=q.uniform(0,6,6); H=h*(.45+.25*np.sin(3*f*a+ph[0])*1+.18*np.sin(np.round(7*f)*a+ph[1])+.10*np.sin(17*a+ph[2])+.05*np.sin(41*a+ph[3])); H=np.maximum(H,.12*h); H[-1]=H[0]; P=np.array([[(r*math.cos(t),r*math.sin(t),z) for z in(-3,hh*.5,hh)] for t,hh in zip(a,H)]); k.grid(P[::-1],mat('toi_xa_%d'%i,color=c,rough=1.),np.zeros((121,3,2)),1.)
    return k.done(180)
