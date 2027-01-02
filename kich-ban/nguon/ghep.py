# Ghép khung hình, chữ, thanh trùm và tiếng thành clip. python3 ghep.py sanh|mung
import sys,os,subprocess,numpy as np; from PIL import Image,ImageDraw,ImageFont; from scipy.signal import butter,sosfilt; import wave
FPS=24; SR=44100; O='/root/w/out/'; F='/root/f/package/'; S=960/1920
fn=lambda n,s:ImageFont.truetype({'t':F+'500Medium/EBGaramond_500Medium.ttf','r':F+'400Regular/EBGaramond_400Regular.ttf','i':F+'400Regular_Italic/EBGaramond_400Regular_Italic.ttf'}[n],int(s))
GIAY=(239,230,211); CU=(195,185,165); DONG=(224,183,104); DO=(197,53,43)
CH=dict(
 ngui=dict(dai=12.6,ten='Ngửi kote',phu=[],tieng=[('hit',1.75),('hit',6.1,.55),('mo',2.55),('vai',1.0),('vai',5.5),('vai',8.0),('vai',10.6)]),
 suburi=dict(dai=14.4,ten='Đếm suburi',phu=[(.8,1.5,'Bạn','Một.'),(1.9,2.6,'Bạn','Hai.'),(5.2,5.85,'Bạn','Chín mươi chín.'),(6.3,7.4,'Bạn','Một trăm!'),(10.3,11.3,'Chị Hạnh','Một.'),(13.45,14.4,'Bạn','…Một.')],tieng=[('gio',.8),('gio',1.9),('gio',5.2),('gio',6.3),('gio',13.5),('mo',9.85),('vai',7.1),('vai',12.1)]),
 muoi=dict(dai=14.2,ten='Trùm muỗi',phu=[],tieng=[('trong',.9),('trong',1.9),('tat',7.46),('mo',10.42),('trong',11.1),('vai',10.1),('vai',12.0)]),
 mung1=dict(dai=5.6,ten='',phu=[],tieng=[('vai',1.7),('gio',2.35,.25),('gio',2.68,.25),('gio',3.01,.25),('vai',3.5),('mo',4.75)]),
 mung2=dict(dai=5.2,ten='',phu=[],tieng=[('phui',1.2),('phui',1.62),('phui',2.04),('mo',4.2)]),
 mung3=dict(dai=5.6,ten='',phu=[],tieng=[('vai',.5),('vai',3.75),('mo',4.8)]))
rng=np.random.default_rng(1)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def am(k,v=1.):
    n=lambda d:rng.standard_normal(int(SR*d)); e=lambda d,a,p=1:np.minimum(np.linspace(0,1,int(SR*d))/a,1)*np.linspace(1,0,int(SR*d))**p
    if k=='hit': return np.concatenate([bp(n(.32),1400,5200)*e(.32,.7)*.55]*1)*v
    if k=='gio': return bp(n(.3),350,1700)*np.sin(np.linspace(0,np.pi,int(SR*.3)))**3*.9*v
    if k=='vai': return bp(n(.5),900,4200)*np.sin(np.linspace(0,np.pi,int(SR*.5)))**2*.10*v
    if k=='phui': return bp(n(.16),1500,6000)*e(.16,.2,2)*.35*v
    t=np.arange(int(SR*1.6))/SR
    if k=='mo': return (np.sin(2*np.pi*760*t)*np.exp(-t*26)+.5*np.sin(2*np.pi*1190*t)*np.exp(-t*34))*.5*v
    if k=='trong': return np.sin(2*np.pi*(48*t+22*(1-np.exp(-t*18))/18))*np.exp(-t*3.6)*.95*v
    if k=='tat': return (np.concatenate([bp(n(.09),700,5200)*e(.09,.02,3)*2.2,np.zeros(len(t)-int(SR*.09))])+np.sin(2*np.pi*130*t)*np.exp(-t*40)*.5)*v
def tieng(c,d):
    N=int(SR*d); x=bp(rng.standard_normal(N),60,300)*.012
    for q in CH[c]['tieng']: a=am(q[0],*q[2:]); i=int(q[1]*SR); a=a[:N-i]; x[i:i+len(a)]+=a
    if c=='muoi':
        t=np.arange(N)/SR; T=[0,1,1.7,2.4,3.2,3.75,4.3,4.8,5.3,5.6,5.61,7.46,7.5,7.9,8.6,9.3,9.9,10.40,10.41,20]; A=[.02,.10,.07,.09,.14,.20,.15,.21,.26,.2,0,0,.22,.10,.09,.14,.10,.13,0,0]; P=[-.8,-.3,.5,.7,.3,-.4,.4,-.2,0,0,0,0,.1,.4,.5,0,.4,.6,.6,.6]
        f=505+45*np.sin(t*3.1)+30*np.sin(t*7.7); ph=np.cumsum(f)/SR; b=(((ph%1)*2-1)*.6+np.sin(2*np.pi*ph*2)*.3)*np.interp(t,T,A)*(1+.2*np.sin(t*60)); p=np.interp(t,T,P); return np.stack([x+b*(1-p)*.6,x+b*(1+p)*.6],1)
    return np.stack([x,x],1)
def mo(t,a,b,f=.25): return max(0,min(1,(t-a)/f,(b-t)/f))
def ve(I,c,t,d,goi=None):
    L=Image.new('RGBA',I.size,(0,0,0,0)); D=ImageDraw.Draw(L); q=CH[c]
    def tx(xy,s,f,col,a,anc='mm'): 
        a=int(255*a); 
        if a>3: D.text((xy[0]+1,xy[1]+1.5),s,font=f,fill=(0,0,0,int(a*.8)),anchor=anc); D.text(xy,s,font=f,fill=(*col,a),anchor=anc)
    if q['ten']: tx((48,34),q['ten'],fn('t',25),GIAY,mo(t,.1,2.6,.4),'lt')
    if goi: tx((48,34),goi[0],fn('t',25),GIAY,1,'lt'); tx((48,66),goi[1],fn('r',16),CU,1,'lt')
    for a,b,ai,s in q['phu']:
        o=mo(t,a,b,.1)
        if o>0: f1,f2=fn('r',19),fn('t',25); w1,w2=D.textlength(ai,f1),D.textlength(s,f2); x=480-(w1+w2+12)/2; tx((x,492),ai,f1,DONG,o,'lm'); tx((x+w1+12,491),s,f2,GIAY,o,'lm')
    if c=='muoi':
        o=mo(t,.9,13.9,.5)*(1-mo(t,11.4,20,.4)); hp=float(np.interp(t,[0,10.42,10.75],[1,1,0])); lag=float(np.interp(t,[0,10.8,11.3],[1,1,0]))
        if o>0:
            x0,x1,y=230,730,478; tx((x0,y-20),'Muỗi, Kẻ Không Ai Thấy',fn('t',22),GIAY,o,'lm'); D.rectangle((x0-1,y-1,x1+1,y+7),fill=(10,8,6,int(200*o)),outline=(120,95,60,int(200*o))); D.rectangle((x0,y,x0+(x1-x0)*lag,y+6),fill=(*DONG,int(150*o))); 
            if hp>0: D.rectangle((x0,y,x0+(x1-x0)*hp,y+6),fill=(*DO,int(255*o)))
        o=mo(t,11.5,14.1,.5)
        if o>0: D.rectangle((0,222,960,326),fill=(0,0,0,int(130*o))); tx((480,268),'Muỗi đã hạ',fn('t',54),DONG,o); tx((480,308),'nhưng không phải bạn hạ',fn('i',22),GIAY,mo(t,12.2,14.1,.4))
    k=min(mo(t,-1/24,d+.0,.18),1); I=I.convert('RGBA'); I.alpha_composite(L); I=I.convert('RGB'); return Image.blend(Image.new('RGB',I.size),I,k) if k<1 else I
def khung(c,k):
    p=lambda i:f'{O}{c}/{i:04d}.jpg'
    if os.path.exists(p(k)): return Image.open(p(k))
    if k==int(CH[c]['dai']*FPS)-1: return Image.open(p(k-1))
    return Image.blend(Image.open(p(k-1)),Image.open(p(k+1)),.5)
def clip(ds,ra,goi=None):
    A=[]; p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r',str(FPS),'-i','-','-vf','scale=1280:720:flags=lanczos,noise=alls=3:allf=t','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','/tmp/h.mp4'],stdin=subprocess.PIPE)
    for c in ds:
        n=int(CH[c]['dai']*FPS); A.append(tieng(c,n/FPS))
        for k in range(n): p.stdin.write(ve(khung(c,k),c,k/FPS,n/FPS,goi).tobytes())
    p.stdin.close(); p.wait(); a=np.concatenate(A); a=np.tanh(a*.9); w=wave.open('/tmp/t.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32000).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/h.mp4','-i','/tmp/t.wav','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',ra],check=True); print(ra,os.path.getsize(ra)//1024,'KB')
R='/mnt/project-files/kich-ban-va-an-mung/clip/'
if __name__=='__main__':
    if sys.argv[1]=='sanh': clip(['ngui','suburi','muoi'],R+'sanh-3-kich-ban.mp4')
    if sys.argv[1]=='mung': clip(['mung1','mung2','mung3'],R+'goi-an-mung-khong-co-gi-dau.mp4',('Không Có Gì Đâu','Gói ăn mừng'))
