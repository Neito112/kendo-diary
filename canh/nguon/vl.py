# Sinh chất liệu lặp liền mạch cho bối cảnh. Tự làm hoàn toàn bằng số, không dùng ảnh ngoài.
# python3 vl.py [tên...]   ra tex/<tên>_c.jpg, _n.png, _r.jpg
import numpy as np, sys, os
from scipy.ndimage import gaussian_filter as gf, map_coordinates
from scipy.spatial import cKDTree
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex/'); os.makedirs(O,exist_ok=True)
R=np.random.default_rng(11)
def noise(n,s,m=None):
    x=gf(R.standard_normal((m or n,n)),s,mode='wrap'); return x/x.std()
def fbm(n,s,o=4,g=.55,m=None):
    x=0; a=1
    for i in range(o): x=x+a*noise(n,s/2**i,m); a*=g
    return x/x.std()
def srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
def lin(h): h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in(0,2,4)]); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def mix(a,b,t): t=np.clip(t,0,1)[...,None]; return a*(1-t)+b*t
def out(name,c,h,r,mx,my=None,st=1.,alpha=None):
    """c màu tuyến tính, h cao (m), r nhám, mx/my bề rộng, cao của ô (m)"""
    H,W=h.shape; my=my or mx*H/W
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*mx/W)*st; gy=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*my/H)*st
    N=np.stack([-gx,gy,np.ones_like(h)],-1); N/=np.linalg.norm(N,axis=-1,keepdims=True)
    Image.fromarray(((N*.5+.5)*255).round().astype('uint8')).save(O+name+'_n.png')
    im=(srgb(c)*255).round().astype('uint8')
    if alpha is None: Image.fromarray(im).save(O+name+'_c.jpg',quality=93)
    else: Image.fromarray(np.dstack([im,(np.clip(alpha,0,1)*255).astype('uint8')])).save(O+name+'_c.png')
    r=np.clip(r,0,1); z=np.zeros_like(r)
    Image.fromarray((np.stack([z+1,r,z],-1)*255).round().astype('uint8')).save(O+name+'_r.jpg',quality=92)
def cells(n,k,seed,m=None,jit=1.):
    """voronoi lặp: F1, F2-F1, id"""
    r=np.random.default_rng(seed); P=r.random((k,2)); Q=np.concatenate([P+[i,j] for i in(-1,0,1) for j in(-1,0,1)]); m=m or n
    y,x=np.mgrid[0:m,0:n]; X=np.stack([(x+.5)/n,(y+.5)/m],-1).reshape(-1,2); d,i=cKDTree(Q).query(X,k=2)
    return d[:,0].reshape(m,n)*k**.5,(d[:,1]-d[:,0]).reshape(m,n)*k**.5,(i[:,0]%k).reshape(m,n),r
# ---- gỗ: 8 tấm xẻ khác nhau xếp cạnh nhau, mỗi tấm 0.2 m x 3.2 m
def wood(seed=3,knots=5):
    n=256; L=2048; r=np.random.default_rng(seed); G=[];K=[];F=[]
    for k in range(8):
        y,x=np.mgrid[0:L,0:n]; X=(x/n-.5)*.2; Y=y/L
        w=lambda s,a:a*np.interp(Y[:,0],np.linspace(0,1,L),(lambda q:q/q.std())(gf(r.standard_normal(L),s,mode='wrap')))[:,None]
        flat=k%8 in(0,2,5)  # vân núi; còn lại vân thẳng
        cx=(r.uniform(-.03,.03) if flat else r.choice([-1,1])*r.uniform(.12,.3)); d=(.045+.02*np.sin(2*np.pi*(Y+r.random()))+w(150,.006) if flat else .05+w(200,.004))
        kn=np.zeros((L,n)); dx=np.zeros((L,n))
        for _ in range(r.integers(0,2) if knots else 0):
            ky,kx,rr=r.random()*L,r.uniform(-.07,.07),r.uniform(.004,.009); dy=((y-ky+L/2)%L-L/2)*3.2/L; q=np.sqrt((X-kx)**2+(dy*.75)**2); kn=np.maximum(kn,np.clip(1.25-q/rr,0,1)); dx+=np.sign(X-kx+1e-6)*rr*1.1*np.exp(-(q/(rr*3.2))**2)
        rad=np.sqrt((X-cx-dx+w(260,.004))**2+d**2)+.0006*gf(r.standard_normal((L,n)),(60,14),mode='wrap')/.013
        sp=r.uniform(.0028,.0052); t=rad/sp; t=t+.35*np.sin(t*.37+r.random()*6); fr=t%1
        ring=np.where(fr<.86,(fr/.86)**2.6,1-(fr-.86)/.14)*(.75+.35*np.sin(np.floor(t)*2.4+k))
        fib=gf(r.standard_normal((L,n)),(46,.55),mode='wrap'); fib/=fib.std(); fib2=gf(r.standard_normal((L,n)),(160,3),mode='wrap'); fib2/=fib2.std()
        G.append(ring); K.append(kn); F.append(.6*fib+.5*fib2)
    return np.hstack(G),np.hstack(K),np.hstack(F)
def go(names):
    g,k,f=wood(); H,W=g.shape; bl=np.hstack([(lambda q:q)(noise(256,(90,22),2048)) for _ in range(8)]); fine=noise(W,(12,.6),H)
    def mk(name,early,late,knot,rough,rv,relief,fa=.05,ba=.07,st=1.):
        c=mix(lin(early)[None,None],lin(late)[None,None],g*.85)*(1+fa*f+ba*bl)[...,None]; c=mix(c,lin(knot)[None,None],k*.9)
        h=(-g*relief*.0003 if relief<0 else g*relief*.0003)+f*.00003*abs(relief)
        out(name,np.clip(c,0,1),h,rough+rv*(g*.5+.35*f*.3-bl*.25),1.6,3.2,st)
    if 'go_san' in names: mk('go_san','#b98149','#8d5426','#4a2510',.34,.10,.12,.045,.09)
    if 'go_moc' in names: mk('go_moc','#c9a36e','#a37443','#5e351a',.62,.10,.5,.05,.05)
    if 'go_toi' in names: mk('go_toi','#5a3a24','#33200f','#1c100a',.52,.12,.7,.09,.13)
    if 'go_xam' in names:
        cr=np.clip(noise(W,(120,.7),H)-1.9,0,1)
        c=mix(lin('#8d8275')[None,None],lin('#5d5146')[None,None],g*.8)*(1+.11*f+.12*bl+.05*fine)[...,None]; c=mix(c,lin('#33291f')[None,None],np.maximum(k*.8,cr*1.6)); c=mix(c,lin('#7a5a38')[None,None],np.clip(bl*.35-.1,0,.4))
        out('go_xam',c,g*.00035+f*.00012-cr*.0009,.78-.1*g+.05*bl,1.6,3.2)
def vua(_):
    n=2048; a=fbm(n,90,5); b=noise(n,3); s=noise(n,(1,9)); c=lin('#cbb996')[None,None]*(1+.045*a+.03*b+.02*s)[...,None]
    st=np.clip(noise(n,.8)-2.6,0,1); c=mix(c,lin('#8a7348')[None,None],st)
    out('vua',c,b*.00012+noise(n,14)*.0005+s*.00008,.93+.02*b,2.)
def giay(_):
    n=1024; f=np.zeros((n,n)); r=np.random.default_rng(5)
    for i in range(6):
        t=noise(n,(1.1,14) if i%2 else (14,1.1)); f+=np.clip(t-1.6,0,1.5)
    c=lin('#efe6d2')[None,None]*(1+.02*noise(n,60)-.05*np.clip(f,0,1))[...,None]; out('giay',c,f*.00004,.9+0*f,.6)
def chieu(_):  # tatami: sợi cói chạy ngang trục u, ô 0.45 m
    n=1024; y,x=np.mgrid[0:n,0:n]/n; k=96; ph=(y*k)%1; rb=np.sqrt(np.clip(1-(2*ph-1)**2,0,1)); st=(x*28)%1; g=np.exp(-(np.minimum(st,1-st)/.10)**2)
    row=np.random.default_rng(2).standard_normal(k)[np.floor(y*k).astype(int)]; f=noise(n,(.7,30))
    c=mix(lin('#b3a06a')[None,None],lin('#8f8a55')[None,None],.5+.22*row+.15*f)*(.62+.45*rb-.16*g)[...,None]; out('chieu',c,rb*.0009-g*.0005,.72-.08*rb,.45)
def da(_):  # đá hoa cương cũ, có địa y
    n=2048; a=fbm(n,120,6); sp=noise(n,1.4); sp2=noise(n,2.4); c=lin('#8b8880')[None,None]*(1+.10*a+.10*sp)[...,None]; c=mix(c,lin('#3c3b39')[None,None],np.clip(sp2-1.3,0,1)*.7); c=mix(c,lin('#c9c4b8')[None,None],np.clip(-sp2-1.4,0,1)*.7)
    l=fbm(n,40,6,.75); c=mix(c,lin('#5c6148')[None,None],np.clip((l-.7)*1.8,0,.75)); l2=fbm(n,26,6,.8); c=mix(c,lin('#a9ad98')[None,None],np.clip((l2-1.5)*3,0,.6)); c=mix(c,lin('#45423c')[None,None],np.clip(a*.35-.05,0,.5))
    out('da',c,a*.0016+noise(n,6)*.0006+sp*.00022,.86-.04*a,1.6)
def soi(_):  # sỏi trắng xám
    n=2048; h=0; C=np.zeros((n,n,3)); top=np.full((n,n),-1.)
    pal=[lin(x) for x in('#a8a297','#8d887d','#c2bdb1','#77736b','#998c78','#6a6a68')]
    for q,(k,s) in enumerate(((5200,1),(3000,2),(1500,3))):
        f1,e,i,r=cells(n,k,q+20); keep=r.random(k)<(1 if q==0 else .5 if q==1 else .3); z=np.clip(e*1.5,0,1)**.55*(1/k**.5)*.62*r.uniform(.6,1.1,k)[i]*keep[i]+(0 if q==0 else .0012)*(keep[i])*q; pc=np.array(pal)[r.integers(0,6,k)]*r.uniform(.75,1.15,(k,1)); t=z>top; top=np.where(t,z,top); C=np.where(t[...,None],pc[i],C)
    hh=top/top.max(); C=C*(.30+.75*np.clip(hh*1.5,0,1)**.7)[...,None]*(1+.05*noise(n,1.2))[...,None]; C=mix(C,lin('#4a4132')[None,None],np.clip(.28-hh,0,.3)*2.6); out('soi',C,top*1.2*.9,.82+.05*noise(n,2),1.2)
def reu(_):
    n=2048; a=fbm(n,60,6,.7); b=noise(n,1.5); d=noise(n,4); c=mix(lin('#3c4a1e')[None,None],lin('#6d7a34')[None,None],.45+.2*a+.13*b+.12*d); c=mix(c,lin('#3a2c1c')[None,None],np.clip(-a-.75,0,.8)); 
    nd=np.clip(noise(n,(.8,6))-2.1,0,1)+np.clip(noise(n,(5,.8))-2.2,0,1); c=mix(c,lin('#7d4f2a')[None,None],nd*.8); out('reu',c,d*.0028+b*.0011+a*.004,.95+0*a,1.6)
def dat(_):
    n=2048; a=fbm(n,120,7,.66); b=noise(n,1.2); f1,e,i,r=cells(n,2400,4); pb=np.clip(.34-f1,0,1)*(r.random(2400)<.22)[i]; c=lin('#6d5a42')[None,None]*(1+.16*a+.09*b)[...,None]; c=mix(c,lin('#8b8375')[None,None]*r.uniform(.6,1.2,2400)[i][...,None],np.clip(pb*6,0,1))
    nd=np.clip(noise(n,(.8,7))-1.9,0,1)+np.clip(noise(n,(6,.8))-2.,0,1); c=mix(c,lin('#7a4d28')[None,None],nd); out('dat',c,a*.003+b*.0006+pb*.02,.93-.03*a,2.)
def vo(_):  # vỏ tuyết tùng: thớ dọc nâu đỏ, ô 1 m x 2 m
    n=1024; m=2048; a=0
    for sy,sx,g in((110,9,1),(60,4.5,.8),(34,2.2,.55),(16,1.,.3)): q=noise(n,(sy,sx),m); a=a+g*(1-np.abs(q))
    a=(a-a.mean())/a.std(); b=noise(n,(300,60),m); c=mix(lin('#33231a')[None,None],lin('#8a6a52')[None,None],.42+.24*a); c=mix(c,lin('#86796a')[None,None],np.clip(.25+.3*b,0,.55)); g=fbm(n,40,5,.7,m); c=mix(c,lin('#55603a')[None,None],np.clip(g*.5-.45,0,.5)); out('vo',c,a*.0055,.93-.03*a,1.,2.)
def mai(_):  # mái vỏ cây bách (hiwada): lớp mỏng chồng, ô 1 m
    n=1024; y,x=np.mgrid[0:n,0:n]/n; k=40; w=.25*noise(n,(30,60)); ph=(y*k+w)%1; row=np.floor(y*k+w).astype(int)%k; t=noise(n,(14,1.3)); u=np.random.default_rng(3).uniform(.8,1.2,k)[row]
    c=mix(lin('#4d3a2c')[None,None],lin('#7b6853')[None,None],.4+.3*ph+.16*t)*(u*(.45+.6*np.clip(ph*3,0,1)))[...,None]; g=fbm(n,70,6,.7); c=mix(c,lin('#59633a')[None,None],np.clip(g*.6-.25,0,.7)); out('mai',c,ph*.006+t*.0008+np.clip(g,0,2)*.002,.92+0*t,1.)
def dong(_):
    n=1024; a=fbm(n,60,6,.65); c=mix(lin('#2e2a22')[None,None],lin('#6b8a78')[None,None],.35+.28*a); out('dong',c,a*.0004,.6+.12*a,1.)
def vai(_):
    n=512; y,x=np.mgrid[0:n,0:n]/n; w=np.where((np.floor(x*128)+np.floor(y*128))%2==0,np.abs(np.sin(2*np.pi*64*x)),np.abs(np.sin(2*np.pi*64*y))); out('vai',lin('#e8e2d3')[None,None]*(.85+.15*w)[...,None]*(1+.02*noise(n,30))[...,None],w*.0002,.92+0*w,.1)
def rom(_):  # rơm: thớ dọc trục v, ô 0.3 m
    n=1024; a=0
    for sx,g in((3.2,1),(1.6,.7),(.7,.4)): a=a+g*noise(n,(150,sx))
    a/=a.std(); b=noise(n,(300,9)); d=np.clip(noise(n,(60,1.2))-1.7,0,1); c=mix(lin('#8f6d35')[None,None],lin('#d8bc7c')[None,None],.5+.2*a+.12*b); c=mix(c,lin('#4d3818')[None,None],np.clip(-a*.5-.35,0,.7)+d*.4); out('rom',c,a*.0007,.86-.05*a,.3)
def sashiko(_):  # vải áo tập dệt hạt gạo, ô 4 cm
    n=1024; y,x=np.mgrid[0:n,0:n]/n; r=np.floor(y*20); px=(x*10+(r%2)*.5)%1-.5; py=(y*20)%1-.5; g=np.clip(1-(px/.40)**2-(py/.46)**2,0,1)**.5
    w=np.where((np.floor(x*112)+np.floor(y*112))%2==0,np.abs(np.sin(2*np.pi*56*x)),np.abs(np.sin(2*np.pi*56*y))); m=(.55+.75*g)*(.85+.25*w)*(1+.09*noise(n,30)+.05*noise(n,1.2))
    out('sashiko',np.array((.012,.017,.044))[None,None]*m[...,None],g*.00055+w*.00004*(1-g),.9-.04*g,.04)
def da_ghep(_):  # tường thành đá ghép, ô 5 m
    n=2048; q=noise(n,60)*.005; q2=noise(n,60)*.005; r=np.random.default_rng(6); g=11; P=np.array([((i+.5+r.uniform(-.34,.34)+(j%2)*.5)/g%1,(j+.5+r.uniform(-.30,.30))/g) for i in range(g) for j in range(g)]); k=len(P); Q=np.concatenate([P+[i,j] for i in(-1,0,1) for j in(-1,0,1)]); y,x=np.mgrid[0:n,0:n]; X=np.stack([(x+.5)/n+q,((y+.5)/n+q2)],-1).reshape(-1,2); d,i=cKDTree(Q*[1,1.25]).query(X*[1,1.25],k=2,workers=-1); e=((d[:,1]-d[:,0])*g).reshape(n,n); i=(i[:,0]%k).reshape(n,n)
    a=fbm(n,70,6,.6); b=noise(n,1.6); z=np.clip(e/.42,0,1)**.5; t=r.uniform(.72,1.18,k)[i]; hu=r.normal(0,.022,(k,3)); c=lin('#8e897d')[None,None]*(t*(1+.11*a+.07*b))[...,None]*(1+hu[i]); c=mix(c,lin('#5d6549')[None,None],np.clip(fbm(n,50,6,.7)*.7-.45,0,.6)); c=mix(c,lin('#1b1a17')[None,None],np.clip(1.15-e/.11,0,1)); out('da_ghep',c,z*.075+a*.004+b*.0008+r.uniform(-.02,.02,k)[i]*np.clip(e/.2,0,1),.9+0*a,5.)
def ngoi(_):  # ngói âm dương xám, ô 1.2 m: bốn hàng ngói ống
    n=1024; y,x=np.mgrid[0:n,0:n]/n; u=(x*4)%1-.5; ro=np.sqrt(np.clip(1-(u/.23)**2,0,1)); v=(y*4)%1; a=fbm(n,50,5); r=np.random.default_rng(3).uniform(.85,1.15,(4,8)); t=r[np.floor(y*4).astype(int)%4,np.floor(x*8).astype(int)%8]; sag=np.where(ro>0,0,(np.abs(u)-.23)/.27)
    c=lin('#5a6066')[None,None]*(t*(1+.10*a)*(.55+.45*np.clip(ro*1.6+.35*sag,0,1))*(.6+.4*np.clip(np.minimum(v,1-v)*16,0,1)))[...,None]; out('ngoi',c,ro*.055+v*.018+a*.0012,.55+.06*a,1.2)
def co(_):  # cỏ cắt ngắn nhìn từ trên, ô 1.6 m
    n=2048; h=0; r=np.random.default_rng(8)
    for s,g in(((.7,7),1),((7,.7),1),((1,4),.8),((4,1),.8)): h=np.maximum(h,g*np.abs(noise(n,s)))
    a=fbm(n,140,5,.6); b=noise(n,10); c=mix(lin('#2f4a17')[None,None],lin('#7f9a3f')[None,None],.12+.30*h+.07*a+.05*b); c=mix(c,lin('#a29a5c')[None,None],np.clip(.10*a+.12*noise(n,3)-.08,0,.5)); out('co',c,h*.010+b*.002,.92+0*a,1.6)
def _troi(ten,dinh,chan,may,luong,mx=0,seed=5,duoi=None,k=1.15):
    """vòm trời: ảnh trải theo phương vị (ngang) và độ cao 0..90 (dọc)"""
    global R; R=np.random.default_rng(seed); W,H=2048,512; az=np.arange(W)/W*2*np.pi; el=(1-(np.arange(H)+.5)/H)*np.pi/2; az,el=np.meshgrid(az,el); d=np.stack([np.cos(az)*np.cos(el),np.sin(az)*np.cos(el),np.sin(el)],-1); n=1024; f=fbm(n,70,7,.58); g=fbm(n,160,4,.5); p=d[...,:2]/(d[...,2:]+.16)*150; q=lambda F:map_coordinates(F,[(p[...,1]+300)%n,(p[...,0]+500)%n],order=1,mode='grid-wrap'); m=np.clip((q(f)*.7+q(g)*.6+luong)*.8,0,1)*np.clip(el/.10,0,1); t=np.clip(np.sin(el),0,1)**.55
    c=lin(chan)[None,None]*(1-t[...,None])+lin(dinh)[None,None]*t[...,None]; m2=np.clip(m-.35,0,1); mc=lin(may)[None,None]*(1-.35*m2)[...,None]; c=mix(c,mc,m**1.2)
    if duoi is not None: sx=np.array(duoi[0]); sx=sx/np.linalg.norm(sx); z=np.clip(d@sx,0,1); c=c+lin(duoi[1])[None,None]*(z[...,None]**8*.55+z[...,None]**90*.9)
    Image.fromarray((srgb(np.clip(c,0,1))*255).round().astype('uint8')).save(O+ten+'_c.jpg',quality=92)
def troi_xuan(_): _troi('troi_xuan','#2f72bf','#a4cbec','#ffffff',-.12)
def gach(_):  # gạch lát Bát Tràng 30 cm, ô 1.2 m, có rêu ở mạch
    n=2048; y,x=np.mgrid[0:n,0:n]/n; w=noise(n,40)*.0012; u,v=(x+w)*4,(y+w.T)*4; iu,iv=np.floor(u).astype(int)%4,np.floor(v).astype(int)%4; fu,fv=u%1,v%1; e=np.minimum(np.minimum(fu,1-fu),np.minimum(fv,1-fv)); r=np.random.default_rng(12); t=r.uniform(.80,1.16,(4,4))[iv,iu]; hu=r.uniform(-.06,.06,(4,4))[iv,iu]; a=fbm(n,60,6,.62); b=noise(n,1.5); ch=np.clip(noise(n,9)-1.7,0,1)
    c=lin('#a9583a')[None,None]*(t*(1+.13*a+.07*b))[...,None]*np.stack([1+hu,1+0*hu,1-hu],-1); c=mix(c,lin('#6a3a2c')[None,None],np.clip(-a*.35-.1,0,.5)); c=mix(c,lin('#c48f6c')[None,None],ch*.5); g=np.clip(1-(e-.012)/.018,0,1); m=np.clip(fbm(n,70,5,.7)*.6+.35,0,1); c=mix(c,mix(lin('#5b4a3c')[None,None],lin('#4f5d2c')[None,None],m),g); h=np.clip((e-.010)/.03,0,1)**.5; out('gach',c,h*.0045+a*.0009+b*.0002-ch*.0015,.74+.05*a+.15*g,1.2)
def ngoi_hai(_):  # ngói mũi hài đỏ nâu xếp vảy, ô 1.2 m
    n=1024; y,x=np.mgrid[0:n,0:n]/n; K=8; Hh=np.zeros((n,n)); C=np.zeros((n,n,3)); top=np.full((n,n),-9.); r=np.random.default_rng(4); T=r.uniform(.66,1.2,(K,K)); M=np.clip(fbm(n,60,5,.7)*.6-.25,0,.75)
    for k in range(-2,2):   # hàng dưới bị hàng trên che
        v=y*K; row=np.floor(v).astype(int)+k; f=v-row; u=x*K+(row%2)*.5; i=np.floor(u).astype(int)%K; q=u%1-.5; L=1.55-.55*np.abs(q*2)**2.2; ins=(f>=0)&(f<L)&(np.abs(q)<.485); z=np.where(ins,-(f*-.012)*1.+.010*(1-(q*2)**2)*np.clip((L-f)*3,0,1),-9); t=z>top; top=np.where(t,z,top); C=np.where(t[...,None],lin('#8a4630')[None,None]*(T[row%K,i]*(1-.45*np.clip(1-(L-f)/.10,0,1)))[...,None],C)
    top=np.maximum(top,-.01); C=mix(C,lin('#565b3a')[None,None],M); C=C*(1+.06*noise(n,1.4))[...,None]; out('ngoi_hai',C,top*1.1,.80+0*top,1.2)
def troi_chieu(_): _troi('troi_chieu','#3a62a4','#ffae66','#ffbe8a',-.12,seed=9,duoi=((-14,-7,4.2),'#ffb066'))
def troi_dem(_):
    _troi('troi_dem','#0b1530','#2b4068','#4a6088',-.30,seed=21,duoi=((-8,12,9),'#31466e')); p=O+'troi_dem_c.jpg'; a=np.asarray(Image.open(p)).astype(float); H,W=a.shape[:2]; r=np.random.default_rng(4); m=a.mean(2)
    for _i in range(1500): x,y=r.integers(2,W-2),int(H*r.random()**.8*.86); k=r.random()**4*230+30; a[y,x]+=k*np.clip(1.6-m[y,x]/60,0,1)
    d=np.array([-8,12,9.]); d/=np.linalg.norm(d); el=np.arcsin(d[2]); az=np.arctan2(d[1],d[0])%(2*np.pi); cx,cy=az/(2*np.pi)*W,(1-el/(np.pi/2))*H; yy,xx=np.mgrid[0:H,0:W]; q=np.hypot((xx-cx)*np.cos(el)*2*np.pi/W,(yy-cy)*np.pi/2/H); g=noise(512,14); g=np.tile(g,(H//512+1,W//512+1))[:H,:W]; a+=(np.clip((.024-q)/.0025,0,1)*(232+10*g))[...,None]*np.array([1.,.98,.92])+(60*np.exp(-q/.055))[...,None]*np.array([.7,.85,1.]); Image.fromarray(np.clip(a,0,255).astype('uint8')).save(p,quality=93)
def btong(_):  # bê tông xám, lỗ khí nhỏ, vệt loang
    n=1024; a=fbm(n,90,5); b=noise(n,1.3); h=np.clip(noise(n,1.6)-2.7,0,1); c=mix(lin('#8f8f8c')[None,None]*(1+.07*a+.04*b)[...,None],lin('#4c4b49')[None,None],h); out('btong',c,a*.0006+b*.00012-h*.002,.86+.03*a,2.)
def vua_min(_):  # tường sơn mịn, trắng ngà
    n=1024; a=fbm(n,120,4); b=noise(n,1.6); out('vua_min',lin('#e4e0d6')[None,None]*(1+.012*a+.010*b)[...,None],b*.00012,.88+.01*b,2.)
def tuyet(_):  # tuyết: trắng ngả xanh ở chỗ lõm, hạt lấp lánh, ô 2 m
    n=2048; a=fbm(n,90,6,.6); b=noise(n,5); g=noise(n,.9); c=mix(lin('#e9eef5')[None,None],lin('#c3d0e2')[None,None],np.clip(.22-.09*a-.05*b,0,1))*(1+.018*g)[...,None]; out('tuyet',c,a*.0045+b*.0009+g*.00012,.62-.10*np.clip(g-1.6,0,1)*3+.03*a,2.)
ALL=dict(troi_dem=troi_dem,gach=gach,ngoi_hai=ngoi_hai,troi_chieu=troi_chieu,da_ghep=da_ghep,ngoi=ngoi,co=co,troi_xuan=troi_xuan,btong=btong,vua_min=vua_min,tuyet=tuyet,go_san=0,go_moc=0,go_toi=0,go_xam=0,vua=vua,giay=giay,chieu=chieu,da=da,soi=soi,reu=reu,dat=dat,vo=vo,mai=mai,dong=dong,vai=vai,rom=rom,sashiko=sashiko)
if __name__=='__main__':
    q=sys.argv[1:] or list(ALL); go(q)
    for k in q:
        if ALL[k]: ALL[k](0)
    S=300; W=Image.new('RGB',(S*5,S*((len(q)+4)//5)))
    for i,k in enumerate(q): 
        im=Image.open(O+k+'_c.jpg'); w,h=im.size; W.paste(im.crop((0,0,w,min(h,w))).resize((S,S)),(S*(i%5),S*(i//5)))
    W.save(O+'../bang_vl.jpg')
