# Sân 5: Nhà thi đấu ngày đại hội, đêm chung kết
from san4 import *; from san4 import chu_nhat,ke_vach,man,ong,ban_gap,ghe_gap,huy_hieu
TT=dict(ten='Đại hội',phoi=.35,phoi_web=1.3,nen=[.004,.005,.008],suong=None,ban_kinh_bong=33,bong_san=.26)
MAY=[((-8.6,-8.2,1.75),(4.6,3.2,2.6),62),((-13.8,-12.8,4.9),(3.2,2.4,.9),50),((-3.6,-2.0,1.6),(13,.8,4.0),62)]
X0,Y0=13.4,10.6; HS=1.35; DS,HR=.86,.42; NR=10; ZT=13.6
DIG={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd',':':'','M':''}
def so(k,c,u,h,t,mt):
    """số bảy vạch"""
    c=np.asarray(c,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]); w=h*.52; b=h*.10; x=0
    for ch in t:
        if ch==':': [k.box(c+u*(x+b)+Z*h*q,np.abs(u)*b+np.abs(n)*.02+Z*b,mt,ch=.001) for q in(.3,.7)]; x+=h*.32; continue
        P=dict(a=(w/2,h),g=(w/2,h/2),d=(w/2,0),f=(0,h*.75),b=(w,h*.75),e=(0,h*.25),c=(w,h*.25))
        for s in DIG[ch]: px,pz=P[s]; hor=s in'agd'; k.box(c+u*(x+px)+Z*pz,(np.abs(u)*(w-b*1.2)+Z*b if hor else np.abs(u)*b+Z*(h/2-b*1.2))+np.abs(n)*.02,mt,ch=.001,axis=int(np.argmax(np.abs(u))) if hor else 2)
        x+=w+h*.22
def khan_gia(name,seed,G,n=8,buoc=.55):
    """một dãy ghế có người ngồi; mặt nhìn về -y"""
    rr=np.random.default_rng(seed); k=Khoi(name); ao=mat('ao_khan_gia',color=(1.,1.,1.),rough=.9); toc=mat('toc',color=(.010,.009,.009),rough=.6); da=mat('da_nguoi',color=(.42,.26,.18),rough=.6); gh=mat('ghe_khan_dai',color=(.05,.07,.13),rough=.5)
    pal=[(.03,.04,.07),(.12,.12,.13),(.10,.02,.025),(.02,.05,.10),(.015,.015,.017),(.14,.12,.09),(.05,.08,.06),(.20,.20,.22),(.13,.10,.07)]
    for i in range(n):
        x=(i-(n-1)/2)*buoc; k.box((x,.08,.40),(.47,.42,.05),gh,ch=.01); k.box((x,.30,.62),(.47,.05,.42),gh,ch=.01)
        if rr.random()<.07: continue
        c=np.array(pal[rr.integers(len(pal))])*rr.uniform(.7,1.2); s=rr.uniform(.90,1.06); y=rr.normal(.10,.03); q=np.array([x+rr.normal(0,.02),y,.42]); dx=rr.normal(0,.03)
        m=10; a=np.arange(m+1)*2*np.pi/m; pr=[(.17,.0,.13),(.165,.18,.12),(.205,.40,.115),(.19,.50,.10),(.09,.575,.07),(.05,.61,.05)]; P=np.array([[(q[0]+r*s*math.cos(t)+dx*z,q[1]+e*s*math.sin(t)-.08*z*0,q[2]+z*s) for t in a] for r,z,e in pr]); k.grid(P[:, ::-1],ao,np.zeros((len(pr),m+1,2)),c)
        for e in(-1,1): k.tube([q+[e*.19*s,0,.44*s],q+[e*.235*s,-.06,.20*s],q+[e*.13*s,-.25,.10*s]],[.052,.045,.036],ao,6,c,True,True); k.tube([q+[e*.09,-.02,.05],q+[e*.10,-.42,.06],q+[e*.10,-.44,-.36]],[.075,.065,.045],ao,6,c*.55,True,True)
        h=q+[dx*.8,-.02,.735*s]; t=np.linspace(0,np.pi,7); k.lathe([(.092*math.sin(v),-.118*math.cos(v)) for v in t],h,da,10,rr.uniform(.75,1.15)); k.lathe([(.104*math.sin(v),-.128*math.cos(v)) for v in np.linspace(1.05,np.pi,6)],h+[0,.034,.010],toc,10,rr.uniform(.8,2.5))
    o=k.done(60); return o
def build():
    reset(); G=vln(); rr=np.random.default_rng(55); Z=np.array([0,0,1.]); G['muc']=mat('muc','muc',alpha=True,rough=.7,vc=False)
    san=mat('go_san_dai_hoi','go_san',color=(1.02,1.02,.96),rough=.24,coat=.3); bt=mat('btong','btong',color=(.55,.56,.60)); den=G['den']; toi=mat('toi_kin',color=(.010,.011,.015),rough=1.); thep=mat('thep_den',color=(.05,.052,.058),rough=.45,metal=.6); xam=mat('nhom',color=(.42,.43,.44),rough=.35,metal=1); G['go_ban']=mat('go_ban','go_moc',color=(1.05,.98,.9),rough=.4)
    cham=mat('vai_dai_hoi','vai',color=(.030,.055,.150),rough=.95); do=mat('vai_dai_hoi_do','vai',color=(.26,.014,.018),rough=.95); trang=mat('trang_bong',color=(.80,.80,.78),rough=.35); vang=mat('vai_vang','vai',color=(.80,.50,.10)); kim=mat('vang_la',color=(.70,.46,.14),rough=.34,metal=1.)
    led={n:mat('led_'+n,color=c,emit=e) for n,c,e in(('do',(1.,.06,.03),7.),('trang',(1.,1.,1.),4.),('vang',(1.,.55,.06),6.),('luc',(.05,1.,.35),3.))}; tran=mat('den_tran',color=(1.,.97,.9),emit=14.)
    k=Khoi('san_dau'); k.san(-X0,X0,-Y0,Y0,0,.12,san,tv=.06,L=(1.6,2.6),along='x',seg=2.4); k.vach(0)
    th=mat('bang_san',color=(.05,.13,.28),rough=.5)   # đường băng xanh quanh khu đấu
    chu_nhat(k,-7.9,7.9,-7.9,7.9,.10,th,.0016); k.done()
    # ---- khán đài
    k=Khoi('khan_dai')
    for r in range(NR):
        x,y,z=X0+r*DS,Y0+r*DS,HS+r*HR; zt=.14
        for s in(-1,1): k.quad((-x-DS,s*y,z),(2*x+2*DS,0,0),(0,s*DS,0),bt); k.quad((s*x,-y,z),(0,2*y,0),(s*DS,0,0),bt); hh=HR if r else HS; k.quad((-x,s*y,z-hh),(2*x,0,0),Z*hh,bt,tone=.8); k.quad((s*x,-y,z-hh),(0,2*y,0),Z*hh,bt,tone=.8)
    for s in(-1,1):   # lan can trước và băng vải
        k.beam((-X0,s*(Y0-.02),HS+.62),(X0,s*(Y0-.02),HS+.62),.05,.05,xam); k.beam((s*(X0-.02),-Y0,HS+.62),(s*(X0-.02),Y0,HS+.62),.05,.05,xam)
        for a in np.arange(-X0,X0+.1,1.49): k.beam((a,s*(Y0-.02),HS),(a,s*(Y0-.02),HS+.62),.03,.03,xam)
        for a in np.arange(-Y0,Y0+.1,1.514): k.beam((s*(X0-.02),a,HS),(s*(X0-.02),a,HS+.62),.03,.03,xam)
        man(k,(-s*X0 if 1 else 0,s*(Y0-.10),.12),(s,0,0),2*X0,1.30,cham,.62,.035,3+s); man(k,(s*(X0-.10),s*Y0,.12),(0,-s,0),2*Y0,1.30,cham,.62,.035,7+s)
        k.box((0,s*(Y0-.16),1.40),(2*X0,.03,.07),vang,ch=.002); k.box((s*(X0-.16),0,1.40),(.03,2*Y0,.07),vang,ch=.002)
    k.done(); T=[khan_gia('khan_gia%d'%i,i,G) for i in range(4)]
    for o in T: o.location=(0,0,-200)
    for r in range(NR):
        x,y,z=X0+(r+.42)*DS,Y0+(r+.42)*DS,HS+r*HR
        for s in(-1,1):
            for L,f in((x,lambda a:((a,s*y,z),0 if s>0 else math.pi)),(y-.9,lambda a:((s*x,a,z),-math.pi/2 if s>0 else math.pi/2))):
                n=max(1,int((2*L)/5.35)); 
                for i in range(n): p,rz=f((i-(n-1)/2)*5.35); inst(T[rr.integers(4)],p,rz)
    # bậc lên giữa các dãy, biển lối ra
    k=Khoi('nha'); XW,YW=X0+NR*DS+1.6,Y0+NR*DS+1.6; zt=HS+NR*HR
    for s in(-1,1): k.quad((-XW,s*YW,0),(2*XW,0,0),Z*ZT,toi); k.quad((s*XW,-YW,0),(0,2*YW,0),Z*ZT,toi); k.quad((-XW,s*(YW-1.6),zt-HR),(2*XW,0,0),(0,s*1.6,0),bt); k.quad((s*(XW-1.6),-YW,zt-HR),(0,2*YW,0),(s*1.6,0,0),bt)
    for a in(-9,0,9):
        for s in(-1,1): k.box((a,s*(YW-.1),zt+2.2),(1.0,.08,.32),led['luc'],ch=.01); k.box((a,s*(YW-.06),zt+.9),(1.7,.08,2.1),den,ch=.01,axis=2)
    # trần có ô mở cho chùm sáng rọi xuống sân; ô dời theo hướng đèn
    d=np.array(DEN)*ZT/DEN[2]; h=7.0; hx,hy=d[0],d[1]
    for a,b,c,e in((-XW-1,hx-h,-YW-1,YW+1),(hx+h,XW+1,-YW-1,YW+1),(hx-h,hx+h,-YW-1,hy-h),(hx-h,hx+h,hy+h,YW+1)): k.quad((a,c,ZT),(b-a,0,0),(0,e-c,0),toi)
    for x in np.arange(-20,21,5.):   # giàn mái
        tr_=abs(x-hx)<h+.3; cat=lambda y:tr_ and abs(y-hy)<h+.2
        for z in(ZT-.2,ZT-1.3): [k.beam((x,a_,z),(x,b_,z),.10,.12,thep,caps=False) for a_,b_ in (((-YW,hy-h-.2),(hy+h+.2,YW)) if tr_ else ((-YW,YW),))]
        m=26
        for i in range(m): y0,y1=-YW+2*YW*i/m,-YW+2*YW*(i+1)/m; a,b=((ZT-.2,ZT-1.3) if i%2 else (ZT-1.3,ZT-.2)); None if cat(y0) or cat(y1) else k.beam((x,y0,a),(x,y1,b),.05,.05,thep,caps=False)
    # giàn đèn vuông trên sân
    q=8.3; z=9.6
    for s in(-1,1):
        for ax in(0,1):
            f=(lambda a,b,c:(a,s*b,c)) if ax==0 else (lambda a,b,c:(s*b,a,c))
            for o1,o2 in((-.2,0),(.2,0),(-.2,.4),(.2,.4)): k.cyl(f(-q-.2,q+o1,z+o2),f(q+.2,q+o1,z+o2),.028,.028,xam,8)
            for i in range(22): a=-q+2*q*i/22; b=a+2*q/22; k.cyl(f(a,q-.2,z+(.4 if i%2 else 0)),f(b,q-.2,z+(0 if i%2 else .4)),.014,.014,xam,5); k.cyl(f(a,q+.2,z+(.4 if i%2 else 0)),f(b,q+.2,z+(0 if i%2 else .4)),.014,.014,xam,5)
            for i in range(7):
                a=-q+2*q*(i+.5)/7; p=np.array(f(a,q,z-.10)); t=nz(np.array([p[0]*.25,p[1]*.25,0])-p); k.cyl(p,p+t*.42,.13,.16,den,16,1.,True,False); k.cyl(p+t*.405,p+t*.41,.145,.145,tran,16,1.,False,True)
            k.cyl(f(-q,q,z+.4),f(-q,q,ZT),.012,.012,xam,5)
    k.done()
    # ---- phía chính diện: bệ, bình phong vàng, bàn trọng tài
    k=Khoi('chinh_dien'); x=X0-1.55; k.box((x+.55,0,.20),(1.9,7.4,.40),cham,axis=1,ch=.01); k.box((x+.55,0,.41),(1.94,7.44,.025),do,axis=1)
    for i in range(6):
        y0=-3.0+i*1.0; a,b=(x+1.20,y0),(x+1.32,y0+1.0); a,b=((x+1.20,y0),(x+1.36,y0+1.0)) if i%2 else ((x+1.36,y0),(x+1.20,y0+1.0)); u=np.array([b[0]-a[0],b[1]-a[1],0]); k.quad((*b,.44),-u,Z*1.75,kim,nu=3,nv=5,cf=lambda V:.92+.12*np.sin(V[:,1]*7+V[:,2]*5)); 
        for zz in(.45,2.19): k.beam((*a,zz),(*b,zz),.035,.04,den)
        k.beam((*a,.43),(*a,2.2),.04,.04,den)
    k.beam((*b,.43),(*b,2.2),.04,.04,den)
    for y in(-2.1,0,2.1): ban_gap(k,(x+.35,y,.42),-math.pi/2,G,xam,1.9,trang if 0 else mat('khan_trang','vai')); [ghe_gap(k,(x+.92,y+e,.42),-math.pi/2,G,xam,cham) for e in(-.45,.45)]
    for y in(-1.2,1.2): ban_gap(k,(8.7,y,0),-math.pi/2,G,xam,1.8,cham); [ghe_gap(k,(9.35,y+e,0),-math.pi/2,G,xam,cham) for e in(-.42,.42)]
    k.cyl((8.62,-.02,.74),(8.62,-.02,.86),.07,.07,den,16); so(k,(8.44,1.62,.80),(0,-1,0),.12,'3:00',led['do']); k.box((8.50,1.46,.86),(.08,.52,.24),den,axis=1,ch=.01)
    k.done()
    # ---- bảng điểm lớn
    k=Khoi('bang_diem'); x=X0+7.2; w=11.; zz=7.1; hh=3.1; k.box((x,0,zz+hh/2),(.35,w,hh),den,axis=1,ch=.03); f=x-.19
    for z_ in(zz+.08,zz+hh-.08): k.beam((f,-w/2+.08,z_),(f,w/2-.08,z_),.03,.03,xam)
    U=np.array([0,-1.,0])
    def chu_(tex,y,z,s,mt): p=np.array([f-.012,y,z]); k.add([p,p+U*s,p+U*s+Z*s,p+Z*s],[[0,1,2,3]],np.array([(0,0),(1,0),(1,1),(0,1)]),mt,1.)
    for yc,b,mt in((-3.55,do,mat('chu_do','chu_do',alpha=True,rough=.6,emit=.9,vc=False)),(3.55,trang,mat('chu_bach','chu_bach',alpha=True,rough=.6,vc=False))): k.box((f,yc,zz+2.15),(.02,2.6,1.35),b,axis=1,ch=.003); chu_('',yc+.58,zz+1.56,1.16,mt)
    so(k,(f-.02,1.42,zz+1.55),U,1.05,'2:41',led['vang'])
    for yc in(3.55,-3.55):
        for i in range(2): c=np.array([f-.015,yc+.55-1.1*i,zz+.80]); a=np.linspace(0,2*np.pi,25); on=(yc<0 and i==0); [k.tube([c+[0,.30*math.cos(t),.30*math.sin(t)] for t in a],.035,led['trang'],6,1.,False,False)]; k.add([c]+[c+[0,.24*math.cos(t),.24*math.sin(t)] for t in a],[[0,i_+2,i_+1] for i_ in range(24)],np.zeros((26,2)),led['do'],1.) if on else None
    for y in(-4.6,4.6): k.beam((x,y,zz+hh),(x,y,ZT),.08,.08,thep)
    k.done()
    # ---- cờ dọc treo cao
    k=Khoi('co_treo'); cham=mat('co_lam','vai',color=(.06,.12,.34),rough=.95); do=mat('co_do','vai',color=(.50,.03,.03),rough=.95); ct=mat('chu_kendo_trang','chu_kendo_trang',alpha=True,rough=.8,vc=False)
    def co(p,u,mt,w=1.5,h=4.2):
        p=np.asarray(p,float);u=nz(u);n=np.cross(u,Z); k.quad(p,u*w,Z*h,mt,nu=3,nv=6); k.cyl(p+Z*h-u*.08,p+Z*h+u*(w+.08),.03,.03,xam,8); q=p+u*w*.14+Z*h*.30+n*.012; k.add([q,q+u*w*.72,q+u*w*.72+Z*w*.72*2.14,q+Z*w*.72*2.14],[[0,1,2,3]],np.array([(0,0),(1,0),(1,1),(0,1)]),ct,1.); huy_hieu(k,p+u*w/2+Z*h*.15+n*.008,u,.40,vang,trang)
    for i,x in enumerate((-12.,-6.,0.,6.,12.)):
        for s in(-1,1): co((x-s*.75,s*(Y0+7.4),7.6),(s,0,0),cham if i%2 else do); [k.cyl((x+e,s*(Y0+7.4),11.8),(x+e,s*(Y0+7.4),ZT),.008,.008,xam,4) for e in(-.7,.7)]
    for i,y in enumerate((-8.,-2.7,2.7,8.)): co((-X0-7.4,y-.75,7.6),(0,1,0),cham if i%2 else do)
    k.done()
    for i in range(5): bogu((-10.6,-4.+i*2.,0),math.pi/2)
    k=Khoi('ghe_dau'); [ghe(k,(-11.7,y,0),math.pi/2,G,3.0,.42) for y in(-3.6,0,3.6)]; k.done()
    return G
DEN=(3.2,-3.6,13.)
def sang():
    nen((.10,.14,.28),.05); den('SUN',DEN,(0,0,0),7.5,(1,.965,.90),ang=.03)
    for s in(-1,1): den('AREA',(0,s*7.6,9.2),(0,s*17,3.6),120,(.55,.66,1.),20,.6); den('AREA',(s*8.4,0,9.2),(s*20,0,3.6),105,(.55,.66,1.),16,.6)
    den('AREA',(0,0,9.),(0,0,0),420,(1,.95,.88),13,13); [den('AREA',(x_,s*(Y0+6.2),12.6),(x_,s*(Y0+7.5),9.),40,(1.,.92,.8),1.2,1.2) for x_ in(-12.,-6.,0.,6.,12.) for s in(-1,1)]; den('SPOT',(6.8,0,9.4),(X0-.3,0,1.2),900,(1.,.88,.66),.3,spot=.75)
    for y in(-1.,1.): den('POINT',(X0+5.6,y*3,8.6),e=26,col=(1.,.7,.5),size=.5)
def chi_anh():
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,7)); o=bpy.context.object; o['nguoi']=1; o.scale=(40,34,13); m=bpy.data.materials.new('khoi'); m.use_nodes=True; nt=m.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF']); v=nt.nodes.new('ShaderNodeVolumeScatter'); v.inputs['Density'].default_value=.0028; v.inputs['Anisotropy'].default_value=.3; nt.links.new(v.outputs[0],nt.nodes['Material Output'].inputs['Volume']); o.data.materials.append(m)
