# Vẽ thẻ lá có nền trong: tuyết tùng, dương xỉ, phong, chữ bút lông. Tự vẽ bằng mã.
import numpy as np, math, os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from vl import *
r=np.random.default_rng(8)
def luu(name,im,rough=.6,bleed=True):
    a=np.array(im).astype(float); c,al=a[...,:3]/255,a[...,3]/255
    w=gf(al,12)+1e-4; b=np.stack([gf(c[...,i]*al,12)/w for i in range(3)],-1); m=al[...,None]; o=np.where(m>.5,c,b*.95+.0)
    Image.fromarray(np.dstack([(o*255).clip(0,255).astype('uint8'),(al*255).astype('uint8')])).save(O+name+'_c.png')
def tung(name,cols):
    S=2048; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); L=[]
    def nhanh(x,y,a,l,lv,z):
        n=max(3,int(l/26)); p=[(x,y)]
        for i in range(n): a+=r.normal(0,.05)+(.012 if lv else .0); x+=math.cos(a)*l/n; y+=math.sin(a)*l/n; p.append((x,y))
        L.append((z,'c',p,max(2,int(15*(1-lv*.36)))))
        if lv<2:
            for i in range(1,n+1):
                for s in(-1,1):
                    if r.random()<(.80 if lv==0 else .42) and i%2==(s>0): t=i/n; nhanh(*p[i],a+s*r.uniform(.55,.85),l*(.52 if lv==0 else .42)*(1-.62*t)*r.uniform(.75,1.1),lv+1,z+r.normal(0,.3))
        if lv>=1:
            for i in range(n):
                for q in range(5):
                    f=r.random(); u,v=p[i][0]+(p[i+1][0]-p[i][0])*f,p[i][1]+(p[i+1][1]-p[i][1])*f
                    for s in(-1,1): b=a+s*r.uniform(.35,.75); m=r.uniform(15,27); L.append((z+r.normal(0,.5),'k',[(u,v),(u+math.cos(b)*m,v+math.sin(b)*m)],r.integers(4,7)))
    nhanh(40,S/2,0,S*.78,0,0); L.sort(key=lambda q:q[0])
    zz=np.array([q[0] for q in L]); lo,hi=np.percentile(zz,[3,97])
    for z,t,p,w in L:
        k=np.clip((z-lo)/(hi-lo),0,1); c=np.array(cols[0])*(1-k)+np.array(cols[1])*k; c=c*r.uniform(.85,1.15); 
        if t=='c': c=np.array([74,56,38]) if k<.6 or 'tuyet' not in name else np.array([222,230,240])
        d.line(p,fill=(*map(int,np.clip(c,0,255)),255),width=int(w),joint='curve')
    luu(name,im.resize((1024,1024),Image.LANCZOS))
def duongxi():
    S=2048; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); n=26
    for i in range(n):
        t=i/n; x=60+t*(S-140); l=S*.27*math.sin(math.pi*min(1,.16+t*.92))**.8*(1-t*.25)
        for s in(-1,1):
            a=s*(1.25-.35*t); m=max(3,int(l/21))
            for j in range(m):
                f=(j+.5)/m; px,py=x+math.cos(a)*l*f,S/2+math.sin(a)*l*f; q=44*(1-f)**.6+9; c=np.array([92,128,50])*(.75+.4*r.random())*(1.1-.25*f)
                for e in(-1,1): b=a+e*1.05; d.polygon([(px-math.cos(a)*9,py-math.sin(a)*9),(px+math.cos(b)*q,py+math.sin(b)*q),(px+math.cos(a)*13,py+math.sin(a)*13)],fill=(*map(int,c),255))
            d.line([(x,S/2),(x+math.cos(a)*l,S/2+math.sin(a)*l)],fill=(96,110,50,255),width=5)
    d.line([(20,S/2),(S-60,S/2)],fill=(110,96,52,255),width=11); luu('duong_xi',im.resize((1024,1024),Image.LANCZOS))
def laphong(d,x,y,a,s,c):
    P=[]
    for k in range(7):
        b=a+(k-3)*.62; l=s*(1,.95,.72,.42)[abs(k-3)]; P+=[(x+math.cos(b-.31)*s*.26,y+math.sin(b-.31)*s*.26),(x+math.cos(b-.13)*l*.62,y+math.sin(b-.13)*l*.62),(x+math.cos(b)*l,y+math.sin(b)*l),(x+math.cos(b+.13)*l*.62,y+math.sin(b+.13)*l*.62)]
    P.append((x+math.cos(a+3.14)*s*.1,y+math.sin(a+3.14)*s*.1)); d.polygon(P,fill=c)
    for k in range(7): b=a+(k-3)*.62; l=s*(1,.95,.72,.42)[abs(k-3)]*.8; d.line([(x,y),(x+math.cos(b)*l,y+math.sin(b)*l)],fill=tuple(int(q*.8) for q in c[:3])+(255,),width=2)
def phong(name,pal,n=150):
    S=2048; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); tips=[]
    def g(x,y,a,l,lv):
        m=6; p=[(x,y)]
        for i in range(m): a+=r.normal(0,.10); x+=math.cos(a)*l/m; y+=math.sin(a)*l/m; p.append((x,y)); 
        d.line(p,fill=(66,48,38,255),width=[13,8,5][lv]); tips.extend([(*q,a) for q in p[2 if lv==0 else 1:]])
        if lv<2:
            for i in range(1,m+1):
                for s in(-1,1): g(*p[i],a+s*r.uniform(.5,.9),l*.45*r.uniform(.7,1.1),lv+1)
    g(40,S/2,0,S*.60,0)
    for q in r.permutation(len(tips)):
        x,y,a=tips[q]; c=np.array(pal[r.integers(len(pal))])*r.uniform(.8,1.15); laphong(d,x+r.normal(0,26),y+r.normal(0,26),a+r.normal(0,.7),r.uniform(52,92),(*map(int,np.clip(c,0,255)),255))
    luu(name,im.resize((1024,1024),Image.LANCZOS))
def dao(name,pal,n=1.):
    S=2048; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); tips=[]
    def g(x,y,a,l,lv):
        m=6; p=[(x,y)]
        for i in range(m): a+=r.normal(0,.12); x+=math.cos(a)*l/m; y+=math.sin(a)*l/m; p.append((x,y))
        d.line(p,fill=(58,40,38,255),width=[14,8,5][lv]); tips.extend([(*q,a) for q in p[1:]])
        if lv<2:
            for i in range(1,m+1):
                for s in(-1,1): g(*p[i],a+s*r.uniform(.45,.95),l*.46*r.uniform(.7,1.15),lv+1)
    g(40,S/2,0,S*.62,0)
    for q in list(r.permutation(len(tips)))*2:
        x,y,a=tips[q]
        for _ in range(3):
            cx,cy=x+r.normal(0,34),y+r.normal(0,34); s=r.uniform(17,27); c=np.array(pal[r.integers(len(pal))])*r.uniform(.90,1.05); b=r.uniform(0,6.28)
            for i in range(5): t=b+i*1.2566; px,py=cx+math.cos(t)*s*.55,cy+math.sin(t)*s*.55; d.ellipse([px-s*.5,py-s*.5,px+s*.5,py+s*.5],fill=(*map(int,np.clip(c*r.uniform(.94,1.04),0,255)),255))
            d.ellipse([cx-s*.2,cy-s*.2,cx+s*.2,cy+s*.2],fill=(206,92,120,255))
    luu(name,im.resize((1024,1024),Image.LANCZOS))
def bui_co(name='la_co'):
    S=1024; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    for i in range(150):
        y=S/2+r.normal(0,S*.20); a=r.normal(0,.20); l=S*r.uniform(.45,.95); w=r.uniform(7,13); b=r.normal(0,.35); P=[];Q=[]; n=10
        for j in range(n+1): t=j/n; q=a+b*t; x_=l*t; y_=y+math.sin(q)*l*t; e=w*(1-t)**.7; P.append((x_,y_-e)); Q.append((x_,y_+e))
        c=np.array([[70,104,34],[104,134,52],[132,150,70],[56,88,30]][r.integers(4)])*r.uniform(.8,1.15); d.polygon(P+Q[::-1],fill=(*map(int,c),255))
    luu(name,im)
def larung():
    S=1024; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im); pal=[(168,44,22),(196,80,24),(140,30,18),(178,120,40)]
    for i in range(4):
        for j in range(4): laphong(d,i*256+128,j*256+128,r.uniform(0,6.3),112,(*[int(q*r.uniform(.75,1.1)) for q in pal[r.integers(4)]],255))
    luu('la_rung',im)
def chu(name,txt,W,H,fs,x=.5,col=(16,13,12),y0=None,gap=1.0,blur=.6,cols=None):
    im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im); f=ImageFont.truetype(os.path.dirname(os.path.abspath(__file__))+'/font/YujiSyuku.ttf',fs); h=fs*gap; y=(H-h*len(txt))/2 if y0 is None else y0
    for c in txt: b=d.textbbox((0,0),c,font=f); d.text((W*x-(b[0]+b[2])/2,y+(h-(b[1]+b[3]))/2),c,font=f,fill=255); y+=h
    a=np.array(im.filter(ImageFilter.GaussianBlur(blur))).astype(float); dry=np.clip(1.25-.35*np.clip(gf(r.standard_normal((H,W)),(9,1.2))*6,0,1.4),0,1); a=a*dry
    Image.fromarray(np.dstack([np.full((H,W,3),col,'uint8'),a.clip(0,255).astype('uint8')])).save(O+name+'_c.png')
def tenthe():
    ho='佐藤 鈴木 高橋 田中 伊藤 渡辺 山本 中村 小林 加藤 吉田 山田 松本 井上 木村 清水'.split(); te='健一 誠 直樹 美咲 大輔 剛 陽子 修 翔太 恵 拓也 遥 学 真由 徹 葵'.split(); S=2048; im=Image.new('L',(S,S),0); d=ImageDraw.Draw(im); f=ImageFont.truetype(os.path.dirname(os.path.abspath(__file__))+'/font/YujiSyuku.ttf',104)
    for i in range(16):
        t=ho[i]+' '+te[(i*5+3)%16]; x=i%8*256+128; y=i//8*1024+60
        for c in t:
            if c==' ': y+=60; continue
            d.text((x,y),c,font=f,fill=255,anchor='mt'); y+=128
    Image.fromarray(np.dstack([np.full((S,S,3),14,'uint8'),np.array(im)])).save(O+'muc_c.png')
if __name__=='__main__':
    import sys
    if len(sys.argv)>1: [dict(chu_led=lambda:[chu('chu_do','赤',512,512,440,col=(255,255,255)),chu('chu_bach','白',512,512,440),chu('chu_kendo_trang','剣道',512,1096,430,col=(240,236,225))],la_dao=lambda:dao('la_dao',[(255,226,232),(250,206,218),(255,240,242),(244,190,206)]),la_co=bui_co,la_thong_tuyet=lambda:tung('la_thong_tuyet',[(24,40,30),(246,250,255)]),duong_xi=duongxi)[q]() for q in sys.argv[1:]]; sys.exit()
    tung('la_thong_tuyet',[(24,40,30),(246,250,255)]); dao('la_dao',[(255,226,232),(250,206,218),(255,240,242),(244,190,206)]); bui_co(); tung('la_tung',[(26,44,22),(92,118,52)]); duongxi(); phong('la_phong_do',[(176,38,20),(204,70,22),(150,26,18),(214,104,34)]); phong('la_phong_xanh',[(88,118,40),(112,140,52),(70,98,34)]); larung(); tenthe(); chu('chu_kendo','剣道',512,1096,430); chu('chu_do','赤',512,512,440,col=(255,255,255)); chu('chu_bach','白',512,512,440); chu('chu_kendo_trang','剣道',512,1096,430,col=(240,236,225))
    W=Image.new('RGB',(2000,800),(120,130,140))
    for i,n in enumerate(['la_tung','duong_xi','la_phong_do','la_phong_xanh','la_rung','muc','chu_kendo']): q=Image.open(O+n+'_c.png').convert('RGBA'); q.thumbnail((480,390)); W.paste(q,(i%4*500+10,i//4*400+5),q)
    W.save('bang_la.jpg')
