# Khung cho một sân mới. Chép thành san3.py, đổi nội dung. Thử: python3 vl.py; python3 la.py; NHE=1 python3 xuat.py san_mau
from ngoaitroi import *
TT=dict(ten='Sân mẫu',phoi_web=1.6,nen=[.62,.72,.85],suong=dict(mau=[.80,.85,.88],day=.012),ban_kinh_bong=9)
def build():
    reset(); G=vln(); S=6.75
    k=Khoi('san_dau'); k.san(-S,S,-S,S,0,.15,G['san']); k.vach(0); k.done()          # mặt sân ở z=0, tâm ở gốc
    k=Khoi('vien'); [k.beam((-S-.1,s_*(S+.07),-.08),(S+.1,s_*(S+.07),-.08),.14,.18,G['toi']) for s_ in(-1,1)]; k.done()
    dat_nen(G,lambda X,Y:-.4+0*X,G['reu'],S=40)                                          # nền đất quanh sân
    d=den_da('den_da',G); d.location=(-8.5,8.5,-.4); inst(d,(8.5,8.5,-.4)); inst(d,(-8.5,-8.5,-.4)); inst(d,(8.5,-8.5,-.4))
    return G
def sang():
    nen((.6,.74,.92),1.1); den('SUN',(-14,10,14),(0,0,0),12,(1,.85,.68),ang=.012)
