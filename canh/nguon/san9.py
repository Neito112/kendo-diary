# Sân 9: Sân tuyết, đêm trăng, bốn giỏ lửa
from ngoaitroi import *
TT=dict(ten='Sân tuyết đêm đuốc',phoi=.75,phoi_web=2.1,nen=[.075,.12,.22],suong=dict(mau=[.075,.12,.22],day=.012),ban_kinh_bong=14,la_sang=[.11,.16,.30],sang_troi=1.,mau_vach=[.40,.03,.02],hat_roi=dict(hop=[-13,0,-13,13,8,13],so=1600,mau=[.85,.90,1.],co=.04))
MAY=[((-7.0,-9.2,1.75),(4.6,4.,1.9),60),((8.2,-7.0,1.7),(-6.4,6.8,2.0),60),((-3.6,-2.2,1.6),(12,1.,2.0),58)]
DEN=(-8,12,9); L4=[(s*7.6,t*7.6) for s in(-1,1) for t in(-1,1)]
def cao(X,Y):
    r=np.maximum(np.abs(X),np.abs(Y)); path=np.exp(-(Y/2.)**6)*(np.abs(X)>8); bo=np.exp(-((r-10.2)/1.0)**2)*(.62+.20*np.sin(X*1.1+Y*.7)+.14*np.sin(Y*1.9-X*.8)); xa=np.clip((r-12)/20,0,1)**1.3*2.4*(1+.4*np.sin(X*.13+1)*np.sin(Y*.11)); return (bo+xa)*(1-path)+.012*np.sin(X*3.1)*np.sin(Y*2.7+1)*np.clip((r-7)/2,0,1)-.006
def gio_lua(k,c,G,seed=0):
    """kagaribi: giỏ sắt ba chân, củi cháy"""
    q=np.random.default_rng(seed); c=np.asarray(c,float); s=G['sat']; zb=1.12; Z=np.array([0,0,1.])
    for i in range(3): a=i*2.094+.5; e=np.array([math.cos(a),math.sin(a),0]); k.cyl(c+e*.52,c+e*.10+Z*(zb+.02),.016,.014,s,8,1.); k.cyl(c+e*.30+Z*.62,c+np.array([math.cos(a+2.094),math.sin(a+2.094),0])*.30+Z*.62,.009,.009,s,6,1.)
    a=np.linspace(0,2*np.pi,25)
    for z,r in((zb,.13),(zb+.16,.21),(zb+.36,.27)): k.tube([c+[r*math.cos(t),r*math.sin(t),z] for t in a],.011,s,6,1.,False,False)
    for i in range(12): t=i*np.pi/6; e=np.array([math.cos(t),math.sin(t),0]); k.tube([c+e*.05+Z*(zb-.02),c+e*.13+Z*zb,c+e*.21+Z*(zb+.16),c+e*.27+Z*(zb+.36),c+e*.30+Z*(zb+.42)],.008,s,5,1.)
    than=mat('than_hong',color=(1.,.16,.02),emit=9.,rough=.9); cui=mat('cui_chay',color=(.035,.022,.016),rough=.95)
    for i in range(11): t=q.uniform(0,6.28); d=q.uniform(0,.10); p=c+[d*math.cos(t),d*math.sin(t),zb+.05+.030*i]; e=nz([q.normal(),q.normal(),q.uniform(.1,.9)])*q.uniform(.12,.22); k.cyl(p-e,p+e,.030,.026,cui if i%3 else than,8,1.)
    lu=G['lua']
    for i in range(5):
        t=i*np.pi/5+q.normal(0,.1); w=q.uniform(.50,.66); h=q.uniform(.75,1.05); e=np.array([math.cos(t),math.sin(t),0]); o=c+Z*(zb+.10)+np.array([q.normal(0,.03),q.normal(0,.03),0]); m=3; V=[];U=[]
        for j in range(m+1): V+=[o-e*w/2+Z*h*j/m,o+e*w/2+Z*h*j/m]; U+=[(0,.002+.996*j/m),(1,.002+.996*j/m)]
        k.add(V,[[2*j,2*j+1,2*j+3,2*j+2] for j in range(m)],U,lu,1.)
    for i in range(16): t=q.uniform(0,6.28); p=c+[q.normal(0,.16),q.normal(0,.16),zb+q.uniform(.8,2.3)]; k.add([p,p+[.008,0,.012],p+[0,.008,.020]],[[0,1,2]],np.zeros((3,2)),than,1.)
def lieu_tuyet(k,c,rz,G,r=.62):
    """kamakura nhỏ: ụ tuyết khoét lòng, trong thắp nến"""
    k.at(c,rz); t=G['tuyet']; a=np.linspace(0,2*np.pi,33); e=np.linspace(0,np.pi/2,10); A=.62
    P=np.array([[(r*math.cos(p)*(math.cos(q)+.04*math.sin(3*p)),r*math.cos(q)*math.sin(p),r*.95*math.sin(q)) for q in e] for p in a])
    F=[];n=len(e); V=P.reshape(-1,3)
    for i in range(32):
        for j in range(n-1):
            p=(a[i]+a[i+1])/2; p=(p+np.pi)%(2*np.pi)-np.pi; q=(e[j]+e[j+1])/2
            if (p/A)**2+(q/.78)**2<1: continue
            F.append([i*n+j,(i+1)*n+j,(i+1)*n+j+1,i*n+j+1])
    k.add(V,F,V[:,:2]/2,t,1.,True); k.add(V*.78,[f[::-1] for f in F],V[:,:2]/2,t,.9,True)
    C=[np.array([r*.93*math.cos(A*math.cos(w))*math.cos(max(0,.80*math.sin(w))),r*.93*math.cos(max(0,.80*math.sin(w)))*math.sin(A*math.cos(w)),r*.90*math.sin(max(0,.80*math.sin(w)))]) for w in np.linspace(0,np.pi,15)]; k.tube(C,.085*r/.62,t,8,1.); k.cyl((.05,0,0),(.05,0,.14),.028,.026,G['vai'],10,1.); k.lathe([(0,.13),(.022,.16),(.016,.20),(0,.25)],(.05,0,0),mat('den_nen',color=(1.,.60,.22),emit=14.),8); k.end()
def build():
    reset(); G=vltuyet(vln()); rr=np.random.default_rng(99); Z=np.array([0,0,1.]); G['lua']=mat('lua','lua',alpha=True,rough=1.,emit=3.4,vc=False); tu=G['tuyet']; G['mai']=mat('mai_tuyet','tuyet',color=(.92,.96,1.02)); m=G['xam']
    vom_troi(G,'troi_dem',1.)
    k=Khoi('san_dau'); g=np.linspace(-8.2,8.2,29 if NHE else 83); X,Y=np.meshgrid(g,g,indexing='ij'); q=np.random.default_rng(1); dd=np.zeros_like(X)
    if not NHE:
        for _ in range(420): x,y=q.normal(0,2.9,2); dd-=.007*np.exp(-(((X-x)/.16)**2+((Y-y)/.11)**2))
    k.grid(np.stack([X,Y,dd],-1),tu,np.stack([X,Y],-1)/2,.93+.03*np.sin(X*1.1)*np.sin(Y*.9)); mv=mat('vach',color=(.40,.030,.022),rough=.7,emit=.05); k.vach(.004,mt=mv); k.done(180)
    k=Khoi('dat_tuyet'); n=78 if NHE else 170; t=np.linspace(-1,1,n); gg=np.sign(t)*(np.abs(t)**1.7)*48; X,Y=np.meshgrid(gg,gg,indexing='ij'); k.grid(np.stack([X,Y,cao(X,Y)-.02*(np.maximum(np.abs(X),np.abs(Y))<7.9)],-1),tu,np.stack([X,Y],-1)/2,1.); k.done(180)
    k=Khoi('gio_lua'); [gio_lua(k,(x,y,0),G,i) for i,(x,y) in enumerate(L4)]; k.done()
    # đền phủ tuyết phía +x, cổng gỗ phía -x
    k=Khoi('den_tho'); dien(k,(13.6,0,-.05),0,G); k.done(); k=Khoi('tuyet_den'); zf=1.0
    for y in(-1,1): mu_tuyet(k,(12.6,y*1.6,zf+.74),(12.6,y*4.55,zf+.74),.13,.09,tu,3); mu_tuyet(k,(12.55,y*1.6,zf-.02),(12.55,y*4.6,zf-.02),.30,.07,tu,5)
    k.done()
    k=Khoi('cong'); torii(k,(-13.4,0,0),(0,1,0),G,4.2,4.9,mt=mat('go_cong','go_toi',color=(1.2,1.05,.95)))
    X_=np.linspace(-1,1,17); mu=[np.array([-13.4,x*3.3,4.9-.05+.26*abs(x)**2.6]) for x in X_]; [mu_tuyet(k,a,b+(b-a)*.08,.60,.20,tu,1,.2) for a,b in zip(mu[:-1],mu[1:])]; mu_tuyet(k,(-13.4,-2.8,4.9*.755+.15),(-13.4,2.8,4.9*.755+.15),.17,.10,tu,2); k.done()
    # đèn đá, lều tuyết thắp nến
    D=den_da('den_da',G,1.9); PD=[(-9.6,-3.),(-9.6,3.),(-17,-3.),(-17,3.),(-21,-3.),(-21,3.),(10.4,-3.6),(10.4,3.6)]; h=lambda x,y:float(cao(np.array(x),np.array(y))); D.location=(*PD[0],h(*PD[0])-.06); [inst(D,(*p,h(*p)-.06)) for p in PD[1:]]
    k=Khoi('mu_den'); [dong_tuyet(k,(*p,h(*p)-.06+1.59),.45,.27,tu,16,i) for i,p in enumerate(PD)]; k.done()
    k=Khoi('lieu_tuyet'); LT_=lt(); [lieu_tuyet(k,(x,y,h(x,y)-.05),rz,G,r) for x,y,rz,r in LT_]; k.done()
    # hàng rào gỗ
    k=Khoi('hang_rao')
    for s in(-1,1):
        y=s*12.4
        for x in np.arange(-13,10.5,.62): hh=h(x,y); k.beam((x,y,hh-.2),(x,y,hh+1.05),.10,.10,m)
        for z in(.35,.85):
            for x in np.arange(-13,10,1.24): k.beam((x,y-s*.06,h(x,y)+z),(x+1.24,y-s*.06,h(x+1.24,y)+z),.05,.09,m,caps=False)
        for x in np.arange(-13,10,1.24): mu_tuyet(k,(x,y,h(x,y)+1.04),(x+1.26,y,h(x+1.24,y)+1.04),.17,.12,tu,int(x*3)%7,.2)
    k.done()
    T=[thong_tuyet('thong%d'%i,G,[8.5,11.5,6.,14.][i],i,R0=[2.3,2.9,1.7,3.3][i],nc=[60,74,44,86][i],z_la=[.8,1.3,.4,1.8][i],r0=[.15,.2,.11,.24][i]) for i in range(4)]
    for o in T: o.location=(0,0,-200)
    pos=[]; tr=0
    while len(pos)<(120 if NHE else 170) and tr<9000:
        tr+=1; a=rr.uniform(0,6.283); r=14.2+26*rr.random()**1.1; x,y=r*math.cos(a)*1.05,r*math.sin(a)
        if max(abs(x),abs(y))<13.6 or (x<0 and abs(y)<4.) or (x>9 and abs(y)<7.6 and x<24) or any((x-p)**2+(y-q_)**2<2.6**2 for p,q_ in pos): continue
        w=abs(x*DEN[1]-y*DEN[0])/math.hypot(*DEN[:2]); sd=(x*DEN[0]+y*DEN[1])/math.hypot(*DEN[:2])
        if sd>0 and w<4.5 and r<34: continue
        pos.append((x,y)); inst(T[rr.integers(4)],(x,y,h(x,y)-.1),rr.uniform(0,6.28),rr.uniform(.8,1.25))
    nui_xa(G,[(90,16,1.1,(.10,.15,.26)),(140,38,.8,(.15,.21,.34))])
    # trống, giá shinai trước đền
    k=Khoi('do_dac'); trong(k,(9.7,-6.2,1.0),(-.9,.43,0),G,.44,.74); k.done(); return G
def lt(): return [(-6.2,9.9,-1.4,.66),(-3.4,10.5,-1.7,.54),(1.,10.1,-1.5,.70),(4.6,10.4,-1.8,.56),(-10.4,6.,-.3,.60),(-10.6,-5.6,.3,.68),(-4.6,-10.2,1.5,.62),(.4,-10.4,1.6,.56),(5.2,-10.1,1.7,.68)]
def sang():
    nen((.16,.26,.55),.36); den('SUN',DEN,(0,0,0),1.15,(.58,.74,1.),ang=.012)
    for x,y in L4: den('POINT',(x,y,1.95),e=680,col=(1.,.50,.18),size=.22)
    for x,y in((-9.6,-3.),(-9.6,3.),(-17,-3.),(-17,3.),(10.4,-3.6),(10.4,3.6)): den('POINT',(x,y,float(cao(np.array(x),np.array(y)))+1.32),e=16,col=(1,.60,.28),size=.06)
    for x,y,rz,r in lt(): den('POINT',(x+.10*math.cos(rz),y+.10*math.sin(rz),float(cao(np.array(x),np.array(y)))+.24*r/.62),e=9*(r/.62)**2,col=(1.,.58,.24),size=.04)
def chi_anh():
    q=np.random.default_rng(3); k=Khoi('nguoi_tuyet'); m=mat('bong_tuyet',color=(.9,.95,1.),rough=1.,trans=.4)
    for _ in range(5200): p=np.array([q.uniform(-16,16),q.uniform(-16,16),q.uniform(0,8)]); r=q.uniform(.006,.013); a=nz(q.normal(size=3))*r; b=nz(np.cross(a,q.normal(size=3)))*r; k.add([p-a,p+b,p+a,p-b],[[0,1,2,3]],np.zeros((4,2)),m,1.)
    k.done()['nguoi']=1
