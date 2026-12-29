import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
D='/home/user/k/that/'; S=620; BEN=0; CW=560; H0=S+50
F=lambda s,b=0:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
def bong(b):
    b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((23,23),np.uint8)); q,l,s,_=cv2.connectedComponentsWithStats(b); return (l==1+np.argmax(s[1:,4])).astype(np.uint8)
def vua(m,im,bd):
    x,y,w,h=cv2.boundingRect(m); cx=(np.where(m[y+int(.03*h):y+int(.10*h)].any(0))[0].mean() if not BEN else np.where(m[y+int(.42*h):y+int(.50*h)].any(0))[0].mean()); k=S/h; M=np.float32([[k,0,CW*(.5 if not BEN else .42)-cx*k],[0,k,25-y*k]]); 
    return cv2.warpAffine(m,M,(CW,H0)),cv2.warpAffine(im,M,(CW,H0),flags=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC,borderValue=bd)
def do(A):
    r=lambda a,b:max((lambda v:(v.max()-v.min()+1)/S if len(v) else 0)(np.where(A[25+int(t*S)])[0]) for t in np.arange(a,b,.005)); return dict(diem=r(.12,.20),tay=r(.24,.32),eo=min((lambda v:(v.max()-v.min()+1)/S)(np.where(A[25+int(t*S)])[0]) for t in np.arange(.42,.50,.005)),gau=r(.88,.95))
C=[('truoc','sau_that.png','Trước (chếch 34°)'),('ben','ben_that.png','Bên (lúc vừa chém)'),('cheo','truoc_that.png','Chếch sau'),('sau','sau_that.png','Sau')]
W=Image.new('RGB',(4*CW+190,3*H0+520),(248,247,244)); d=ImageDraw.Draw(W); d.text((30,18),'Chồng dáng: người thật và nhân vật trong game',font=F(34,1),fill=(20,20,20)); R=[]
for j,t in enumerate(('Người\nthật','Trong\ngame','Chồng\nlên nhau')): d.text((20,140+j*H0+H0//2-60),t,font=F(26,1),fill=(20,20,20))
for i,(n,f,t) in enumerate(C):
    BEN=n=='ben'; tep=n
    a=(cv2.imread(D+f'mn_{n}.png',0)>127).astype(np.uint8); ph=cv2.imread(D+f)
    mk=lambda q:bong((~((q[...,1]>120)&(q[...,1]>q[...,0]*1.5)&(q[...,1]>q[...,2]*1.5))).astype(np.uint8))
    if BEN:
        def diem(F):
            b=mk(cv2.imread(f'/tmp/c/m_ben{F}.png').astype(int)); A=vua(a,ph,(0,0,0))[0]; B=vua(b,ph,(0,0,0))[0]; return (A&B).sum()/(A|B).sum()
        q={F:diem(F) for F in(72,76,80,84,88,92)}; print(q); tep='ben%d'%max(q,key=q.get)
    g=cv2.imread(f'/tmp/c/m_{tep}.png').astype(int); o=cv2.imread(f'/tmp/c/o_{tep}.png'); b=bong((~((g[...,1]>120)&(g[...,1]>g[...,0]*1.5)&(g[...,1]>g[...,2]*1.5))).astype(np.uint8))
    A,ia=vua(a,ph,(225,225,225)); B,ib=vua(b,o,(225,225,225)); V=np.full((H0,CW,3),255,np.uint8); V[(A>0)&(B>0)]=(95,95,95); V[(A>0)&(B==0)]=(60,60,230); V[(A==0)&(B>0)]=(230,140,40)
    iou=(A&B).sum()/(A|B).sum(); x=180+i*CW; d.text((x+10,85),t,font=F(26,1),fill=(20,20,20)); R.append((t,iou,do(A),do(B)))
    for j,m in enumerate((ia,ib,V)): W.paste(Image.fromarray(m[...,::-1]).crop((0,0,CW-10,H0-10)),(x,130+j*H0))
    d.text((x+14,130+2*H0+12),f'trùng {iou*100:.0f}%',font=F(24,1),fill=(20,20,20))
y=130+3*H0+6; d.text((30,y),'Xám: trùng.  Đỏ: người thật có, mình thiếu.  Xanh: mình thừa.  Tư thế tay, chân của hai người không giống hẳn nhau nên không thể trùng hết.',font=F(21),fill=(40,40,40)); y+=42
X=[30,330,640,950,1260,1570]; 
for k,h in enumerate(('Rộng so với chiều cao','Diềm vai','Ngang bắp tay','Eo','Gấu hakama')): d.text((X[k] if k==0 else X[k]+60,y),h,font=F(21,1),fill=(20,20,20))
for t,u,p,q in R:
    y+=34; d.text((30,y),t,font=F(21),fill=(40,40,40))
    for k,z in enumerate(('diem','tay','eo','gau')): d.text((X[k+1]+60,y),'đang vung tay' if 'Bên' in t and z in('diem','tay') else f'{p[z]*100:.0f}% thật / {q[z]*100:.0f}% mình',font=F(21),fill=(40,40,40))
    print(t,round(float(u),3),{z:(round(p[z],3),round(q[z],3)) for z in p})
y+=52
for l in('Ảnh thật (Flickr): "Kendo" (tên gốc có chữ Nhật), Peachykeen103, CC BY 2.0 (trước, sau).  "Jodan vs. Chudan", Zicarlo van Aalderen, CC BY 2.0 (chếch sau).','"Kendo", cohærence *, CC BY-SA 2.0 (bên).  Ảnh đã cắt và chỉnh cỡ. Hàng giữa chụp thẳng từ bản chạy thử của game, không qua chỉnh sửa.'):
    import glob; j=[q for q in glob.glob('/usr/share/fonts/**/*',recursive=True) if 'CJK' in q or 'wqy' in q or 'ipa' in q.lower()]
    if not j: l=l.replace('Kendo','Kendo').replace('','')
    d.text((30,y),l,font=F(18),fill=(90,90,90)); y+=28
W.crop((0,0,W.width,y+16)).save('/tmp/bang_dang.png')
