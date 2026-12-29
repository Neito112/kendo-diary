# Chất liệu thêm cho các món khác vải, khác bước chần
import numpy as np; from PIL import Image
import os; os.chdir('/home/user/k')
src=open('tex.py').read().split('# 1 futon')[0]; exec(src)
def lin(p): c=np.asarray(Image.open('tex/'+p))/255.; return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def nhuom(tu,den,mau,g=1.,nen=0.):
    m=lin(tu+'_c.jpg').mean(-1); m=(m/m.mean())**g; m=nen+(1-nen)*m; col(mau,np.clip(m,.1,1.25 if mau[0]>.3 else 3),den)
nhuom('sashiko','sashiko_trang',(.72,.70,.64),.28); nhuom('hishi','hishi_trang',(.72,.70,.64),.28); nhuom('hakama','hakama_trang',(.74,.72,.67),.22); nhuom('hakama','hakama_den',(.0075,.0075,.0085),.8)
nhuom('vai_moc','vai_don_cham',(.0085,.013,.036),1.2)
# chần 4mm: 15 gân trong ô 6 cm, gân thấp hơn
w=weave(64); k=15; ph=(y*k)%1; rib=np.sqrt(np.clip(1-(2*ph-1)**2*.98,0,1)); st=((np.floor(x*30)%2)==0)&(np.abs(ph-.0)<.06)
h=.085*rib+.006*w+.003*noise(n,2)-.02*st; nrm(h,6,'futon4'); fade=1+.10*noise(n,40)+.10*anis(n,2,14); m=(.42+.65*rib)*(.82+.3*w)*fade; col(INDIGO,np.clip(m,.2,3),'futon4'); orm(.5+.5*rib,.86-.05*w,'futon4')
# sơn đá (ishime): mặt sần hạt nhỏ
g=noise(n,2.2)*.6+noise(n,5)*.5; nrm(.012*g,6,'ishime')
