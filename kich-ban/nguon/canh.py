# Các cảnh thử. Mỗi cảnh: may (góc), cat (mốc đổi góc), dai, dung() trả về hàm cập nhật theo t
from san import *
SAU=dict(tay_l=(5.5,-19,88),tay_r=(-5.5,-20.5,86),ngon_l=(-.75,-.35,-.5),ngon_r=(.75,-.35,-.5),cai_l=(-.2,-.9,.35),cai_r=(.2,-.9,.35),khuyu_l=(.95,.5,-.2),khuyu_r=(-.95,.5,-.2),nam_l=.25,nam_r=.25)
def nguc(a,b): return dict()
C={}
# ---------------------------------------------------------------- 1. NGỬI KOTE
def ngui():
    a=Nguoi('nam','a',('keikogi','hakama','tare','zekken','kote_r')); b=Nguoi('nu','b',('keikogi','hakama','tenugui')); k=daoc(a,'kote_r'); bpy.data.objects.remove(a.o.pop('kote_r')); V=getco(k)*100; x0=V[:,0].min(); print('kote',V.min(0),V.max(0))
    A=TL(3); B=TL(5,.7); W=0
    A.to(0,0,x=-.33,y=.0,huong=8,ko=(17,-33,112),kd=(-.25,-.75,-.55),kh=(8.5,6,-1),tay_theo_nguc_l=0,ngon_l=(-.25,-.95,.1),cai_l=(0,-.15,1),nam_l=.45,khuyu_l=(.75,.4,-.6),dau=(-2,16,0),ey=-14,net='nghiem')
    A.to(1.0,.75,ko=(1.5,-23.5,150),kd=(.02,-.72,-.70),kh=(8.5,7,-2),khuyu_l=(.9,.1,-.5),dau=(0,9,0),ey=-10).to(1.75,.2,lung=(0,-3,0),net={'nose-dilatation':1,'eyebrows-up':.3},nay=1)
    A.to(2.15,.12,lung=(0,2,0),net='khong').to(2.55,.16,net='soc',ey=0,dau=(0,-9,0),lung=(0,-7,0),nay=1).to(2.62,.25,ko=(7,-38,128),nay=1)
    A.to(3.1,.45,net='ghe').to(3.5,.3,dau=(6,12,4),ey=-12,ex=4).to(4.2,.12,ex=24,ey=2,dau=(6,2,0)).to(4.75,.12,ex=-24).to(5.2,.15,ex=0,net='nghiem')
    A.to(5.45,.7,ko=(1.5,-23.5,150),dau=(0,9,0),lung=(0,1,0),ey=-10).to(6.15,.5,lung=(0,-5,0),net={'eye-closure':1,'nose-dilatation':1,'eyebrows-up':.8}).to(6.9,.5,net={'eye-closure':1,'mouth-corner-puller':.55,'mouth-compression':.5,'eyebrows-inner-up':.6},dau=(0,-4,3),lung=(0,1,0),ko=(6,-32,136)).to(7.45,.22,dau=(0,3,3)).to(7.67,.22,dau=(0,-3,3))
    A.to(8.0,.7,ko=(39,-27,137),kd=(-.72,-.45,-.52),kh=(1,5,-9),ngon_l=(-.1,-.75,.65),cai_l=(.35,-.6,.7),khuyu_l=(.5,.2,-.9),dau=(38,4,0),huong=16,lung=(10,2,0),net='cuoi',ex=6)
    B.to(0,0,x=.47,y=.10,huong=-4,net='nghiem',dau=(0,-1,0),**SAU).chop(1.4,3.4)
    B.to(4.55,.1,ex=-22).to(5.1,.1,ex=0)
    B.to(8.75,.5,ex=-14,ey=-24).to(9.25,.3,dau=(-14,8,0)).to(9.75,.12,ex=-24,ey=2).to(10.15,.1,ex=-12,ey=-22).to(10.4,1.5,lung=(0,-2,17),hong=(5,0,-.6),dau=(-8,2,-6),ex=-20).to(10.6,.5,net={'nose-left-elevation':.7,'nose-right-elevation':.7,'eyebrows-inner-up':.4,'eyebrows-right-up':.5,'mouth-compression':.7,'eye-slit':.2})
    def f(t):
        A.ap(a,t); ko,kd,kh=[np.asarray(A.val(q,t),float) for q in('ko','kd','kh')]; d=nrm(kd); s=a.k
        c=dict(A.K); A.K['tay_l']=[(0,.001,ko+d*10+kh,0)]; A.ap(a,t); A.K=c
        X=d; Z=nrm(np.cross(X,[0.,-.3,1])); Y=np.cross(Z,X); k.matrix_world=a.wmat(ko*s-X*x0,np.stack([X,Y,Z],-1)); B.ap(b,t)
    return f
C['ngui']=dict(may={'A':((-.26,-2.7,1.50),(.09,0,1.36),56,5.6,(0,0,1.4))},cat=[(0,'A')],dai=12.6,dung=ngui)
# ---------------------------------------------------------------- 2. ĐẾM SUBURI
def chem(T,t,sau=0,cham=1):
    T.to(t,.36*cham,kiem_tay=(.3,-19,174),kiem_huong=(0,.62,.78),lung=(0,-5,0)).to(t+.40*cham,.17,kiem_tay=(.3,-41,122),kiem_huong=(0,-.985,.17),lung=(0,6,0),chan_r=(-7,-26,0),chan_l=(7,10,0),nay=1).to(t+.40*cham+.35,.35,kiem_tay=MAC['kiem_tay'],kiem_huong=MAC['kiem_huong'],lung=(0,2,0))
def suburi():
    a=Nguoi('nam','a',('keikogi','hakama')); b=Nguoi('nu','b',('keikogi','hakama','tenugui')); k=kiemtre(); A=TL(4); B=TL(8,.6)
    A.to(0,0,x=0,y=0,huong=0,kiem='2',net='nghiem',chan_l=(7,12,0),chan_r=(-7,-19,0),chan_xoay_l=0,chan_xoay_r=0,got_l=4)
    chem(A,.45); chem(A,1.55)
    A.to(2.75,.3,dau=(48,0,0),ex=18).to(3.35,.4,dau=(-48,0,0),ex=-18).to(4.05,.35,dau=(0,-2,0),ex=0).to(4.2,.35,net={'mouth-corner-puller':.75,'eyebrows-up':.5,'eye-slit':.3})
    chem(A,4.85); chem(A,5.95); A.to(5.0,.4,net='nghiem').to(6.35,.15,net='gao').to(6.75,.3,net='cuoi')
    A.to(7.1,.6,kiem_tay=(2,-24,92),kiem_huong=(-.25,-.86,-.44),lung=(0,1,0),dau=(0,-8,0)).to(7.7,.25,dau=(0,-2,0))
    A.to(8.15,.5,ex=25).to(8.5,.3,net='khong').to(8.85,1.0,dau=(62,-3,0),lung=(14,1,0)).to(9.85,.13,net='soc',nay=1)
    A.to(11.35,.55,dau=(0,3,0),lung=(0,2,0),ex=0).to(11.6,.5,net='meu').to(12.1,.6,kiem_tay=MAC['kiem_tay'],kiem_huong=MAC['kiem_huong']); chem(A,12.9,cham=1.5)
    B.to(0,0,x=3.6,y=1.0,huong=-30,net='nghiem',**SAU).to(4.6,2.0,x=.92,huong=-32).chop(9.2).to(9.2,.5,dau=(-8,2,0)).to(10.3,.12,net={'mouth-open':.38,'mouth-protusion':.3,'eyebrows-down':.3}).to(10.62,.15,net='nghiem')
    def f(t): A.ap(a,t); datkiem(k,a); B.ap(b,t)
    return f
C['suburi']=dict(may={'B':((-.75,-3.2,1.48),(.26,0,1.24),45,5.6,(.1,.1,1.4))},cat=[(0,'B')],dai=14.4,dung=suburi)
# ---------------------------------------------------------------- 3. TRÙM MUỖI
def muoi():
    a=Nguoi('nam','a',('keikogi','hakama','do','tare')); b=Nguoi('nu','b',('keikogi','hakama','tenugui')); k=kiemtre(); A=TL(4); B=TL(8,.6)
    m0=sc.mat('muoi',(.02,.016,.014),.4); mw=sc.mat('canh_muoi',(.55,.55,.6),.2)
    M=bpy.data.objects.new('muoi',None); bpy.context.scene.collection.objects.link(M)
    def bl(p,r,mt):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=1); o=bpy.context.object; o.location=p; o.scale=r; o.data.materials.append(mt); o.parent=M; return o
    bl((0,0,0),(.0014,.0045,.0015),m0); bl((0,-.0058,.0006),(.0014,.0016,.0014),m0); bl((0,-.0095,-.001),(.0003,.003,.0003),m0); wi=[bl((s*.0045,.001,.002),(.0048,.0018,.0002),mw) for s in(1,-1)]
    for s in(1,-1):
        for q in(-.003,0,.004): bl((s*.0035,q,-.0022),(.0032,.0002,.0002),m0)
    A.to(0,0,kiem='2',net='nghiem',chan_l=(7,12,0),chan_r=(-7,-19,0),chan_xoay_l=0,chan_xoay_r=0,got_l=4,x=0,y=0,huong=0).chop(1.5)
    L=(0.4,-13.2,163.2)
    P=[(0,(-70,-75,150)),(1,(-20,-62,168)),(1.7,(38,-55,158)),(2.4,(50,-45,172)),(3.2,(20,-42,166)),(3.75,(-17,-38,166)),(4.3,(15,-34,162)),(4.8,(-9,-30,166)),(5.3,(2,-24,164)),(5.6,None),(7.45,None),(7.9,(26,-40,176)),(8.6,(34,-42,168)),(9.3,(10,-44,172)),(9.9,(30,-36,163)),(10.45,(43,-30.5,143.5))]
    nose=lambda:a.arm.matrix_world.inverted()@a.wpt('head',NO)
    Q=a.P0[a.P0[:,2]*100>a.J['head'][0][2]]; NO=Q[Q[:,1].argmin()]*100-a.J['head'][0]+np.array([0,-.1,.75])
    def pos(t):
        n=np.array(nose())*100; q=[(u,np.array(v,float) if v else n) for u,v in P]
        for (u0,p0),(u1,p1) in zip(q,q[1:]):
            if u0<=t<u1:
                w=se((t-u0)/(u1-u0)); land=5.6<=t<7.45; return p0+(p1-p0)*w+(0 if land else 1)*np.array([math.sin(t*23),math.sin(t*19+1),math.sin(t*29+2)])*1.1*min(1,abs(t-5.6)*2 if t<5.6 else 1),land
        return q[-1][1],False
    A.to(5.6,.25,net={'eyebrows-inner-up':.7,'eyebrows-up':.5,'eye-opened-up':.5}).to(5.75,.3,cheo=1).to(6.5,.5,net={'eyebrows-down':1,'eye-slit':.4,'mouth-compression':.8,'nose-dilatation':.8})
    A.to(7.2,.001,kiem='r',tay_theo_nguc_r=0,tay_r=(-27,-17,86),ngon_r=(.1,-.5,-.85),cai_r=(0,-.85,.5),nam_r=1,ngoncai_r=1,tay_theo_nguc_l=0,tay_l=(30,-36,150),ngon_l=(-.2,-.2,1),cai_l=(-.2,1,.2),nam_l=.05,ngoncai_l=.1,khuyu_l=(.9,-.1,-.5))
    A.to(7.38,.10,tay_l=(7,-18.5,149),ngon_l=(-.35,.2,.9),cai_l=(.7,.7,.2)).to(7.46,.08,dau=(-26,4,-12),lung=(-7,2,-3),net={'eye-closure':1,'mouth-retraction':.6,'mouth-compression':.6,'eyebrows-down':1},cheo=0,nay=1)
    A.to(8.3,.35,net={'eye-left-closure':1,'eyebrows-inner-up':.5,'mouth-compression':.5}).to(8.6,.4,tay_l=(30,-14,95),ngon_l=(-.1,-.5,-.85),cai_l=(-.3,-.9,.2),nam_l=.35).to(8.7,.5,dau=(0,0,0),lung=(0,2,0),net='meu')
    A.to(10.95,.25,net='khong').to(11.05,.55,dau=(46,3,0),ex=14).to(11.6,.12,net='soc',nay=1)
    B.to(0,0,x=.62,y=.02,huong=-3,net='nghiem',**SAU).to(10.1,.32,tay_theo_nguc_r=0,tay_r=(-17,-26,146),ngon_r=(-.1,-.55,.75),cai_r=(.6,-.3,-.1),khuyu_r=(-.7,.2,-.8),nam_r=.35,ngoncai_r=.35)
    B.to(10.4,.06,nam_r=.62,ngoncai_r=.75,tro_r=.5).to(11.9,.5,tay_r=(-26,-14,96),ngon_r=(-.05,-.4,-.9),cai_r=(.25,-1,.1),nam_r=.32,ngoncai_r=.4).to(12.55,.35,dau=(-20,2,0),ex=-10).to(12.8,.2,net={'eyebrows-left-up':.7,'mouth-corner-puller':.25,'eye-slit':.2}).chop(9.6,12.6)
    def f(t):
        A.ap(a,t); p,land=pos(t); 
        if t<10.44:
            e=(a.R['head'].T@(p-(a.T['head']+a.R['head']@(np.mean(a.ec,0)*100-a.J['head'][0])))); 
            ex=math.degrees(math.atan2(e[0],-e[1])); ey=math.degrees(math.atan2(e[2],math.hypot(e[0],e[1])))
            if t<7.4: a.mat_nhin(A.net(t),e)
        M.matrix_world=a.wmat(p,np.eye(3)@ypr(0 if land else 60*math.sin(t*2),-70 if land else 0,0)); fl=0 if land else 1
        for i,w in enumerate(wi): w.rotation_euler=(0,(1 if i else -1)*(.9*math.sin(t*170) if fl else -.5),0)
        M.scale=((1.5 if 3.2<=t<7.2 else 2.6),)*3; hid=t>10.44
        for o in M.children: o.hide_render=hid
        B.ap(b,t)
        for o in list(b.o.values()): 
            if o.type=='MESH': o.hide_render=t<9.2
        if a.sword: datkiem(k,a)
    return f
def mat_nhin(s,F,e):
    """mỗi mắt tự nhìn vào điểm e (gốc giữa hai mắt), sát mặt thì thành mắt lé"""
    A=[]
    for c in s.ec:
        d=e-(c-np.mean(s.ec,0))*100; A.append((max(-34,min(34,math.degrees(math.atan2(d[0],-d[1])))),max(-24,min(24,math.degrees(math.atan2(d[2],math.hypot(d[0],d[1])))))))
    s.fcur=None; s.face(F,0,0); E=s.eyes.copy()
    for m,c,(x,y) in((s.el,s.ec[0],A[0]),(~s.el,s.ec[1],A[1])): E[m]=(E[m]-c)@(rot([0,0,1],D(x))@rot([1,0,0],D(-y))).T+c
    setco(s.o['mat'],E); s.fcur=None
Nguoi.mat_nhin=mat_nhin
C['muoi']=dict(may={'C':((-1.05,-2.55,1.50),(.02,-.1,1.30),42,4,(0,0,1.5)),'D':((-.12,-1.02,1.60),(.0,-.05,1.585),58,5.6,(0,-.1,1.6)),'E':((-.40,-1.75,1.55),(.03,0,1.45),46,4,(0,0,1.55)),'F':((-.15,-2.7,1.50),(.30,0,1.29),44,5.6,(.2,0,1.5))},cat=[(0,'C'),(3.2,'D'),(7.2,'E'),(9.2,'F')],dai=14.2,dung=muoi)
# ---------------------------------------------------------------- 4. GÓI ĂN MỪNG: KHÔNG CÓ GÌ ĐÂU
BO=('keikogi','hakama','do','tare','zekken','tenugui')
def mung1():
    a=Nguoi('nam','a',BO+('men',)); a.pose({}); m=daoc(a,'men'); bpy.data.objects.remove(a.o.pop('men')); A=TL(4,1.2)
    A.to(0,0,x=0,y=0,huong=0,net='nghiem',tay_l=(35,-9,95),ngon_l=(-.55,-.45,-.7),cai_l=(-.2,-1,.3),khuyu_l=(.9,.5,0),nam_l=.35).to(.7,.12,ex=24).to(1.15,.12,ex=-24).to(1.6,.12,ex=0)
    A.to(1.7,.42,huong=152,dau=(0,6,0),lung=(0,6,0)).to(2.12,.18,tay_theo_nguc_r=0,tay_r=(-29,-21,137),ngon_r=(.1,-.25,.95),cai_r=(.5,.6,.5),nam_r=1,ngoncai_r=1,khuyu_r=(-.8,.4,-.6),vai_l=(5,4),vai_r=(5,4),net='gao')
    for i,u in enumerate((2.35,2.68,3.01)): A.to(u,.13,tay_r=(-27,-20,108),lung=(0,17,0),dau=(0,12,0),hong=(0,2,-6),nay=1).to(u+.15,.16,tay_r=(-29,-21,139),lung=(0,6,0),dau=(0,3,0),hong=(0,0,-.6))
    A.to(3.4,.25,tay_theo_nguc_r=1,tay_r=(-28,-6,84),ngon_r=(-.05,-.18,-1),cai_r=(.25,-1,.1),nam_r=.32,khuyu_r=(-.55,.9,0),vai_l=(0,0),vai_r=(0,0),lung=(0,2,0),dau=(0,-2,0)).to(3.5,.42,huong=0,net='nghiem').to(4.3,.7,lung=(0,-2,0)).to(4.75,.35,net={'mouth-corner-puller':.35,'mouth-compression':.8,'eyebrows-right-up':.5}).chop(4.2)
    def f(t): A.ap(a,t); U=a.R['spine_03']; m.matrix_world=a.wmat(a.T['spine_03']+U@(np.array([37,-7,108])*a.k-a.J['spine_03'][0]),U@ypr(20,20,0))
    return f
def mung2():
    a=Nguoi('nam','a',BO); A=TL(6,1.)
    A.to(0,0,x=0,y=0,huong=4,net='nghiem').to(.5,.4,dau=(38,14,0),ex=8,ey=-10,net='nhin_ngang')
    T=dict(tay_theo_nguc_r=0,khuyu_r=(-.5,-.4,-.9)); A.to(.55,.24,tay_r=(-27,-34,108),**T).to(.79,.18,tay_r=(-10,-37,130)).to(.58,.36,ngon_r=(.92,.05,.15),cai_r=(.1,-.2,1)).to(.97,.2,tay_r=(6,-17,137),nam_r=.3,ngoncai_r=.35)
    for u in(1.2,1.62,2.04): A.to(u,.13,tay_r=(20,-15,135),ngon_r=(.95,.2,-.1),nay=1).to(u+.15,.22,tay_r=(6,-18,138),ngon_r=(.92,.05,.2))
    A.to(2.42,.2,tay_r=(-10,-38,128)).to(2.62,.18,tay_r=(-29,-33,104)).to(2.8,.3,tay_r=(-28,-6,84),ngon_r=(-.05,-.18,-1),cai_r=(.25,-1,.1),nam_r=.32,khuyu_r=(-.55,.9,0),dau=(0,-7,0),ex=0,ey=0,net='nghiem')
    A.to(3.1,.5,net='nin').to(3.65,.3,net={'mouth-corner-puller':1,'mouth-parling':.5,'eye-slit':.4,'eyebrows-inner-up':.5},dau=(4,-9,4)).to(4.2,.1,net={'mouth-corner-puller':-.2,'eyebrows-down':.7,'mouth-compression':.6},dau=(0,-2,0),nay=1).chop(2.7,4.7)
    return lambda t:A.ap(a,t)
def mung3():
    a=Nguoi('nam','a',BO); A=TL(6,1.)
    A.to(0,0,x=0,y=0,huong=-6,net='nghiem',chan_l=(9,3,0),chan_r=(-9,3,0)).to(.5,.75,hong_xoay=(0,42,0),hong=(0,12,-2),lung=(0,8,0),dau=(0,4,0),tay_l=(19,-27,87),tay_r=(-19,-27,87),khuyu_l=(.9,.3,0),khuyu_r=(-.9,.3,0))
    t=2.0
    for i in range(11): h=(2.4+.38*i); A.to(t,.06,vai_l=(h,0),vai_r=(h,0),lung=(0,8-h*.5,.5*(-1)**i)).to(t+.07,.06,vai_l=(0,0),vai_r=(0,0),lung=(0,8,0)); t+=.145
    A.to(2.0,.3,net='cuoi_to').to(3.7,.1,net='nghiem').to(3.75,.8,hong_xoay=(0,0,0),hong=(0,0,-.6),lung=(0,1,0),dau=(0,-3,0),tay_l=MAC['tay_l'],tay_r=MAC['tay_r'],khuyu_l=MAC['khuyu_l'],khuyu_r=MAC['khuyu_r']).to(4.75,.25,net={'mouth-corner-puller':.5,'mouth-compression':1,'eyebrows-inner-up':.4}).chop(4.6)
    return lambda t:A.ap(a,t)
G=((.62,-2.6,1.42),(.04,0,1.27),48,4,(0,0,1.45)); K_=((.45,-2.2,1.5),(.03,0,1.40),58,5.6,(0,0,1.5))
C['mung1']=dict(may={'G':G},cat=[(0,'G')],dai=5.6,dung=mung1); C['mung2']=dict(may={'K':K_},cat=[(0,'K')],dai=5.2,dung=mung2); C['mung3']=dict(may={'H':((-.9,-3.1,1.38),(0,0,1.12),42,4,(0,0,1.3))},cat=[(0,'H')],dai=5.6,dung=mung3)
