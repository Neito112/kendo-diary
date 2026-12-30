# Bộ phận dùng chung cho nhiều sân và phòng
from dung import *
def vl():
    G={}
    G['san']=mat('go_san','go_san',color=(.86,.95,1.),coat=.2); G['toi']=mat('go_toi','go_toi'); G['moc']=mat('go_moc','go_moc'); G['xam']=mat('go_xam','go_xam')
    G['vua']=mat('vua','vua'); G['giay']=mat('giay','giay',trans=.62); G['giay_vo']=mat('vo_giay','giay'); G['chieu']=mat('chieu','chieu'); G['vien']=mat('vien_chieu',color=(.018,.024,.030),rough=.8)
    G['dong']=mat('dong_cu',color=(.20,.13,.055),rough=.42,metal=1); G['den']=mat('son_den',color=(.012,.011,.011),rough=.28); G['sat']=mat('sat',color=(.05,.05,.052),rough=.5,metal=1)
    G['vai']=mat('vai_trang','vai'); G['cham']=mat('vai_cham','vai',color=(.018,.03,.085)); G['do']=mat('vai_do','vai',color=(.42,.02,.018)); G['tre']=mat('tre',color=(.55,.38,.15),rough=.45); G['da_trong']=mat('da_trong',color=(.62,.50,.34),rough=.7)
    G['giay_den']=mat('giay_den','giay',color=(1,.72,.40),emit=3.2); return G
def cot(k,x,y,z0,z1,w,mt,tru=True,nail=None):
    k.beam((x,y,z0),(x,y,z1),w,w,mt,ch=.018)
def dinhche(k,p,n,mt,r=.045):
    """nắp đồng che đinh: hoa sáu cánh"""
    p=np.asarray(p,float); n=nz(n); u=nz(np.cross(n,(0,0,1))); v=np.cross(n,u); a=np.arange(24)*2*np.pi/24; q=r*(1+.10*np.cos(6*a)); V=[p+n*.012+u*math.cos(t)*w*.78+v*math.sin(t)*w*.78 for t,w in zip(a,q)]+[p+u*math.cos(t)*w+v*math.sin(t)*w for t,w in zip(a,q)]+[p+n*.02]
    k.add(V,[[i,(i+1)%24,48] for i in range(24)]+[[24+i,24+(i+1)%24,(i+1)%24,i] for i in range(24)],np.zeros((49,2)),mt,1.,True)
def shoji(k,o,u,h,G,cols=4,rows=7,kosi=.42,w=None,open_=0,tone=1.):
    """một cánh shoji: gốc o góc dưới, u hướng ngang đơn vị, cao h, rộng w"""
    o=np.asarray(o,float); u=nz(u); n=np.cross(u,(0,0,1)); st=.036; dp=.030; Z=np.array([0,0,1.]); fr=G['moc']; t=.55*tone
    for a in(0,w-st): k.beam(o+u*(a+st/2),o+u*(a+st/2)+Z*h,st,dp,fr,up=n,ch=.002,tone=t)
    for z in(.045,h-.03)+((kosi,) if kosi else ()): k.beam(o+u*st+Z*z,o+u*(w-st)+Z*z,dp,.06 if z>.05 else .09,fr,ch=.002,tone=t)
    z0=.09
    if kosi: k.quad(o+u*st+Z*.09,u*(w-2*st),Z*(kosi-.11),G['moc'],tone=.6*tone); z0=kosi+.03
    z1=h-.06; k.quad(o+u*st+Z*z0-n*.006,u*(w-2*st),Z*(z1-z0),G['giay'],tone=1.)
    for i in range(1,cols): x=st+(w-2*st)*i/cols; k.beam(o+u*x+Z*z0,o+u*x+Z*z1,.0075,.016,fr,up=n,ch=0.0005,tone=t,caps=False)
    for i in range(1,rows): z=z0+(z1-z0)*i/rows; k.beam(o+u*st+Z*z,o+u*(w-st)+Z*z,.016,.0075,fr,ch=.0005,tone=t,caps=False)
def chanso(k,o,u,w,h,mt,step=.075,d=.045,tone=None):
    """chấn song đứng (renji)"""
    o=np.asarray(o,float);u=nz(u); n=np.cross(u,(0,0,1)); m=int(w/step)
    for i in range(m): p=o+u*(w*(i+.5)/m); k.beam(p,p+np.array([0,0,h]),.034,d,mt,up=n,ch=.003,tone=tone,caps=False)
def vach_vua(k,o,u,w,h,mt): o=np.asarray(o,float); k.quad(o,nz(u)*w,(0,0,h),mt)
def dau_cot(k,p,u,mt,sc=1.):
    """đấu củng đơn giản: đế vuông, tay ngang cong, ba đấu nhỏ"""
    p=np.asarray(p,float);u=nz(u); Z=np.array([0,0,1.]); n=np.cross(u,Z)
    def dau(c,a,b,h):
        V=[];U=[]
        for w,z in((b,0),(a,h*.42),(a,h)):
            for i,j in((-1,-1),(1,-1),(1,1),(-1,1)): V.append(c+u*i*w/2+n*j*w/2+Z*z); U.append((.02+.05*(i+1),z+.03*j))
        F=[[q*4+i,q*4+(i+1)%4,q*4+4+(i+1)%4,q*4+4+i] for q in range(2) for i in range(4)]+[[8,9,10,11],[3,2,1,0]]; F=[f[::-1] for f in F]; k.add(V,F,U,mt,R.normal(.95,.07))
    a=.34*sc; dau(p,a,a*.68,.20*sc); z=.12*sc
    L=1.05*sc; hh=.15*sc; m=12
    for q in(u,n):
        xs=np.linspace(-L/2,L/2,m+1); bot=np.array([.10*max(0,(abs(x)/(L/2)-.45)/.55)**2.2 for x in xs])*sc; P=[]
        r=np.cross(q,Z)
        for x,b in zip(xs,bot): P+= [p+q*x+r*s_*.055*sc+Z*(z+zz) for s_,zz in((-1,b),(1,b),(1,hh),(-1,hh))]
        F=[[i*4+j,i*4+(j+1)%4,i*4+4+(j+1)%4,i*4+4+j] for i in range(m) for j in range(4)]+[[3,2,1,0],[m*4,m*4+1,m*4+2,m*4+3]]; F=[f[::-1] for f in F]; U=[(.01+(i%4)*.02,(i//4)*.03) for i in range(len(P))]; k.add(P,F,U,mt,R.normal(1,.07))
    for q in(-1,0,1):
        dau(p+u*q*L*.42+Z*(z+hh),.20*sc,.14*sc,.11*sc)
        if q: dau(p+n*q*L*.42+Z*(z+hh),.20*sc,.14*sc,.11*sc)
    return z+hh+.11*sc
def tran_o(k,x0,x1,y0,y1,z,step,mt,pan):
    """trần ô vuông (gō-tenjō)"""
    nx,ny=round((x1-x0)/step),round((y1-y0)/step)
    for i in range(nx+1): x=x0+(x1-x0)*i/nx; k.beam((x,y0,z),(x,y1,z),.07,.09,mt,ch=.008)
    for j in range(ny+1): y=y0+(y1-y0)*j/ny; k.beam((x0,y,z-.002),(x1,y,z-.002),.068,.088,mt,ch=.008)
    for i in range(nx):
        for j in range(ny):
            a,b=x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny; d=(x1-x0)/nx; e=(y1-y0)/ny; V=[(a,b,z+.05),(a+d,b,z+.05),(a+d,b+e,z+.05),(a,b+e,z+.05)]; s=R.integers(0,8)/8; o=R.random(); 
            U=[(s,o),(s+.25,o),(s+.25,o+e/3.2),(s,o+e/3.2)]; U=U if (i+j)%2 else U[1:]+U[:1]; k.add(V,[[0,3,2,1]],U,pan,R.normal(.9,.1))
def chieu(k,x0,x1,y0,y1,z,G,dai='y',th=.055):
    """chiếu tatami 0.9 x 1.8 kín vùng, xếp so le"""
    lx,ly=(.9,1.8) if dai=='y' else (1.8,.9); nx,ny=max(1,round((x1-x0)/lx)),max(1,round((y1-y0)/ly)); lx,ly=(x1-x0)/nx,(y1-y0)/ny; g=.002
    for i in range(nx):
        for j in range(ny):
            a,b=x0+i*lx+g,y0+j*ly+g; c,d=a+lx-2*g,b+ly-2*g; t=R.normal(1,.05); k.box(((a+c)/2,(b+d)/2,z-th/2),(c-a,d-b,th),G['vien'],ch=.004,tone=1.5)
            f=R.random(2); zz=z+.0008; e=.028
            if NHE:
                q=(a+e,b,c-e,d) if dai=='y' else (a,b+e,c,d-e); n0,n1=(3,5) if dai=='y' else (5,3); X,Y=np.meshgrid(np.linspace(q[0],q[2],n0),np.linspace(q[1],q[3],n1),indexing='ij'); W=np.stack([X,Y],-1)/.45; k.grid(np.stack([X,Y,X*0+zz],-1),G['chieu'],(W if dai=='y' else W[...,::-1])+f,t,False); continue
            if dai=='y': k.add([(a+e,b,zz),(c-e,b,zz),(c-e,d,zz),(a+e,d,zz)],[[0,1,2,3]],np.array([(0,0),(lx/.45,0),(lx/.45,ly/.45),(0,ly/.45)])+f,G['chieu'],t)
            else: k.add([(a,b+e,zz),(c,b+e,zz),(c,d-e,zz),(a,d-e,zz)],[[0,1,2,3]],np.array([(0,0),(0,lx/.45),(ly/.45,lx/.45),(ly/.45,0)])+f,G['chieu'],t)
def the_ten(k,o,u,w,rows,G,per=.075,h=.30,fill=.8):
    """bảng thẻ tên gỗ (nafudakake)"""
    o=np.asarray(o,float);u=nz(u);n=np.cross(u,(0,0,1)); Z=np.array([0,0,1.]); H=rows*(h+.09)+.06
    k.box(o+u*w/2+Z*H/2,np.abs(u)*w+np.abs(n)*.025+Z*H,G['toi'],tone=.7)
    for r in range(rows+1): k.beam(o+Z*(.03+r*(h+.09))+n*.03,o+u*w+Z*(.03+r*(h+.09))+n*.03,.04,.028,G['toi'],tone=.85)
    m=int((w-.06)/per)
    for r in range(rows):
        for i in range(m):
            if R.random()>fill-(.25 if r==0 else 0)*(i/m): continue
            c=o+u*(.03+per*(i+.5))+Z*(.05+r*(h+.09)+h/2+.004)+n*.026; k.beam(c-Z*h/2,c+Z*h/2,per*.88,.009,G['moc'],up=n,ch=.0012,tone=R.uniform(.62,1.05))
            q=c+n*.0056; W_,H_=per*.40,h*.46; k.add([q-u*W_-Z*H_,q+u*W_-Z*H_,q+u*W_+Z*H_,q-u*W_+Z*H_],[[0,1,2,3]],MUC[R.integers(0,16)],G['muc'],1.)
MUC=[np.array([(i%8/8,1-(i//8+1)/2),(i%8/8+.125,1-(i//8+1)/2),(i%8/8+.125,1-i//8/2),(i%8/8,1-i//8/2)]) for i in range(16)]
def kamidana(k,c,n,G,w=1.7):
    """bàn thờ võ đường: kệ, điện nhỏ mái hai dốc, dây shimenawa, hai bình lá, hai đèn"""
    c=np.asarray(c,float);n=nz(n);u=np.cross((0,0,1),n); Z=np.array([0,0,1.]); mt=G['moc']; P=lambda a,b,z:c+u*a+n*b+Z*z
    D=lambda a,b,z:np.abs(u)*a+np.abs(n)*b+Z*z
    k.box(P(0,.25,0),D(w,.5,.04),mt); k.box(P(0,.03,-.10),D(w,.04,.12),mt)
    for a in(-w*.4,w*.4): k.beam(P(a,.02,-.22),P(a,.42,-.02),.045,.05,mt)
    b=.27; k.box(P(0,b,.05),D(.95,.30,.05),mt)
    for a in(-.30,-.10,.10,.30):
        for e in(-.09,.09): k.cyl(P(a,b+e,.07),P(a,b+e,.36),.012,.012,mt,10)
    k.box(P(0,b,.215),D(.58,.15,.29),mt,tone=.85); k.box(P(0,b+.079,.21),D(.17,.008,.24),mt,tone=1.15); k.box(P(0,b+.085,.21),D(.004,.004,.24),G['toi'])
    k.box(P(0,b,.375),D(.78,.26,.03),mt)
    for s_ in(-1,1):   # mái cong
        X=np.linspace(0,1,9); pts=[[P(a,b+s_*(.02+.24*x),.39+.20*(1-x)**1.55) for a in(-.52,.52)] for x in X]; k.grid(np.array(pts),mt,[[(.02,x*.12),(.12,x*.12)] for x in X],tone=.95); k.grid(np.array([[q-Z*.022 for q in r] for r in pts]),mt,[[(.02,x*.12),(.12,x*.12)] for x in X],tone=.6)
        k.beam(P(-.52,b+s_*.26,.379),P(.52,b+s_*.26,.379),.02,.024,mt)
    k.beam(P(-.56,b,.595),P(.56,b,.595),.045,.045,mt)
    for a in np.linspace(-.38,.38,5): k.beam(P(a,b-.05,.625),P(a,b+.05,.625),.034,.034,mt)
    for q in(-1,1):
        for s_ in(-1,1): k.beam(P(q*.50,b,.58),P(q*.50,b-s_*.09,.76),.012,.035,mt)
    for a in(-.68,.68):
        k.lathe([(.0,0),(.035,0),(.045,.03),(.05,.07),(.03,.12),(.022,.135),(.03,.15)],P(a,b+.02,.02),mat('su_trang',color=(.75,.74,.70),rough=.25),16)
        for i in range(26): t=R.uniform(0,6.28); f=R.uniform(.02,.10); q=P(a,b+.02,.16)+np.array([math.cos(t)*f,math.sin(t)*f,R.uniform(.02,.26)]); la_don(k,q,R.uniform(.05,.075),G)
    rope(k,P(-w*.46,.44,.36),P(w*.46,.44,.36),.05,G)
def la_don(k,p,l,G,mt=None,tone=None):
    d=nz(R.normal(size=3)+[0,0,.6]); s_=nz(np.cross(d,R.normal(size=3)))*l*.24; m=mt or mat('la_sakaki',color=(.035,.085,.022),rough=.35); n=np.cross(d,s_)*.25; k.add([p,p+d*l*.45+s_+n,p+d*l,p+d*l*.45-s_+n],[[0,1,2],[0,2,3]],np.zeros((4,2)),m,tone or R.uniform(.7,1.3))
def rope(k,a,b,r,G,sag=.05,taper=True,shide=5,n=90,shs=1.):
    if NHE: n=max(24,int(n*.55))
    """dây rơm bện ba tao (shimenawa) và giấy gấp shide"""
    a=np.asarray(a,float);b=np.asarray(b,float); t=np.linspace(0,1,n); C=a+(b-a)*t[:,None]; C[:,2]-=sag*4*t*(1-t); rr=r*(np.interp(t,[0,.12,.5,.88,1],[.35,.75,1,.75,.35]) if taper else np.ones(n)); ax=nz(b-a); u=np.array([0,0,1.]); v=np.cross(ax,u); L=np.linalg.norm(b-a); w=2*np.pi*L/(r*6.5); m=mat('rom','rom') if os.path.exists(T+'rom_c.jpg') else mat('rom',color=(.50,.38,.18),rough=.85)
    for q in range(3): p=t*w+q*2*np.pi/3; k.tube(C+(np.cos(p)[:,None]*u+np.sin(p)[:,None]*v)*(rr*.52)[:,None],rr*.56,m,8,1.,uvs=(.3,.3))
    pm=G['vai']; 
    for i in range(shide):
        x=(i+.5)/shide; p=a+(b-a)*x-np.array([0,0,sag*4*x*(1-x)+r*np.interp(x,[0,.12,.5,.88,1],[.35,.75,1,.75,.35])]); s_=.055*shs; q=p.copy()
        for j in range(4): d=ax*s_*(.30 if j%2 else -.30); e=v*.006*(-1)**j; V=[q+d-ax*s_*.55+e,q+d+ax*s_*.55+e,q+d+ax*s_*.55-u*s_*1.25-e,q+d-ax*s_*.55-u*s_*1.25-e]; k.add(V,[[0,1,2,3]],np.array([(0,0),(.5,0),(.5,.6),(0,.6)]),pm,1.1); q=q-u*s_*1.12
def trong(k,c,ax,G,r=.42,L=.72,gia=True):
    """trống taiko trên giá"""
    c=np.asarray(c,float);ax=nz(ax);u=np.cross((0,0,1),ax); t=np.linspace(-1,1,17); k.tube(c+ax*(t*L/2)[:,None],r*(1.13-.13*t**2-.0*t),mat('go_trong','go_toi',color=(1.5,1.05,.8),rough=.3),40,1.,False,False)
    for s_ in(-1,1):
        p=c+ax*s_*(L/2+.004); a=np.arange(41)*2*np.pi/40; k.add([p]+[p+(u*math.cos(q)+np.array([0,0,1])*math.sin(q))*r*.985 for q in a],[[0,i+1,i+2][::s_] for i in range(40)],np.zeros((42,2)),G['da_trong'],1.)
        for q in range(44): w=q*2*np.pi/44; d=u*math.cos(w)+np.array([0,0,1])*math.sin(w); k.cyl(p-ax*s_*.05+d*r*1.0,p-ax*s_*.05+d*(r+.018),.013,.007,G['sat'],7,1.)
    if gia:
        m=G['toi']; z0=c[2]-r
        for s_ in(-1,1):
            q=c+ax*s_*L*.32; f=np.array([q[0],q[1],0]); k.beam(f-u*r*1.0+[0,0,.05],f+u*r*1.0+[0,0,.05],.08,.10,m)
            for e in(-1,1): k.beam(f+u*e*r*.92+[0,0,.05],f+u*e*r*.80+[0,0,z0+r*.75],.07,.07,m)
            k.beam(f-u*r*.86+[0,0,z0-.05],f+u*r*.86+[0,0,z0-.05],.06,.08,m)
        for e in(-1,1): k.beam([*(c-ax*L*.36+u*e*r*.95)[:2],.16],[*(c+ax*L*.36+u*e*r*.95)[:2],.16],.05,.06,m)
def ghe(k,c,rz,G,l=1.8,h=.42):
    k.at(c,rz); m=G['moc']; k.box((0,0,h-.025),(l,.32,.05),m,ch=.008)
    for x in(-l*.38,l*.38): k.box((x,0,(h-.05)/2),(.05,.28,h-.05),m,tone=.8); 
    k.beam((-l*.38,0,.16),(l*.38,0,.16),.035,.07,m); k.end()
def ban_thap(k,c,rz,G,l=1.4,w=.45,h=.36):
    k.at(c,rz); m=G['toi']; k.box((0,0,h-.02),(l,w,.04),m,ch=.008,tone=1.3)
    for x in(-l*.42,l*.42): k.box((x,0,(h-.04)/2),(.04,w*.86,h-.04),m)
    k.beam((-l*.42,0,h*.4),(l*.42,0,h*.4),.03,.05,m); k.end()
def den_giay(k,c,G,w=.26,h=.62):
    c=np.asarray(c,float); m=G['toi']
    for x in(-1,1):
        for y in(-1,1): k.beam(c+[x*w/2,y*w/2,0],c+[x*w/2,y*w/2,h],.018,.018,m,ch=.002)
    for z in(.05,h-.03):
        for q in(-1,1): k.beam(c+[-w/2,q*w/2,z],c+[w/2,q*w/2,z],.014,.02,m,ch=.002); k.beam(c+[q*w/2,-w/2,z],c+[q*w/2,w/2,z],.014,.02,m,ch=.002)
    a=w/2-.004
    for p,u in(((-a,-a),(1,0)),((a,-a),(0,1)),((a,a),(-1,0)),((-a,a),(0,-1))): k.quad(c+[*p,.06],np.array([*u,0])*2*a,(0,0,h-.1),G['giay_den'])
def tranh(k,o,u,w,h,G,tex=None):
    """tranh cuộn treo tường"""
    o=np.asarray(o,float);u=nz(u);n=np.cross(u,(0,0,1)); Z=np.array([0,0,1.]); q=o+n*.012; k.quad(q,u*w,Z*h,G['vai'],tone=(.38,.42,.40)); k.quad(q+u*w*.09+Z*h*.14+n*.003,u*w*.82,Z*h*.70,G['giay_vo']) 
    for z in(0,h): k.cyl(q-u*.03+Z*z,q+u*(w+.03)+Z*z,.014,.014,G['den'],10)
    if tex: p=q+u*w*.09+Z*h*.14+n*.0045; k.add([p,p+u*w*.82,p+u*w*.82+Z*h*.70,p+Z*h*.70],[[0,1,2,3]],np.array([(0,0),(1,0),(1,1),(0,1)]),tex,1.)
# ---- đồ lấy từ phần nhân vật và vật phẩm
_kho={}
def kho_do():
    """nạp bogu (men, do, tare, kote) và 5 shinai của phần vật phẩm, đưa về gốc"""
    if _kho: return _kho
    if NHE and os.path.exists(HERE+'/do-bay.blend'):
        with bpy.data.libraries.load(HERE+'/do-bay.blend') as (a,b): b.meshes=list(a.meshes)
        for m in b.meshes: m.name=m.name.split('.')[0]; _kho[m.name[:-4]]=(m,np.array(m['d']),np.array(m['c'])); m.use_fake_user=True
        return _kho
    b0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=HERE+'/nam_cao.glb'); new=[o for o in bpy.data.objects if o not in b0]
    for n in('men','do','tare','kote_l','kote_r','zekken'):
        o=[q for q in new if q.name.split('.')[0]==n][0]; me=o.data.copy(); me.transform(o.matrix_world); V=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); lo,hi=V.min(0),V.max(0); c=np.array([(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]]); me.transform(Matrix.Translation(-c)); 
        m=me.copy(); k=bpy.data.objects.new('kho_'+n,m); _kho[n]=(m,hi-lo,c)
    for o in new: bpy.data.objects.remove(o)
    import sys; sys.path.insert(0,'/home/user/k'); import shinai
    for t in shinai.TY:
        o=shinai.build(t); _kho['shinai_'+t]=(o.data,o.dimensions[:],None); bpy.data.objects.remove(o)
    if NHE:
        import bmesh; TT=dict(men=9000,do=2400,tare=3200,kote_l=1500,kote_r=1500)
        for n,(me,d,c) in list(_kho.items()):
            q=me.copy(); bm=bmesh.new(); bm.from_mesh(q); chi=[i for i,m in enumerate(q.materials) if m and m.name.split('.')[0].startswith('chi')]; bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index in chi],context='FACES'); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=2e-4); bm.to_mesh(q); bm.free()
            o=bpy.data.objects.new('t',q); bpy.context.scene.collection.objects.link(o); tr=sum(len(p.vertices)-2 for p in q.polygons); m=o.modifiers.new('d','DECIMATE'); m.ratio=min(1,TT.get(n,1300)/tr); dg=bpy.context.evaluated_depsgraph_get(); k=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); k.name=n+'_nhe'; k.validate(); bpy.data.objects.remove(o); _kho[n]=(k,d,c)
    return _kho
def dat(n,p,rz=0,rx=0,ry=0,sc=1.,name=None):
    me=kho_do()[n][0]; o=bpy.data.objects.new(name or n,me); o.location=p; o.rotation_euler=(rx,ry,rz); o.scale=(sc,)*3; bpy.context.scene.collection.objects.link(o); return o
def bogu(p,rz=0):
    """một bộ giáp bày trên giá: tare dưới, do, men trên"""
    p=np.asarray(p,float); K=kho_do(); c0=K['do'][2]; ca,sa=math.cos(rz),math.sin(rz); 
    for n in('tare','do','men'):
        d=K[n][2]-c0; d=np.array([ca*d[0]-sa*d[1],sa*d[0]+ca*d[1],d[2]]); d[2]+=K['tare'][1][2]*.52+.02; 
        if n=='men': d[2]-=.16; d[:2]=0
        dat(n,p+d,rz)
def gia_shinai(k,o,u,G,n=9,w=1.5,ty=('thuong','dobari','koto','hun_khoi','carbon')):
    """giá dựng shinai áp tường"""
    o=np.asarray(o,float);u=nz(u);nn=np.cross(u,(0,0,1)); Z=np.array([0,0,1.]); m=G['toi']
    for a in(0,w): k.beam(o+u*a+nn*.12,o+u*a+nn*.12+Z*1.12,.05,.20,m,up=nn)
    for z,d in((.10,.26),(.86,.20)): k.beam(o+u*.0+nn*.13+Z*z,o+u*w+nn*.13+Z*z,.24 if z<.5 else .07,.03,m)
    k.beam(o+nn*.24+Z*.86,o+u*w+nn*.24+Z*.86,.03,.05,m)
    for i in range(n):
        a=w*(i+.6)/(n+.2); t=ty[R.integers(0,len(ty))] if n>5 else ty[i]; b=o+u*a+nn*.20+Z*.505; e=o+u*a+nn*.135+Z*1.67; d=nz(e-b); q=Vector(-d).to_track_quat('Z','Y') if 0 else Vector(d).to_track_quat('Z','Y'); x=dat('shinai_'+t,b); x.rotation_euler=q.to_euler()
def khuc_go(k,a,b,r,mt,cong=.12,seed=0,n=9,lech=None):
    """khúc gỗ tròn đẽo tay, hơi cong lên"""
    q=np.random.default_rng(seed); a=np.asarray(a,float);b=np.asarray(b,float); t=np.linspace(0,1,n); d=nz(b-a); s_=nz(np.cross(d,(0,0,1))) if abs(d[2])<.95 else np.array([1.,0,0]); f=q.uniform(0,6); C=a+(b-a)*t[:,None]; C[:,2]+=cong*4*t*(1-t); C+=s_*(.05*np.sin(t*5+f))[:,None]*(4*t*(1-t))[:,None]
    k.tube(C,r*(1.08-.16*t+.03*np.sin(t*9+f)),mt,20,None,True,True,lambda a_,i:1+.035*np.sin(3*a_+f+i*.3)+.02*np.sin(7*a_+i*.5))
def chochin(k,c,G,r=.125,h=.36):
    """đèn lồng giấy tròn có nan; c là điểm treo trên cùng"""
    c=np.asarray(c,float); m=G['den']; z=np.linspace(0,1,23); rr=r*(np.sin(np.pi*(.16+.68*z))**.75)*(1+.028*np.cos(z*22*np.pi)); k.lathe([(q,-.05-h+h*v) for q,v in zip(rr,z)],c,G['giay_den'],28)
    for v in(-.05,-.05-h): k.lathe([(r*.60,v-.022),(r*.64,v-.022),(r*.64,v+.022),(r*.60,v+.022)],c,m,24)
    k.cyl(c+[0,0,-.03],c+[0,0,.22],.004,.004,m,6)
def hibachi(k,c,G,r=.27):
    """lò than sứ, tro, than hồng, ấm gang trên kiềng"""
    c=np.asarray(c,float); su=mat('su_cham',color=(.030,.055,.13),rough=.22); k.lathe([(0,0),(r*.72,0),(r*.80,.02),(r*1.0,.14),(r*1.04,.26),(r*.98,.34),(r*.90,.35),(r*.86,.33),(r*.86,.27)],c,su,40); k.lathe([(r*.87,.275),(r*.5,.285),(0,.30)],c,mat('tro',color=(.42,.40,.37),rough=1.),24)
    q=np.random.default_rng(4); than=mat('than_hong',color=(1.,.16,.02),emit=9.,rough=.9)
    for i in range(9): a=q.uniform(0,6.28); d=q.uniform(0,.085); p=c+[d*math.cos(a),d*math.sin(a),.30+.012*i%.03]; e=nz([q.normal(),q.normal(),.2])*.045; k.cyl(p-e,p+e,.018,.017,than if i%3 else G['den'],7,1.)
    for i in range(3): a=i*2.094; k.beam(c+[.12*math.cos(a),.12*math.sin(a),.28],c+[.10*math.cos(a),.10*math.sin(a),.42],.010,.014,G['sat'])
    k.lathe([(0,.415),(.07,.415),(.115,.45),(.125,.50),(.105,.555),(.06,.585),(.055,.60),(.02,.605),(.018,.625),(.026,.64),(0,.65)],c,G['sat'],30); k.tube([c+[.10,0,.50],c+[.15,0,.53],c+[.185,0,.575]],[.022,.016,.012],G['sat'],10,1.)
    a=np.linspace(0,np.pi,17); k.tube([c+[0,.105*math.cos(t),.56+.15*math.sin(t)] for t in a],.007,G['sat'],8,1.)
