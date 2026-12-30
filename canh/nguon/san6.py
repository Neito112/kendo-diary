# Sân 6: Bãi cỏ trong thành cổ, trưa xuân, anh đào nở
from san4 import *; from san4 import man,ong,huy_hieu
TT=dict(ten='Bãi cỏ thành cổ',phoi=.05,phoi_web=1.15,nen=[.74,.84,.93],suong=dict(mau=[.74,.84,.93],day=.0035),ban_kinh_bong=16,nhan_sang=.6,la_sang=[1.12,.98,1.02],hat_roi=dict(hop=[-14,0,-16,14,8,12],so=420,mau=[1.,.80,.86],co=.055,roi=.45,gio=.6))
MAY=[((-7.6,-9.6,1.8),(2.6,12.,4.2),60),((8.4,-7.4,1.75),(-7.6,10.6,3.4),62),((-6.2,-3.4,1.7),(9.5,2.2,1.9),58)]
def maku(k,a,b,h,z0,kieu,G,seed=0):
    """màn vải quây sân: a tới b, cọc 1.8 m một; kieu 'do' sọc đỏ trắng, 'cham' chàm có dải trắng"""
    a=np.asarray(a,float);b=np.asarray(b,float); L=np.linalg.norm(b-a);u=(b-a)/L;n=np.array([u[1],-u[0]]); m=int(L/.18); q=np.random.default_rng(seed); f=q.uniform(0,6); V=np.linspace(0,1,6); den=G['son_den'] if 'son_den' in G else G['den']
    X=np.linspace(0,L,m+1); vong=lambda x:-.10*math.sin(np.pi*((x/1.8)%1)); P=np.array([[(*(a+u*x+n*(.05*math.sin(x*5+f)+.04*math.sin(x*11+f))*(.2+v)),z0+h*(1-v)+vong(x)*(1-v*.6)) for v in V] for x in X])
    if kieu=='do':
        for i in range(m):
            so=int(X[i]/.54)%2; k.grid(P[i:i+2][::-1],G['vai_do2'] if so else G['vai_t'],np.array([[(x*8,v*h*8) for v in V] for x in X[i:i+2]])[::-1],.88+.18*math.sin(X[i]*5+f))
    else:
        for v0,v1,mt in((0,1,G['vai_cham2']),(1,2,G['vai_t']),(2,5,G['vai_cham2'])): k.grid(P[:,v0:v1+1][::-1],mt,np.array([[(x*8,v*h*8) for v in V[v0:v1+1]] for x in X])[::-1],(.88+.18*np.sin(X*5+f))[::-1,None]*np.ones(v1-v0+1))
        for i in range(int(L/3.6)+0): c=a+u*(1.8+3.6*i); huy_hieu(k,(*(c+n*.12),z0+h*.36),(*u,0),.34,G['vai_t'],G['vai_t'])
    for i in range(int(L/1.8)+1): p=a+u*min(L,1.8*i)-n*.05; k.cyl((*p,z0-.1),(*p,z0+h+.12),.022,.020,den,8)
def nobori(k,p,u,h,mt,G,w=.62):
    p=np.asarray(p,float);u=nz(u); k.cyl(p,p+[0,0,h+.25],.026,.018,G['tre'],8,1.); k.cyl(p+[0,0,h+.05],p+u*(w+.08)+[0,0,h+.05],.012,.012,G['tre'],6); X=np.linspace(0,1,5); V=np.linspace(0,1,12); n=np.cross(u,(0,0,1)); P=np.array([[p+u*(.05+w*x)+n*(.10*math.sin(v*5+p[0])*x)+np.array([0,0,h-v*h*.72]) for v in V] for x in X]); k.grid(P[::-1],mt,np.array([[(x*w*8,v*h*6) for v in V] for x in X])[::-1],1.); q=p+u*(.05+w*.16)+n*.05+np.array([0,0,h*.55]); 
def build():
    reset(); G=vln(); rr=np.random.default_rng(66); Z=np.array([0,0,1.]); G['co']=mat('co_san','co',color=(.50,.54,.40)); G['da_ghep']=mat('da_ghep','da_ghep',color=(.60,.59,.57)); G['ngoi']=mat('ngoi','ngoi',color=(.95,.98,1.02)); G['trang_tuong']=mat('tuong_trang','vua_min',color=(1.02,1.02,1.)); G['go_thanh']=mat('go_thanh','go_toi',color=(.55,.52,.52)); G['vang_mai']=mat('vang_mai',color=(.75,.52,.18),rough=.35,metal=1.); G['dao']=mat('la_dao','la_dao',alpha=True,rough=.7,trans=.62,color=(1.10,1.04,1.06)); G['la_co']=mat('la_co','la_co',alpha=True,rough=.7,trans=.35,color=(1.05,1.05,.9)); G['vai_do2']=mat('maku_do','vai',color=(.52,.022,.022)); G['vai_t']=mat('maku_trang','vai',color=(1.02,1.,.96)); G['vai_cham2']=mat('maku_cham','vai',color=(.028,.045,.13)); nuoc=mat('nuoc',color=(.020,.045,.040),rough=.06); gm=G['moc']
    vom_troi(G,'troi_xuan',.95)
    Ym=17.; 
    k=Khoi('san_dau'); g=np.linspace(-60,60,61); gy=np.concatenate([np.linspace(-60,-16,16),np.linspace(-14.5,Ym-.3,26)]); X,Y=np.meshgrid(g,gy,indexing='ij'); goc=np.clip((np.maximum(np.abs(X),np.maximum(-Y,0))-9)/8,0,1); k.grid(np.stack([X,Y,-.004+.10*np.sin(X*.23+1)*np.sin(Y*.19)*goc],-1),G['co'],np.stack([X,Y],-1)/1.6,1+.10*np.sin(X*.31+1)*np.sin(Y*.27)-.10*np.exp(-((X**2+Y**2)/18))); k.vach(.006,mt=mat('vach',color=(.86,.85,.80),rough=.7,emit=.12)); k.done(180)
    # cọng cỏ thật: mỗi mảng 1 m vuông, nhiều lá mảnh, đặt lặp có xoay
    lc=mat('la_co_cong',color=(.115,.205,.035),rough=.6,trans=.35)
    def mang(name,n,l,seed,kich=1.,w=.0032):
        q=np.random.default_rng(seed); k=Khoi(name); P=q.uniform(-.52,.52,(n,2))*kich; a=q.uniform(0,6.28,n); L=np.minimum(l*q.uniform(.55,1.25,n),.048 if l<.05 else 1); ng=q.uniform(.15,.9,n); V=np.zeros((n,4,3)); c,s_=np.cos(a),np.sin(a); ww=w*q.uniform(.7,1.4,n)
        V[:,0]=np.stack([P[:,0]-s_*ww,P[:,1]+c*ww,0*a-.004],-1); V[:,1]=np.stack([P[:,0]+s_*ww,P[:,1]-c*ww,0*a-.004],-1); V[:,2]=np.stack([P[:,0]+c*L*ng*.35+s_*ww*.8,P[:,1]+s_*L*ng*.35-c*ww*.8,L*.62],-1); V[:,3]=np.stack([P[:,0]+c*L*ng,P[:,1]+s_*L*ng,L*(1-.25*ng)],-1)
        kho=q.random(n)<.10; col=np.where(kho[:,None],np.array([[2.6,1.75,2.2]]),np.array([[1.,1.,1.]]))*q.uniform(.65,1.35,n)[:,None]*np.stack([q.uniform(.85,1.25,n),np.ones(n),np.ones(n)],-1); T4=np.array([.45,.45,.95,1.3])
        k.add(V.reshape(-1,3),[f for i in range(n) for f in([4*i,4*i+1,4*i+2],[4*i,4*i+2,4*i+3])],np.zeros((4*n,2)),lc,(col[:,None]*T4[None,:,None]).reshape(-1,3)); o=k.done(180); o.location=(0,0,-200); return o
    N=1 if NHE else 3; Ms=[mang('co_ngan%d'%i,470*N,.036,i) for i in range(3)]; Md=[mang('co_dai%d'%i,240*N,.075,9+i,1.6,.0045) for i in range(3)]
    for x in np.arange(-7.5,7.6,1.): [inst(Ms[rr.integers(3)],(x,y,0),rr.integers(4)*np.pi/2) for y in np.arange(-7.5,7.6,1.)]
    for x in np.arange(-24.8,24.9,1.55):
        for y in np.arange(-21.7,Ym-.5,1.55):
            if max(abs(x),abs(y))<8.0 or (NHE and max(abs(x),-y)>17.5): continue
            r=max(abs(x),abs(y)); inst(Md[rr.integers(3)],(x+rr.normal(0,.12),y+rr.normal(0,.12),0),rr.uniform(0,6.28),(1.,1.,rr.uniform(.8,1.5)*(1.15 if r>9.5 else .8)))
    # ---- hào nước, tường đá
    k=Khoi('hao'); tuong_da(k,[(60,Ym),(-60,Ym)],-3.2,-.02,.5,G); 
    for x in np.arange(-60,60,1.15): k.box((x+.57,Ym-.22,.03),(1.12,.55,.30),G['da'],ch=.05,tone=rr.uniform(.95,1.25),axis=0) if abs(x)<30 else None
    k.quad((-70,Ym-.3,-.72),(140,0,0),(0,17,0),nuoc,nu=20,nv=4)
    Zt=5.6; Yw=30.5; tuong_da(k,[(-70,Yw),(-22,Yw),(-22,Yw-4.5),(-10.5,Yw-4.5),(-10.5,Yw),(34,Yw),(34,Yw+16),(70,Yw+16)],-3.2,Zt,4.2,G)
    for a,b,c,d in((-70,48,Yw,90),(-22,11.5,Yw-4.5,4.5),(11.5-22,44.5,Yw,90)): k.quad((a,c,Zt-.02),(b,0,0),(0,d,0),G['co'],nu=6,nv=6)
    k.done()
    # ---- tường trắng trên mặt thành, tháp canh, thiên thủ
    k=Khoi('tuong_thanh')
    def dobei(a,b):
        a=np.array([*a,Zt],float);b=np.array([*b,Zt],float); L=np.linalg.norm(b-a);u=(b-a)/L;n=np.cross(u,Z)
        for s in(1,-1): o=a+n*s*.15; V=[o,o+u*L,o+u*L+Z*1.75,o+Z*1.75]; k.add(V,[[0,1,2,3][::s]],np.array([(0,0),(L/2,0),(L/2,.9),(0,.9)]),G['trang_tuong'],1.)
        k.beam(a+n*.17+Z*.22,b+n*.17+Z*.22,.05,.44,G['go_thanh'])
        for s in(-1,1): P=[a+Z*2.18,b+Z*2.18,b+n*s*.55+Z*1.72,a+n*s*.55+Z*1.72]; k.add(P,[[0,1,2,3][::-s]],np.array([(0,.4),(L/1.2,.4),(L/1.2,0),(0,0)]),G['ngoi'],1.)
        k.beam(a+Z*2.24,b+Z*2.24,.20,.20,G['ngoi'],tone=.75)
        for i in range(int(L/2.4)): p=a+u*(1.2+2.4*i)+n*.155+Z*1.12; w=.11 if i%2 else .14; h=.24 if i%2 else .14; V=[p-u*w-Z*h,p+u*w-Z*h,p+u*w+Z*h,p-u*w+Z*h]; k.add(V,[[0,1,2,3]],np.zeros((4,2)),G['den'],1.)
    dobei((-70,Yw+.5),(-22.5,Yw+.5)); dobei((-10.,Yw+.5),(33.4,Yw+.5)); dobei((34.5,Yw+16.5),(70,Yw+16.5)); dobei((33.4,Yw+.5),(33.4,Yw+16.5)); k.done()
    k=Khoi('thap_canh'); nha_thap(k,(-16.2,Yw+.4),Zt,[(10.2,8.2,3.1,1.25,1.5),(7.2,5.6,2.7,1.25,3.0)],G,G['ngoi']); k.done()
    k=Khoi('thien_thu'); c=(-40,84); zz=11.; tuong_da(k,[(c[0]-13,c[1]+11),(c[0]-13,c[1]-11),(c[0]+13,c[1]-11),(c[0]+13,c[1]+11)],Zt-1,zz+3,4.,G); nha_thap(k,c,zz+3,[(24,20,5.,2.,2.6),(19.5,15.5,4.4,1.9,2.4),(15,11.6,4.,1.8,2.2),(11,8.4,3.8,1.8,4.6)],G,G['ngoi']); k.done()
    # ---- anh đào
    T=[cay_phong('dao%d'%i,G,80+i,G['dao'],[5.6,6.4][i],3.4,2600 if NHE else 4600,.62 if NHE else .48,1.) for i in range(2)]; 
    for o in T: o.location=(0,0,-200)
    P=[(-14.6,-9.5,1.3),(-15.4,-2.6,1.45),(-14.4,4.6,1.35),(-13.2,12.2,1.3),(-5.2,14.6,1.0),(12.8,13.6,1.35),(15.5,-9.6,1.4),(5,-15.6,1.4),(-4.5,-16.4,1.45),(-11.5,-16,1.35),(20,6.5,1.5),(20.5,-3,1.5),(-22,8,1.6),(-24,-6,1.6)]
    P+=[(x,Yw+4+rr.uniform(0,3),1.45) for x in(-31,-26.5,-5,.5,7,13.5,20,27)]+[(x,Yw+17+rr.uniform(0,6),1.7) for x in(-52,-22,-12,4,18)]
    for i,(x,y,s) in enumerate(P): inst(T[i%2],(x,y,(Zt if y>Yw else 0)-.05),rr.uniform(0,6.28),s)
    nui_xa(G,[(95,9,1.3,(.10,.17,.09)),(135,22,.8,(.13,.20,.17))],bo=lambda a:0)
    for _ in range(14 if NHE else 26): a=rr.uniform(0,6.28); r=rr.uniform(27,44); x,y=r*math.cos(a),r*math.sin(a); inst(T[rr.integers(2)],(x,y,-.05),a*7,rr.uniform(1.4,1.9)) if y<12 else None
    # cánh hoa rụng
    k=Khoi('la_canh_hoa'); ch=mat('la_canh_hoa',color=(.95,.66,.72),rough=.7)
    for i in range(3600):
        if i<2900: q=P[rr.integers(14)]; a=rr.uniform(0,6.28); r=abs(rr.normal(0,3.2)); x,y=q[0]+r*math.cos(a),q[1]+r*math.sin(a)
        else: x,y=rr.uniform(-8,8,2)
        if y>Ym-.4: continue
        s=rr.uniform(.011,.019); a=rr.uniform(0,6.28); u=np.array([math.cos(a),math.sin(a),rr.normal(0,.25)])*s; v=np.array([-math.sin(a),math.cos(a),rr.normal(0,.25)])*s*.7; c=np.array([x,y,.022+.02*rr.random()]); k.add([c-u,c+v,c+u,c-v],[[0,1,2,3]],np.zeros((4,2)),ch,rr.uniform(.85,1.2))
    k.done(180)
    # ---- màn vải, cờ, chính điện phía +x
    k=Khoi('man_vai'); maku(k,(-10.6,-10.5),(-10.6,9.3),1.75,0,'do',G,1); maku(k,(9.6,-11.2),(-9.6,-11.2),1.75,0,'do',G,2); maku(k,(11.2,8.4),(11.2,-8.4),2.2,0,'cham',G,3)
    for i,y in enumerate((-9.6,-9.,9.,9.6)): nobori(k,(10.6,y*1.02,0),(0,-1 if y<0 else 1,0),4.2,G['vai_do2'] if i%2 else G['vai_cham2'],G)
    for i in range(4): nobori(k,(-6.5+i*4.4,14.4,0),(1,0,0),3.8,(G['vai_t'],G['vai_do2'],G['vai_cham2'])[i%3],G)
    # chiếu đỏ, ghế gấp võ tướng, trống
    k.box((9.9,0,.035),(1.5,8.,.07),gm,axis=1,ch=.01); k.box((9.9,0,.078),(1.36,7.8,.016),G['vai_do2'],axis=1,ch=.004)
    for y in(-2.7,-.9,.9,2.7):
        for s in(-1,1): k.beam((9.72,y-.2*s,.09),(10.05,y+.2*s,.47),.035,.03,G['den']); k.beam((10.05,y-.2*s,.09),(9.72,y+.2*s,.47),.035,.03,G['den'])
        X=np.linspace(-.2,.2,7); k.grid(np.array([[(9.70+.38*v,y+x,.47-.05*(1-(x/.2)**2)) for v in(0,1)] for x in X])[::-1],G['vai_cham2'],np.zeros((7,2,2)),1.)
    trong(k,(9.7,6.4,.95),(-.93,-.37,0),G,.44,.74); gia_shinai(k,(11.0,-4.6,0),(0,-1,0),G,9,1.6); k.done()
    for y in(4.4,): bogu((9.9,y,.02),-math.pi/2)
    return G
def sang():
    nen((.50,.70,1.),.85); den('SUN',(11,-8,12),(0,0,0),13,(1,.95,.86),ang=.009)
