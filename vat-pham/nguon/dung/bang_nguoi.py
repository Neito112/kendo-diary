from PIL import Image,ImageDraw,ImageFont
D='/home/user/k/that/'; F=lambda s,b=0:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
CW,CH=520,700; W=Image.new('RGB',(150+4*(CW+10),2*(CH+10)+1010),(248,247,244)); d=ImageDraw.Draw(W); K=(20,20,20)
def dat(im,box,x,y,w=CW,h=CH):
    c=im.convert('RGB').crop(box); k=min(w/c.width,h/c.height); c=c.resize((int(c.width*k),int(c.height*k)),Image.LANCZOS); b=Image.new('RGB',(w,h),(225,225,225)); b.paste(c,((w-c.width)//2,(h-c.height)//2)); W.paste(b,(x,y))
d.text((20,14),'Dáng người: người thật và nhân vật, cùng một thời điểm',font=F(34,1),fill=K)
C=[('Chudan','truoc_that.png',(700,90,1210,940),'chudan'),('Lúc chạm','cham_b.jpg',(60,100,680,880),'cham_b'),('Lúc chạm, thêm một người','cham_a.jpg',(0,110,760,1010),'cham_a'),('Lướt qua','luot.jpg',(200,0,930,1085),'luot')]
for j,t in enumerate(('Người\nthật','Nhân\nvật')): d.text((14,110+j*(CH+10)+300),t,font=F(24,1),fill=K)
for i,(t,f,b,n) in enumerate(C):
    x=150+i*(CW+10); d.text((x+6,66),t,font=F(24,1),fill=K); dat(Image.open(D+f),b,x,100); dat(Image.open(f'/tmp/c/n_{n}.png'),(355,30,925,735),x,100+CH+10)
y=100+2*(CH+10)+6; d.text((20,y),'Hai thời điểm chưa tìm được ảnh thật miễn phí đúng lúc, nên chỉ có hình nhân vật:',font=F(22),fill=(40,40,40))
for i,(n,t) in enumerate((('dinh','Đỉnh vung'),('zanshin','Zanshin'))): x=150+i*420; dat(Image.open(f'/tmp/c/n_{n}.png'),(355,0,925,735),x,y+70,400,500); d.text((x+4,y+38),t,font=F(22,1),fill=K)
x=1030; R=[('Lúc chạm','Người thật','Nhân vật'),('Thân ngả tới trước','0 đến 20 độ','15 độ'),('Hai cổ chân cách nhau','90 đến 93 cm','89 cm'),('Gối phải','gập rõ','135 độ'),('Chân trái','gần thẳng, gót nhấc','174 độ, gót nhấc'),('Tay phải','ngang vai, gần thẳng','ngang vai, 159 độ')]
for j,r in enumerate(R):
    for k,q in enumerate(r): d.text((x+[0,390,760][k],y+70+j*40),q,font=F(21,1 if j==0 or k==0 else 0),fill=K)
d.text((x,y+330),'Số của người thật là ước lượng từ ảnh, quy về người cao 174 cm. Nhân vật chạy động tác Men của game, chụp trong trang xem.',font=F(19),fill=(80,80,80))
for j,l in enumerate(('Ảnh thật (Flickr, đã cắt): "Jodan vs. Chudan", Zicarlo van Aalderen, CC BY 2.0.','"Kendo", 215007702 và 215010249, Vincent Diamante, CC BY-SA 2.0.','"Ryerson Kendo Tournament (11)", Zao Zhu, CC BY 2.0.')): d.text((x,y+390+j*28),l,font=F(18),fill=(90,90,90))
W.crop((0,0,W.width,y+585)).save('/tmp/bang_nguoi.png')
