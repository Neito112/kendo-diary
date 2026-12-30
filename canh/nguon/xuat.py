# Xuất cảnh cho game. NHE=1 python3 xuat.py <san1|san2|sanh|thaydo|hoc|tap|tên tệp sân mới> [ra]
# Ra: <tên>.glb (lưới, màu, ánh sáng nướng ở COLOR_1), <tên>.hdr (môi trường cho phản chiếu), <tên>.json (mặt trời, sương, máy quay)
import os,sys,json,time; os.environ.setdefault('NHE','1'); t=sys.argv[1]; out=(sys.argv[2] if len(sys.argv)>2 else 'xuat')+'/'; os.makedirs(out,exist_ok=True); sys.argv=['x']
import dung; from dung import *; t0=time.time(); LMAX=6.; import bophan
P={}
if t=='san1':
    import san1; _v=bophan.vl
    def vl(): G=_v(); G['moc_tran']=mat('go_tran','go_toi',color=(1.5,1.4,1.3)); G['chu']=mat('chu_kendo','chu_kendo',alpha=True,rough=.8,vc=False); return G
    san1.vl=vl; san1.build(False); san1.sang(); P=dict(ban_kinh_bong=12.5,phoi_web=1.8,nen=[.55,.68,.85],ten='Võ đường gỗ cổ',phoi=.55,suong=None,san=True)
elif t=='san2':
    import san2,ngoaitroi; _v=ngoaitroi.vln
    def vln(): G=_v(); G['deck']=mat('go_deck','go_moc',color=(.68,.65,.60)); return G
    san2.vln=vln; G=san2.build(False); san2.sang(G,False); P=dict(phoi_web=1.5,nhan_sang=.45,mau_phu=dict(reu=[.5,.6,.42],la_phong_do=[.85,.5,.45]),ten='Rừng tuyết tùng',phoi=.35,suong=dict(mau=[.80,.85,.88],day=.018),san=True)
elif t not in('sanh','thaydo','hoc','tap'):   # sân mới: tệp <tên>.py có build(), sang(), TT
    import importlib; q=importlib.import_module(t); q.build(); q.sang(); P=dict(san=True,suong=None,**{}); P.update(q.TT)
else:
    import phongoc as p; reset(); G=p.vlp(); f,s_,V,_=p.PH[t]; f(G); s_(); P=dict(ten=dict(sanh='Sảnh',thaydo='Phòng thay đồ',hoc='Phòng học',tap='Phòng tập')[t],nen=[.55,.68,.85],phoi_web=dict(sanh=1.75).get(t,1.6),phoi=.5,suong=None,san=t=='sanh',may=[dict(vi_tri=[v[0][0],v[0][2],-v[0][1]],nhin=[v[1][0],v[1][2],-v[1][1]],goc=v[2]) for v in V])
S=bpy.context.scene; S.render.engine='CYCLES'
for m in bpy.data.materials: m.use_backface_culling=False
VL=set(S.objects.keys()) if 'S' in globals() else set(bpy.context.scene.objects.keys()); obs=[o for o in bpy.data.objects if o.type=='MESH' and 'nguoi' not in o and o.name in VL]
for o in list(obs):
    if o.location.z<-100: bpy.data.objects.remove(o); 
VL=set(S.objects.keys()) if 'S' in globals() else set(bpy.context.scene.objects.keys()); obs=[o for o in bpy.data.objects if o.type=='MESH' and 'nguoi' not in o and o.name in VL]
tk={}
for o in obs: tk[o.name.split('.')[0]]=tk.get(o.name.split('.')[0],0)+sum(len(p.vertices)-2 for p in o.data.polygons)
print(sorted(tk.items(),key=lambda q:-q[1])[:9]); print('khối',len(obs),'tam giác',tamgiac(),'%.0fs'%(time.time()-t0),flush=True)
# ---- mặt trời để riêng cho thời gian thực
sun=[o for o in bpy.data.objects if o.type=='LIGHT' and o.data.type=='SUN']
if sun: d=sun[0].matrix_world.to_3x3()@Vector((0,0,1)) if 0 else (Matrix(sun[0].rotation_euler.to_matrix())@Vector((0,0,1))); P['mat_troi']=dict(huong=[round(d.x,4),round(d.z,4),round(-d.y,4)],mau=[round(c,3) for c in sun[0].data.color],manh=sun[0].data.energy)
# ---- nướng ánh sáng vào đỉnh
rep={}
for o in obs:
    if o.data.name not in rep or o.location.length<rep[o.data.name].location.length: rep[o.data.name]=o
def bake(flt,spp):
    c=S.cycles; c.samples=spp; c.use_denoising=False; c.max_bounces=5; c.sample_clamp_indirect=4
    R_={}
    for n,o in rep.items():
        me=o.data; a=me.color_attributes.get('Anh') or me.color_attributes.new('Anh','FLOAT_COLOR','POINT'); me.color_attributes.active_color=a; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
        bpy.ops.object.bake(type='DIFFUSE',pass_filter=flt,target='VERTEX_COLORS'); v=np.zeros(len(me.vertices)*4,'f'); me.color_attributes['Anh'].data.foreach_get('color',v); R_[n]=v.reshape(-1,4)[:,:3].copy()
    return R_
def loc(D):
    # khử nhiễu: trung bình theo lân cận cùng hướng, bỏ đỉnh bị vùi trong tường, cột
    from scipy.spatial import cKDTree
    P_=[];N_=[];L_=[];ix=[]
    for n,o in rep.items():
        me=o.data; k=len(me.vertices); v=np.zeros(k*3); me.vertices.foreach_get('co',v); w=np.zeros(k*3); me.vertices.foreach_get('normal',w); Mx=np.array(o.matrix_world); P_.append(v.reshape(-1,3)@Mx[:3,:3].T+Mx[:3,3]); q=w.reshape(-1,3)@Mx[:3,:3].T; N_.append(q/np.maximum(np.linalg.norm(q,axis=1,keepdims=True),1e-9)); L_.append(D[n]); ix.append(k)
    X=np.concatenate(P_);N=np.concatenate(N_);Y=np.nan_to_num(np.concatenate(L_)); f=np.concatenate([X,N*.45],1); tr=cKDTree(f); O=np.zeros_like(Y); lu=Y.mean(1); kk=min(48,len(f))
    for a in range(0,len(f),60000):
        d,i=tr.query(f[a:a+60000],k=kk,distance_upper_bound=.75,workers=-1); ok=i<len(f); i=np.where(ok,i,0); l=np.where(ok,lu[i],0); hi=np.sort(l,1)[:,int(kk*.85)]; w=np.exp(-(d/.22)**2)*ok*(l>=.3*hi[:,None]); w=np.where(ok,w,0); w+=1e-9*ok; O[a:a+60000]=(Y[i]*w[...,None]).sum(1)/np.maximum(w.sum(1,keepdims=True),1e-12)
    R_={};a=0
    for n,k in zip(rep,ix): R_[n]=O[a:a+k]; a+=k
    return R_
K=float(os.environ.get('KN','1')); A=bake({'INDIRECT'},int(96*K)); 
for o in sun: o.hide_render=True
B=bake({'DIRECT'},int(96*K)); A={n:A[n]+B[n] for n in A}; A=loc(A); print('nướng xong %.0fs'%(time.time()-t0),flush=True)
for o in sun: o.hide_render=False
# ---- môi trường 360 độ, đứng giữa sân
cd=bpy.data.cameras.new('pano'); cd.type='PANO'
try: cd.panorama_type='EQUIRECTANGULAR'
except Exception: cd.cycles.panorama_type='EQUIRECTANGULAR'
c=bpy.data.objects.new('pano',cd); S.collection.objects.link(c); c.location=(0,0,1.5); c.rotation_euler=(math.pi/2,0,0); S.camera=c; S.render.resolution_x,S.render.resolution_y=512,256; S.cycles.samples=64; S.cycles.use_denoising=True; S.render.image_settings.file_format='HDR'; S.view_settings.view_transform='Raw' if 'Raw' in [q.identifier for q in S.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'; S.render.filepath=out+t+'.hdr'; bpy.ops.render.render(write_still=True)
# ---- vật liệu glTF gọn
from PIL import Image
T1=HERE+'/tex1k/'; os.makedirs(T1,exist_ok=True)
def anh(f,n,g=1.):
    q=T1+(f if g<=1 else '%s_g%d%s'%(f[:-4],round(g*100),f[-4:]))
    if g>1 and (not os.path.exists(q) or os.path.getmtime(q)<os.path.getmtime(T+f)):
        i=Image.open(anh(f,n)); a=np.asarray(i.convert('RGBA' if i.mode=='RGBA' else 'RGB')).astype(float)/255; r=a[...,:3]; r=np.where(r<=.04045,r/12.92,((r+.055)/1.055)**2.4)*g; r=np.clip(r,0,1); a=a.copy(); a[...,:3]=np.where(r<=.0031308,12.92*r,1.055*r**(1/2.4)-.055); Image.fromarray((a*255).round().astype('uint8')).save(q,quality=92)
    return anh0(f,n,q)
def anh0(f,n,q):
    if not os.path.exists(q) or os.path.getmtime(q)<os.path.getmtime(T+f): Image.open(T+f).resize((n,n) if Image.open(T+f).size[0]==Image.open(T+f).size[1] else tuple(int(v*n/max(Image.open(T+f).size)) for v in Image.open(T+f).size),Image.LANCZOS).save(q,quality=92)
    return q
new={}
GM={}   # độ sáng lớn nhất thật sự cần của từng vật liệu, để không nhân ảnh quá tay làm cháy màu sáng
for n,o in rep.items():
    me=o.data; a=me.color_attributes.get('Mau')
    if not a or not me.materials: continue
    q=np.zeros(len(me.loops)*4,'f'); a.data.foreach_get('color',q); q=q.reshape(-1,4)[:,:3].max(1); mi=np.zeros(len(me.polygons),int); me.polygons.foreach_get('material_index',mi); lt=np.zeros(len(me.polygons),int); me.polygons.foreach_get('loop_total',lt); lm=np.repeat(mi,lt)
    for i,m in enumerate(me.materials):
        if m and (lm==i).any(): GM[m.name]=max(GM.get(m.name,0),float(np.quantile(q[lm==i],.97))*1.35)
SANG_MAU=('troi_','la_dao','tuyet','la_thong','vua_min','giay','vai')
def gon(m):
    if m.name in new: return new[m.name]
    k=bpy.data.materials.new(m.name+'_g'); k.use_nodes=True; nt=k.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links; k.use_backface_culling=False
    if 'tex' not in m:   # đồ của phần vật phẩm: giữ ảnh, thu nhỏ
        src=m.node_tree.nodes.get('Principled BSDF'); lk=[l for l in m.node_tree.links if l.to_node==src and l.to_socket.name=='Base Color'] if src else []; im=None; q=lk[0].from_node if lk else None
        while q is not None and im is None:
            if q.type=='TEX_IMAGE': im=q.image; break
            l2=[l for l in m.node_tree.links if l.to_node==q and l.from_node.type in('TEX_IMAGE','MIX','VERTEX_COLOR','ATTRIBUTE')]; q=next((l.from_node for l in l2 if l.from_node.type in('TEX_IMAGE','MIX')),None)
        b.inputs['Roughness'].default_value=src.inputs['Roughness'].default_value if src else .7; b.inputs['Metallic'].default_value=src.inputs['Metallic'].default_value if src else 0
        if im: 
            z=im.copy(); z.scale(256,256) if max(im.size)>256 else None; n=nt.nodes.new('ShaderNodeTexImage'); n.image=z; L.new(n.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.75
        elif src:
            c=np.array(src.inputs['Base Color'].default_value)
            if lk and lk[0].from_node.type=='MIX':
                x=lk[0].from_node; c=np.ones(4); td={l.to_socket.identifier for l in m.node_tree.links if l.to_node==x}
                for p_ in x.inputs:
                    if p_.type=='RGBA' and p_.identifier not in td: c*=np.array(p_.default_value)
            b.inputs['Base Color'].default_value=c
        k['f']=[1,1,1]; new[m.name]=k; return k
    tex=m['tex']; col=np.array(list(m['ma'])); al=bool(m['tr']); f=col*1.35; g=max(1.,round(float(col.max())*GM.get(m.name,1.)*1.02,1)) if tex else 1.; g=min(g,1.1) if tex and tex.startswith(SANG_MAU) else g; f=f/g
    if tex:
        e='.png' if os.path.exists(T+tex+'_c.png') else '.jpg'; n=nt.nodes.new('ShaderNodeTexImage'); n.image=img(anh(tex+'_c'+e,2048 if tex in('go_san','go_moc') or tex.startswith('troi_') else 512 if tex in('muc','rom','vai','giay','la_rung') else 1024,g),False); L.new(n.outputs[0],b.inputs['Base Color'])
        if al: L.new(n.outputs[1],b.inputs['Alpha'])
        if os.path.exists(T+tex+'_n.png') and tex not in('vai','giay'): n=nt.nodes.new('ShaderNodeTexImage'); n.image=img(anh(tex+'_n.png',1024),True); q=nt.nodes.new('ShaderNodeNormalMap'); L.new(n.outputs[0],q.inputs[1]); L.new(q.outputs[0],b.inputs['Normal'])
        if m['nh']<0 and os.path.exists(T+tex+'_r.jpg'): n=nt.nodes.new('ShaderNodeTexImage'); n.image=img(anh(tex+'_r.jpg',1024),True); s=nt.nodes.new('ShaderNodeSeparateColor'); L.new(n.outputs[0],s.inputs[0]); L.new(s.outputs[1],b.inputs['Roughness'])
    if m['nh']>=0: b.inputs['Roughness'].default_value=m['nh']
    b.inputs['Metallic'].default_value=m['kl']; k['f']=list(f)
    if m.name.startswith('troi_'): k.name=m.name
    elif m['ph'] or m.name=='giay': k.name=('den_' if m['ph']>.3 else 'giay_' if m.name=='giay' else 'vach_')+m.name
    new[m.name]=k; return k
fx={}
for n,o in rep.items():
    me=o.data; nl=len(me.loops); a=me.color_attributes.get('Mau'); C=np.ones((nl,4),'f')
    if a:
        q=np.zeros(nl*4,'f'); a.data.foreach_get('color',q); C=q.reshape(-1,4)
    mi=np.zeros(len(me.polygons),int); me.polygons.foreach_get('material_index',mi); lt=np.zeros(len(me.polygons),int); me.polygons.foreach_get('loop_total',lt); lm=np.repeat(mi,lt)
    la=[bool(m.get('tr')) and m.name.startswith(('la_','duong_xi')) for m in me.materials]
    if any(la):   # lá: nướng không tin được, dùng sáng trời đều, thấp dần khi xuống gần gốc
        lv=np.zeros(nl,int); me.loops.foreach_get('vertex_index',lv); vs=np.unique(lv[np.array(la)[lm]]); zc=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',zc); zc=zc.reshape(-1,3)[:,2]; h=np.clip((zc[vs]-zc.min())/max(np.ptp(zc),.1),0,1); A[n][vs]=np.array(P.get('la_sang',[.80,.95,1.05]))*(.55+.75*h)[:,None]
    ms=[gon(m) for m in me.materials]; F=np.array([list(m['f']) for m in ms] or [[1,1,1]]); C[:,:3]*=F[np.clip(lm,0,len(F)-1)]
    for i,m in enumerate(ms): me.materials[i]=m
    for q in list(me.color_attributes): me.color_attributes.remove(q)
    c=me.color_attributes.new('Mau','FLOAT_COLOR','CORNER'); c.data.foreach_set('color',np.clip(C,0,1).ravel())
    E=np.clip(A[n]/LMAX,0,1)**.5; vi=np.zeros(nl,int); me.loops.foreach_get('vertex_index',vi); c=me.color_attributes.new('Sang','FLOAT_COLOR','CORNER'); c.data.foreach_set('color',np.concatenate([E,np.ones((len(E),1))],1)[vi].astype('f').ravel()); me.color_attributes.active_color=me.color_attributes['Mau']; me.color_attributes.render_color_index=0
ns=P.pop('nhan_sang',1.); P.pop('la_sang',0); P['sang_max']=round(LMAX*ns,3)
if 'mat_troi' in P: P['mat_troi']['manh']=round(P['mat_troi']['manh']*ns,2)
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]
bpy.ops.export_scene.gltf(filepath=out+t+'.glb',use_selection=True,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_active_vertex_color_when_no_material=True,export_tangents=False,export_animations=False,export_yup=True,export_meshopt_compression_enable=True,export_gpu_instances=True)
P['tam_giac']=tamgiac(); json.dump(P,open(out+t+'.json','w'),ensure_ascii=False,indent=1); print(t,os.path.getsize(out+t+'.glb')/1e6,'MB',P,'%.0fs'%(time.time()-t0))
