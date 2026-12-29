# mune: thêu mây (kumo) và nền chần chữ thập, tự vẽ. Khổ 34x18 cm
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter as gf, distance_transform_edt as edt
W,H=2048,1084; cm=W/34; S=2
def curve(draw,p,w): draw.line(p,fill=255,width=int(w*S),joint='curve'); [draw.ellipse((x-w*S/2,y-w*S/2,x+w*S/2,y+w*S/2),fill=255) for x,y in p]
im=Image.new('L',(W*S,H*S),0); d=ImageDraw.Draw(im)
def spiral(cx,cy,r,a0,turn,dirn,w):
    t=np.linspace(0,1,90); a=a0+dirn*turn*2*np.pi*t; q=r*(1-.86*t); curve(d,[((cx+q[i]*np.cos(a[i]))*S,(cy+q[i]*np.sin(a[i]))*S) for i in range(90)],w)
def arcpts(cx,cy,r,a,b): t=np.linspace(a,b,50); return [((cx+r*np.cos(u))*S,(cy+r*np.sin(u))*S) for u in t]
lw=.34*cm; cy=.60*H
for sx in(-1,1):
    X=lambda v:W/2+sx*v*cm
    for (x,y,r,a0,dr) in((2.6,0,1.9,-np.pi/2,1),(6.6,-.5,2.3,-np.pi/2,-1),(10.8,.1,2.0,-np.pi/2,1),(13.6,-.9,1.4,-np.pi/2,-1)):
        a=a0; spiral(X(x),cy+y*cm,r*cm,a if sx>0 else np.pi-a,1.35,dr*sx,lw)
    p=[(X(x)*S,(cy+(2.55+.55*np.sin(x*1.35))*cm)*S) for x in np.linspace(0,15.2,120)]; curve(d,p,lw)
    p=[(X(x)*S,(cy+(-3.1+.45*np.sin(x*1.35+1.2))*cm)*S) for x in np.linspace(0,15.2,120)]; curve(d,p,lw*.8)
m=np.asarray(im.resize((W,H),3))/255.
yy,xx=np.mgrid[0:H,0:W]/cm; band=((yy>7.0)&(yy<15.2))
m=m*band
# nền: chần mắt lưới nhỏ trong dải, sọc ngang ngoài dải
g=(np.abs(np.sin(np.pi*(xx+yy)/.42))*np.abs(np.sin(np.pi*(xx-yy)/.42)))**.5; rib=np.sqrt(np.clip(1-(2*((yy/.5)%1)-1)**2,0,1)); base=np.where(band,g,rib)
tw=np.sin(2*np.pi*(xx*.7+yy*1.9)*3)*.5+.5; dm=edt(m>.5)/cm; h=base*.045+np.clip(dm/.17,0,1)**.5*.11*(.85+.15*tw)*(m>.3); h=gf(h,1.1)
lines=np.zeros_like(h)
for y0 in(6.6,7.0,15.2,15.6): lines+=np.exp(-((yy-y0)/.09)**2)
h=h+lines*.07*(.8+.2*np.sin(2*np.pi*xx/.35))
def srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
for ten,ind,thr in(('mune_cham',(.0065,.0085,.021),(.020,.030,.085)),('mune_trang',(.0065,.0085,.021),(.50,.47,.38)),('mune_do',(.0065,.0085,.021),(.25,.018,.016))):
    e=np.clip(m+lines*.9,0,1)[...,None]; c=(np.array(ind)*(.5+.6*base)[...,None])*(1-e)+np.array(thr)*(.65+.45*tw)[...,None]*e; Image.fromarray((srgb(c)*255).astype('uint8')).save(f'tex/{ten}_c.jpg',quality=92)
gx=(np.roll(h,-1,1)-np.roll(h,1,1))*cm/2; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*cm/2; N=np.stack([-gx,gy,np.ones_like(h)],-1); N/=np.linalg.norm(N,axis=-1,keepdims=True); Image.fromarray(((N*.5+.5)*255).astype('uint8')).resize((1024,542),3).save('tex/mune_n.png')
