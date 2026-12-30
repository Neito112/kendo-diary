# Sân 3: Võ đường làng mùa đông, trước bình minh
from ngoaitroi import *
TT=dict(ten='Võ đường làng mùa đông',phoi=.9,phoi_web=2.2,nen=[.10,.16,.30],giay=.55,mau_giay=[.42,.60,1.],suong=dict(mau=[.13,.20,.36],day=.022),ban_kinh_bong=14,la_sang=[.10,.17,.34],bong_san=.3,hat_roi=dict(hop=[-14,-.5,-24,14,6,-9.1],so=1500,mau=[.75,.85,1.],co=.05))
MAY=[((-5.9,-5.6,1.7),(3.4,3.6,1.55),64),((3.4,1.2,1.6),(-1.2,10.5,1.05),58),((-2.6,-2.2,1.6),(9.4,.7,1.6),58)]
S=6.85; Z0=-.62; E=8.35
def cao(X,Y): return Z0+.10*np.sin(X*.5+1)*np.sin(Y*.4)+.05*np.sin(X*1.3)*np.sin(Y*1.1+2)+.9*np.clip((Y-13)/14,0,1)**1.3*(1+.3*np.sin(X*.3))
def build():
    reset(); G=vltuyet(vln()); G['muc']=mat('muc','muc',alpha=True,rough=.7,vc=False); G['chu']=mat('chu_kendo','chu_kendo',alpha=True,rough=.8,vc=False); G['cu']=mat('go_san_cu','go_moc',color=(.43,.345,.275),rough=.38,coat=.15); G['dat_vach']=mat('vua_dat','vua',color=(.62,.50,.38)); G['mai_rom']=mat('mai_rom','rom',color=(.30,.24,.17)); G['mai_ngoai']=G['mai']
    rr=np.random.default_rng(33); m=G['toi']; Z=np.array([0,0,1.]); g=np.linspace(-S,S,6); D=2.75; F=S+D
    k=Khoi('san_dau'); k.san(-S,S,-S,S,0,.225,G['cu'],tv=.13,L=(2.7,4.1),gap=.002,wear=lambda x,y:1.12-.22*min(1,(max(abs(x),abs(y))/S)**5)); k.vach(0); k.done()
    # ---- khung: cột đẽo tay, xà, kèo cong
    k=Khoi('khung'); 
    for i,a in enumerate(g):
        for s_ in(-1,1):
            k.beam((a,s_*S,0),(a,s_*S,3.05),.22,.22,m,ch=.03)
            if 0<i<5: k.beam((s_*S,a,0),(s_*S,a,3.05),.22,.22,m,ch=.03)
        k.beam((F,a,0),(F,a,3.05),.18,.18,m,ch=.02)
    for y in(-S,S): k.beam((S,y,0),(S,y,3.05),.24,.24,m)
    for s_ in(-1,1):
        k.beam((-S-.3,s_*S,3.02),(F+.2,s_*S,3.02),.24,.28,m,ch=.03); k.beam((s_*S,-S-.2,3.0),(s_*S,S+.2,3.0),.22,.26,m,ch=.03); k.beam((-S,s_*S,2.12),(S,s_*S,2.12),.17,.13,m)
    k.beam((-S,-S,2.12),(-S,S,2.12),.17,.13,m); k.beam((F,-S,3.0),(F,S,3.0),.2,.24,m)
    for i,a in enumerate(g[1:-1]): khuc_go(k,(a,-S-.25,3.22),(a,S+.25,3.22),.185,m,.26,i,15)
    for i,y in enumerate((-2.7,2.7)): khuc_go(k,(-S-.3,y,3.66),(F+.3,y,3.62),.15,m,.10,20+i,15)
    R0=3.12; RZ=7.0; sl=(RZ-R0)/S
    for a in g[1:-1]:   # chống nóc
        k.beam((a,0,3.5),(a,0,RZ-.2),.16,.16,m)
        for s_ in(-1,1): k.beam((a,s_*2.7,3.75),(a,s_*2.7,RZ-sl*2.7-.12),.13,.13,m); 
        k.beam((a,-2.7,4.7),(a,2.7,4.7),.11,.15,m)
    k.cyl((-S-.4,0,RZ-.12),(F+.3,0,RZ-.12),.12,.12,m,16); 
    for s_ in(-1,1):
        for y in(1.35,2.7,4.1,5.5): k.cyl((-S-.4,s_*y,RZ-sl*y-.13),(F+.3,s_*y,RZ-sl*y-.13),.075,.075,m,10)
        for i,a in enumerate(np.arange(-S,F+.01,.62)): k.tube([(a,s_*(S+.1),R0),(a+.02,s_*S*.5,R0+(RZ-R0)*.5+.02),(a,0,RZ)],[.05,.045,.04],m,8,R.uniform(.8,1.2))
        for j in range(17): y=.2+j*.41; k.cyl((-S-.3,s_*y,RZ-sl*y+.055),(F+.2,s_*y,RZ-sl*y+.055),.016,.016,G['tre'],6,R.uniform(.35,.6))
        k.quad((-S-.4,s_*(S+.2),R0-.02),(F+S+.7,0,0),(0,-s_*(S+.2),RZ-R0+.10),G['mai_rom'],nu=24,nv=12)
    k.done()
    # ---- tường
    k=Khoi('tuong')
    for x,xx in((-S,1),(F,-1)):   # hai đầu hồi
        V=[(x,-S,3.1),(x,S,3.1),(x,0,RZ)]; n=16; 
        for i in range(n): y0,y1=-S+2*S*i/n,-S+2*S*(i+1)/n; h=lambda y:RZ-sl*abs(y); mm=[(x,y0,3.1),(x,y1,3.1),(x,y1,max(3.1,h(y1))),(x,y0,max(3.1,h(y0)))]; k.add(mm,[[0,1,2,3] if xx>0 else [3,2,1,0]],np.array([(p[1]/2,p[2]/2) for p in mm]),G['dat_vach'],.9)
        for y in(-3.4,0,3.4): k.beam((x+xx*.05,y,3.1),(x+xx*.05,y,RZ-sl*abs(y)),.13,.11,m)
        k.beam((x+xx*.05,-3.4,4.7),(x+xx*.05,3.4,4.7),.10,.13,m)
    def tren(o,u,w): k.quad(np.array(o)+Z*2.18,np.array(u)*w,Z*.72,G['dat_vach'])
    def vach_go(o,u,w):
        o=np.array(o,float);u=np.array(u,float);n=np.cross(u,Z); c=max(4,round(w/.21))
        for j in range(c): p=o+u*w*(j+.5)/c; k.beam(p,p+Z*.98,w/c-.003,.02,m,up=n,ch=.003,tone=R.normal(1.05,.12))
        k.beam(o+Z*1.0+n*.012,o+u*w+Z*1.0+n*.012,.055,.05,m); k.quad(o+Z*1.0,u*w,Z*1.06,G['dat_vach'])
    bw=g[1]-g[0]
    for i in range(5):
        a=g[i]+.11; w=bw-.22; 
        for s_ in(-1,1): tren((a if s_>0 else a+w,s_*S,0),(s_,0,0),w)
        tren((-S,a,0),(0,1,0),w); tren((F,a+w,0),(0,-1,0),w)
        # +y: cửa ra hiên; gian 1, 2 mở, cánh dồn sang bên
        op=1 if i in(1,2,3) else None
        if op is None: [shoji(k,(a+j*w/2-(.012 if j else 0),S-(.02 if j else -.02),.02),(1,0,0),2.04,G,4,6,w=w/2+.014) for j in(0,1)]
        else:
            if i!=2: pw=.62; x0=a if i==1 else a+w-pw; shoji(k,(x0,S+.02,.02),(1,0,0),2.04,G,2,6,w=pw)
        k.beam((a,S,.0),(a+w,S,.0),.13,.035,m)
        # -x: cửa giấy, gian giữa cửa sổ chấn song
        if i in(0,4): vach_go((-S,a,0),(0,1,0),w)
        elif i==2:
            o=np.array([-S,a,0.]); c=11
            for j in range(c): p=o+np.array([0,w*(j+.5)/c,0]); k.beam(p,p+Z*.92,w/c-.003,.02,m,up=(1,0,0),ch=.003,tone=R.normal(1.05,.12))
            k.beam(o+Z*.95,o+[0,w,.95],.14,.07,m); chanso(k,o+Z*.98,(0,1,0),w,1.1,m,.10,.045); k.quad(o+[-.05,0,.98],(0,w,0),Z*1.1,G['giay'])
        else: [shoji(k,(-S+(.02 if j else -.02),a+j*w/2-(.012 if j else 0),.02),(0,1,0),2.04,G,4,6,w=w/2+.014) for j in(0,1)]
        # -y: vách đất chân gỗ, một lối rèm
        vach_go((a+w,-S,0),(-1,0,0),w) if i!=1 else None
    k.done()
    # rèm lối vào phía -y
    k=Khoi('rem'); a=g[1]+.11; w=bw-.22; k.cyl((a,-S+.07,2.0),(a+w,-S+.07,2.0),.016,.016,G['tre'],10); c=4; ww=(w-.08)/c
    for j in range(c): X=np.linspace(0,1,14); Zz=np.linspace(0,1,14); P=np.array([[(a+.04+j*ww+x*(ww-.014),-S+.075+.028*z*math.sin(x*9+j*2)+.012*math.sin(x*21+j)*z,2.0-z*1.15) for z in Zz] for x in X]); k.grid(P[::-1],G['cham'],np.array([[(x*ww/.1,z*11.5) for z in Zz] for x in X])[::-1],1.)
    k.quad((a,-S-.9,0),(w,0,0),(0,0,2.1),G['den']); k.done()
    # ---- gian chiếu phía chính điện
    k=Khoi('chinh_dien'); zc=.36; chieu(k,S+.12,F-.09,-S+.11,S-.11,zc,G,'x'); k.beam((S+.06,-S,zc/2-.01),(S+.06,S,zc/2-.01),.12,zc,m,ch=.012,tone=1.25); k.quad((F,S,zc),(0,-2*S,0),Z*1.8,G['dat_vach']); 
    for y in(-S+.02,S-.02): sg=np.sign(y); k.quad((S,y,zc) if sg<0 else (F,y,zc),(D*(1 if sg<0 else -1),0,0),Z*2.7,G['dat_vach']); k.beam((S,y-sg*.05,2.12),(F,y-sg*.05,2.12),.1,.12,m)
    k.beam((F-.07,-S,2.12),(F-.07,S,2.12),.06,.13,m); x=F-.10
    kamidana(k,(x+.02,0,2.36),(-1,0,0),G,1.5); tranh(k,(x,.30,zc+.30),(0,-1,0),.60,1.42,G,G['chu']); the_ten(k,(x,5.35,zc+.62),(0,-1,0),1.7,3,G,h=.26); gia_shinai(k,(x,-2.4,zc),(0,-1,0),G,7,1.4)
    hibachi(k,(S+1.05,2.55,zc),G); nem_(k,(S+1.05,3.35,zc),G); nem_(k,(S+1.75,2.35,zc),G); nem_(k,(S+.95,1.72,zc),G)
    den_giay(k,(S+2.2,1.75,zc),G,.27,.66); den_giay(k,(S+2.2,-1.75,zc),G,.27,.66); trong(k,(S+1.55,-5.4,zc+.72),(-.92,.38,0),G,.36,.62); k.done()
    for y in(-3.9,):bogu((S+1.9,y-.6,zc),-math.pi/2)
    bogu((S+2.25,4.35+.9,zc),-math.pi/2) if 0 else None
    k=Khoi('den_treo')
    for x,y in((g[1],-S+.22),(g[4],-S+.22),(g[1],S-.22),(g[4],S-.22),(-S+.22,g[1]),(-S+.22,g[4])):
        n=np.array([-np.sign(x) if abs(x)>S-.5 else 0,-np.sign(y) if abs(y)>S-.5 else 0]); b=np.array([x,y,2.86]); b[:2]-=n*.20; k.beam(b,b+[*(n*.26),0],.04,.05,m); chochin(k,(x,y,2.86),G)
    k.done()
    k=Khoi('vo_ngoai'); o=mat('toi_kin',color=(.02,.015,.01),rough=1.)   # vỏ kín bên ngoài, chặn khe sáng
    k.quad((F+.13,-S-.4,-.7),(0,2*S+.8,0),Z*8,o); k.quad((-S-.16,-S-.4,2.95),(0,2*S+.8,0),Z*4.6,o); k.quad((-S-.16,-S-.14,-.7),(F+S+.4,0,0),Z*3.95,o); k.quad((S,S+.12,-.7),(D+.2,0,0),Z*3.8,o); k.quad((-S-.1,S+.10,2.16),(F+S+.2,0,0),Z*.95,o); k.quad((-S-.1,S+.10,-.7),(F+S+.2,0,0),Z*.66,o)
    for b0,b1 in((-S,g[1]),(g[4],S)): k.quad((-S-.16,b0,-.7),(0,b1-b0,0),Z*3.8,o)
    k.quad((-S-.16,-S,-.7),(0,2*S,0),Z*.7,o); k.done()
    # ---- hiên và sân tuyết
    k=Khoi('hien'); xg=G['xam']; k.san(-S-1.2,F+.2,S+.11,E,-.045,.19,xg,along='x',seg=1.5); k.beam((-S-1.2,E+.03,-.10),(F+.2,E+.03,-.10),.07,.16,xg)
    for a in[*g,F]: k.beam((a,E-.1,Z0),(a,E-.1,2.55),.15,.15,m); k.beam((a,S,2.72),(a,E+.1,2.5),.09,.12,m)
    k.beam((-S-1.3,E-.1,2.52),(F+.3,E-.1,2.52),.16,.17,m)
    for a in np.arange(-S-1.1,F+.3,.46): k.beam((a,S+.08,2.98),(a,E+1.0,2.45),.06,.075,m,caps=False)
    k.quad((-S-1.4,E+1.05,2.50),(F+S+1.9,0,0),(0,-(E+1.05-S),.56),G['mai_rom'],nu=20,nv=3); k.beam((-S-1.4,E+1.05,2.46),(F+.5,E+1.05,2.46),.05,.16,G['mai_rom'])
    mu_tuyet(k,(-S-1.4,E+.72,2.58),(F+.5,E+.72,2.58),.95,.24,G['tuyet'],3,.3); mu_tuyet(k,(-S-1.2,E-.02,-.05),(F+.2,E-.02,-.05),.30,.045,G['tuyet'],8,.25)
    bang=mat('bang_treo',color=(.55,.70,.85),rough=.08,trans=.3)
    for x in np.arange(-S-1.2,F+.4,.17):
        if rr.random()<.75: l=rr.uniform(.05,.34)*(.5+.5*math.sin(x*1.7)**2); k.cyl((x,E+1.07,2.42),(x+rr.normal(0,.006),E+1.07,2.42-l),.013,.0015,bang,6)
    k.box((-1.4,E+.55,Z0+.18),(1.5,.62,.34),G['da'],ch=.05); mu_tuyet(k,(-2.12,E+.55,Z0+.33),(-.68,E+.55,Z0+.33),.60,.07,G['tuyet'],5,.12); k.done()
    dat_nen(G,cao,G['tuyet'],S=34,name='dat_tuyet')
    k=Khoi('hang_rao'); y=14.2
    for x in np.arange(-18,20,.62): h=float(cao(np.array(x),np.array(y))); k.beam((x,y,h-.1),(x,y,h+1.25+rr.normal(0,.03)),.10,.10,xg)
    for zz in(.45,1.05): k.beam((-18,y-.06,Z0+zz+.03),(20,y-.06,Z0+zz+.03),.05,.09,xg)
    for x in np.arange(-18,20,.31): k.beam((x,y+.05,Z0),(x,y+.05,Z0+1.18+rr.normal(0,.04)),.045,.03,xg,caps=False)
    mu_tuyet(k,(-18,y,Z0+1.26),(20,y,Z0+1.26),.20,.15,G['tuyet'],7,.2)
    dd=[(-3.7,10.9,.9),(3.6,11.6,1.)]
    for i,s in enumerate(((1.7,1.1,.8),(1.0,.8,.6),(2.1,1.4,1.))): x,y=((1.5,11.9),(-.2,12.4),(5.6,12.6))[i]; h=float(cao(np.array(x),np.array(y))); dong_tuyet(k,(x,y,h-.05),s[0]*.62,s[2]*.85,G['tuyet'],18,i)
    k.done()
    d=den_da('den_da',G,1.9); x,y,q=dd[0]; h=float(cao(np.array(x),np.array(y))); d.location=(x,y,h-.05); G['P']=[(x,y,h+1.38)]; k=Khoi('mu_den'); dong_tuyet(k,(x,y,h+1.60),.46,.30,G['tuyet'],20,2); k.done()
    T=[thong_tuyet('thong%d'%i,G,[6.5,8.5,5.][i],i,R0=[1.9,2.4,1.5][i],nc=[54,64,44][i]) for i in range(3)]
    for o in T: o.location=(0,0,-200)
    ps=[(-6.4,12.3,2,.8),(4.6,17.5,0,1.),(-1.6,16.6,1,1.),(-9.5,17.5,0,1.1),(9.5,16.8,1,1.),(1.4,20.5,1,1.2),(-5.4,20.5,0,1.25)]+[(rr.uniform(-26,28),rr.uniform(22,32),rr.integers(3),rr.uniform(1.1,1.8)) for _ in range(26)]
    for x,y,i,s in ps: inst(T[i],(x,y,float(cao(np.array(x),np.array(y)))-.05),rr.uniform(0,6.28),s)
    return G
def nem_(k,c,G,s=.55):
    m=mat('nem','vai',color=(.05,.07,.16)); n=9; t=np.linspace(-1,1,n); X,Y=np.meshgrid(t,t,indexing='ij'); h=.075*np.sqrt(np.clip((1-X**4)*(1-Y**4),0,1))+.006; k.at(c); k.grid(np.stack([X*s/2,Y*s/2,h],-1),m,np.stack([X*2.7,Y*2.7],-1),1.); k.end()
def sang():
    nen((.20,.34,.74),1.25); D=2.75; F=S+D
    den('SUN',(-5,16,7.2),(0,0,0),3.2,(.50,.68,1.),ang=.05)
    den('AREA',(-S-1.6,0,1.6),(0,0,1.0),170,(.40,.58,1.),13,2.4); den('AREA',(0,E+2.6,2.2),(0,3,.4),260,(.42,.60,1.),13,2.); [den('AREA',(x,0,3.3),(x*1.02,.01,7),46,(1.,.60,.30),5,9) for x in(-3.4,3.4)]; den('SPOT',(S+.5,4.9,2.9),(F-.3,3.9,1.1),70,(1.,.66,.36),.2,spot=1.4); den('SPOT',(S+.5,-3.6,2.9),(F-.3,-4.2,1.0),80,(1.,.66,.36),.2,spot=1.5)
    w=(1.,.62,.30)
    for x,y in((-4.11,-S+.22),(4.11,-S+.22),(-4.11,S-.22),(4.11,S-.22),(-S+.22,-4.11),(-S+.22,4.11)): den('POINT',(x,y,2.55),e=62,col=w,size=.13)
    for y in(-1.75,1.75): den('POINT',(S+2.2,y,.72),e=60,col=w,size=.09)
    den('POINT',(S+1.05,2.55,.80),e=7,col=(1.,.32,.08),size=.08); den('POINT',(-3.7,10.9,Z0+1.42),e=16,col=(1,.58,.26),size=.07)
    den('SPOT',(S+.5,0,2.95),(F,0,1.9),170,w,.2,spot=1.7); den('AREA',(0,-.4,3.05),(0,0,0),150,(1.,.76,.50),6,6)
def chi_anh():
    q=np.random.default_rng(3); k=Khoi('nguoi_tuyet'); m=mat('bong_tuyet',color=(.9,.95,1.),rough=1.)
    for _ in range(1500): p=np.array([q.uniform(-14,14),q.uniform(E+.9,24),q.uniform(-.4,6)]); r=q.uniform(.008,.017); a=nz(q.normal(size=3))*r; b=nz(np.cross(a,q.normal(size=3)))*r; k.add([p-a,p+b,p+a,p-b],[[0,1,2,3]],np.zeros((4,2)),m,1.)
    k.done()['nguoi']=1
