# Bốn phòng: sảnh, thay đồ, học, tập. python3 phongoc.py <tên> <góc máy> [lo]
import sys; from bophan import *
def vlp():
    G=vl(); G['muc']=mat('muc','muc',alpha=True,rough=.7,vc=False); G['chu']=mat('chu_kendo','chu_kendo',alpha=True,rough=.8,vc=False); G['tran']=mat('go_tran','go_toi',color=(1.5,1.4,1.3)); G['ao']=mat('ao_cham','sashiko',color=(1.6,1.6,1.6)); G['ao_trang']=mat('ao_trang','vai',color=(.9,.88,.82)); G['rom']=mat('rom','rom'); G['guong']=mat('guong',color=(.82,.85,.84),rough=.03,metal=1); G['bia']=mat('bia_sach',color=(.02,.035,.09),rough=.75); G['nem']=mat('nem','vai',color=(.05,.07,.16)); return G
def phong(k,W,D,H,G,tuong,bay=1.8,nen='go',tran=True):
    """phòng W x D, tâm ở gốc; tuong=dict(N,S,E,W)=danh sách kiểu từng gian. N=+y, E=+x"""
    m=G['toi']; w,d=W/2,D/2
    if nen=='go': k.san(-w-.1,w+.1,-d-.1,d+.1,0,.135,G['san'],wear=lambda x,y:1.05)
    else: chieu(k,-w,w,-d,d,.002,G,'x',.03); k.quad((-w-.2,-d-.2,-.03),(W+.4,0,0),(0,D+.4,0),G['den'])
    S=dict(N=((-w,d),(1,0),W),S=((w,-d),(-1,0),W),E=((w,d),(0,-1),D),W=((-w,-d),(0,1),D)); Z=np.array([0,0,1.])
    for s_,((x,y),u,L) in S.items():
        o=np.array([x,y,0.]);u=np.array([*u,0.]);n=np.cross(u,Z); q=tuong[s_]; ds=[e[1] if isinstance(e,tuple) else None for e in q]; con=(L-sum(e for e in ds if e))/max(1,ds.count(None)); ds=[e or con for e in ds]; q=[e[0] if isinstance(e,tuple) else e for e in q]; X0=np.concatenate([[0],np.cumsum(ds)]); N=len(q)
        for i in range(N+1): p=o+u*X0[i]; k.beam(p,p+Z*H,.15,.15,m,ch=.01)
        for z,hh,ww in((.05,.10,.17),(2.12,.10,.16),(H-.09,.18,.18)): k.beam(o+Z*z,o+u*L+Z*z,ww,hh,m)
        k.beam(o+n*.085+Z*2.16,o+u*L+n*.085+Z*2.16,.03,.12,m,tone=1.1)
        for i in range(N+1): dinhche(k,o+u*X0[i]+n*.10+Z*2.16,n,G['dong'],.034)
        for i,t in enumerate(q):
            p=o+u*(X0[i]+.075); bw=ds[i]-.15; k.quad(p+Z*2.17,u*bw,Z*(H-2.35),G['vua'])
            if t in('vua','van'):
                z=.95; 
                if t=='van': k.quad(p+Z*z,u*bw,Z*(2.07-z),G['vua'])
                else: k.quad(p+Z*.1,u*bw,Z*1.97,G['vua'])
                if t=='van':
                    c=max(4,round(bw/.18))
                    for j in range(c): a=p+u*bw*(j+.5)/c+Z*.1; k.beam(a,a+Z*.82,bw/c-.002,.018,m,up=n,ch=.003,tone=R.normal(1.05,.1))
                    k.beam(p+Z*.94+n*.01,p+u*bw+Z*.94+n*.01,.05,.05,m)
            elif t=='shoji':
                c=2 if bw<2.2 else 4
                for j in range(c): shoji(k,p+u*(j*bw/c-(.012 if j else 0))+Z*.10+n*(.018 if j%2 else -.018),u,1.97,G,3,6,w=bw/c+.014)
            elif t=='cuaso': # cửa sổ chấn song cao 1.1 tới 2.05
                c=max(4,round(bw/.18))
                for j in range(c): a=p+u*bw*(j+.5)/c+Z*.1; k.beam(a,a+Z*.95,bw/c-.002,.018,m,up=n,ch=.003,tone=R.normal(1.05,.1))
                k.beam(p+Z*1.07,p+u*bw+Z*1.07,.14,.06,m); chanso(k,p+Z*1.10,u,bw,.97,m,.10,.045)
            elif t=='mo': pass
            elif t=='rem': # lối đi có rèm noren
                r_=np.random.default_rng(3); k.cyl(p+Z*2.03+n*.05,p+u*bw+Z*2.03+n*.05,.014,.014,G['tre'],10); c=3; ww=(bw-.10)/c
                for j in range(c):
                    X=np.linspace(0,1,14); Zz=np.linspace(0,1,12); P=np.array([[p+u*(.05+j*ww+x*(ww-.012))+Z*(2.03-z*.92)+n*(.05+.022*z*math.sin(x*9+j*2)+.01*math.sin(x*21+j)*z) for z in Zz] for x in X]); k.grid(P,G['cham'],np.array([[(x*ww/.1,z*9.2) for z in Zz] for x in X]),1.)
                k.quad(p-n*1.6,u*bw,Z*2.1,G['den']); 
            elif t=='toko': pass
    if tran:
        nb=round(W/.45); 
        for i in range(nb): x=-w+W*(i+.5)/nb; k.beam((x,-d,H+.02),(x,d,H+.02),W/nb-.004,.02,G['tran'],ch=.002,tone=R.normal(.95,.08),caps=False)
        k.quad((-w,-d,H+.04),(W,0,0),(0,D,0),G['den'])
        for i in range(int(D/.9)+1): y=-d+D*i/int(D/.9); k.beam((-w,y,H-.02),(w,y,H-.02),.045,.055,m,caps=False)
def ao_treo(k,c,u,G,mt,sc=1.,seed=0):
    """áo keikogi treo ngang sào: thân, hai tay, cổ chéo"""
    rr=np.random.default_rng(seed); c=np.asarray(c,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]); f=rr.uniform(0,6)
    def y(x,z,s_): return s_*(.022+.055*np.clip(z/.8,0,1)**.7)+.016*np.sin(x*16+f)*np.clip(z*2,0,1)+.010*np.sin(x*31+f*2+z*3)*np.clip(z*2,0,1)
    for s_ in(-1,1):
        for x0,x1,zb in((-.30,.30,.80),(-.72,-.30,.36),(.30,.72,.36)):
            X=np.linspace(x0,x1,30 if zb>.5 else 18); V=np.linspace(0,1,18); P=np.array([[c+(u*x*(1+.04*v)+n*y(x,v*zb,s_)-Z*(v*zb+(.05*max(0,abs(x)-.28)/.42)))*sc for v in V] for x in X]); k.grid(P[::-s_],mt,np.array([[(x/.04,v*zb/.04) for v in V] for x in X])[::-s_],(.95+.12*np.sin(X*16+f))[:,None]*np.ones((1,18))*(.75 if s_<0 else 1))
    vien=mt  # cổ chéo
    for a,b in(((-.10,.0),(.10,.60)),((.10,.0),(.005,.27))):
        t=np.linspace(0,1,14); C=[c+(u*(a[0]+(b[0]-a[0])*q)+n*(y(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,1)+.008)-Z*(a[1]+(b[1]-a[1])*q-.01))*sc for q in t]; P=np.array([[p-u*.030*sc,p+u*.030*sc] for p in C]); k.grid(P,vien,np.array([[(0,q*6),(.6,q*6)] for q in t]),.62)
def gia_ao(k,c,u,w,h,G,n=3,mts=None):
    c=np.asarray(c,float);u=nz(u);v=np.cross(u,(0,0,1));m=G['toi']
    for s_ in(-1,1): p=c+u*s_*w/2; k.beam(p,p+[0,0,h+.08],.045,.045,m); k.beam(p-v*.24+[0,0,.03],p+v*.24+[0,0,.03],.06,.06,m)
    k.cyl(c-u*(w/2+.08)+[0,0,h],c+u*(w/2+.08)+[0,0,h],.017,.017,G['tre'],12); k.beam(c-u*w/2+[0,0,.25],c+u*w/2+[0,0,.25],.03,.05,m)
    for i in range(n): ao_treo(k,c+u*w*((i+.5)/n-.5)+[0,0,h+.02],u,G,(mts or [G['ao']])[i%len(mts or [1])],.86,i)
def ke_bogu(k,o,u,G,cols=4,rows=2,cw=.72,ch=.98,dp=.55,z0=.32,men_only=()):
    """kệ ô để giáp: mỗi ô một bộ"""
    o=np.asarray(o,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]);m=G['toi']; W=cols*cw; H=z0+rows*ch
    for i in range(cols+1): k.box(o+u*i*cw+n*dp/2+Z*H/2,np.abs(u)*.035+np.abs(n)*dp+Z*H,m,axis=2,tone=1.2)
    for z in [z0+j*ch for j in range(rows+1)]+[.06]: k.box(o+u*W/2+n*dp/2+Z*z,np.abs(u)*(W+.06)+np.abs(n)*(dp+.02)+Z*.035,m,tone=1.3)
    k.quad(o+n*.01,u*W,Z*H,m,tone=.6); rz=math.atan2(-n[1],-n[0])-math.pi/2+math.pi
    for i in range(cols):
        for j in range(rows):
            p=o+u*(i+.5)*cw+n*dp*.52+Z*(z0+j*ch+.02); bogu(p,math.atan2(n[1],n[0])+math.pi/2)
        for q in(-.15,.15): b=o+u*((i+.5)*cw+q)+n*dp*.5+Z*.18; dat('kote_l' if q<0 else 'kote_r',b,math.atan2(n[1],n[0])+math.pi/2)
def coc_rom(k,c,rz,G,mac=True):
    """cọc rơm hình nhân: đế gỗ chữ thập, lõi, bó rơm quấn dây, hai tay"""
    c=np.asarray(c,float); k.at(c,rz); m=G['toi']; r=G['rom']; ds=mat('day_rom','rom',color=(.55,.45,.35))
    k.beam((-.55,0,.05),(.55,0,.05),.12,.10,m); k.beam((0,-.55,.052),(0,.55,.052),.12,.10,m); k.beam((0,0,.05),(0,0,1.7),.10,.10,m)
    for a in range(4): t=a*math.pi/2; k.beam((math.cos(t)*.36,math.sin(t)*.36,.10),(math.cos(t)*.05,math.sin(t)*.05,.52),.05,.06,m)
    z=np.linspace(.70,1.40,22); pr=np.interp(z,[.70,.78,1.0,1.25,1.36,1.40],[.100,.112,.104,.115,.105,.08]); buoc=[.80,.95,1.10,1.25]
    for b in buoc: pr-=.012*np.exp(-((z-b)/.022)**2)
    k.tube(np.stack([0*z,0*z,z],-1),pr,r,40,None and 1 or 1.,True,True,lambda a,i:1+.022*np.sin(a*26+i*.2)+.012*np.sin(a*41+i),e=1.22)
    for b in buoc:
        for q in(-.011,.011): a=np.linspace(0,2*np.pi,40); R0=np.interp(b,z,pr)+.004; k.tube(np.stack([R0*np.cos(a)*1.,R0*1.22*np.sin(a),b+q+0*a],-1)[:,[1,0,2]]*[1,1,1],.0085,ds,7,1.,False,False)
    z=np.linspace(1.38,1.70,12); k.tube(np.stack([0*z,0*z,z],-1),np.interp(z,[1.38,1.45,1.55,1.66,1.70],[.065,.07,.088,.08,.04]),r,28,1.,True,True,lambda a,i:1+.025*np.sin(a*19+i))
    for s_ in(-1,1):
        P=np.array([(s_*.09,0,1.33),(s_*.25,-.05,1.20),(s_*.25,-.27,1.05),(s_*.13,-.46,1.06)]); t=np.linspace(0,1,14); from scipy.interpolate import CubicSpline; C=CubicSpline([0,.33,.7,1],P)(t); k.tube(C,np.interp(t,[0,.5,1],[.045,.040,.030]),r,20,1.,True,True,lambda a,i:1+.03*np.sin(a*15+i*.4)); 
        for q in(3,7,11): d=nz(C[q+1]-C[q-1]); a=np.linspace(0,2*np.pi,22); e1=nz(np.cross(d,(0,0,1)));e2=np.cross(d,e1); rr=np.interp(t[q],[0,.5,1],[.045,.040,.030])+.003; k.tube([C[q]+(e1*math.cos(w)+e2*math.sin(w))*rr for w in a],.006,ds,6,1.,False,False)
    X=k.X; k.end()
    if mac:
        f=lambda p:X[0]@np.array(p,float)+X[1]
        dat('do',f((0,0,.83)),rz); dat('men',f((0,-.0,1.31)),rz); dat('tare',f((0,0,.56)),rz)
def ban_hoc(k,c,rz,G,sach=True):
    ban_thap(k,c,rz,G,1.1,.46,.33); k.at(c,rz)
    if sach:
        z=.332; b=G['bia']; k.box((0,-.02,z+.004),(.42,.29,.008),b,ch=.002)
        for s_ in(-1,1): X=np.linspace(0,1,9); P=np.array([[(s_*(.004+.195*x),y,z+.008+.022*math.sin(min(1,x*1.35)*math.pi*.75)*(1-x*.4)) for y in(-.155,.115)] for x in X]); k.grid(P[::s_],G['giay_vo'],np.array([[(x*.3,0),(x*.3,.45)] for x in X])[::s_],1.)
        k.box((.38,.02,z+.014),(.11,.17,.028),G['den'],ch=.006); k.cyl((-.32,-.10,z+.008),(-.32,.12,z+.008),.006,.006,G['toi'],8,2.); k.cyl((-.32,.12,z+.008),(-.32,.155,z+.008),.0055,.001,G['vai'],8)
    k.end()
def nem(k,c,rz,G,s=.55):
    k.at(c,rz); n=13; t=np.linspace(-1,1,n); X,Y=np.meshgrid(t,t,indexing='ij'); h=.085*np.sqrt(np.clip((1-X**4)*(1-Y**4),0,1))+.008-.03*np.exp(-(X**2+Y**2)/.03); sq=1-.05*(X**2*Y**2); P=np.stack([X*s/2*sq,Y*s/2*sq,h],-1); k.grid(P,G['nem'],np.stack([X*2.7,Y*2.7],-1),1.); k.end()
def ke_sach(k,o,u,G,W=1.8,rows=5,h=.36,dp=.30):
    o=np.asarray(o,float);u=nz(u);n=np.cross(u,(0,0,1));Z=np.array([0,0,1.]);m=G['toi']; H=rows*h+.08; pal=[(.02,.035,.09),(.12,.02,.018),(.03,.06,.035),(.35,.27,.15),(.05,.05,.055),(.22,.12,.05)]
    for a in(0,W): k.box(o+u*a+n*dp/2+Z*H/2,np.abs(u)*.03+np.abs(n)*dp+Z*H,m,axis=2)
    for r in range(rows+1): k.box(o+u*W/2+n*dp/2+Z*(.05+r*h),np.abs(u)*W+np.abs(n)*dp+Z*.025,m,tone=1.2)
    k.quad(o+n*.01,u*W,Z*H,m,tone=.5)
    for r in range(rows):
        a=.03; z=.063+r*h
        while a<W-.06:
            if R.random()<.10: a+=R.uniform(.05,.22); continue
            if R.random()<.18: # sách chồng nằm, đóng gáy kiểu Nhật
                zz=z; w=R.uniform(.17,.22)
                if a+w>W-.03: break
                for _ in range(R.integers(2,6)): t=R.uniform(.012,.028); mt=mat('sach%d'%R.integers(6),color=pal[R.integers(6)],rough=.8); k.box(o+u*(a+w/2)+n*(dp*.52)+Z*(zz+t/2),np.abs(u)*w+np.abs(n)*.24+Z*t,G['giay_vo'],ch=.001,tone=.8); k.box(o+u*(a+w/2)+n*(dp*.52+.002)+Z*(zz+t),np.abs(u)*(w+.004)+np.abs(n)*.244+Z*.002,mt,ch=.0005); zz+=t+.002
                a+=w+.01; continue
            t=R.uniform(.014,.042); b=R.uniform(.20,.29); d=R.uniform(.15,.21); mt=mat('sach_%d'%(i:=int(R.integers(6))),color=pal[i],rough=.75); k.box(o+u*(a+t/2)+n*(d/2+.05)+Z*(z+b/2),np.abs(u)*t+np.abs(n)*d+Z*b,mt,ch=.0015,axis=2); a+=t+.0015
# ---------- bốn phòng
def sanh(G):
    k=Khoi('sanh'); W,D=14.4,14.4
    phong(k,W,D,4.3,G,dict(N=['van']*6,S=['van','rem','shoji','shoji','rem','van'],E=['shoji']*3+['van']*2+['rem'],W=['shoji']*6),tran=False)
    k.vach(0); m=G['toi']; tran_o(k,-W/2,W/2,-D/2,D/2,4.32,.9,m,G['tran'])
    for y in np.arange(-5.4,5.5,2.7): k.beam((-W/2,y,4.12),(W/2,y,4.12),.22,.34,m,ch=.015)
    b=D/2-.09; the_ten(k,(-6.2,b,1.32),(1,0,0),4.2,3,G); kamidana(k,(0,b,2.62),(0,-1,0),G,1.7); tranh(k,(.95,b,.72),(1,0,0),.60,1.55,G,G['chu']); gia_shinai(k,(3.0,b,0),(1,0,0),G,13,2.4)
    ke_bogu(k,(W/2-.09,3.6,0),(0,-1,0),G,5,2)
    ban_hoc(k,(-5.9,2.2,0),math.pi/2,G); den_giay(k,(-5.9,3.2,0),G); nem(k,(-5.25,2.2,0),0,G); trong(k,(5.9,-5.8,.95),(-.7,.7,0),G); ghe(k,(-6.6,-3.2,0),math.pi/2,G); ghe(k,(-6.6,-5.3,0),math.pi/2,G); coc_rom(k,(-6.0,5.9,0),0,G); k.done()
def sang_sanh():
    nen((.6,.72,1.),.6); 
    den('AREA',(-8.7,0,1.4),(0,0,1.1),900,(1,.86,.66),16,2.2); den('AREA',(8.7,5,1.4),(0,3,1.),380,(.80,.88,1),8,2.2); den('AREA',(0,-8.7,1.4),(0,0,1),160,(.85,.9,1),5,2.)
    den('SPOT',(-3.5,-1,3.88),(-5.5,7.2,1.6),260,(1,.86,.68),.25,spot=1.0); den('SPOT',(.5,1.5,3.88),(.3,7.2,1.9),300,(1,.86,.68),.25,spot=.85); den('SPOT',(4,1.,3.88),(7.0,1.6,1.2),420,(1,.86,.68),.25,spot=1.1); den('SPOT',(3.4,2.5,3.88),(4.2,7.2,1.),220,(1,.86,.68),.25,spot=.8)
    den('AREA',(0,0,4.0),(0,0,0),190,(1,.88,.72),5,5); den('POINT',(-5.9,3.2,.32),e=16,col=(1,.6,.28),size=.07)
def thaydo(G):
    k=Khoi('phong_thay_do'); W,D,H=7.2,5.4,2.9
    phong(k,W,D,H,G,dict(N=['van','vua','vua','van'],S=['van','van','rem','van'],E=['van','van','van'],W=['cuaso','cuaso','cuaso'])); n=D/2-.09
    chieu(k,-W/2+.1,-.9,-D/2+.1,.9,.055,G,'y'); k.beam((-.88,-D/2+.08,.03),(-.88,.92,.03),.04,.06,G['toi']); k.beam((-W/2+.08,.92,.03),(-.86,.92,.03),.04,.06,G['toi'])
    ke_bogu(k,(.35,n,0),(1,0,0),G,4,2,.76); gia_ao(k,(-2.0,n-.42,0),(1,0,0),2.75,1.72,G,2,[G['ao'],G['ao_trang']])
    gia_shinai(k,(W/2-.09,1.35,0),(0,-1,0),G,5,1.0); ghe(k,(1.9,-.35,0),0,G,1.5)
    # gương đứng
    k.at((W/2-.55,-1.55,0),-math.pi/2+.28); m=G['toi']; 
    for s_ in(-1,1): k.beam((s_*.33,0,.02),(s_*.33,.10,1.78),.045,.04,m); k.beam((s_*.33,-.18,.03),(s_*.33,.24,.03),.045,.05,m)
    for z,y in((.16,.01),(1.74,.097)): k.beam((-.33,y,z),(.33,y,z),.04,.045,m)
    k.add([(-.31,-.004+.012,.18),(.31,.008,.18),(.31,.09,1.72),(-.31,.09,1.72)],[[0,1,2,3]],np.zeros((4,2)),G['guong'],1.); k.end()
    # giỏ tre và khăn tenugui phơi trên dây
    k.cyl((-3.45,-.9,1.98),(-3.45,-2.4,1.98),.008,.008,G['tre'],8)
    for i,(c) in enumerate(((.75,.74,.70),(.05,.09,.25),(.55,.06,.05),(.75,.74,.70))): y=-1.05-.36*i; X=np.linspace(0,1,12); P=np.array([[(-3.45+.012*s_,y-x*.32,1.985-z*.42+.0) for z in(0,.5,1)] for x in X for s_ in(1,)]); P[:,:,0]+=(.012*np.sin(X*11+i))[:,None]*np.array([0,.6,1]); k.grid(P,G['vai'],np.array([[(x*3.2,z*4.2) for z in(0,.5,1)] for x in X]),c)
    for (x,y,r) in((-2.9,-2.15,.24),(-2.25,-2.25,.21)): 
        a=np.arange(49)*2*np.pi/48; ZZ=np.linspace(0,.26,10); P=np.array([[((r*(.86+.14*z/.26)+.006*math.sin(24*t+math.pi*i))*math.cos(t)+x,(r*(.86+.14*z/.26)+.006*math.sin(24*t+math.pi*i))*math.sin(t)+y,z+.057) for t in a] for i,z in enumerate(ZZ)]); k.grid(P,G['tre'],np.zeros((10,49,2)),1.); 
        q=[(x+r*math.cos(t),y+r*math.sin(t),.32) for t in a]; k.tube(q,.012,G['tre'],8,.8,False,False); k.box((x,y,.12),(r*1.25,r*1.2,.10),G['ao_trang'] if r<.23 else G['ao'],ch=.04)
    den_giay(k,(-.55,1.75,0),G,.24,.55); k.done()
def sang_thaydo():
    nen((.6,.72,1.),.5); den('SUN',(-8,-1.5,4.6),(0,0,0),16,(1,.80,.56),ang=.02); den('AREA',(-4.6,0,1.7),(0,0,.9),260,(.95,.92,.9),5,1.4)
    den('SPOT',(1.2,-.6,2.8),(1.9,2.5,1.1),190,(1,.80,.56),.2,spot=1.25); den('SPOT',(-1.6,-.6,2.8),(-2,2.4,1.1),80,(1,.82,.60),.2,spot=1.2); den('AREA',(0,-.4,2.8),(0,0,0),45,(1,.9,.78),2.5,2.5); den('POINT',(-.55,1.75,.28),e=9,col=(1,.6,.28),size=.06)
def hoc(G):
    k=Khoi('phong_hoc'); W,D,H=7.2,7.2,2.9
    phong(k,W,D,H,G,dict(N=['van',('mo',3.6),'van'],S=['van','rem','van','van'],E=['vua','van','van','vua'],W=['shoji','shoji','shoji','shoji']),nen='chieu'); n=D/2
    # tường chính: hốc toko có cửa sổ tròn
    m=G['toi']; r=.78; zc=1.22; a=np.unique(np.concatenate([np.linspace(0,2*np.pi,65),[math.atan2(v,h)%(2*np.pi) for v in(.85,-1.12) for h in(-1.72,1.72)]])); x0,x1,z0,z1=-1.72,1.72,.10,2.07
    def bo(t): c,s_=math.cos(t),math.sin(t); q=min((x1/abs(c)) if abs(c)>1e-6 else 9,((z1-zc) if s_>0 else (zc-z0))/abs(s_) if abs(s_)>1e-6 else 9); return(c*q,n,zc+s_*q)
    P=np.array([[(r*math.cos(t),n,zc+r*math.sin(t)),bo(t)] for t in a]); P=P[::-1]; k.grid(P,G['vua'],np.stack([P[...,0]/2,P[...,2]/2],-1),1.,False)
    k.tube([(r*math.cos(t),n-.01,zc+r*math.sin(t)) for t in a],.035,m,10,1.2,False,False); k.quad((-r,n+.05,zc-r),(2*r,0,0),(0,0,2*r),G['giay'])
    for i in range(1,8): x=-r+2*r*i/8; q=math.sqrt(max(0,r*r-x*x)); k.beam((x,n+.03,zc-q),(x,n+.03,zc+q),.012,.02,G['moc'],tone=.5,caps=False,ch=.001)
    for i in range(1,7): z=-r+2*r*i/7; q=math.sqrt(max(0,r*r-z*z)); k.beam((-q,n+.03,zc+z),(q,n+.03,zc+z),.012,.02,G['moc'],tone=.5,caps=False,ch=.001)
    ke_sach(k,(1.95,n-.09,0),(1,0,0),G,1.5,5); ke_sach(k,(-3.45,n-.09,0),(1,0,0),G,1.5,5); ke_sach(k,(W/2-.09,1.65,0),(0,-1,0),G,3.2,4)
    ban_hoc(k,(0,2.35,0),0,G); nem(k,(0,2.95,.004),0,G)
    for y in(.55,-.85,-2.25):
        for x in(-1.9,0,1.9): ban_hoc(k,(x,y,0),0,G); nem(k,(x,y-.58,.004),R.normal(0,.05),G)
    den_giay(k,(-1.35,2.5,0),G); den_giay(k,(1.35,2.5,0),G); tranh(k,(W/2-.09,-2.0,.62),(0,-1,0),.52,1.35,G,G['chu']); k.done()
def sang_hoc():
    nen((.6,.72,1.),.5); den('AREA',(-4.7,0,1.3),(0,0,.6),420,(1,.84,.62),7,2.); den('AREA',(0,4.6,1.4),(0,0,.8),170,(1,.80,.55),1.7,1.7); den('AREA',(0,0,2.8),(0,0,0),75,(1,.88,.74),3.5,3.5)
    for x in(-1.35,1.35): den('POINT',(x,2.5,.32),e=15,col=(1,.6,.28),size=.07)
    den('SPOT',(1.5,.5,2.8),(3.5,0,1.),60,(1,.8,.56),.2,spot=1.3)
def tap(G):
    k=Khoi('phong_tap'); W,D,H=10.8,9.0,3.5
    phong(k,W,D,H,G,dict(N=['van']*6,S=['van','van','rem','rem','van','van'],E=['van']*5,W=['cuaso']*5)); n=D/2-.09; m=G['toi']
    for y in(-2.25,0,2.25): k.beam((-W/2,y,H-.18),(W/2,y,H-.18),.18,.26,m,ch=.012)
    for x in(-2.9,0,2.9): coc_rom(k,(x,2.55,0),0,G,x!=-2.9)
    gia_shinai(k,(1.9,n,0),(1,0,0),G,11,2.1); gia_shinai(k,(-4.9,n,0),(1,0,0),G,7,1.4); tranh(k,(-.30,n,.72),(1,0,0),.60,1.5,G,G['chu'])
    # gương tường
    for i in range(3): y=2.4-i*1.6; k.quad((W/2-.10,y,.42),(0,-1.5,0),(0,0,1.62),G['guong']); [k.beam((W/2-.11,y+.0,z),(W/2-.11,y-1.5,z),.04,.05,m) for z in(.40,2.05)]; [k.beam((W/2-.11,yy,.40),(W/2-.11,yy,2.05),.05,.04,m) for yy in(y,y-1.5)]
    ghe(k,(-4.7,-3.3,0),0,G,1.3); trong(k,(4.3,-3.4,.9),(-.8,.6,0),G,.36,.62); t=mat('vach')
    for x in(-2.9,0,2.9): k.at((x,2.55,0)); k.add([(-.25,-1.52,.002),(.25,-1.52,.002),(.25,-1.47,.002),(-.25,-1.47,.002)],[[0,1,2,3]],np.zeros((4,2)),t,1.); k.end()
    den_giay(k,(-4.8,-.3,0),G); k.done()
def sang_tap():
    nen((.55,.68,1.),.4); den('SUN',(-8,-3,4.4),(0,0,0),22,(1,.76,.48),ang=.015); den('AREA',(-6.4,0,1.7),(0,0,.9),330,(1,.86,.7),8,1.3)
    den('SPOT',(0,-.8,3.4),(0,2.6,1.),260,(1,.82,.6),.25,spot=1.0); den('SPOT',(2.9,-.8,3.4),(2.9,2.6,1.),130,(1,.82,.6),.25,spot=.9); den('SPOT',(-2.9,-.8,3.4),(-2.9,2.6,1.),130,(1,.82,.6),.25,spot=.9); den('AREA',(0,-1,3.3),(0,0,0),90,(1,.9,.78),4,4); den('POINT',(-4.8,-.3,.32),e=12,col=(1,.6,.28),size=.07)
PH=dict(sanh=(sanh,sang_sanh,[((.9,-4.3,1.85),(.9,3,1.25),58),((-6.6,-6.6,2.),(3,3,1.2),56)],((-.55,-1.9),)),thaydo=(thaydo,sang_thaydo,[((-.6,-2.35,1.5),(.35,2.4,1.05),62),((3.1,-2.2,1.6),(-2.6,1.2,1.),58)],((1.5,.75),)),hoc=(hoc,sang_hoc,[((.9,-3.3,1.75),(-.15,3,.95),62),((-3.2,-3.1,1.7),(2.6,1.5,.8),60)],()),tap=(tap,sang_tap,[((2.0,-3.4,1.9),(-.35,2.6,1.05),58),((-4.9,-3.9,1.8),(2,2.2,1.),56)],((0,.75),)))
if __name__=='__main__':
    t,q=sys.argv[1:3]; lo=len(sys.argv)>3; reset(); G=vlp(); f,s_,V,P=PH[t]; f(G); s_(); print('tam giac',tamgiac())
    if 'n' not in q: 
        if P: nguoi(P,('nam',)); 
        for o in bpy.data.objects:
            if o.name.startswith('nguoi') and o.type=='EMPTY' and t in('sanh','tap'): o.rotation_euler=(0,0,math.pi)
    W,Hh,S=(720,405,20) if lo else (1600,900,110)
    for c in q:
        if c in'12': chup(HERE+f'/r/p_{t}_{c}.png',may(*V[int(c)-1]),W,Hh,S,.45)
    if 's' in q: bpy.ops.wm.save_as_mainfile(filepath=HERE+f'/p_{t}.blend')
