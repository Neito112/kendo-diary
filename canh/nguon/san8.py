# Sân 8: Sân đình làng Việt, hoàng hôn
from san4 import *; from san4 import man,ong
TT=dict(ten='Sân đình làng Việt',phoi=.42,phoi_web=1.35,sang_troi=.75,nen=[.86,.66,.50],suong=dict(mau=[.86,.66,.50],day=.0045),ban_kinh_bong=20,nhan_sang=.75,la_sang=[.95,.78,.62],mau_phu=dict(la_da=[.95,.95,.7]))
MAY=[((-8.8,-8.2,1.75),(7.,1.8,2.7),60),((8.2,-6.2,1.75),(-8.5,7.6,3.3),62),((-4.6,-2.6,1.6),(14,.8,2.6),56)]
DEN=(-14,-7,6.2)
def cay_da(name,G,seed=5):
    """cây đa: thân nhiều múi, rễ phụ thả từ cành, tán rộng"""
    q=np.random.default_rng(seed); k=Khoi(name); v=G['vo_da']; tips=[]
    for i in range(15):
        a=i*2*np.pi/15+q.normal(0,.12); r0=q.uniform(1.25,1.75); r1=q.uniform(.45,.75); z=np.linspace(-.3,4.2,9); t=np.clip(z/4.2,0,1); rr=r1+(r0-r1)*np.exp(-np.clip(z,0,9)*1.3)+.10*np.sin(z*1.7+i); b=a+.35*t+.08*np.sin(z*2+i); k.tube(np.stack([rr*np.cos(b),rr*np.sin(b),z],-1),np.interp(t,[0,.2,1],[.42,.30,.24])*q.uniform(.8,1.2),v,10,q.uniform(.8,1.15),False,False)
    k.tube([(0,0,-.2),(0,0,2.),(0,0,4.6)],[.95,.72,.6],v,14,.7,False,True)
    def g(p,d,l,r,lv):
        n=6; P=[p]
        for i in range(n): d=nz(d+q.normal(0,.15,3)+[0,0,.03 if lv<2 else -.02]); p=p+d*l/n; P.append(p)
        k.tube(P,np.linspace(r,r*.6,n+1),v,[12,8,6][min(lv,2)],q.uniform(.85,1.1),False,lv==2)
        if lv>=1: tips.extend([(a_,d) for a_ in P[1:]])
        if lv in(0,1):
            for i in range(3 if lv==0 else 1):   # rễ phụ
                if q.random()<.75: b=P[q.integers(2,n+1)]; L=b[2]*q.uniform(.55,1.) if lv==0 else b[2]*q.uniform(.25,.6); [k.tube([b+[e,0,0],b+[e+q.normal(0,.05),q.normal(0,.05),-L*.5],b+[e+q.normal(0,.08),q.normal(0,.08),-L]],[.035,.026,.018],v,5,.9,False,False) for e in q.normal(0,.12,3)]
        if lv<2:
            for i in range([4,4][lv]): a=q.uniform(0,6.28); e=nz(d*.8+np.array([math.cos(a),math.sin(a),q.uniform(-.05,.4)])*.8); g(P[-1-(i%3)],e,l*q.uniform(.6,.85),r*.55,lv+1)
    for i in range(7): a=i*2*np.pi/7+q.normal(0,.2); g(np.array([.4*math.cos(a),.4*math.sin(a),q.uniform(3.4,4.6)]),nz([math.cos(a),math.sin(a),q.uniform(.35,.9)]),q.uniform(4.0,5.4),.36,0)
    for i in range(2100 if NHE else 3000): p,d=tips[q.integers(len(tips))]; a=q.uniform(0,6.28); s=q.uniform(.75,1.25); e=np.array([math.cos(a),math.sin(a),q.uniform(-.5,.3)]); the(k,p-e*.15+q.normal(0,.28,3),e,(q.normal(0,.6),q.normal(0,.6),1),s,s,G['la_da_'],q.uniform(.65,1.2),.2,1)
    return k.done(60)
def cay_cau(name,G,seed,H=8.):
    q=np.random.default_rng(seed); k=Khoi(name); z=[0.]; 
    while z[-1]<H: z+=[z[-1]+.20,z[-1]+.215,z[-1]+.23]
    z=np.array(z); t=np.where(np.arange(len(z))%3==2,.55,1.); r=.095*(1-.35*z/H)*(1+.35*np.exp(-z*3)); r=r*np.where(np.arange(len(z))%3==2,1.05,1.); m=(5 if NHE else 10)+1; C=np.stack([.18*np.sin(z*.3+seed),.12*np.sin(z*.25),z-.1],-1); k.tube(C,r,G['than_cau'],10,np.repeat(t,m),False,True); p=C[-1]; k.tube([p-[0,0,.1],p+[0,0,.5],p+[0,0,1.0]],[.085,.09,.04],mat('be_cau',color=(.22,.32,.10),rough=.5),8,1.)
    for i in range(10): a=i*2.4+q.normal(0,.1); e=np.array([math.cos(a),math.sin(a),q.uniform(.35,1.6)]); L=q.uniform(1.9,2.5); the(k,p+[0,0,.95],e,(-math.cos(a),-math.sin(a),.4),L*.62,L,G['la_cau_'],q.uniform(.8,1.15),q.uniform(.45,.75),7)
    for i in range(3): a=i*2.1; [k.lathe([(0,-.045),(.028,-.02),(.030,.01),(0,.045)],p+np.array([math.cos(a),math.sin(a),0])*(.12+.05*(j%3))+[q.normal(0,.03),q.normal(0,.03),-.06-.05*j],mat('qua_cau',color=(.42,.30,.05),rough=.4),8,1.) for j in range(9)]
    return k.done(60)
def dau_dao(k,p,n,G,s=1.):
    """đầu đao cong vút ở góc mái"""
    p=np.asarray(p,float);n=nz(n);Z=np.array([0,0,1.]); t=np.linspace(0,1,12); C=[p+n*(.95*s*math.sin(x*2.1))+Z*(1.15*s*x**1.5) for x in t]; k.tube(C,np.interp(t,[0,.6,1],[.15,.10,.035])*s,G['voi_mai'],8,1.); c=C[-1]; a=np.linspace(0,4.4,14); k.tube([c-n*.16*s+n*.16*s*np.cos(x)*(1-x/7)+Z*.16*s*np.sin(x)*(1-x/7) for x in a],np.linspace(.055,.03,14)*s,G['voi_mai'],6,1.)
def co_hoi(k,p,u,s,G,seed=0):
    """cờ hội năm màu, viền tua, treo trên cột tre"""
    q=np.random.default_rng(seed); p=np.asarray(p,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]); h=5.4; k.tube([p-Z*.2,p+Z*h*.5,p+Z*(h+.4)],[.045,.04,.028],G['tre'],8,1.); f=q.uniform(0,6); cs=[(.42,.015,.015),(.75,.42,.03),(.03,.09,.36),(.70,.68,.62),(.03,.22,.07)]
    def pt(x,z,d): return p+u*(.08+x*s)+Z*(h-s+z*s)+n*(.12*math.sin(x*5+f+z*1.5)*x+d)-Z*.10*x*x
    m=12; g=np.linspace(0,1,m+1)
    for i in range(m):
        for j in range(m):
            x,z=(i+.5)/m,(j+.5)/m; r=min(x,1-x,z,1-z)*2; c=cs[min(4,int(r*5))]; V=[pt(g[i],g[j],0),pt(g[i+1],g[j],0),pt(g[i+1],g[j+1],0),pt(g[i],g[j+1],0)]; k.add(V,[[0,1,2,3]],np.array([(g[i]*s*6,g[j]*s*6),(g[i+1]*s*6,g[j]*s*6),(g[i+1]*s*6,g[j+1]*s*6),(g[i]*s*6,g[j+1]*s*6)]),G['co_vai'],c)
    for i in range(16): t=i/16; k.add([pt(1,t,0),pt(1.10,t+.03,0),pt(1,t+1/16,0)],[[0,1,2]],np.zeros((3,2)),G['co_vai'],cs[1]); k.add([pt(t,0,0),pt(t+.03,-.10,0),pt(t+1/16,0,0)],[[0,1,2]],np.zeros((3,2)),G['co_vai'],cs[1])
def chum(k,c,r,h,G,nuoc=True):
    k.lathe([(0,0),(r*.55,0),(r*.62,.02),(r*.92,h*.35),(r*1.,h*.60),(r*.86,h*.85),(r*.68,h*.94),(r*.74,h),(r*.66,h*1.0),(r*.62,h*.93)],c,G['sanh'],30); k.lathe([(r*.63,h*.90),(0,h*.90)],c,mat('nuoc',color=(.020,.045,.040),rough=.06),20) if nuoc else None
def cong_lang(k,c,rz,G):
    """cổng làng ba lối: trụ gạch vôi vàng, vòm cong, hai tầng mái"""
    k.at(c,rz); v=G['voi_vang']; Z=np.array([0,0,1.]); W=2.5; D=.95
    def vom(x0,x1,ra,hc,H):   # mảng tường có lối vòm giữa x0..x1
        xm=(x0+x1)/2; a=np.linspace(0,np.pi,17)
        for s in(-1,1):
            y=s*D; P=[(xm+ra*math.cos(t),y,hc+ra*math.sin(t)) for t in a]
            for i in range(16): p,q=P[i],P[i+1]; V=[p,q,(q[0],y,H),(p[0],y,H)]; k.add(V,[[0,1,2,3][::-s]],np.array([(w[0]/2,w[2]/2) for w in V]),v,1.)
            for e0,e1 in((x0,xm-ra),(xm+ra,x1)): V=[(e0,y,0),(e1,y,0),(e1,y,H),(e0,y,H)]; k.add(V,[[0,1,2,3][::-s]],np.array([(w[0]/2,w[2]/2) for w in V]),v,1.)
            for i in range(16): p,q=np.array(P[i]),np.array(P[i+1]); k.beam(p+[0,s*.03,0],q+[0,s*.03,0],.10,.10,G['voi_nau'],caps=False,up=(0,1,0))
        G_=np.array([[(xm+ra*math.cos(t),y,hc+ra*math.sin(t)) for y in(-D,D)] for t in a]); k.grid(G_[::-1],v,np.array([[(t,0),(t,1)] for t in a]),.75)
        for s in(-1,1): V=[(xm+s*ra,-D,0),(xm+s*ra,D,0),(xm+s*ra,D,hc),(xm+s*ra,-D,hc)]; k.add(V,[[0,1,2,3][::s]],np.array([(0,0),(1,0),(1,1.3),(0,1.3)]),v,.8)
        for x in(x0,x1): V=[(x,-D,0),(x,D,0),(x,D,H),(x,-D,H)]; k.add(V,[[0,1,2,3][::(1 if x==x1 else -1)]],np.array([(0,0),(1,0),(1,2),(0,2)]),v,.95)
    vom(-2.05,2.05,1.15,2.15,4.1); [vom(*((s*3.35-1.3),(s*3.35+1.3)),.62,1.55,2.9) for s in(-1,1)]
    mai_ngoi(k,k_c(0,0),4.05,2.75,1.7,1.55,.70,.85,G,G['ngoi_h'],.35,.14,.5,True,v,G['voi_nau']); k.box((0,0,5.25),(2.7,1.1,1.0),v); k.box((0,-.57,5.25),(1.7,.04,.55),G['voi_nau']); k.box((0,.57,5.25),(1.7,.04,.55),G['voi_nau']); mai_ngoi(k,k_c(0,0),5.75,2.1,1.3,.95,.06,.95,G,G['ngoi_h'],.35,.14,.5,True,v,G['voi_nau']); k.beam((-1.05,0,6.74),(1.05,0,6.74),.22,.26,G['voi_mai'],ch=.04)
    for s in(-1,1):
        mai_ngoi(k,k_c(s*3.35,0),2.85,1.75,1.5,.85,.06,.95,G,G['ngoi_h'],.28,.12,.5,True,v,G['voi_nau']); k.beam((s*3.35-.9,0,3.84),(s*3.35+.9,0,3.84),.20,.22,G['voi_mai'],ch=.04)
        for e in(-1,1): dau_dao(k,(s*2.68,e*1.62,4.33),(s*.8,e*.6,0),G,.55); dau_dao(k,(s*2.03,e*1.24,6.02),(s*.8,e*.6,0),G,.5)
        dau_dao(k,(s*1.05,0,6.82),(-s,0,0),G,.42); x=s*5.05; k.box((x,0,2.05),(.62,.62,4.1),v,axis=2,ch=.03); [k.box((x,0,z),(.78,.78,.10),G['voi_nau'],ch=.02) for z in(.35,3.3,4.1)]; k.lathe([(0,0),(.26,.0),(.34,.12),(.30,.30),(.12,.42),(.16,.52),(.0,.78)],(x,0,4.15),G['voi_mai'],14)
    k.end()
def k_c(x,y): return (x,y)
def dinh(k,c,rz,G):
    """đình: nền đá, cột lim, cửa bức bàn, mái ngói mũi hài xoè rộng"""
    k.at(c,rz); go=G['lim']; Z=np.array([0,0,1.]); W=10.4; D=5.2; zf=.72
    for i,(e,h) in enumerate(((1.5,.24),(1.15,.48),(.8,zf))): k.box((0,0,h-.12),(2*(D+e),2*(W+e),.24),G['da'],ch=.03,axis=1)
    X=np.linspace(-D,D,5); Y=np.linspace(-W,W,8); zc=3.35
    for y in Y:
        for x in X:
            if x>-D+.1 and x<D-.1 and abs(y)<W-.1 and x>-2: continue
            k.cyl((x,y,zf),(x,y,zf+zc),.21,.185,go,20,1.); k.lathe([(0,0),(.36,0),(.36,.08),(.27,.16),(0,.16)],(x,y,zf),G['da'],20,1.15)
        k.beam((-D-.9,y,zf+zc-.25),(D+.9,y,zf+zc-.25),.16,.26,go,ch=.02)
        k.beam((-D-1.6,y,zf+zc-.62),(-D,y,zf+zc+.12),.13,.34,go,up=(0,0,1),ch=.03)   # bẩy đỡ hiên
    for x in(-D,X[1],D): 
        for z in(zc-.15,zc-.62): k.beam((x,-W,zf+z),(x,W,zf+z),.13,.24,go)
    x=X[1]   # cửa bức bàn: ván đục dưới, song trên; gian giữa mở
    for i in range(7):
        a,b=Y[i]+.2,Y[i+1]-.2; w=(b-a)/4
        k.beam((x,a,zf+.12),(x,b,zf+.12),.16,.24,go); k.quad((x+.02,a,zf+2.5),(0,b-a,0),Z*.35,go,tone=.8)
        if i==3: 
            for s,y0 in((1,a),(-1,b)): k.quad((x,y0,zf+.24),(-w*1.7,s*.12,0),Z*2.3,go,tone=.9)
            continue
        for j in range(4):
            y0=a+j*w; k.quad((x+.01,y0,zf+.24),(0,w,0),Z*1.25,go,tone=R.uniform(.8,1.05)); [k.beam((x-.02,y,zf+.24),(x-.02,y,zf+2.5),.05,.07,go) for y in(y0+.02,y0+w-.02)]; [k.beam((x-.02,y0,zf+z),(x-.02,y0+w,zf+z),.05,.07,go) for z in(.28,.62,1.50,2.46)]; k.box((x-.02,y0+w/2,zf+1.06),(.03,w*.62,.62),go,ch=.012,axis=2,tone=1.35)
            for e in range(6): y=y0+w*(e+1)/7; k.cyl((x-.01,y,zf+1.52),(x-.01,y,zf+2.45),.014,.014,go,6,1.)
            k.quad((x+.12,y0,zf+1.5),(0,w,0),Z*1.,G['giay_den'],tone=.34)
    # trong gian giữa: hương án, đèn
    k.quad((2.4,-W,zf),(0,2*W,0),Z*3.2,G['den']); [k.quad((x,s*W,zf),(D*2-2.6,0,0),Z*3.3,go,tone=.6) for s in(-1,1)]; do=G['son_son']; vg=G['vang_son']
    k.box((.6,0,zf+.62),(.75,2.3,1.2),do,axis=1,ch=.02); [k.box((.21,y,zf+z),(.03,.62,.34),vg,axis=1,ch=.01) for y in(-.7,0,.7) for z in(.42,.86)]; k.box((.6,0,zf+1.25),(.9,2.5,.06),vg,axis=1); k.lathe([(0,0),(.14,0),(.10,.06),(.20,.20),(.22,.32),(.17,.34)],(.5,0,zf+1.28),G['dong'],20); [k.lathe([(0,0),(.09,0),(.03,.06),(.03,.34),(.08,.38)],(.5,y,zf+1.28),G['dong'],14) for y in(-.75,.75)]
    k.box((X[1]-.12,0,zf+2.92),(.10,2.6,.66),do,axis=1,ch=.02); [k.beam((X[1]-.18,-1.3,zf+z),(X[1]-.18,1.3,zf+z),.03,.05,vg) for z in(2.62,3.22)]; [k.beam((X[1]-.18,s*1.3,zf+2.6),(X[1]-.18,s*1.3,zf+3.24),.03,.05,vg) for s in(-1,1)]
    # mái
    z0=zf+zc-.38; A,B=D+2.0,W+2.0; mai_ngoi(k,k_c(0,0),z0,A,B,.10,W-1.7,4.7,G,G['ngoi_h'],1.35,.16,.42,True,go,go); r=W-1.7
    for sx in(-1,1):
        for sy in(-1,1): dau_dao(k,(sx*A,sy*B,z0+1.30),(sx*.6,sy*.8,0),G,1.15)
    k.beam((0,-r-.15,z0+4.86),(0,r+.15,z0+4.86),.34,.46,G['voi_mai'],ch=.05)
    for s in(-1,1): 
        t=np.linspace(0,1,40); C=[np.array([0,s*(r*.95-t_*(r*.78)),z0+5.32+.24*math.sin(t_*15)*(1-.4*t_)+.35*t_**3]) for t_ in t]; k.tube(C,np.interp(t,[0,.12,.8,1],[.03,.13,.14,.10]),G['voi_mai'],8,1.); h=C[-1]; k.lathe([(0,-.16),(.17,-.10),(.20,.05),(.12,.20),(0,.24)],h+[0,-s*.1,.05],G['voi_mai'],12); [k.tube([h+[e*.05,0,.15],h+[e*.12,s*.18,.38],h+[e*.10,s*.42,.46]],[.035,.028,.01],G['voi_mai'],6,1.) for e in(-1,1)]   # rồng chầu
        [k.add([C[i]+[0,0,.10],C[i]+[0,s*.10,.30],C[i+1]+[0,0,.10]],[[0,1,2]],np.zeros((3,2)),G['voi_mai'],1.) for i in range(2,38,2)]; dau_dao(k,(0,s*(r+.1),z0+4.95),(0,s,0),G,.8)
    a=np.linspace(0,2*np.pi,25); k.lathe([(0,-.05),(.30,-.05),(.34,0),(.30,.05),(0,.05)],(0,0,0),vg,24) if 0 else None; k.tube([(0,.30*math.cos(t),z0+5.55+.30*math.sin(t)) for t in a],.05,vg,6,1.,False,False); k.cyl((-.05,0,z0+5.55),(.05,0,z0+5.55),.24,.24,vg,20); [k.tube([(0,.36*math.cos(t),z0+5.55+.36*math.sin(t)),(0,.46*math.cos(t+.12),z0+5.55+.50*math.sin(t+.12)),(0,.40*math.cos(t+.3),z0+5.55+.66*math.sin(t+.3))],[.04,.03,.008],vg,5,1.) for t in np.linspace(.2,2.9,8)]
    k.end()
def build():
    reset(); G=vln(); rr=np.random.default_rng(88); Z=np.array([0,0,1.]); G['gach']=mat('gach','gach',color=(.80,.76,.74)); G['ngoi_h']=mat('ngoi_hai','ngoi_hai',color=(.92,.86,.82)); G['lim']=mat('go_lim','go_toi',color=(1.05,.72,.55),rough=.42); G['son_son']=mat('son_son',color=(.33,.025,.018),rough=.35); G['vang_son']=mat('vang_son',color=(.72,.48,.14),rough=.38,metal=.9); G['voi_vang']=mat('voi_vang','vua',color=(1.05,.80,.42)); G['voi_nau']=mat('voi_nau','vua',color=(.55,.36,.22)); G['voi_mai']=mat('voi_mai','vua',color=(.66,.62,.56)); G['trang_tuong']=G['lim']; G['sanh']=mat('sanh',color=(.155,.060,.028),rough=.28); G['than_cau']=mat('than_cau','vua',color=(.55,.55,.48)); G['vo_da']=mat('vo_da','vo',color=(1.15,1.1,1.05)); G['la_da_']=mat('la_da','la_da',alpha=True,rough=.5,trans=.4,color=(1.05,1.05,.95)); G['la_cau_']=mat('la_cau','la_cau',alpha=True,rough=.5,trans=.4,color=(1.05,1.05,.9)); G['co_vai']=mat('co_hoi','vai',color=(1.1,1.1,1.1)); G['tre_c']=mat('la_tre_canh','la_tre_canh',alpha=True,rough=.55,trans=.5)
    vom_troi(G,'troi_chieu',1.25)
    # sân gạch, bó vỉa đá, đất ngoài
    k=Khoi('san_dau'); B=12.3; g=np.linspace(-B,B,42); X,Y=np.meshgrid(g,g,indexing='ij'); r=np.maximum(np.abs(X),np.abs(Y)); k.grid(np.stack([X,Y,0*X-.0005],-1),G['gach'],np.stack([X,Y],-1)/1.2,(1+.10*np.sin(X*.5+1)*np.sin(Y*.43))*(1-.18*np.clip((r-9)/3.,0,1)),False); k.vach(.0015)
    for s in(-1,1): k.beam((-B-.2,s*(B+.11),-.02),(B+.2,s*(B+.11),-.02),.22,.14,G['da'],ch=.02); k.beam((s*(B+.11),-B,-.02),(s*(B+.11),B,-.02),.22,.14,G['da'],ch=.02)
    k.done(180)
    G['dat_c']=mat('dat_co','reu',color=(.95,.88,.62)); dat_nen(G,lambda X,Y:-.10-.28*np.clip((np.maximum(np.abs(X),np.abs(Y))-24)/10,0,1)+.05*np.sin(X*.4)*np.sin(Y*.35)*np.clip((np.maximum(np.abs(X),np.abs(Y))-13)/3,0,1)-.05*(np.maximum(np.abs(X),np.abs(Y))<12.3),G['dat_c'],S=70,name='dat_lang')
    k=Khoi('dinh'); dinh(k,(20.4,0,-.1),0,G); k.done()
    k=Khoi('cong_lang'); c=(-19.5,2.4,-.1); k_c.__defaults__=None; cong_lang(k,c,math.pi/2,G); k.done()
    # tường gạch hoa bao quanh
    k=Khoi('tuong_bao'); v=G['voi_vang']
    def tuong(a,b,h=1.55):
        a=np.array([*a,-.12],float);b=np.array([*b,-.12],float); L=np.linalg.norm(b-a);u=(b-a)/L; n=max(1,round(L/3.2)); w=L/n; sz=lambda l,t,zz:np.abs(u)*l+np.abs(np.cross(u,Z))*t+Z*zz
        for i in range(n):
            p=a+u*w*(i+.5); k.box(p+Z*.42,sz(w-.36,.22,.84),v,ch=.01,axis=int(np.argmax(np.abs(u)))); k.box(p+Z*(h-.06),sz(w-.30,.34,.12),G['voi_nau'],ch=.02,axis=int(np.argmax(np.abs(u)))); m=int((w-.4)/.24)
            for j in range(m):
                for zz in range(3): q=p+u*((j+.5)/m-.5)*(w-.38)+Z*(.93+.19*zz); k.beam(q-u*.10-Z*.085,q+u*.10+Z*.085,.05,.035,G['voi_nau'],up=(0,0,1),ch=.002,caps=False); k.beam(q+u*.10-Z*.085,q-u*.10+Z*.085,.05,.035,G['voi_nau'],up=(0,0,1),ch=.002,caps=False)
        for i in range(n+1): p=a+u*w*i; k.box(p+Z*(h*.55),(.42,.42,h*1.1),v,axis=2,ch=.02); k.box(p+Z*(h*1.1+.04),(.52,.52,.09),G['voi_nau'],ch=.02); k.lathe([(0,0),(.13,0),(.17,.09),(.10,.20),(0,.26)],p+Z*(h*1.1+.08),G['voi_mai'],10)
    yT=16.2; tuong((-19.5,7.6),(-19.5,yT)); tuong((-19.5,-yT),(-19.5,-2.9)); tuong((-19.5,yT),(10,yT)); tuong((10,-yT),(-19.5,-yT)); k.done()
    # cây đa, miếu nhỏ, cây cau, tre làng
    d=cay_da('cay_da',G); d.location=(-11.4,12.9,-.12) if 0 else (-13.4,11.6,-.12); 
    k=Khoi('mieu'); k.at((-10.7,10.0+.9,-.1),-math.pi/2-.5); k.box((0,0,.35),(.9,.7,.7),v,axis=2); k.box((0,.12,1.0),(.8,.45,.6),v); k.quad((-.27,-.115,.76),(.54,0,0),Z*.44,G['den']); [k.box((0,0,1.36+.0),(1.05,.85,.06),G['voi_nau'])]; k.end(); k.done()
    k=Khoi('mieu_mai'); k.lathe([(.78,1.36),(.5,1.55),(.12,1.86),(0,1.9)],(-10.7,10.9,-.1),G['ngoi_h'],sq=4,smooth=False); k.done()
    C=[cay_cau('cau%d'%i,G,i,[7.6,9.2,8.3][i]) for i in range(3)]
    for o in C: o.location=(0,0,-200)
    for i,(x,y) in enumerate(((11.8,14.),(9.,14.8),(6.2,14.1),(11.6,-14.),(8.6,-14.7),(5.4,-14.),(-17.8,-8.4),(-17.6,-11.6),(-24,8),(-25.5,-4),(-23,-9),(2,19.5),(-3,20.5),(-8,-19.5),(0,-20.5))): inst(C[i%3],(x,y,-.12),i*1.7,rr.uniform(.92,1.12))
    from san7 import cay_tre; G['than_tre']=mat('than_tre',color=(.15,.19,.055),rough=.4); G['la_tre_c']=G['tre_c']; T=[cay_tre('truc%d'%i,G,i,[11.,9.5,12.][i],.05) for i in range(3)]
    for o in T: o.location=(0,0,-200)
    for cx_,cy_ in((-28,16),(-20,23),(-9,25),(4,25),(15,24),(-30,-14),(-19,-23),(-7,-25),(6,-24),(17,-23),(-33,2)):
        for _ in range(13): a=rr.uniform(0,6.28); r=abs(rr.normal(0,1.2)); inst(T[rr.integers(3)],(cx_+r*math.cos(a),cy_+r*math.sin(a),-.4),rr.uniform(0,6.28),rr.uniform(.85,1.15),rr.normal(0,.10),rr.normal(0,.10))
    nui_xa(G,[(85,3.6,2.,(.10,.13,.06)),(150,20,.9,(.20,.18,.19))])
    # cờ hội, trống, chum, đèn lồng, ghế
    k=Khoi('co_hoi'); 
    for i,x in enumerate((-7.6,-2.6,2.4,7.4)): co_hoi(k,(x,13.4,-.05),(1,0,0),1.45,G,i); co_hoi(k,(x,-13.4,-.05),(1,0,0),1.45,G,i+5)
    k.done()
    k=Khoi('do_dac'); trong(k,(10.6,-5.4,1.02),(-.95,.31,0),dict(G,toi=G['lim']),.50,.86); 
    for i,(x,y,r_,h) in enumerate(((10.9,8.8,.42,.86),(10.1,9.7,.36,.74),(11.3,10.1,.44,.92),(10.5,-9.4,.40,.82))): chum(k,(x,y,0),r_,h,G)
    gao=mat('gao_dua',color=(.16,.08,.03),rough=.5); k.lathe([(0,-.05),(.07,-.02),(.085,.04),(.08,.045)],(10.9,8.7,.86),gao,14); k.cyl((10.9,8.78,.90),(10.75,9.15,1.02),.012,.012,G['tre'],6)
    for y in(-2.6,2.6): ghe(k,(10.4,y,0),math.pi/2,dict(G,moc=G['lim']),2.2,.42)
    gia_shinai(k,(-9.4,-10.9+.0,0),(-1,0,0),G,9,1.6) if 0 else None
    dl=mat('den_long_do',color=(1.,.12,.04),emit=4.)
    for y in(-7.43,-4.46,-1.49,1.49,4.46,7.43): c=np.array([13.4,y,3.35]); z=np.linspace(0,1,15); k.lathe([(.19*(np.sin(np.pi*(.10+.80*v))**.8)*(1+.03*math.cos(v*40)),-.05-.34*(1-v)) for v in z],c,dl,20); [k.lathe([(.09,v-.02),(.10,v-.02),(.10,v+.02),(.09,v+.02)],c,G['vang_son'],14) for v in(-.04,-.40)]; k.cyl(c,c+[0,0,.35],.005,.005,G['den'],5); k.cyl(c+[0,0,-.42],c+[0,0,-.66],.018,.010,G['son_son'],8)
    k.done(); [bogu((10.4,y,0),-math.pi/2) for y in(-.55,.55)]
    # lá đa rụng
    k=Khoi('la_rung_da'); lk=mat('la_da_kho',color=(.36,.22,.06),rough=.7)
    for i in range(520): 
        a=rr.uniform(0,6.28); r=abs(rr.normal(0,6)); x,y=-12.6+r*math.cos(a),11+r*math.sin(a)
        if max(abs(x),abs(y))>12.1 or (max(abs(x),abs(y))<5.3 and i%3): continue
        s=rr.uniform(.045,.07); a=rr.uniform(0,6.28); u=np.array([math.cos(a),math.sin(a),rr.normal(0,.12)])*s; w=np.array([-math.sin(a),math.cos(a),rr.normal(0,.12)])*s*.42; c=np.array([x,y,.012]); k.add([c-u,c-u*.2+w,c+u,c-u*.2-w],[[0,1,2,3]],np.zeros((4,2)),lk,rr.uniform(.6,1.5))
    k.done(180); return G
def sang():
    nen((.52,.50,.66),1.25); den('SUN',DEN,(0,0,0),15,(1,.60,.32),ang=.012)
    for y in(-7.43,-4.46,-1.49,1.49,4.46,7.43): den('POINT',(13.4,y,2.75),e=22,col=(1.,.42,.18),size=.15)
    den('POINT',(18.,0,2.6),e=130,col=(1.,.66,.34),size=.3); den('POINT',(18.,5,2.6),e=60,col=(1.,.62,.32),size=.3); den('POINT',(18.,-5,2.6),e=60,col=(1.,.62,.32),size=.3)
