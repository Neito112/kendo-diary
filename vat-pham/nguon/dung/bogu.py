from kb import *
from ao import *
import men as men_
def mats_():
    return dict(F=mat('futon',tex='futon',sheen=.03),D=mat('da_cham',tex='da_cham'),B=mat('da_den',tex='da_den'),K=mat('da_khoi',tex='da_khoi'),C=mat('day',tex='day'),S=mat('chi',color=(.016,.022,.055),rough=.8),L=mat('lot',tex='hakama'),N=mat('da_nhat',tex='da_trang',tint=(.036,.044,.082)),DD=mat('day_den',tex='day',tint=(.25,.25,.28)),W=mat('kim_trang',color=(.55,.53,.47),rough=.7),R=mat('kim_do',color=(.42,.014,.012),rough=.6))
def edge_tube(nm,Q,N,off,r,mt,closed=False): return sweep(nm,Q+N*off,circ(r,9,.75),mt,up=N,closed=closed)
def do_(r,mau=(.006,.006,.007),theu='mune_cham',name='do'):
    k=r['k']; M=mats_(); G,cy,zc=torso(r); P=r['pose']; O=[]; Ml=mat('son_'+name,color=mau,rough=.13,coat=1.); Mm=mat('mune_'+theu,tex='/home/user/k/tex/'+theu+'_c.jpg',ntex='/home/user/k/tex/mune_n.png',rough=.36)
    nk=P.T['neck_01'][2]; z0=P.T['spine_01'][2]-3.2*k; zm=z0+21.5*k; zt=min(zm+17.5*k,nk-6*k); g=G.reshape(-1,3); fr=g[(np.abs(g[:,0])<9*k)&(g[:,2]>z0)&(g[:,2]<zt)]; yf=fr[:,1].min()-1.6*k; c0=cy+.5*k; a=16.9*k; b=c0-yf
    TT_=np.linspace(-.1,2.2,240); BG_=np.interp(TT_,[-.1,0,.1,.25,.45,.65,.85,1.05,1.4,1.9,2.2],[.88,.905,.95,1.005,1.055,1.075,1.07,1.045,1.0,.93,.88]); BG_=g1(BG_,6)
    def pt(th,z,off=0.):
        t=(z-z0)/(zm-z0); bg=np.interp(t,TT_,BG_); n=2.25; c,s=np.cos(th),np.sin(th); x=np.sign(s)*np.abs(s)**(2/n)*a*bg; y=-np.sign(c)*np.abs(c)**(2/n)*b*(bg+.03*np.clip(1-t,0,1)); 
        p=np.stack([x,c0+y,z+0*x],-1); q=nrmz(np.stack([x/a**2,y/b**2,0*x],-1)); return p+q*off
    TH=np.linspace(-1,1,97)*math.radians(106)
    # dodai
    ab=np.abs(TH)*180/np.pi; duoi=lambda q:g1(np.interp(q,[0,26,32,37,46,58,76,92,104],[0,.35,1.0,-.2,-1.9,-3.3,-3.5,-1.6,.4]),1.0)*k
    tr=np.interp(ab,[0,30,60,80,95,106],[1.5,1.5,-1.4,-1.6,.6,1.2])*k; top=zm+tr; bot=z0+3.4*k*np.clip((ab-20)/86,0,1)**2
    Q=np.array([pt(TH,bot+(top-bot)*t) for t in np.linspace(0,1,48)]); fl=(gnormals(Q)[20,48]@np.array([0,-1,0]))<0; O.append(sheet('dodai',Q,.6,Ml,M['L'],flip=fl,cm=6)); N=gnormals(Q)*(-1 if fl else 1)
    e=np.concatenate([Q[0],Q[1:-1,-1],Q[-1][::-1],Q[1:-1,0][::-1]]); en=np.concatenate([N[0],N[1:-1,-1],N[-1][::-1],N[1:-1,0][::-1]]); O.append(edge_tube('do_vien',e,en,-.25,.62,M['B'],True)); O.append(stitches('kim_vien',Q[2]+N[2]*.05,N[2],M['W'],step=.85,ln=.55,r=.055))
    # mune: hai sừng cao, nách khoét sâu, hai cánh ôm sườn, mép dưới gãy khúc
    T2=np.linspace(-1,1,181)*math.radians(101); aa=np.abs(T2)*180/np.pi; Hh=min(zt-zm,17.5*k)
    top2=zm+Hh*g1(np.interp(aa,[0,7,17,28,35,40,44,49,56,68,80,93,101],[.70,.72,.83,.96,1.0,.97,.80,.55,.37,.27,.25,.31,.35]),1.6); low2=zm+duoi(aa); rows=[]
    co=np.interp(aa,[0,40,101],[.10,.10,.0])
    for t in np.linspace(0,1,56): rows.append(pt(T2*(1-co*t),low2+(top2-low2)*t,.55))
    Q=np.array(rows); arc=np.concatenate([np.zeros((56,1)),np.cumsum(np.linalg.norm(np.diff(Q,axis=1),axis=-1),1)],1); arc-=arc[:,90:91]; uv=np.stack([.5+arc/(66*k),(Q[...,2]-zm+5*k)/(24*k)],-1); fl=(gnormals(Q)[10,90]@np.array([0,-1,0]))<0; O.append(sheet('mune',Q,.75,Mm,M['L'],flip=fl,uv=uv)); N=gnormals(Q)*(-1 if fl else 1)
    e=np.concatenate([Q[0],Q[1:-1,-1],Q[-1][::-1],Q[1:-1,0][::-1]]); en=np.concatenate([N[0],N[1:-1,-1],N[-1][::-1],N[1:-1,0][::-1]]); O.append(edge_tube('mune_vien',e,en,-.32,.50,M['B'],True))
    O.append(stitches('kim_mune',Q[3]+N[3]*.06,N[3],M['W'],step=1.0,ln=.62,r=.065)); O.append(stitches('kim_mune2',Q[-4]+N[-4]*.06,N[-4],M['B'],step=.6,ln=.42,r=.07))
    # dây
    N0=gnormals(G); N0*=np.sign((N0*(G-[0,cy,zc])).sum(-1).mean()); kd=surf(G[:,:-1],N0[:,:-1]); ymax=g[:,1].max(); hi=int(np.argmin(np.abs(aa[:90]-36)))
    for sg in(1,-1):
        h=Q[-4,180-hi] if sg>0 else Q[-4,hi]; h=h if h[0]*sg>0 else h*[-1,1,1]; O.append(tube('chichi',spline([h+[-.5*sg,-.7,-1.0],h+[-1.1*sg,-1.2,1.2],h+[0,-.9,3.1],h+[1.1*sg,-1.2,1.2],h+[.5*sg,-.7,-1.0]],40),.30,M['B']))
        for d in(0,.75):
            sh=np.array([sg*(10.5*k+d),cy-1,nk-1.5*k]); C=spline([h+[d*sg,-.8,.8],h+[sg*(d+.2),1.0,5.0*k],sh+[0,-3,2],sh+[0,4*k,1],[sg*(7*k),ymax-1.5,nk-9*k],[0,ymax,nk-21*k-d],[-sg*9*k,ymax-1,z0+19*k],[-sg*15.2*k,cy+6*k,z0+14*k]],120)
            m=np.arange(120)>18; S,_=snap(kd,C,1.75,3); C[m]=S[m]; C=g1(C,2.2,axis=0,mode='nearest'); O.append(tube('do_himo',C,.44,M['C'],n=9,uvr=1.7))
        C=spline([h+[0,-1.9,1.0],h+[sg*1.6,-2.4,2.0],h+[sg*2.6,-2.1,.2],h+[sg*.6,-1.9,.6]],24,True); O.append(tube('do_no',C,.36,M['C'],closed=True,uvr=1.7)); O.append(tube('do_duoi',spline([h+[0,-1.9,.8],h+[sg*.8,-2.5,-2.5],h+[sg*1.0,-2.5,-7]],20),.36,M['C'],uvr=1.7))
        e0=pt(np.array([sg*math.radians(103)]),z0+4.5*k,.2)[0]; C=spline([e0,[sg*13*k,cy+9*k,z0+4*k],[sg*5*k,ymax+1.2,z0+3.5*k],[0,ymax+1.8,z0+3.4*k]],40); O.append(tube('do_himo_duoi',C,.36,M['C'],uvr=1.7)); b0=np.array([0,ymax+1.8,z0+3.4*k]); O.append(tube('do_no2',spline([b0,b0+[sg*3,1,1.4],b0+[sg*5.4,.8,-.6],b0+[sg*2.4,.8,-1]],26,True),.36,M['C'],closed=True,uvr=1.7)); O.append(tube('do_duoi2',spline([b0,b0+[sg*1.4,.9,-3],b0+[sg*2,.7,-9]],20),.36,M['C'],uvr=1.7))
    r['do']=dict(pt=pt,z0=z0); return join(name,O)
def tare(r,theu=(.016,.022,.055),name='tare',ten=True):
    k=r['k']; M=mats_(); O=[]; Mt=mat('chi_tare_'+name,color=theu,rough=.8); A=np.concatenate([r['hk']['l'],r['hk']['r']],1); z0=r['do']['z0']; zb1=z0+1.6*k; zb0=zb1-9.2*k
    zs=np.linspace(zb1,zb0-29*k,40); aa=np.linspace(0,2*np.pi,181)[:-1]; allp=A.reshape(-1,3); c=np.array([0,allp[np.abs(allp[:,2]-zb0)<4][:,1].mean()]); R=[]; pv=np.zeros(180)
    for z in zs:
        q=allp[np.abs(allp[:,2]-z)<1.6*k][:,:2]; R.append(np.maximum(poly_at(q,aa,c),pv)); pv=R[-1]*.998
    R=np.array(R); R=np.concatenate([gf(np.concatenate([R[:,-20:],R,R[:,:20]],1),(2,5))[:,20:-20]],0); from scipy.interpolate import RegularGridInterpolator
    RI=RegularGridInterpolator((zs[::-1],np.concatenate([aa,[2*np.pi]])),np.concatenate([R,R[:,:1]],1)[::-1],bounds_error=False,fill_value=None)
    Rm=float(RI((zb0,1.5*np.pi)))
    def P(s,z,off):  # s: cm theo vòng hông, 0 = giữa trước
        th=(1.5*np.pi+np.asarray(s)/(Rm*1.12))%(2*np.pi); z=np.broadcast_to(z,th.shape); rr=RI(np.stack([z,th],-1))+off; return np.stack([c[0]+np.cos(th)*rr,c[1]+np.sin(th)*rr,z],-1)
    def tam(sc,wf,h,top,off,tilt):
        """tấm vải chần cứng: mặt phẳng treo ở đai, tựa điểm nhô nhất của hakama, không uốn theo hông"""
        th=(1.5*np.pi+sc/(Rm*1.12))%(2*np.pi); n=np.array([np.cos(th),np.sin(th),0.]); t=np.array([-np.sin(th),np.cos(th),0.]); p0=P(np.array([sc]),top,0.)[0]; L=np.linspace(0,h,24); s=np.array([((P(sc+np.linspace(-wf(l/h)/2,wf(l/h)/2,15),top-l,0.)-p0)@n).max() for l in L]); d0=s[:5].max()+off; sl=max(((s[5:]+off-d0)/L[5:]).max(),tilt/h); sl=min(sl,.32)
        return lambda x,l,e=0.: p0+n*(d0+sl*np.asarray(l)[...,None]+np.asarray(e)[...,None] if np.ndim(l) else d0+sl*l+e)+t*np.asarray(x)[...,None]-np.array([0,0,1.])*(np.asarray(l)[...,None] if np.ndim(l) else l)
    def panel(nm,w0,w1,h,sc,off,top,mt,rr=2.0,n1=40,n2=40,uvf=None,th=.9,tilt=0.,T=None):
        rows=[]
        for q in np.linspace(0,1,n1)**.9:
            l=q*h; w=(w0+(w1-w0)*q)/2; dd=h-l; w=w-(rr-math.sqrt(max(rr*rr-(rr-dd)**2,0)) if dd<rr else 0); s=np.linspace(-w,w,n2); rows.append(P(sc+s,top-l,off+tilt*q) if T is None else T(s,l))
        Q=np.array(rows); cen=np.array([c[0],c[1],0]); fl=(gnormals(Q)*(Q-cen)*[1,1,0]).sum()<0; X=np.array([np.linspace(-1,1,n2)*(w0+(w1-w0)*q)/2 for q in np.linspace(0,1,n1)]); Y=np.linspace(0,h,n1)[:,None]*np.ones(n2); uv=np.stack([X/6,-Y/6],-1) if uvf is None else uvf(X,Y); O.append(sheet(nm,Q,th,mt,M['L'],flip=fl,uv=uv)); return Q,gnormals(Q)*(-1 if fl else 1)
    def vienda(Q,N,rad=.7):
        e=np.concatenate([Q[:,0],Q[-1,1:-1],Q[:,-1][::-1]]); n=np.concatenate([N[:,0],N[-1,1:-1],N[:,-1][::-1]]); O.append(edge_tube('tare_vien',e,n,-.35,rad,M['N']))
    def bind(Q,N,rad=.5):
        e=np.concatenate([Q[:,0],Q[-1,1:-1],Q[:,-1][::-1]]); n=np.concatenate([N[:,0],N[-1,1:-1],N[:,-1][::-1]]); O.append(edge_tube('tare_vien',e,n,-.42,rad,M['D'])); O.append(stitches('tare_chi',np.concatenate([Q[2:-3,3],Q[-3,4:-4],Q[2:-3,-4][::-1]])+.05*np.concatenate([N[2:-3,3],N[-3,4:-4],N[2:-3,-4][::-1]]),np.concatenate([N[2:-3,3],N[-3,4:-4],N[2:-3,-4][::-1]]),M['S'],step=.75,ln=.55,r=.07,ang=.5))
    def mieng(nm,sc,wf,h,off,top,tilt,mask,mt,lo=0.,n=130,nang=.10,T=None):
        """miếng da đắp: chỉ giữ ô nằm trong mask(x,y), y tính từ mép trên"""
        q=np.linspace(lo,1,n); rows=[P(sc+np.linspace(-1,1,n)*wf(u)/2,top-u*h,off+tilt*u+nang) if T is None else T(np.linspace(-1,1,n)*wf(u)/2,u*h,nang) for u in q]; Q=np.array(rows); X=np.array([np.linspace(-1,1,n)*wf(u)/2 for u in q]); Yy=(q*h)[:,None]*np.ones(n); cen=np.array([c[0],c[1],0]); fl=(gnormals(Q)*(Q-cen)*[1,1,0]).sum()<0; F=faces(n,n,flip=fl); xm=X.reshape(-1)[F].mean(1); ym=Yy.reshape(-1)[F].mean(1); F=F[mask(xm,ym)]
        us,inv=np.unique(F,return_inverse=True); O.append(mesh(nm,Q.reshape(-1,3)[us],inv.reshape(F.shape),np.stack([X/6,-Yy/6],-1).reshape(-1,2)[us],mt))
    def goc(w,h):
        def f(x,y): dx=w/2-np.abs(x); dy=h-y; a=np.arctan2(dy,dx); rc=2.7*k; return (np.hypot(dx,dy)<(4.3+.75*np.abs(np.sin(a*3)))*k)&((dx>rc)|(dy>rc)|(np.hypot(rc-dx,rc-dy)<rc-.15))
        return f
    def may(w,y0):
        return lambda x,y:(y>y0*k-1.5*k)&(y<y0*k+(.5+2.3*np.abs(np.cos(np.pi*1.5*x/w*2/1.0*.5))**.7)*k)
    def cuon(sc,wf,h,off,top,tilt,ys,T):  # dây cuộn ngang trên vạt
        for y in ys: u=y/h; w=wf(u)*.84; x=np.linspace(-w/2,w/2,46); O.append(tube('dan',T(x,y,.16),np.interp(np.abs(x),[0,w/2-.5,w/2],[.44,.44,.2])*k,M['DD'],n=8,uvr=1.7))
    for sg in(1,-1):
        sc=sg*9.6*k; h=21*k; wf=lambda u:(12.6+3.0*u)*k; T=tam(sc,wf,h,zb0+1.0,.6,0); Q,N=panel('kodare',wf(0),wf(1),h,sc,.8,zb0+1.0,M['F'],rr=2.4*k,T=T); vienda(Q,N,.62); cuon(sc,wf,h,.8,zb0+1.0,0,np.array([3.2,4.5,5.8,7.1,8.4])*k,T); mieng('goc_da',sc,wf,h,.8,zb0+1.0,0,goc(wf(1),h),M['N'],.6,T=T); mieng('may_da',sc,wf,h,.8,zb0+1.0,0,may(wf(.5),11.6),M['N'],.35,T=T)
    for sc in(0,19.4*k,-19.4*k):
        h=24*k; wf=lambda u:(14.6+4.4*u)*k; of=2.1 if sc else 2.3; T=tam(sc,wf,h,zb0+1.2,of,2.2*k if sc else 1.4*k); Q,N=panel('odare',wf(0),wf(1),h,sc,of,zb0+1.2,M['F'],rr=2.6*k,T=T); T0=T; vienda(Q,N,.72)
        if sc or not ten: cuon(sc,wf,h,of,zb0+1.2,1.3,np.array([3.0,4.4,5.8,7.2,8.6])*k,T); mieng('may_da',sc,wf,h,of,zb0+1.2,1.3,may(wf(.5),12.2),M['N'],.35,T=T)
        mieng('goc_da',sc,wf,h,of,zb0+1.2,1.3,goc(wf(1),h),M['N'],.6,T=T)
    # đai bụng
    Q,N=panel('daibung',56*k,56*k,9.2*k,0,2.6,zb1,M['F'],rr=.6,n1=14,n2=110,th=1.2)
    for i in(0,-1): O.append(edge_tube('dai_vien',Q[i],N[i],-.45,.5,M['D']))
    for u in(-1,1,-3,3): mieng('dai_da',u*8.2*k,lambda q:15*k,9.2*k,2.6,zb1,0,lambda x,y:np.hypot(x/1.5,(y-4.6*k))<(2.5+.55*np.cos(4*np.arctan2(y-4.6*k,x/1.5)))*k,M['D'],nang=.12)
    s_=np.arange(-27*k,27*k,.75*k); zz=P(s_,zb0+.55*k+.32*k*np.where(np.arange(len(s_))%2,1,-1),2.95); O.append(tube('kim_do',np.repeat(zz,2,0)[1:-1]+0,.085,M['R'],n=6))
    for sg in(1,-1):
        s=np.linspace(27*k,Rm*1.12*np.pi,40)*sg; C=P(s,zb0+4.5*k,2.0); up=nrmz((C-np.array([c[0],c[1],0]))*[1,1,0]); O.append(sweep('tare_himo',C,[(.15,1.2),(.2,0),(.15,-1.2),(-.15,-1.2),(-.15,1.2)],M['L'],up=up))
    if ten:
        T=ten_theu(); Mz=mat('zekken_'+name,tex=T,ntex='/home/user/k/tex/da_cham_n.png',rough=.75); wz,hz=14.8*k,25.5*k; uf=lambda X,Y:np.stack([.5+X/wz,1-Y/hz],-1); OO=O; O=[]; T=tam(0,lambda u:wz,hz,zb0+2.2*k,3.3,2.0*k); Q,N=panel('zekken',wz,wz,hz,0,3.4,zb0+2.2*k,Mz,rr=.25,uvf=uf,th=.3,T=T); O.append(stitches('zk_chi',np.concatenate([Q[1:-1,1],Q[1:-1,-2][::-1]])+0,np.concatenate([N[1:-1,1],N[1:-1,-2][::-1]]),mat('chi_trang',color=(.7,.68,.6),rough=.8),step=.6,ln=.4,r=.05)); return join(name,OO),join('zekken',O)
    return join(name,O)
def ten_theu(tren='NHẬT KÝ KENDO',giua='KENSHI',p='/home/user/k/tex/zekken_mau_c.jpg'):
    from PIL import Image,ImageDraw,ImageFont
    im=Image.open('/home/user/k/tex/da_cham_c.jpg').resize((512,512)); W=Image.new('RGB',(1024,1416)); [W.paste(im,(x,y)) for x in(0,512) for y in(0,512,1024)]; d=ImageDraw.Draw(W); F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s); col=(232,229,218)
    d.text((512,170),tren,font=F(86),fill=col,anchor='mm'); s=250
    while F(s).getlength(giua)>860: s-=4
    d.text((512,720),giua,font=F(s),fill=col,anchor='mm'); d.line((120,300,904,300),fill=col,width=7); W.save(p,quality=92); return p
def kote(r,name='kote',mau=None):
    k=r['k']; M=mats_(); P=r['pose']; res=[]; Dk=M['D'] if not mau else mat('da_kote_'+name,tex='da_trang',tint=mau); g0,h=P.sword
    for sd,sg,g in(('l',1,g0),('r',-1,g0+h*25.5)):
        O=[]; W=P.T['hand_'+sd]; E=P.T['lowerarm_'+sd]; f=nrmz(P.R['hand_'+sd]@nrmz(r['J']['middle_01_'+sd][0]-r['J']['hand_'+sd][0])); f=nrmz(f-(f@h)*h); p=np.cross(f,h); v=W-g; p=p if v@p<0 else -p   # p: phía lòng bàn tay
        kk=k**.5; X=lambda a,b,c=0:g+f*a*kk+p*b*kk+h*c*kk
        # bàn tay (atama)
        C=spline([X(-9.2,-3.3,-.6),X(-6.2,-4.0,-.3),X(-2.8,-4.5),X(.6,-4.3),X(3.6,-2.9),X(4.7,-.2),X(3.6,2.6),X(1.0,3.7),X(-1.0,3.5)],64); a=np.linspace(0,2*np.pi,33)[:-1]; q=np.linspace(0,1,64)
        wi=np.interp(q,[0,.12,.4,.75,.93,1],[4.0,4.7,5.3,5.0,4.4,2.6]); tk=np.interp(q,[0,.12,.35,.6,.9,1],[2.9,3.0,3.05,2.5,1.9,.7]); t,_,_=frames(C); up=np.cross(h,t); up=nrmz(up); cen=X(0,0); s_=np.sign(((C-cen)*up).sum(-1).mean()); up=up*s_
        se=np.stack([np.sign(np.cos(a))*np.abs(np.cos(a))**.8,np.sign(np.sin(a))*np.abs(np.sin(a))**.72],-1); o=sweep('atama',C,se,Dk,up=up,scale=np.stack([tk*kk,wi*kk],-1)); 
        # mặt trong: da khói
        o.data.materials.append(M['K']); 
        cc=cKDTree(C)
        for pl in o.data.polygons:
            x=np.array(pl.center)*100; i=cc.query(x)[1]; pl.material_index=1 if (x-C[i])@up[i]<-.3*tk[i] and i>6 else 0
        O.append(o); 
        # đường nối da giữa các ngón trên mu tay
        for i in(16,27,38): 
            aa=np.linspace(-1.15,1.15,40); L_=C[i]+up[i]*(tk[i]*kk*np.sign(np.cos(aa))*np.abs(np.cos(aa))**.8+.03)[:,None]+np.cross(t[i],up[i])*(wi[i]*kk*np.sign(np.sin(aa))*np.abs(np.sin(aa))**.72)[:,None]; O.append(tube('noi',L_,.13,M['B'],n=7))
        # ngón cái
        C2=spline([X(-8.0,-1.8,2.6),X(-5.2,-1.4,4.2),X(-2.6,.6,5.3),X(-.2,3.0,5.0),X(2.2,4.3,3.9),X(3.7,4.2,2.9)],40); q=np.linspace(0,1,40); rr=np.interp(q,[0,.3,.7,.92,1],[1.75,1.85,1.75,1.45,.6])*kk; O.append(tube('cai',C2,rr,Dk,n=18)); 
        # cổ tay: hai cuộn namako
        ax=nrmz(E-W); L=np.linalg.norm(E-W); B=nrmz(np.cross(ax,h)); A2=np.cross(B,ax)
        def ring(d,ra,rb,n=64,sh=0): 
            a=np.linspace(0,2*np.pi,n+1)[:-1]; return W+ax*d+(B[None]*np.cos(a)[:,None]*ra+A2[None]*np.sin(a)[:,None]*rb)+p*sh
        for d,rt,R_,m_ in((-4.0,1.75,3.5,Dk),(-1.9,1.55,3.75,Dk),(-.1,1.35,3.6,Dk)): O.append(tube('namako',ring(d*kk,R_*kk*.98,R_*kk*1.08),rt*kk,m_,n=14,closed=True))
        dv=np.linspace(.6,4.4,16); Rv=np.interp(dv,[.6,1.6,2.6,3.6,4.4],[4.7,4.35,4.1,4.45,4.9]); a_=np.linspace(0,2*np.pi,97); 
        Qv=np.array([W+ax*(x*kk)+(B[None]*np.cos(a_)[:,None]+A2[None]*np.sin(a_)[:,None]*1.06)*((Rq+.16*np.sin(a_*22)*math.exp(-((x-2.3)/1.2)**2))*kk)[:,None] for x,Rq in zip(dv,Rv)]); fl=((gnormals(Qv)*(Qv-(W+ax*2.5))).sum())<0; O.append(sheet('kegasane',Qv,.35,Dk,M['L'],flip=fl)); Nv=gnormals(Qv)*(-1 if fl else 1)
        jv=int(np.argmin((Qv[8]-W)@p)); 
        for u in(-18,-11,-4,4,11,18):
            jj=(jv+u)%96; cc_=Qv[3:13,jj]+Nv[3:13,jj]*.22
            for e_ in(-.17,.17): O.append(tube('kagari',cc_+np.cross(ax,Nv[8,jj])*e_,.20*kk,M['DD'],n=7,uvr=1.7))
        # ống tsutsu
        Lt=17.5*k; d=np.linspace(4.2*kk,4.2*kk+Lt,36); ra=np.interp(d,[d[0],d[6],d[-1]],[4.9,5.3,6.3])*kk; rb=ra*1.06; Q=np.array([np.concatenate([ring(x,u,v_),ring(x,u,v_)[:1]]) for x,u,v_ in zip(d,ra,rb)]); cx=W+ax*d.mean(); vat=nrmz(Q[-1]-(W+ax*d[-1]))@p; Q+=ax*((-vat)*1.9*k*np.linspace(0,1,36)[:,None]**1.5)[...,None]
        fl=((gnormals(Q)*(Q-cx)).sum())<0; O.append(sheet('tsutsu',Q,.95,M['F'],M['L'],flip=fl)); N=gnormals(Q)*(-1 if fl else 1)
        O.append(edge_tube('tsutsu_vien',Q[-1,:-1],N[-1,:-1],-.45,.55,M['D'],True)); O.append(stitches('tsutsu_chi',Q[-4]+N[-4]*.05,N[-4],M['S'],step=.75,ln=.55,r=.07,ang=.5))
        # dây phía lòng tay
        j=int(np.argmax((Q[17]-cx)@p)); zz=[]
        for i,ii in enumerate(range(4,33,4)): jj=(j+(2 if i%2 else -2))%64; zz.append(Q[ii,jj]+N[ii,jj]*.3)
        O.append(tube('kote_himo',spline(zz,70),.26,M['C'],n=8,uvr=1.2))
        res.append(join(name+'_'+sd,O))
    return res
def headframe(r):
    V=r['P1']; w=r['wm'][:,r['names'].index('head')]; H=V[w>.9]; eye=r['pose'].T['head']; J=r['J']; return H
def men(r,**kw):
    e=next(p for p in r['parts'] if '_Eyes' in p.name); E=getco(e); P=r['pose']; hd=r['names'].index('head'); w=np.zeros((len(E),len(r['names']))); w[:,hd]=1; E=P.skin(E,w,r['names']); H=headframe(r); ez=E[:,2].mean(); fh=H[np.abs(H[:,2]-(ez+5*r['k']))<1.0]; s=.955 if r['k']>.97 else .925
    o=men_.build('doi',**kw); org=np.array([0,fh[:,1].min()+7.1*s,ez-1.9*s]); r['men_org']=(org,s); V=getco(o)*s+org; setco(o,V); return o
def tenugui(r,tx='khan_song',name='tenugui'):
    H=headframe(r); k=r['k']; e=ConvexHull(H).equations; ez=H[:,2].max()-10.2*k; cy=H[:,1].mean()+1; rows=[]; th=np.linspace(0,2*np.pi,97)+np.pi/2; zb=lambda t:ez+3.0*k-(1-np.cos(t-1.5*np.pi+np.pi))*0-9.5*k*(.5+.5*np.sin(t))**2
    c=np.array([0,cy,ez]); 
    for f in np.linspace(0,1,40):
        el=np.arctan2(zb(th)-ez,9.5*k)*(1-f)+math.radians(89)*f; d=np.stack([np.cos(th)*np.cos(el),np.sin(th)*np.cos(el),np.sin(el)],-1); t=np.array([hullray(e,c,x[None])[0] for x in d]); rows.append(c+d*(t+.45+1.2*(1-f)*np.clip(np.sin(th),0,1))[:,None])
    Q=np.array(rows); Q[:,:-1]=gf(Q[:,:-1],(1.2,1.5,0),mode=('nearest','wrap','nearest')); Q[:,-1]=Q[:,0]; N=gnormals(Q); s=np.sign((N*(Q-c)).sum(-1).mean()); N*=s; rg=np.random.default_rng(4); w=gf(rg.standard_normal(Q.shape[:2]),(2,7),mode=('nearest','wrap'))*6*.28; w[:,-1]=w[:,0]; Q=Q+N*w[...,None]; Mt=mat('khan_'+tx,tex='/home/user/k/tex/'+tx+'_c.jpg',ntex='/home/user/k/tex/vai_moc_n.png',rough=.9); Mt['cm']=18.; ar=np.concatenate([np.zeros((1,97)),np.cumsum(np.linalg.norm(np.diff(Q[::-1],axis=0),axis=-1),0)])[::-1]; uvk=np.stack([.5+ar*np.cos(th)/18,.5+ar*np.sin(th)/18],-1); O=[sheet('khan',Q,.2,Mt,flip=s<0,uv=uvk)]
    # dải quấn ngang trán, vắt chéo ra trước
    for sh,of in((0,.1),(1.6*k,.3)):
        i=3; C=Q[i,:-1]+N[i,:-1]*of+np.array([0,0,sh]); C[:,2]+=.8*np.sin(th[:-1]*1+of*3); O.append(sweep('khan_dai',C,[(.12,1.5),(.3,.6),(.12,-.1),(.26,-.8),(.1,-1.5),(-.1,-1.5),(-.1,1.5)],Mt,closed=True,up=N[i,:-1]))
    o=join(name,O); return o
def khan_tex():
    from PIL import Image
    n=1024; y,x=np.mgrid[0:n,0:n]/n; q=6; L=np.zeros((n,n)); done=np.zeros((n,n),bool)
    for row in range(-1,2*q+3):           # sóng seigaiha truyền thống
        cy=row/(2*q); 
        for cx in np.arange(-1,q+2)/q+((row%2)*.5/q):
            d=np.hypot(x-cx,(y-cy))*q; m=(d<.5)&(y<=cy)&~done if 0 else (d<.5)&~done; a=(np.floor(d/.5*4)%2==0); L=np.where(m,a,L); 
        for cx in np.arange(-1,q+2)/q+((row%2)*.5/q): done|=(np.hypot(x-cx,y-cy)*q<.5)&False
    def s(c): c=np.asarray(c); return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
    # vẽ chồng từ trên xuống
    L=np.ones((n,n))
    for row in range(-2,2*q+3):
        cy=row/(2*q)
        for cx in np.arange(-1,q+2)/q+((row%2)*.5/q):
            d=np.hypot(x-cx,y-cy-.5/q)*q; m=d<.5; L=np.where(m,(np.floor(d/.5*3.999)%2==1)*1.,L)
    w=np.asarray(Image.open('/home/user/k/tex/vai_moc_c.jpg').convert('L').resize((n,n)))/255.
    from scipy.ndimage import gaussian_filter as g; L=g(L,1.)
    for nm,A,B in(('khan_song',(.72,.71,.66),(.012,.022,.075)),('khan_do',(.74,.71,.65),(.30,.02,.02)),('khan_tron',(.76,.75,.70),(.70,.69,.64))):
        c=np.array(A)*L[...,None]+np.array(B)*(1-L[...,None]); Image.fromarray((np.clip(s(c)*(.80+.24*w[...,None]),0,1)*255).astype('uint8')).save(f'/home/user/k/tex/{nm}_c.jpg',quality=92)
