# Sân 2: Sàn gỗ trước đền, giữa rừng tuyết tùng
import sys; from ngoaitroi import *
Z0=-.55   # mặt đất thấp hơn mặt sàn
def cao(X,Y):
    r=np.maximum(np.abs(X)*.95,np.abs(Y)); e=np.clip((r-13.5)/22,0,1); n=.35*np.sin(X*.21+.6)*np.sin(Y*.17+1.3)+.16*np.sin(X*.55)*np.sin(Y*.47+.4)+.05*np.sin(X*1.7+Y)*np.sin(Y*1.9)
    path=np.exp(-(Y/3.2)**4)*(X<0); up=2.6*e**1.3*(1+.5*np.sin(X*.07+Y*.05)); q=np.clip((r-12.2)/2.,0,1); return Z0-.02+(up+n*np.clip((r-12)/6,0,1)+.13*q)*(1-path*.92)
def build(ng=True):
    reset(); G=vln(); rr=np.random.default_rng(21); S=6.75
    # sàn
    k=Khoi('san_dau'); wr=lambda x,y:1.12-.10*math.sin(x*.9+1)*math.sin(y*.7)-.12*min(1,(max(abs(x),abs(y))/S)**6); k.san(-S,S,-S,S,0,.18,G['deck'],tv=.12,wear=wr,L=(2.8,4.2),gap=.003,cham=.004); k.vach(.0005); k.done()
    k=Khoi('khung_san'); m=G['xam']
    for s_ in(-1,1):
        k.beam((-S-.14,s_*(S+.07),-.10),(S+.14,s_*(S+.07),-.10),.14,.20,m,ch=.012); k.beam((s_*(S+.07),-S,-.10),(s_*(S+.07),S,-.10),.14,.20,m,ch=.012)
        for a in np.linspace(-S,S,8):
            k.beam((a,s_*(S-.02),Z0),(a,s_*(S-.02),-.19),.15,.15,m); k.beam((s_*(S-.02),a,Z0),(s_*(S-.02),a,-.19),.15,.15,m)
            k.box((a,s_*(S-.02),Z0+.03),(.34,.34,.16),G['da'],ch=.03); k.box((s_*(S-.02),a,Z0+.03),(.34,.34,.16),G['da'],ch=.03)
        k.quad((-S,s_*(S-.12),Z0),(2*S,0,0),(0,0,.45),G['den']); k.quad((s_*(S-.12),-S,Z0),(0,2*S,0),(0,0,.45),G['den'])
    for s_ in(-1,1):  # bậc lên sàn hai bên trục x
        for i in range(2): k.box((s_*(S+.34+.30*(1-i)),0,Z0+.17+.18*i),(.34,2.6,.07),m,axis=1,ch=.01); 
        for y in(-1.25,1.25): k.beam((s_*(S+.72),y,Z0+.08),(s_*(S+.16),y,-.12),.07,.22,m)
    # bốn cây tre và dây thiêng quanh sàn
    q=S+.42; tre=mat('tre_tuoi',color=(.20,.27,.085),rough=.38); cs=[(-q,-q),(q,-q),(q,q),(-q,q)]
    for x,y in cs:
        h=5.2; z=np.concatenate([[Z0]]+[[v-.012,v,v+.012] for v in np.arange(Z0+.3,Z0+h,.31)]+[[Z0+h]]); r=.042*(1-.35*(z-Z0)/h); r[2::3][:len(r[2::3])]*=1.13; k.tube(np.stack([x+.0*z+.03*np.sin(z),y+0*z,z],-1),r,tre,14,1.)
        for j in range(16):
            zb=rr.uniform(2.7,4.7); a=rr.uniform(0,6.28); d=np.array([math.cos(a),math.sin(a),.75]); L=rr.uniform(.5,1.0); p=np.array([x,y,zb]); k.tube([p,p+d*L*.5,p+d*L+[0,0,-.06]],[.007,.005,.002],tre,5,1.)
            for i in range(20): t=rr.uniform(.25,1); e=nz(d+rr.normal(0,.8,3)-[0,0,.9]); s_=nz(np.cross(e,rr.normal(size=3)))*.009; l=rr.uniform(.10,.17); v=p+d*L*t; k.add([v,v+e*l*.35+s_,v+e*l,v+e*l*.35-s_],[[0,1,2],[0,2,3]],np.zeros((4,2)),mat('la_tre',color=(.17,.27,.06),rough=.5),rr.uniform(.7,1.4))
    for i in range(4): rope(k,(*cs[i],2.95),(*cs[(i+1)%4],2.95),.021,G,.17,False,9,260,1.15)
    k.done()
    # nền sỏi, bờ đá, lối đá
    k=Khoi('nen_soi'); W=12.6; nn=28; g=np.linspace(-W,W,nn+1); X,Y=np.meshgrid(g,g,indexing='ij'); k.grid(np.stack([X,Y,Z0+.015*np.sin(X*1.3)*np.sin(Y*1.1)+0*X],-1),G['soi'],np.stack([X/1.2,Y/1.2],-1),1+.12*np.sin(X*.7+1)*np.sin(Y*.6)); 
    for s_ in(-1,1):
        for ax in(0,1):
            a=-W
            while a<W-.05:
                l=min(rr.uniform(.6,1.3),W-a); b=s_*(W+.08+rr.normal(0,.012)); c=(a+l/2,b,Z0+.05+rr.normal(0,.012)) if ax==0 else (b,a+l/2,Z0+.05+rr.normal(0,.012)); a+=l
                if not(ax==1 and abs(c[1])<1.7): k.box(c,(l-.012,.22,.26) if ax==0 else (.22,l-.012,.26),G['da'],ch=.025,tone=rr.uniform(.8,1.12),axis=ax)
    for x0,x1 in((-46,-S-1.1),(S+1.1,11.1)):  # lối đi lát đá
        x=x0
        while x<x1-.1:
            l=min(rr.uniform(.55,.95),x1-x); y=-1.5; z=float(cao(np.array(x),np.array(0.)))+.055 if x<-W else Z0+.045
            while y<1.45: w=min(rr.uniform(.6,1.1),1.5-y); w=1.5-y if 1.5-y-w<.35 else w; k.box((x+l/2,y+w/2,z+rr.normal(0,.006)),(l-.018,w-.018,.12),G['da'],ch=.018,tone=rr.uniform(.85,1.2)); y+=w
            x+=l
    k.done()
    dat_nen(G,cao,G['reu'],name='dat_reu',cam=lambda X,Y:np.stack([1+0*X,1+0*X,1+0*X],-1)*(.95))
    k=Khoi('den_tho'); dien(k,(13.6,0,Z0),0,G); k.done(); 
    k=Khoi('cong'); torii(k,(-15.2,0,Z0+.1),(0,1,0),G,4.4,5.2); k.done()
    # đèn đá dọc sân và lối vào
    d0=den_da('den_da',G); P=[]
    for y in(-9.6,9.6):
        for x in(-9.8,-4.9,0,4.9,9.8): P.append((x,y))
    for x in(-19,-23,-27.5): P+=[(x,-2.9),(x,2.9)]
    P+=[(9.9,-3.4),(9.9,3.4)]
    d0.location=(*P[0],Z0)
    for p in P[1:]: inst(d0,(*p,float(cao(np.array(p[0]),np.array(p[1]))) if p[0]<-13 else Z0),rr.uniform(0,6),rr.uniform(.95,1.04))
    G['P']=P
    # cây
    T=[than_tung('tung%d'%i,G,[.62,.48,.80,.55][i],28,i,True,8.5+i*.6) for i in range(4)]; pos=[]; 
    for o in T: o.location=(0,0,-200)
    def ok(x,y,d): return all((x-a)**2+(y-b)**2>d*d for a,b in pos)
    for ring,(lo,hi,n,d) in enumerate(((14.2,22,30,3.1),(22,34,60,3.4),(34,58,60 if NHE else 110,4))):
        c=0;tr=0
        while c<n and tr<6000:
            tr+=1; a=rr.uniform(0,6.283); r=rr.uniform(lo,hi); x,y=r*math.cos(a)*1.05,r*math.sin(a)
            if max(abs(x),abs(y))<13.8 or (abs(y)<3.7 and x<0) or (x>9 and abs(y)<7.5 and x<23) or not ok(x,y,d): continue
            t=(x*-16+y*15)/21.9; w=abs(x*15+y*16)/21.9
            if t>0 and w<5.5 and r<33 and (int(w*1.7)%3!=0): continue
            pos.append((x,y)); c+=1; o=T[rr.integers(4)]; inst(o,(x,y,float(cao(np.array(x),np.array(y)))-.05),rr.uniform(0,6.28),rr.uniform(.85,1.3) if ring else rr.uniform(.95,1.35),rr.normal(0,.012),rr.normal(0,.012))
    F=[bui_dx('dx%d'%i,G,i) for i in range(3)]; H=[hon_da('da%d'%i,G,40+i,((1.2,.9,.7),(.7,.6,.45),(1.6,1.1,.8))[i]) for i in range(3)]
    ma=[cay_phong('phong%d'%i,G,60+i,G['phong_do'] if i!=1 else G['phong_xanh']) for i in range(2)]
    for o in F+H+ma: o.location=(0,0,-200)
    h=lambda x,y:float(cao(np.array(x),np.array(y)))
    for i in range(260 if NHE else 620):
        a=rr.uniform(0,6.283); r=13.3+18*rr.random()**1.5; x,y=r*math.cos(a)*1.1,r*math.sin(a)*1.05
        if max(abs(x),abs(y))<13.1 or (abs(y)<2.4 and x<0) or (x>10 and abs(y)<6.5 and x<21): continue
        inst(F[rr.integers(3)],(x,y,h(x,y)),rr.uniform(0,6.28),rr.uniform(.7,1.35))
    for i in range(46):
        a=rr.uniform(0,6.283); r=rr.uniform(13.4,27); x,y=r*math.cos(a)*1.1,r*math.sin(a)*1.05
        if max(abs(x),abs(y))<13.2 or (abs(y)<2.8 and x<0) or (x>10 and abs(y)<6.5): continue
        inst(H[rr.integers(3)],(x,y,h(x,y)+.05),rr.uniform(0,6.28),rr.uniform(.5,1.2))
    for x,y,i,s_ in((-7.2,13.4,0,1.15),(6.2,13.9,0,1.),(-13.8,8.3,0,1.1),(-13.6,-6.6,1,1.05),(-4,-14,0,1.2),(8.5,-13.6,1,1.)): inst(ma[i],(x,y,h(x,y)),rr.uniform(0,6.28),s_)
    # lá rụng
    k=Khoi('la_rung')
    for i in range(1500):
        x,y=rr.uniform(-14,14,2); on=max(abs(x),abs(y))<S
        if on and rr.random()<(.96 if max(abs(x),abs(y))<5.2 else .72): continue
        if S<=max(abs(x),abs(y))<S+.2: continue
        z=(.004 if on else Z0+.018 if max(abs(x),abs(y))<12.6 else h(x,y)+.03); s_=rr.uniform(.03,.05); a=rr.uniform(0,6.28); u=np.array([math.cos(a),math.sin(a),rr.normal(0,.12)])*s_; v=np.array([-math.sin(a),math.cos(a),rr.normal(0,.12)])*s_; c=np.array([x,y,z+.006]); j=rr.integers(16); U=np.array([(0,0),(.25,0),(.25,.25),(0,.25)])+[j%4/4,j//4/4]; k.add([c-u-v,c+u-v,c+u+v,c-u+v],[[0,1,2,3]],U,G['rung'],rr.uniform(.6,1.1))
    k.done()
    if ng: nguoi()
    return G
def sang(G,mist=True):
    nen((.62,.76,.94),2.3)
    den('SUN',(-16,15,17),(0,0,0),34,(1,.80,.56),ang=.012)
    for x,y in G['P']: 
        if abs(x)<13: den('POINT',(x,y,Z0+1.5),e=14,col=(1,.60,.28),size=.06)
    if mist:
        s=bpy.context.scene; w=s.world.node_tree
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,9)); o=bpy.context.object; o.name='suong'; o.scale=(130,130,24); o['nguoi']=1; m=bpy.data.materials.new('suong'); m.use_nodes=True; nt=m.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF']); v=nt.nodes.new('ShaderNodeVolumeScatter'); v.inputs['Density'].default_value=.0085; v.inputs['Anisotropy'].default_value=.55; v.inputs['Color'].default_value=(.93,.96,1,1); nt.links.new(v.outputs[0],nt.nodes['Material Output'].inputs['Volume']); o.data.materials.append(m)
if __name__=='__main__':
    q=sys.argv[1]; _v=vln
    def vln():
        G=_v(); G['deck']=mat('go_deck','go_moc',color=(.68,.65,.60)); return G
    G=build('nn' not in q); sang(G,'k' not in q); print('tam giac',tamgiac())
    lo=len(sys.argv)>2; W,Hh,S=(720,405,14) if lo else (1600,900,48)
    if '1' in q: chup(HERE+'/r/s2_tran.png',may_tran(),W,Hh,S,.3)
    if '2' in q: chup(HERE+'/r/s2_toan.png',may((-4.6,-9.6,1.85),(5.2,3.4,1.75),52),W,Hh,S,.3)
    if '3' in q: chup(HERE+'/r/s2_cong.png',may((7.2,-5.4,1.7),(-8,1.6,1.7),50),W,Hh,S,.3)
    if 's' in q: bpy.ops.wm.save_as_mainfile(filepath=HERE+'/s2.blend')
