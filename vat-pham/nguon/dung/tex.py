# Sinh chất liệu lặp liền mạch, đo theo cm thật. Tự làm hoàn toàn, không dùng ảnh ngoài.
import numpy as np
from scipy.ndimage import gaussian_filter as gf
from PIL import Image
R=np.random.default_rng(7); O='tex/'
def noise(n,s): 
    x=gf(R.standard_normal((n,n)),s,mode='wrap'); return x/x.std()
def anis(n,sy,sx):
    x=gf(R.standard_normal((n,n)),(sy,sx),mode='wrap'); return x/x.std()
def nrm(h,cm,name,st=1.0):  # h: cm, cm: bề rộng ô
    n=h.shape[0]; d=cm/n
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*d)*st; gy=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*d)*st
    N=np.stack([-gx,gy,np.ones_like(h)],-1); N/=np.linalg.norm(N,axis=-1,keepdims=True)
    Image.fromarray(((N*.5+.5)*255).round().astype('uint8')).save(O+name+'_n.png')
def srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
def col(base,m,name):
    c=np.array(base)[None,None]*np.asarray(m)[...,None] if np.ndim(m)==2 else m
    Image.fromarray((srgb(c)*255).round().astype('uint8')).save(O+name+'_c.jpg',quality=92)
def orm(ao,r,name,metal=0):
    a=np.stack([np.clip(ao,0,1),np.clip(r,0,1),np.full_like(r,metal)],-1)
    Image.fromarray((a*255).round().astype('uint8')).save(O+name+'_orm.jpg',quality=92)
n=1024; y,x=np.mgrid[0:n,0:n]/n
def weave(k,tw=0):
    a=np.sin(2*np.pi*k*x)*.5+.5; b=np.sin(2*np.pi*k*y)*.5+.5
    if tw: return np.abs(np.sin(np.pi*(k*x+k*y)))
    c=np.where((np.floor(x*k*2)+np.floor(y*k*2))%2==0,np.abs(np.sin(2*np.pi*k*x)),np.abs(np.sin(2*np.pi*k*y))); return c
INDIGO=(.0062,.0085,.0225)
# 1 futon: gân chần chạy ngang (trục u), bước 0.6cm, ô 6cm
w=weave(64); k=10
ph=(y*k)%1; rib=np.sqrt(np.clip(1-(2*ph-1)**2*.98,0,1))
st=(x*12+ (np.floor(y*k)%2)*.5)%1; groove=np.exp(-((np.minimum(ph,1-ph))/.09)**2)
stitch=groove*(np.abs(st-.5)<.33)
puff=.95+.05*np.sin(2*np.pi*(x*12+(np.floor(y*k)%2)*.5))
h=rib*.075*puff+ w*.004+stitch*.02+noise(n,14)*.004
nrm(h,6,'futon'); fade=1+.10*noise(n,40)+.12*anis(n,2,14)
m=(.38+.72*rib)*(.82+.3*w)*fade*(1+stitch*.5); col(INDIGO,np.clip(m,.2,3),'futon'); orm(.45+.55*rib,.86-.05*w,'futon')
# 2 sashiko keikogi: hạt gạo xen kẽ, ô 4cm
kx,ky=10,20
r=np.floor(y*ky); px=(x*kx+(r%2)*.5)%1-.5; py=(y*ky)%1-.5
g=np.clip(1-(px/.40)**2-(py/.46)**2,0,1)**.5
w=weave(56); h=g*.055+w*.004*(1-g)+g*.006*np.sin(2*np.pi*x*160)+noise(n,20)*.003
nrm(h,4,'sashiko'); m=(.55+.75*g)*(.85+.25*w)*(1+.09*noise(n,30)+.05*noise(n,1.2)); col((.012,.017,.044),m,'sashiko'); orm(.5+.5*g,.9-.04*g,'sashiko')
# 3 hishizashi: ô thoi, ô 6cm
a=(x*6+y*6)%1; b=(x*6-y*6)%1; da=np.minimum(a,1-a); db=np.minimum(b,1-b)
ln=np.exp(-(np.minimum(da,db)/.055)**2); dash=(((x-y)*36%1)<.62)*(da<db)+(((x+y)*36%1)<.62)*(db<=da)
w=weave(80); h=ln*dash*.03+w*.004+noise(n,18)*.004; nrm(h,6,'hishi')
col((.012,.017,.044),(.8+.55*ln*dash)*(.8+.3*w)*(1+.09*noise(n,30)),'hishi'); orm(.75+.25*ln,.9-.02*w,'hishi')
# 4 hakama: dệt chéo, ô 3cm
w=weave(60,1); h=w*.005+noise(n,30)*.004; nrm(h,3,'hakama'); col((.0085,.0115,.028),(.75+.4*w)*(1+.07*anis(n,3,40)+.04*noise(n,1)),'hakama'); orm(.85+.15*w,.8+.05*w,'hakama')
# 5 da: lỗ chân lông + nhăn, ô 6cm
from scipy.spatial import cKDTree
def leather(name,base,rough,seed,depth=1):
    P=np.random.default_rng(seed).random((2600,2)); Q=np.concatenate([P+[i,j] for i in(-1,0,1) for j in(-1,0,1)])
    d,_=cKDTree(Q).query(np.stack([x,y],-1).reshape(-1,2),k=2); e=(d[:,1]-d[:,0]).reshape(n,n)*51
    cell=np.clip(e,0,1)**.5; h=cell*.012*depth+noise(n,10)*.006+noise(n,1.5)*.0012; nrm(h,6,name)
    m=(.7+.35*cell)*(1+.12*noise(n,24)+.05*noise(n,3)); col(base,m,name); orm(.8+.2*cell,rough+.06*noise(n,12)-.05*cell,name)
leather('da_den',(.012,.013,.018),.55,1); leather('da_cham',(.0075,.0095,.022),.72,3,.7); leather('da_khoi',(.42,.25,.115),.78,2,.6)
P_=np.random.default_rng(9)
h=noise(n,1.3)*.0016+noise(n,5)*.003+noise(n,14)*.004; nrm(h,6,'da_trang'); col((.70,.64,.52),1+.035*noise(n,26)+.03*noise(n,1.3),'da_trang'); orm(1-0*h,.82+.03*noise(n,12),'da_trang')
# 6 dây bện, ô 2cm
kk=8; a=np.abs(np.sin(np.pi*(x*kk+y*kk))); b=np.abs(np.sin(np.pi*(x*kk-y*kk))); ck=(np.floor(x*kk+y*kk)+np.floor(x*kk-y*kk))%2
br=np.where(ck==0,a,b); h=br*.03+.004*np.sin(2*np.pi*(x+y)*64); nrm(h,2,'day'); col((.013,.017,.040),.5+.7*br,'day'); orm(.5+.5*br,.85+0*br,'day')
# 7 tre: thớ dọc theo v, ô 12cm
fib=anis(n,120,.9)*.5+anis(n,200,3)*.5; blot=noise(n,40); spec=(noise(n,2.2)>2.6)*1.
h=fib*.0011; nrm(h,3,'tre',1)
c=np.stack([.66*(1+.07*fib+.025*blot),.455*(1+.085*fib+.035*blot),.195*(1+.12*fib+.06*blot)],-1)*(1-.25*gf(spec,1.5,mode='wrap')[...,None]); col(None,c,'tre'); orm(1-0*fib,.42+.05*fib,'tre')
c=np.stack([.20*(1+.14*fib+.15*blot),.092*(1+.15*fib+.16*blot),.034*(1+.18*fib+.18*blot)],-1); col(None,c,'tre_hun_khoi')
# 8 carbon: sợi chéo 2x2 mờ dưới nhựa, ô 3cm
q=16; i=np.floor(x*q); j=np.floor(y*q); v=((i+j)%4<2); s=np.where(v,np.sin(np.pi*((x*q)%1)),np.sin(np.pi*((y*q)%1))); fine=np.where(v,np.sin(2*np.pi*x*n/8),np.sin(2*np.pi*y*n/8))
nrm(s*.004+fine*.0004,3,'carbon'); col((.020,.021,.023),(.35+1.6*s*(v*.75+.25))+.15*fine,'carbon'); orm(1+0*s,.26+.06*(1-s),'carbon')
# 9 khăn/vải mộc trắng, ô 3cm
w=weave(70); h=w*.004+noise(n,20)*.004; nrm(h,3,'vai_moc'); col((.80,.79,.75),(.88+.12*w)*(1+.02*noise(n,30)),'vai_moc'); orm(.85+.15*w,.9+0*w,'vai_moc')

h=noise(n,1.6)*.0012+noise(n,4)*.002; nrm(h,8,'da_nguoi')
