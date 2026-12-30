# Sân 4: Nhà thể chất trường học, buổi trưa
from ngoaitroi import *
TT=dict(ten='Nhà thể chất trường học',phoi=.15,phoi_web=1.05,nen=[.66,.80,.95],suong=None,ban_kinh_bong=14,la_sang=[.9,1.,.95])
MAY=[((-10.6,-7.2,1.75),(4.5,2.6,1.9),60),((3.6,-7.6,1.7),(-6.4,5.,2.3),62),((-3.8,-1.9,1.6),(12,.6,2.5),56)]
W,D=12.,9.
def ong(k,P,r,mt,n=8): k.tube(P,r,mt,n,1.)
def man(k,o,u,w,h,mt,nep=.24,sau=.09,seed=0,tone=1.):
    """màn vải rủ có nếp"""
    q=np.random.default_rng(seed); o=np.asarray(o,float);u=nz(u);n=np.cross(u,(0,0,1)); m=max(12,int(w/nep*8)); X=np.linspace(0,w,m+1); f=q.uniform(0,6); V=np.linspace(0,1,7)
    y=np.array([[ (sau*(.55+.45*v))*math.sin(x/nep*2*np.pi+.7*math.sin(x*1.3+f)+.25*v) for v in V] for x in X]); P=np.array([[o+u*x+n*y[i,j]+np.array([0,0,h*(1-v)]) for j,v in enumerate(V)] for i,x in enumerate(X)])
    k.grid(P[::-1],mt,np.array([[(x*8,v*h*8) for v in V] for x in X])[::-1],tone*(.72+.40*(y[::-1]/sau+1)/2))
def ke_vach(k,P,w,mt,z,kin=False):
    """vạch màu theo đường gấp khúc P (x,y)"""
    P=np.asarray(P,float); 
    if kin: P=np.vstack([P,P[:1]])
    t=np.gradient(P,axis=0); 
    if len(P)==2: t=np.repeat([P[1]-P[0]],2,0)
    t/=np.linalg.norm(t,axis=1,keepdims=True); 
    if kin: t[0]=t[-1]=nz(P[1]-P[-2])
    n=np.stack([-t[:,1],t[:,0]],1)*w/2; V=[]
    for p,q in zip(P,n): V+=[(*(p-q),z),(*(p+q),z)]
    k.add(V,[[2*i,2*i+2,2*i+3,2*i+1] for i in range(len(P)-1)],np.zeros((len(V),2)),mt,1.)
def chu_nhat(k,x0,x1,y0,y1,w,mt,z):
    for a,b in(((x0-w/2,y0),(x1+w/2,y0)),((x0-w/2,y1),(x1+w/2,y1)),((x0,y0),(x0,y1)),((x1,y0),(x1,y1))): ke_vach(k,[np.array(a)+(np.array(b)-a)*t for t in np.linspace(0,1,9)],w,mt,z)
def ro_bong(k,c,n,mt,tr,cam,L=1.5):
    """rổ bóng: bảng, vành, lưới, khung đỡ gắn tường; c là tâm vành, n hướng ra sân"""
    c=np.asarray(c,float);n=nz(n);u=np.cross((0,0,1),n);Z=np.array([0,0,1.]); b=c-n*.38+Z*.42
    k.box(b,np.abs(u)*1.8+np.abs(n)*.03+Z*1.05,tr,ch=.01)
    for z0,h,w in((-.02,1.0,1.74),(-.27,.45,.59)):   # viền và ô ngắm
        for s in(-1,1): k.box(b+n*.019+u*s*w/2+Z*(z0+(h/2 if w<1 else 0)*0+(0 if w>1 else .0)),np.abs(u)*.05+np.abs(n)*.004+Z*h,mt,ch=.0005); k.box(b+n*.019+Z*(z0+s*h/2),np.abs(u)*w+np.abs(n)*.004+Z*.05,mt,ch=.0005)
    a=np.linspace(0,2*np.pi,29); k.tube([c+(u*math.cos(t)+n*math.sin(t))*.225 for t in a],.010,cam,8,1.,False,False); k.box(c-n*.30,np.abs(u)*.16+np.abs(n)*.16+Z*.05,cam)
    for i in range(12):
        t=i*2*np.pi/12
        for s in(-1,1): k.tube([c+(u*math.cos(t+s*v*.55)+n*math.sin(t+s*v*.55))*(.225-.10*v**.7)-Z*.42*v for v in np.linspace(0,1,5)],.0028,tr,4,1.,False,False)
    g=mt
    for s in(-1,1):
        for z in(-.1,.75): k.beam(b+u*s*.55+Z*(z-.32),b+u*s*.75-n*L+Z*(z-.1),.05,.05,g)
        k.beam(b+u*s*.55-n*.04-Z*.5,b+u*s*.55-n*.04+Z*.5,.05,.05,g)
        k.beam(b+u*s*.55-n*.05-Z*.4,b+u*s*.75-n*L+Z*.65,.035,.035,g)
def thang_go(k,o,u,w,h,mt,trang):
    """thang gỗ áp tường (rokuboku)"""
    o=np.asarray(o,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]); c=round(w/.9)
    for i in range(c+1): k.beam(o+u*w*i/c+n*.09,o+u*w*i/c+n*.09+Z*h,.045,.14,mt,up=n,ch=.006)
    for j in range(int(h/.17)): z=.16+j*.17; k.cyl(o+n*.13+Z*z,o+u*w+n*.13+Z*z,.019,.019,trang,10,1.1)
def ghe_gap(k,c,rz,G,mt,xanh):
    k.at(c,rz)
    for s in(-1,1):
        ong(k,[(s*.21,-.21,.01),(s*.21,.06,.42),(s*.205,.20,.80)],.011,mt); ong(k,[(s*.195,.25,.01),(s*.195,-.02,.42),(s*.195,-.16,.43)],.011,mt)
    ong(k,[(-.205,.20,.80),(.205,.20,.80)],.011,mt); ong(k,[(-.21,-.20,.02),(.21,-.20,.02)],.009,mt); ong(k,[(-.195,.24,.02),(.195,.24,.02)],.009,mt)
    k.box((0,0,.435),(.39,.37,.035),xanh,ch=.012); k.box((0,.185,.72),(.40,.025,.17),xanh,ch=.01); k.end()
def ban_gap(k,c,rz,G,mt,L=1.8,khan=None):
    k.at(c,rz); k.box((0,0,.70),(L,.45,.03),G['go_ban'],ch=.006)
    for x in(-L*.42,L*.42):
        for y in(-.18,.18): ong(k,[(x,y,.01),(x,y,.69)],.012,mt)
        ong(k,[(x,-.18,.12),(x,.18,.12)],.010,mt)
    if khan is not None:
        k.box((0,0,.722),(L+.02,.47,.012),khan,ch=.003); X=np.linspace(-L/2-.01,L/2+.01,40); P=np.array([[(x,-.238-.012*v*(1+math.sin(x*14)),.72-.50*v) for v in(0,.5,1)] for x in X]); k.grid(P[::-1],khan,np.array([[(x*8,v*4) for v in(0,.5,1)] for x in X])[::-1],1.)
    k.end()
def huy_hieu(k,c,u,r,vang,kem):
    def them(V,F,mt):   # quay mặt ra phía trước, để nướng sáng đúng bên
        V=np.array(V); F=[f if np.cross(V[f[1]]-V[f[0]],V[f[2]]-V[f[1]])@np.cross(nz(u),(0,0,1))>0 else f[::-1] for f in F]; k.add(V,F,np.zeros((len(V),2)),mt,1.)
    """huy hiệu trường tự vẽ: năm cánh hoa quanh hai thanh shinai chéo"""
    c=np.asarray(c,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]); pt=lambda x,y,d:c+u*x*r+Z*y*r+n*d
    a=np.linspace(0,2*np.pi,49); them([pt(math.cos(t)*q,math.sin(t)*q,.004) for q in(.92,1.) for t in a],[[i,i+1,50+i,49+i] for i in range(48)],vang)
    for i in range(5):
        t=np.pi/2+i*2*np.pi/5; V=[]
        for x,y in((0,.10),(.20,.34),(.24,.58),(.10,.78),(0,.70),(-.10,.78),(-.24,.58),(-.20,.34)): V.append(pt(y*math.cos(t)-x*math.sin(t),y*math.sin(t)+x*math.cos(t),.004))
        V=[pt(0,0,.004)]*0+V; m_=np.mean(V,0); them([m_]+V,[[0,j+1,(j+1)%8+1] for j in range(8)],vang)
    for s in(-1,1): k.beam(pt(-.62*s,-.62,.012),pt(.62*s,.62,.012),r*.05,.006,kem,up=n,ch=.001)
def build():
    reset(); G=vln(); rr=np.random.default_rng(44); Z=np.array([0,0,1.]); G['muc']=mat('muc','muc',alpha=True,rough=.7,vc=False)
    san=mat('go_san_truong','go_moc',color=(.98,.87,.72),rough=.24,coat=.35); G['go_ban']=mat('go_ban','go_moc',color=(1.05,.98,.9),rough=.4); op=mat('go_op','go_moc',color=(.98,.86,.70),rough=.42); tr=mat('son_trang','vua_min',color=(1.,1.,1.)); trang=mat('trang_bong',color=(.80,.80,.78),rough=.35); thep=mat('thep_son',color=(.60,.66,.66),rough=.45,metal=.2); xam=mat('nhom',color=(.42,.43,.44),rough=.35,metal=1); luc=mat('son_luc',color=(.16,.30,.25),rough=.5); cam=mat('son_cam',color=(.80,.17,.02),rough=.4); den=G['den']
    do=mat('nhung_do','vai',color=(.24,.012,.018),rough=.95); lam=mat('vai_lam','vai',color=(.03,.07,.17),rough=.95); vang=mat('vai_vang','vai',color=(.80,.50,.10)); nem=mat('dem_xanh',color=(.04,.16,.20),rough=.6); xghe=mat('ghe_xanh',color=(.03,.10,.17),rough=.55)
    # ---- sàn và vạch các môn
    k=Khoi('san_dau'); k.san(-W,W,-D,D,0,.12,san,tv=.055,L=(1.6,2.6),along='x',seg=1.6,wear=lambda x,y:1.03); z=.0016
    vl_=[mat('ke_mau_'+n,color=c,rough=.4) for n,c in(('lam',(.05,.17,.36)),('luc',(.10,.32,.17)),('vang',(.66,.44,.09)))]
    chu_nhat(k,-11.2,11.2,-7.4,7.4,.05,vl_[0],z); ke_vach(k,[(0,y) for y in np.linspace(-7.4,-1.86,8)],.05,vl_[0],z); ke_vach(k,[(0,y) for y in np.linspace(1.86,7.4,8)],.05,vl_[0],z); a=np.linspace(0,2*np.pi,57)[:-1]; ke_vach(k,np.stack([1.8*np.cos(a),1.8*np.sin(a)],1),.05,vl_[0],z,True)
    for s in(-1,1):
        x0=s*11.2; xf=s*5.8; [ke_vach(k,[(x0+(xf-x0)*t,y) for t in np.linspace(0,1,9)],.05,vl_[0],z) for y in(-1.8,1.8)]; ke_vach(k,[(xf,y) for y in np.linspace(-1.8,1.8,7)],.05,vl_[0],z); a=np.linspace(-np.pi/2,np.pi/2,33); ke_vach(k,np.stack([xf-s*1.8*np.cos(a),1.8*np.sin(a)],1),.05,vl_[0],z)
    chu_nhat(k,-8.9,8.9,-4.45,4.45,.05,vl_[1],z+.0016); [ke_vach(k,[(x,y) for y in np.linspace(-4.4,4.4,13)],.05,vl_[1],z+.0016) for x in(-3,3)]
    for s in(-1,1): chu_nhat(k,-6.7,6.7,s*5.6-1.6,s*5.6+1.6,.04,vl_[2],z+.0032) if s<0 else None
    k.vach(z+.0032); k.done()
    # ---- vỏ nhà
    k=Khoi('vo_nha'); 
    for s in(-1,1):
        y=s*D; u=np.array([s,0,0.]); o=np.array([-s*W,y,0.]); n=np.cross(u,Z); c=int(2*W/.24)
        for j in range(c): p=o+u*2*W*(j+.5)/c; k.beam(p,p+Z*2.5,2*W/c-.004,.03,op,up=n,ch=.004,tone=R.normal(1.,.06))
        k.quad(o-n*.03,u*2*W,Z*2.6,den); k.quad(o+Z*7.2-n*.12,u*2*W,Z*.95,tr); k.quad(o+Z*2.45,u*2*W,Z*.75,tr); k.quad(o+Z*6.55,u*2*W,Z*1.1,tr); k.box((0,y-s*.03,.06),(2*W,.03,.12),den)
        for i in range(7):   # trụ và cửa kính cao
            x=-W+i*4.; k.box((x,y-s*.12,3.7),(.42,.42,7.4),tr,ch=.02,axis=2) if 0<i<6 else None
        for i in range(6):
            x0=-W+i*4.+.21; w=3.58; q=np.array([x0,y+s*.02,3.15])
            for j in range(5): k.beam(q+[w*j/4,0,0],q+[w*j/4,0,3.42],.05,.07,xam)
            for zz in(0,1.15,2.3,3.42): k.beam(q+[0,0,zz],q+[w,0,zz],.07,.05,xam)
            for e in(0,1): man(k,q+[ (e*(w-.36)) if s>0 else (e*(w-.36)+.36),-s*.20,.02],(1 if s>0 else -1,0,0),.36,3.38,lam,.09,.045,i*2+e)
            k.beam(q+[0,-s*.2,3.45],q+[w,-s*.2,3.45],.03,.03,xam)
        # hành lang trên cao
        k.box((0,y-s*.62,2.86),(2*W,1.10,.12),tr,ch=.01); k.beam((-W,y-s*1.15,2.84),(W,y-s*1.15,2.84),.06,.22,op)
        for x in np.arange(-W+.1,W,1.0): k.cyl((x,y-s*1.13,2.9),(x,y-s*1.13,3.92),.018,.018,luc,8)
        for zz,r in((3.92,.026),(3.6,.012),(3.35,.012),(3.1,.012)): k.cyl((-W,y-s*1.13,zz),(W,y-s*1.13,zz),r,r,luc,8,1.,True,True,16)
        for i in range(1,6): x=-W+i*4.; k.beam((x,y-s*.1,2.1),(x,y-s*1.05,2.78),.09,.12,tr)
    # đầu hồi -x: cửa lớn, thang gỗ
    x=-W; c=int(2*D/.24)
    for j in range(c):
        yy=-D+2*D*(j+.5)/c
        if abs(yy)<1.75: continue
        k.beam((x,yy,0),(x,yy,2.5),2*D/c-.004,.03,op,up=(1,0,0),ch=.004,tone=R.normal(1.,.06))
    k.quad((x,-D,2.45),(0,2*D,0),Z*7.,tr); k.beam((x+.03,-D,2.5),(x+.03,D,2.5),.05,.08,op)
    for y0 in(-1.75,.0): 
        k.box((x+.03,y0+.875,1.2),(.05,1.72,2.36),mat('cua_thep',color=(.34,.45,.42),rough=.45),ch=.01,axis=2); k.quad((x+.062,y0+.45,1.35),(0,.85,0),Z*.75,mat('kinh_mo',color=(.75,.85,.88),rough=.15,emit=.6)); k.box((x+.09,y0+(1.55 if y0<0 else .2),1.05),(.05,.04,.30),xam)
    k.beam((x+.05,-1.8,2.42),(x+.05,1.8,2.42),.09,.10,luc)
    # đầu hồi +x: sân khấu
    x=W; hs=1.0; w2,h2=5.2,5.4
    for s in(-1,1): k.quad((x,s*D if s>0 else -w2,0),(0,-(D-w2) if 1 else 0,0),Z*9.75,tr); [k.beam((x,s*(w2+(D-w2)*(j+.5)/16),0),(x,s*(w2+(D-w2)*(j+.5)/16),2.5),(D-w2)/16-.004,.03,op,up=(1,0,0),ch=.004,tone=R.normal(1.,.06)) for j in range(16)]
    k.quad((x,w2,h2),(0,-2*w2,0),Z*4.35,tr)
    for s in(-1,1): k.box((x-.02,s*(w2+.09),(h2)/2),(.16,.18,h2),op,axis=2)
    k.beam((x-.02,-w2-.18,h2+.09),(x-.02,w2+.18,h2+.09),.16,.18,op); k.san(x-.05,x+5,-w2,w2,hs,.12,san,along='x',tv=.05); 
    for j in range(40): yy=-w2+2*w2*(j+.5)/40; k.beam((x-.02,yy,0),(x-.02,yy,hs-.02),2*w2/40-.004,.03,op,up=(1,0,0),ch=.004)
    k.beam((x-.04,-w2,hs-.02),(x-.04,w2,hs-.02),.10,.05,op); k.quad((x+4.9,w2,hs),(0,-2*w2,0),Z*7,tr); [k.quad((x,s*w2,hs) if s<0 else (x+5,s*w2,hs),(5*(1 if s<0 else -1),0,0),Z*7,tr) for s in(-1,1)]
    k.quad((x,-w2,h2+1.8),(5,0,0),(0,2*w2,0),den)
    man(k,(x+4.6,w2,hs),(0,-1,0),2*w2,5.,lam,.30,.09,3)
    for s in(-1,1): man(k,(x+.35,w2 if s>0 else -w2+1.55,hs+.02),(0,-1,0),1.55,h2-hs,do,.17,.10,5+s)
    man(k,(x+.22,w2,h2-.85),(0,-1,0),2*w2,.95,do,.26,.07,9); k.box((x+.13,0,h2-.86),(.03,2*w2,.10),vang,axis=1)
    k.quad((x+4.45,1.5,hs+1.55),(0,-3.0,0),Z*2.0,mat('co_truong','vai',color=(.02,.10,.075),rough=.9)); huy_hieu(k,(x+4.44,0,hs+2.55),(0,-1,0),.72,vang,trang)
    k.box((x+2.2,1.9,hs+.55),(.5,.95,1.10),op,ch=.02,axis=2,tone=.8); k.box((x+2.2,1.9,hs+1.12),(.6,1.1,.04),op,tone=.7)
    for s in(-1,1):
        for i in range(4): k.box((x-1.0+.27*i,s*4.1,.125*(1+2*i)/1.),(.28,1.5,.25*(i+1) if 0 else .25),op,axis=1,ch=.01) if i else k.box((x-1.0,s*4.1,.125),(.28,1.5,.25),op,axis=1,ch=.01)
        k.box((x-.10,s*6.9,4.2),(.34,.55,.95),den,axis=2,ch=.02)
    a=np.linspace(0,2*np.pi,41); c=np.array([x-.05,0,6.75]); k.lathe([(0,0),(.36,0),(.38,.03),(.36,.06),(.34,.045),(0,.045)],(0,0,0),trang,36) if 0 else None
    k.add([c]+[c+[0,.38*math.cos(t),.38*math.sin(t)] for t in a],[[0,i+2,i+1] for i in range(40)],np.zeros((42,2)),trang,1.); k.tube([c+[-.01,.38*math.cos(t),.38*math.sin(t)] for t in a],.022,den,8,1.,False,False)
    for i in range(12): t=i*np.pi/6; k.beam(c+[-.006,.29*math.cos(t),.29*math.sin(t)],c+[-.006,.34*math.cos(t),.34*math.sin(t)],.014,.004,den,up=(1,0,0),ch=.0005)
    k.beam(c+[-.01,0,0],c+[-.01,.05,.19],.018,.004,den,up=(1,0,0),ch=.0005); k.beam(c+[-.012,0,0],c+[-.012,-.02,.29],.012,.004,den,up=(1,0,0),ch=.0005)
    k.done()
    # ---- mái: giàn thép cong
    k=Khoi('gian_mai'); ho=lambda y,z0=7.25,b=1.75:z0+b*(1-(y/D)**2); Y=np.linspace(-D-.35,D+.35,25)
    P=np.array([[(x,y,ho(y)+.62) for y in Y] for x in np.linspace(-W-.1,W+.1,25)]); k.grid(P[::-1],mat('mai_ton','vua_min',color=(.92,.95,.97)),np.array([[(x/2,y/2) for y in Y] for x in np.linspace(-W,W,25)])[::-1],1.)
    for x in np.linspace(-W+.1,W-.1,7):
        ong(k,[(x,y,ho(y)+.42) for y in Y],.055,thep); ong(k,[(x,y,ho(y)-.28) for y in Y],.055,thep); m=18
        for i in range(m): y0,y1=-D+2*D*i/m,-D+2*D*(i+1)/m; a,b=((y0,.42),(y1,-.28)) if i%2 else ((y0,-.28),(y1,.42)); k.cyl((x,a[0],ho(a[0])+a[1]),(x,b[0],ho(b[0])+b[1]),.028,.028,thep,7,1.)
    for y in np.linspace(-D+.8,D-.8,11): k.beam((-W,y,ho(y)+.52),(W,y,ho(y)+.52),.06,.10,thep)
    for x in(-9,-3,3,9):
        for y in(-4.5,0,4.5): z=ho(y)-1.05; k.cyl((x,y,z+.35),(x,y,ho(y)+.4),.012,.012,xam,6); k.lathe([(.05,.35),(.08,.30),(.10,.18),(.26,.02),(.27,0),(.25,0)],(x,y,z),xam,24); k.lathe([(.245,.01),(.12,-.03),(0,-.04)],(x,y,z),mat('den_tran',color=(1.,.97,.9),emit=7.),24)
    k.done()
    # ---- đồ đạc
    k=Khoi('do_dac'); ro_bong(k,(-W+1.75,0,3.05),(1,0,0),luc,trang,cam,1.35) 
    thang_go(k,(-W+.02,-8.3,0),(0,1,0),5.4,2.45,op,G['go_ban']); thang_go(k,(-W+.02,2.9,0),(0,1,0),5.4,2.45,op,G['go_ban'])
    y=D-.02   # phía +y dưới hành lang: giá shinai, giáp, bảng
    gia_shinai(k,(-6.9,y,0),(1,0,0),G,11,1.9); gia_shinai(k,(5.2,y,0),(1,0,0),G,9,1.6)
    for i in range(3): k.box((8.6,y-.55,.12+.20*i),(2.0,1.0,.19),nem if i%2==0 else mat('dem_kem',color=(.62,.58,.46),rough=.7),ch=.03)
    for i in range(5):    # bục nhảy
        z0=.18*i if i<4 else .72; a=.98-.09*i; b=.62-.075*i; k.box((-9.6,y-.75,z0+.09),(a,b,.172),op if i<4 else trang,ch=.012,tone=1.05-.04*i)
    for x in(-4.,-.6): ghe(k,(x,y-.65,0),0,G,2.4,.40)
    # bàn thư ký phía +x, ghế gấp
    ban_gap(k,(8.3,-1.0,0),-math.pi/2,G,xam,1.8,lam); ban_gap(k,(8.3,1.0,0),-math.pi/2,G,xam,1.8,lam)
    for yy in(-1.5,-.5,.5,1.5): ghe_gap(k,(8.95,yy,0),-math.pi/2,G,xam,xghe)
    for i in range(6): ghe_gap(k,(-3.1+i*.62,-D+1.7,0),math.pi,G,xam,xghe)
    # bảng điểm bánh xe
    k.at((7.6,5.6,0),-math.pi*.72); 
    for s in(-1,1): ong(k,[(s*.75,0,.06),(s*.75,0,1.85)],.02,xam); ong(k,[(s*.75,-.3,.06),(s*.75,.3,.06)],.02,xam)
    k.box((0,0,1.35),(1.5,.03,.95),mat('bang_den',color=(.015,.06,.045),rough=.7),ch=.005); k.box((0,-.018,1.35),(.03,.004,.9),trang); k.box((0,-.018,1.60),(1.4,.004,.02),trang); k.box((-.37,-.02,1.70),(.5,.006,.11),mat('vai_do','vai',color=(.42,.02,.018))); k.box((.37,-.02,1.70),(.5,.006,.11),trang); k.end()
    the_ten(k,(-W+.03,-2.75,2.62),(0,1,0),0.01,1,G) if 0 else None
    k.done()
    for i in range(6): bogu((-2.6+i*.95 if i<3 else -.3+i*.95,y-1.35,0),0)
    # xe bóng
    k=Khoi('xe_bong'); c=np.array([10.4,-6.9,0]); b=mat('bong_ro',color=(.55,.17,.04),rough=.6); b2=mat('bong_chuyen',color=(.82,.80,.70),rough=.55)
    for x in(-.5,.5):
        for y_ in(-.35,.35): ong(k,[c+[x,y_,.08],c+[x,y_,.95]],.014,xam)
    for zz in(.25,.6,.95):
        for s in(-1,1): ong(k,[c+[-.5,s*.35,zz],c+[.5,s*.35,zz]],.010,xam); ong(k,[c+[s*.5,-.35,zz],c+[s*.5,.35,zz]],.010,xam)
    for i in range(14): p=c+[(-.36+.24*(i%4)),(-.2 if i%8<4 else .12)+.05*(i%3),.38+.24*(i//4)]; k.lathe([(.12*math.sin(t),-.12*math.cos(t)) for t in np.linspace(0,np.pi,11)],p,b if i%3 else b2,18)
    k.done()
    # ---- cây ngoài cửa sổ
    T=cay_phong('cay_san_truong',G,71,G['phong_xanh'],11.5,3.4,1500); T.location=(0,0,-200)
    for x,y,s in((-10,15,.95),(-3,17,1.1),(5,15.5,1.),(11,17,1.1),(-7,-16,1.),(1,-17.5,1.1),(9,-15.5,1.)): inst(T,(x,y,-1.),x,s)
    return G
def sang():
    nen((.62,.78,1.),1.5); den('SUN',(-5.5,13,10.5),(0,0,0),11,(1,.95,.86),ang=.01)
    for s in(-1,1): den('AREA',(0,s*(D+1.5),5.2),(0,0,1.5),2300 if s>0 else 1700,(.86,.93,1.),22,3.6)
    den('AREA',(0,0,6.7),(0,0,0),620,(1,.97,.92),20,14); den('AREA',(W+2.2,0,5.2),(W+4.5,0,2.4),130,(1,.93,.82),1.,8)
    den('AREA',(0,0,.5),(0,0,8),260,(1.,.93,.82),18,12)
