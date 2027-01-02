# Da mune: ô chìm, mây nổi, gờ hai cánh. Khung 66 x 24 cm, đáy ở zm-5 cm
import os; os.chdir('/home/user/k')
import numpy as np; from PIL import Image,ImageDraw; from scipy.ndimage import gaussian_filter as gf; from scipy.interpolate import make_interp_spline
S=31; Wc,Hc=66,24; W,H=Wc*S,Hc*S; ss=2
Y,X=np.mgrid[0:H,0:W]/S; X=X-Wc/2; Y=Hc-5-Y
def ve(curves,w):
    im=Image.new('L',(W*ss,H*ss)); d=ImageDraw.Draw(im)
    for c in curves:
        p=[((x+Wc/2)*S*ss,(Hc-5-y)*S*ss) for x,y in c]; d.line(p,fill=255,width=int(w*S*ss),joint='curve')
        for q in(p[0],p[-1]): R=w*S*ss/2; d.ellipse((q[0]-R,q[1]-R,q[0]+R,q[1]+R),fill=255)
    return np.asarray(im.resize((W,H),3))/255.
def xoan(cx,cy,r,a0,n,dr): t=np.linspace(0,1,60); a=a0+dr*2*np.pi*n*t; q=r*(1-.78*t); return list(zip(cx+q*np.cos(a),cy+q*np.sin(a)))
def cong(p): p=np.array(p,float); t=np.linspace(0,1,len(p)); return [tuple(x) for x in make_interp_spline(t,p,k=min(3,len(p)-1))(np.linspace(0,1,70))]
may=[]
for cx in(-9.2,0,9.2):
    for s in(1,-1):
        may+=[[(cx+s*(x-cx),y) for x,y in xoan(cx+1.55,3.6,1.25,np.pi*.5,1.15,-1)],cong([(cx,2.5),(cx+s*1.2,2.05),(cx+s*2.6,2.35),(cx+s*3.4,3.3),(cx+s*4.4,3.0)])]
    may.append(cong([(cx-1.5,4.9),(cx,5.75),(cx+1.5,4.9)]))
ngang=[[(-15,y),(15,y)] for y in(.75,1.3,6.5)]
canh=[[(s*x,y) for x,y in cong([(14.4,6.3-j*1.35),(17.6,2.6-j*1.15),(22.5,.2-j*.85),(27.5,1.1-j*.95),(32.5,4.2-j*1.2)])] for s in(1,-1) for j in range(4)]
m1=ve(may,.34); m2=ve(ngang+canh,.30); rg=np.random.default_rng(3); ns=gf(rg.standard_normal((H,W)),1.2); ns/=ns.std(); ns2=gf(rg.standard_normal((H,W)),6); ns2/=ns2.std()
o=(np.abs(np.sin(np.pi*X/.40))*np.abs(np.sin(np.pi*Y/.40)))**.55; vung=1/(1+np.exp(-(Y-6.9)*14))*(1/(1+np.exp((np.abs(X)-17)*6)))
h=.085*o*vung+.13*gf(m1,2.2)+.11*gf(m2,2.2)+.004*ns
gy,gx=np.gradient(h,1/S); N=np.stack([-gx,gy,np.ones_like(h)],-1); N/=np.linalg.norm(N,axis=-1,keepdims=True); Image.fromarray(((N*.5+.5)*255).round().astype('uint8')).save('tex/mune_n.png')
def srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
chi=(np.sin(2*np.pi*(X*2.6+Y*2.6))*.5+.5)*.45+.6; tone=(.75+.4*(o*vung+(1-vung)*.8)+.07*ns2+.04*ns)[...,None]
for nm,c in(('cham',(.013,.018,.058)),('trang',(.60,.57,.50)),('do',(.34,.016,.012))):
    b=np.array((.0085,.0088,.0115))*tone; a=np.clip(np.maximum(gf(m1,.7),gf(m2,.7)*(1 if nm=='cham' else .85)),0,1)[...,None]; Image.fromarray((srgb(b*(1-a)+np.array(c)*chi[...,None]*a)*255).round().astype('uint8')).save(f'tex/mune_{nm}_c.jpg',quality=93)
