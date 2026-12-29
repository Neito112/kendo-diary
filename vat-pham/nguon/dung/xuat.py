# Xuất nhân vật có xương + từng món rời. python3 xuat.py nam|nu
import sys; sys.path.insert(0,'/home/user/k'); from body import setw
from bogu import *; import shinai,time
who=sys.argv[1]; OUT='/home/user/k/out/'; khan_tex(); reset(); r=dress(who); P=r['pose']; names=r['names']; wm=r['wm']; d=poseddummy(r); k=r['k']
K=keikogi(r); H=hakama(r)
for g,o in K:
    if g.startswith('tay'):
        n=len(o.data.vertices); pin=np.zeros(n); pin[:48*4]=1; sim(o,[d],pin); muot(o); solid(o,.3)
bpy.data.objects.remove(d,do_unlink=True)
ix={n:i for i,n in enumerate(names)}; Z=lambda n:np.zeros((n,len(names)))
def rigid(o,b): w=Z(len(o.data.vertices)); w[:,ix[b]]=1; return w
hand=[i for i,n in enumerate(names) if n.startswith(('hand','thumb','index','middle','ring','pinky'))]
def near(V,sel,kk=16,s=1.): q=np.where(sel)[0]; dd,i=cKDTree(r['P1'][q]).query(V,k=kk); w=1/(dd+s)**2; w/=w.sum(1,keepdims=True); return (wm[q][i]*w[...,None]).sum(1)
notarm=~(wm[:,hand].sum(1)>.05)
items={}
# áo
W=[]; 
for g,o in K:
    V=getco(o)
    if g=='than':
        sel=notarm&(wsum(r,TOR+('upperarm_l','upperarm_r'))>.8); w=near(V,sel,40,3.)
        for sd in'lr':   # thân áo dưới nách đi theo ngực, không theo cánh tay
            z_=P.T['upperarm_'+sd][2]; g_=np.clip((V[:,2]-z_+9*k)/(9*k),0,1); g_=g_*g_*(3-2*g_)*.6
            for c_ in(ix['upperarm_'+sd],ix['upperarm_twist_01_'+sd]): bo=w[:,c_]*(1-g_); w[:,c_]-=bo; w[:,ix['spine_03']]+=bo
    else: sd=g[-1]; sel=wsum(r,('clavicle_'+sd,'upperarm_'+sd,'lowerarm_'+sd,'spine_03'))>.75; C_,_u=r['truc_tay'][sd]; q0=cKDTree(C_).query(V)[1]; Lc=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(C_,axis=0),axis=1))]); at=lambda p:Lc[cKDTree(C_).query(p)[1]]; x_=Lc[q0]; sS,sE=at(P.T['upperarm_'+sd]),at(P.T['lowerarm_'+sd]); h_=lambda a,b:(lambda z:z*z*(3-2*z))(np.clip((x_-a)/(b-a),0,1)); u_=h_(sS-7*k,sS+8*k); e_=h_(sE-8*k,sE+7*k); w=Z(len(V)); xo=h_(sS,sE-4*k); w[:,ix['upperarm_'+sd]]=u_*(1-e_)*(1-xo); w[:,ix['upperarm_twist_01_'+sd]]=u_*(1-e_)*xo; w[:,ix['lowerarm_'+sd]]=u_*e_; w[:,ix['clavicle_'+sd]]=(1-u_)*.55; w[:,ix['spine_03']]=(1-u_)*.45
    W.append(w)
def pack(name,obs,ws):
    o=join(name,obs); return o,np.concatenate(ws)
items['keikogi']=pack('keikogi',[o for _,o in K],W)
va=vat_ao(r)
W=[]; zt=P.T['pelvis'][2]
for g,o in H:
    V=getco(o); w=Z(len(V)); 
    if g=='eo': w=near(V,notarm&(wsum(r,TOR)>.8),40,3.)
    else:
        sd=g[-1]; q=np.clip((zt+2*k-V[:,2])/(26*k),0,1); q=q*q*(3-2*q); kn=P.T['calf_'+sd][2]; ym=np.median(V[:,1]); tr=np.clip((ym-V[:,1])/(8*k)+.5,0,1); c=np.clip((kn+(8+6*tr)*k-V[:,2])/(26*k),0,1)*(.62+.26*tr); w[:,ix['pelvis']]=1-q; lr=1/(1+np.exp(-V[:,0]*(1 if sd=='l' else -1)/(3.2*k))); lr=np.maximum(lr,.5); od='r' if sd=='l' else 'l'; w[:,ix['thigh_'+sd]]=q*(1-c)*lr; w[:,ix['calf_'+sd]]=q*c*lr; w[:,ix['thigh_'+od]]=q*(1-c)*(1-lr); w[:,ix['calf_'+od]]=q*c*(1-lr)
    W.append(w)
items['hakama']=pack('hakama',[o for _,o in H],W)
o=do_(r); w=rigid(o,'spine_02'); V=getco(o); cyt=r['Gao'].reshape(-1,3)[:,1].mean(); q=np.clip((V[:,1]-cyt+7*k)/(9*k),0,1)[:,None]; q=q*q*(3-2*q); dm=np.zeros(len(V)); mid={i for i,m in enumerate(o.data.materials) if m.name.split('.')[0]=='day'}; [dm.__setitem__(list(p.vertices),1) for p in o.data.polygons if p.material_index in mid]; q=q*dm[:,None]; w=w*(1-q)+near(V,notarm&(wsum(r,TOR+('upperarm_l','upperarm_r'))>.8),40,3.)*q; items['do']=(o,w)
t,z=tare(r)
for n,o in(('tare',t),('zekken',z)):
    V=getco(o); w=Z(len(V)); q=np.clip((r['do']['z0']-9*k-V[:,2])/(26*k),0,1)*.5; l=1/(1+np.exp(-V[:,0]/(4*k))); w[:,ix['pelvis']]=1-q; w[:,ix['thigh_l']]=q*l; w[:,ix['thigh_r']]=q*(1-l); items[n]=(o,w)
for o,sd in zip(kote(r),('l','r')):
    V=getco(o); w=Z(len(V)); A=P.T['hand_'+sd]; ax=nrmz(P.T['lowerarm_'+sd]-A); q=np.clip(((V-A)@ax-.6)/3.4,0,1); w[:,ix['lowerarm_'+sd]]=q; w[:,ix['hand_'+sd]]=1-q; items['kote_'+sd]=(o,w)
V=getco(va); w=Z(len(V)); q=np.clip((P.T['pelvis'][2]+4*k-V[:,2])/(28*k),0,1)*.6; l=1/(1+np.exp(-V[:,0]/(4*k))); w[:,ix['pelvis']]=1-q; w[:,ix['thigh_l']]=q*l; w[:,ix['thigh_r']]=q*(1-l); items['vat_ao']=(va,w)
o=men(r); w=rigid(o,'head'); items['men']=(o,w)
o=tenugui(r); items['tenugui']=(o,rigid(o,'head'))
MATST=('chi','chi_da','chi_tare_tare')
TRI=dict(keikogi=18000,hakama=28000,do=15000,tare=20000,zekken=5000,kote_l=11000,kote_r=11000,men=27000,tenugui=4500,vat_ao=5000)
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
def bake(objs_all,o,sm=24):
    for x in objs_all: x.hide_render=x is not o
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=sm; a=o.data.color_attributes.new('AO','BYTE_COLOR','POINT') if 'AO' not in o.data.color_attributes else o.data.color_attributes['AO']; o.data.color_attributes.active_color=a; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
    n=len(o.data.vertices); c=np.zeros(n*4); a.data.foreach_get('color',c); c=c.reshape(-1,4); v=.28+.72*np.clip(c[:,:3]*1.15,0,1); c[:,:3]=v; a.data.foreach_set('color',c.ravel())
def finish(o,w,level):
    """gỡ về dáng nghỉ, gắn xương"""
    V=getco(o); w=np.where(w<.02,0,w); w/=w.sum(1,keepdims=True); setco(o,P.unskin(V,w,names)); 
    for g in list(o.vertex_groups): o.vertex_groups.remove(g)
    setw(o,w,names,r['arm'])
import bmesh
w0=bpy.data.worlds.new('w'); bpy.context.scene.world=w0; w0.use_nodes=True
light={}
for n,(o,w) in items.items():
    # bản cao: giữ hết. bản chơi: bỏ mũi chỉ rời, giảm lưới
    for i,nm in enumerate(names): 
        g=o.vertex_groups.new(name=nm); nz=np.where(w[:,i]>.004)[0]
        for v in nz: g.add([int(v)],float(w[v,i]),'REPLACE')
    c=o.copy(); c.data=o.data.copy(); bpy.context.scene.collection.objects.link(c); bm=bmesh.new(); bm.from_mesh(c.data); st=[i for i,m in enumerate(c.data.materials) if m.name.split('.')[0].startswith('chi')]; bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index in st],context='FACES'); bm.to_mesh(c.data); bm.free()
    t0=tris(c); rt=min(1,TRI[n]*(k if 0 else 1)/t0)
    if rt<1: m=c.modifiers.new('d','DECIMATE'); m.ratio=rt; bpy.context.view_layer.objects.active=c; bpy.ops.object.select_all(action='DESELECT'); c.select_set(True); bpy.ops.object.modifier_apply(modifier='d')
    if n=='hakama': bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38))
    light[n]=c; print(n,'cao',tris(o),'choi',tris(c))
def wof(o):
    w=Z(len(o.data.vertices)); m={g.index:ix[g.name] for g in o.vertex_groups}
    for v in o.data.vertices:
        for g in v.groups: w[v.index,m[g.group]]=g.weight
    return w
allm=[x for x in bpy.data.objects if x.type=='MESH']
for n,c in light.items(): bake(allm+list(light.values()),c)
for n,(o,_) in items.items(): bake(allm+list(light.values()),o,12)
for x in bpy.data.objects: x.hide_render=False
print('ao xong')
for n,c in light.items(): finish(c,wof(c),0)
for n,(o,_) in items.items(): finish(o,wof(o),1)
def export(path,objs,imgs):
    bpy.ops.object.select_all(action='DESELECT'); r['arm'].select_set(True)
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path,use_selection=True,export_format='GLB',export_image_format=imgs,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_animations=False,export_skins=True,export_yup=True,export_apply=False,export_tangents=False)
r['o'].name='than_nguoi'
for p in r['parts']: p.name={'Hair':'toc','Eyes':'mat','Eyebrows':'long_may','Eyelashes':'mi','Teeth':'rang','Cloth':'ao_lot' if 'bra' in p.name else 'quan_lot'}[p.name.split('_')[1]]
base=[r['o']]+r['parts']
orig={}
for n,(o,_) in items.items(): orig[n]=o.name; o.name=n+'_cao'
for n,c in light.items(): c.name=n
export(OUT+f'{who}_choi.glb',list(light.values()),'NONE')
export(OUT+f'{who}_nguoi.glb',base,'AUTO')
for n,c in light.items(): c.name=n+'_choi'
for n,(o,_) in items.items(): o.name=n
export(OUT+f'{who}_cao.glb',base+[o for o,_ in items.values()],'AUTO')
bpy.ops.wm.save_as_mainfile(filepath=OUT+f'{who}.blend',compress=True)
import json; org,s=r['men_org']; json.dump(dict(k=k,tris={n:tris(c) for n,c in light.items()},than=tris(r['o'])),open(OUT+who+'.json','w'))
# kiểm bằng mắt bản nhẹ, đã qua xương
pose.apply(r['arm'],P)
for x in bpy.data.objects:
    if x.type=='MESH': x.hide_render=not((x.name.endswith('_choi') and x.name!='vat_ao_choi') or x.name in('than_nguoi','mat','long_may','mi','rang'))
s=shinai.build('thuong'); from t_put import put; put(s,*P.sword); floor(0,(.45,.46,.48)); lights(1.)
for l in [x for x in bpy.data.objects if x.type=='LIGHT']: l.location.z+=1.; aim(l,(0,0,1.2))
render('ren/x_%s.png'%who,cam((-1.5,-2.5,1.3),(0,-.15,.92*k),50),800,1050,24)
