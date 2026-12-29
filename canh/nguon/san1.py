# Sân 1: Võ đường gỗ cổ
import sys; from bophan import *
def build(ng=True,bay=2.7):
    reset(); G=vl(); G['muc']=mat('muc','muc',alpha=True,rough=.7,vc=False); H=8.1; A=2.7; zA=.24; zC=4.05; zT=6.3
    k=Khoi('san_dau'); wear=lambda x,y:1.10-.20*min(1,(max(abs(x),abs(y))/8.1)**3)
    k.san(-H-.22,H+.22,-H-.22,H+.22,0,.135,G['san'],wear=wear); k.vach(0); k.done()
    # hành lang nâng
    k=Khoi('hanh_lang'); o=H+.17; 
    for s_ in(-1,1):
        k.san(-o-A,o+A,min(s_*o,s_*(o+A)),max(s_*o,s_*(o+A)),zA-.055,.2,G['toi'],along='x',seg=3); chieu(k,-H,H,min(s_*(o+.45),s_*(o+A-.0)),max(s_*(o+.45),s_*(o+A)),zA,G,'x')
        k.san(-H-.2,H+.2,min(s_*o,s_*(o+.45)),max(s_*o,s_*(o+.45)),zA+.002,.15,G['san'],along='x',tv=.08)
        k.beam((-o,s_*(o-.02),zA/2-.02),(o,s_*(o-.02),zA/2-.02),.06,zA+.02,G['toi'])
        k.san(min(s_*o,s_*(o+A)),max(s_*o,s_*(o+A)),-o-A,o+A,zA+.001,.15,G['san'],tv=.08); k.beam((s_*(o-.02),-o,zA/2-.02),(s_*(o-.02),o,zA/2-.02),.06,zA+.02,G['toi'])
    k.done()
    k=Khoi('khung_go'); m=G['toi']; g=np.arange(-3,4)*bay; pts=[(x,s_*H) for x in g for s_ in(-1,1)]+[(s_*H,y) for y in g[1:-1] for s_ in(-1,1)]; E=H+.17+A; mid=0
    for x,y in pts:
        big=(abs(x)<.1 and abs(y)>1) ; cot(k,x+np.sign(x)*(.17 if abs(x)>H-.1 else 0),y+np.sign(y)*(.17 if abs(y)>H-.1 else 0),0,zC,.27,m)
    P=H+.17
    for s_ in(-1,1):
        for ax in(0,1):
            def L(a,b,z): return (a,s_*b,z) if ax==0 else (s_*b,a,z)
            k.beam(L(-P-.4,P,zC-.02),L(P+.4,P,zC-.02),.20,.30,m)          # xà chính
            for off in(-.145,.145): k.beam(L(-P,P+off,3.02),L(P,P+off,3.02),.035,.15,m,tone=1.1)   # nageshi
            k.beam(L(-P,P,2.90),L(P,P,2.90),.16,.07,m)
            for a in g:
                dinhche(k,L(a,P-.164,3.02),np.array(L(0,-1,0)),G['dong'])
                h=dau_cot(k,L(a,P,zC+.13),(1,0,0) if ax==0 else (0,1,0),m,.95)
            zz=zC+.13+h; k.beam(L(-P-.3,P,zz+.09),L(P+.3,P,zz+.09),.16,.18,m)
            # vách trên cột: giữa xà và nageshi
            for i in range(6):
                a=g[i]; c0=a+.13 if i else -P+.10; c1=g[i+1]-.13 if i<5 else P-.10; bw=c1-c0; k.quad(L(c0,P,3.10),L(bw,0,0) if ax==0 else (0,bw,0),(0,0,zC-.17-3.10),G['vua'])
                k.beam(L(a+bay/2,P,3.10),L(a+bay/2,P,zC-.17),.06,.05,m)
                # cửa trên có chấn song + giấy
                z0=zz+.18; q=L(a+.10,P,z0); u=np.array((1,0,0) if ax==0 else (0,1,0)); k.beam(np.array(q)+[0,0,.0],np.array(q)+u*(bay-.2),.10,.05,m); chanso(k,np.array(q)+[0,0,.0],u,bay-.2,zT-z0-.1,m,.11,.05); 
                if s_==-1 and ax==0: k.quad(np.array(L(a+.10,P+.06,z0)),u*(bay-.2),(0,0,zT-z0),G['giay'])
                k.quad(np.array(L(c0-.03,P+.01,zC+.10)),u*(bw+.06),(0,0,z0-zC-.10),G['vua'])
            for a in g: k.beam(L(a,P,zz+.18),L(a,P,zT),.17,.17,m)
            k.beam(L(-P,P-.02,zT-.06),L(P,P-.02,zT-.06),.2,.2,m)
    tran_o(k,-P,P,-P,P,zT,.9,m,G['moc_tran']); 
    # tường ngoài hành lang
    wl=[(-1,0),(1,0),(-1,1),(1,1)]; E2=E+.06
    for s_,ax in wl:
        def L(a,b,z): return (a,s_*b,z) if ax==0 else (s_*b,a,z)
        u=np.array((1,0,0) if ax==0 else (0,1,0.)); 
        for a in list(g)+[-E,E]: cot(k,*L(a,E,0)[:2],0,3.35,.18,m)
        for z,h,w in((zA+.03,.07,.16),(2.42,.12,.12),(3.27,.18,.18)): k.beam(L(-E,E,z),L(E,E,z),w,h,m)
        for z in(2.42,): k.beam(L(-E,E-.1,z),L(E,E-.1,z),.03,.13,m,tone=1.1)
        shomen=(ax==1 and s_==1); cua=(ax==1 and s_==-1)
        B=[-E]+list(g)+[E]
        for i in range(len(B)-1):
            a,b=B[i],B[i+1]; w=b-a-.18; q=np.array(L(a+.09,E,0)); 
            if w<.4: continue
            k.quad(q+[0,0,2.48],u*w,(0,0,.70),G['vua'])
            if shomen: k.quad(q+[0,0,zA],u*w,(0,0,2.12),G['vua']); continue
            ins=np.array(L(0,-1,0)); n=max(2,round(w/.85)); pw=w/n
            for j in range(n):
                shoji(k,q+u*(j*pw-(.015 if j else 0))+[0,0,zA+.07]+ins*(.018 if j%2 else -.018),u if ax==0 and s_==1 or ax==1 and s_==-1 else u,2.36-zA-.07,G,cols=3,rows=6,w=pw+.02)
        # trần hành lang: rui dốc
        for a in np.arange(-E,E+.01,.45): k.beam(L(a,P+.05,3.98),L(a,E+.1,3.30),.055,.07,m)
        V=[L(-E,P,4.04),L(E,P,4.04),L(E,E+.1,3.36),L(-E,E+.1,3.36)]; k.add(V,[[0,1,2,3]],np.array([(0,0),(0,7),(1.8,7),(1.8,0)]),G['moc'],.55)
    k.done()
    # chính điện +x
    k=Khoi('chinh_dien'); x=E-.10; k.box((E-.45,0,zA+.09),(.9,5.2,.18),G['toi'],tone=1.4,axis=1); chieu(k,P+.35,E-.92,-5.2,5.2,zA+.004,G,'y',.03)
    kamidana(k,(x+.02,0,2.62),(-1,0,0),G,1.9); tranh(k,(x,.32,zA+.62),(0,-1,0),.64,1.72,G,G['chu'])
    the_ten(k,(x,5.15,1.15),(0,-1,0),2.2,3,G); the_ten(k,(x,-2.95,1.15),(0,-1,0),2.2,3,G)
    trong(k,(E-1.0,-6.6,zA+.95),(-.94,.34,0),G); k.done()
    for y in(-1.75,1.75): bogu((E-.45,y,zA+.18),-math.pi/2)
    k=Khoi('do_dac'); 
    # bàn thư ký, ghế
    ban_thap(k,(P+1.15,0,zA),math.pi/2,G,1.9); den_giay(k,(P+1.05,2.3,zA),G); den_giay(k,(P+1.05,-2.3,zA),G)
    gia_shinai(k,(-5.0,E-.12,zA),(1,0,0),G,11,1.7); gia_shinai(k,(1.0,E-.12,zA),(1,0,0),G,9,1.4); gia_shinai(k,(3.0,-E+.12,zA),(-1,0,0),G,9,1.5)
    ghe(k,(-P-1.0,-3,zA),math.pi/2,G); ghe(k,(-P-1.0,3,zA),math.pi/2,G); k.done()
    for x_ in(-1.9,-.95): bogu((x_,E-.5,zA),0)
    if ng: nguoi()
    return G
def sang():
    nen((.55,.70,1.),.9); E=11.1
    den('SUN',(-9.2,6.2,7.6),(0,0,0),15,(1,.80,.57),ang=.015)
    for s_ in(-1,1): den('AREA',(0,s_*(E+1.4),1.5),(0,0,1.4),1500 if s_>0 else 1000,(1,.91,.78) if s_>0 else (.80,.89,1),20,2.6)
    den('AREA',(-E-1.4,0,1.5),(0,0,1.4),1700,(1,.88,.72),20,2.6)
    den('AREA',(1.5,-1,6.1),(0,0,0),200,(1,.93,.84),9,9)
    for y in(-2.3,2.3): den('POINT',(9.32,y,.56),e=14,col=(1,.62,.30),size=.08)
if __name__=='__main__':
    q=sys.argv[1]; import dung
    _vl=vl
    def vl():
        G=_vl(); G['moc_tran']=mat('go_tran','go_toi',color=(1.5,1.4,1.3)); G['chu']=mat('chu_kendo','chu_kendo',alpha=True,rough=.8,vc=False); return G
    build('nn' not in q); sang(); print('tam giac',tamgiac())
    lo=len(sys.argv)>2; W,Hh,S=(720,405,20) if lo else (1600,900,80)
    if '1' in q: chup(HERE+'/r/s1_tran.png',may_tran(),W,Hh,S,.45)
    if '2' in q: chup(HERE+'/r/s1_toan.png',may((-7.4,-7.2,2.3),(2.6,2.2,1.5),52),W,Hh,S,.45)
    if '3' in q: chup(HERE+'/r/s1_dien.png',may((4.6,-2.2,1.6),(11,.15,1.75),50),W,Hh,S,.45)
    if 's' in q: bpy.ops.wm.save_as_mainfile(filepath=HERE+'/s1.blend')
