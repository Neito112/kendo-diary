# Xuất động tác: python3 bake.py nam|nu
import json; from canh import *; import canh
OUT='/root/kd/kich-ban/dong-tac/'; FPS=24; who=sys.argv[1]
Yup=Matrix(((1,0,0,0),(0,0,1,0),(0,-1,0,0),(0,0,0,1)))
def y3(M): return Yup@M@Yup.inverted()
r=lambda v,n=4:[round(float(x),n) for x in v]
MA=dict(ngui='ngui-kote',suburi='dem-gian',muoi='trum-muoi',mung1='khong-co-gi-1',mung2='khong-co-gi-2',mung3='khong-co-gi-3')
Q0=Nguoi.__init__; REG=[]
def ini(s,w,n,*a,**k): Q0(s,w,n,*a,**k); s.who=w; REG.append(s)
Nguoi.__init__=ini
D0=canh.daoc
def dao(ng,k):
    o=ng.o[k]; V0=getco(o).copy(); q=D0(ng,k); V1=getco(q); A=np.c_[V1,np.ones(len(V1))]; X,_,_,_=np.linalg.lstsq(np.c_[V0,np.ones(len(V0))],V1,rcond=None); T=np.eye(4); T[:3,:3]=X[:3].T; T[:3,3]=X[3]; q['nghi']=[float(x) for x in T.ravel()]; ng.dc=(k,q); return q
canh.daoc=dao
acts={}
for c in MA:
    sc.clear(); REG.clear(); canh.CAM=None; f=C[c]['dung'](); L=[a for a in REG if a.who==who]
    if not L: continue
    a=L[0]; n=int(C[c]['dai']*FPS); sh=next((o for o in bpy.data.objects if o.name.startswith('shinai')),None); E=[]; W=[]; EY=[]; DC=[]; KI=[]; R=[]; G=[]; FA={}
    of=a.face; om=a.mat_nhin; box={}
    def fc(F,ex=0,ey=0): box.update(F=F,e=[(ex,ey),(ex,ey)]); 
    def mn(F,e):
        z=[]
        for q in a.ec: d=e-(q-np.mean(a.ec,0))*100; z.append((max(-34,min(34,math.degrees(math.atan2(d[0],-d[1])))),max(-24,min(24,math.degrees(math.atan2(d[2],math.hypot(d[0],d[1])))))))
        box.update(F=F,e=z)
    a.face=fc; a.mat_nhin=mn
    names=a.order
    for k in range(n):
        f(k/FPS); bpy.context.view_layer.update(); R.append([a.arm.pose.bones[b].matrix_basis.copy() for b in names]); M=a.arm.matrix_world; G.append(r([M.translation.x,-M.translation.y,math.atan2(M[1][0],M[0][0])]))
        W.append({q:round(float(v),3) for q,v in box['F'].items() if abs(v)>.002}); EY.append(r([*box['e'][0],*box['e'][1]],1)); I=M.inverted()
        if sh and a.sword: g,h=a.sword; p=lambda v:r((v[0]*.01,v[2]*.01,-v[1]*.01)); u=np.array([0,0,1.]) if abs(nrm(h)[2])<.93 else np.array([0,1.,0]); u=nrm(u-(u@nrm(h))*nrm(h)); g=np.asarray(g); KI.append(p(g-nrm(h)*4.2)+p(g+nrm(h)*114.8)+r((-u[0],-u[2],u[1])))
        if hasattr(a,'dc'): q=a.dc[1]; N=y3(I@q.matrix_world@Matrix(np.array(q['nghi']).reshape(4,4).tolist())); t,rt,_=N.decompose(); DC.append(r(t)+r((rt.x,rt.y,rt.z,rt.w)))
    J=dict(fps=FPS,khung=n,nguoi=who,vai={'nam':'ban','nu':'hanh'}[who],do=[x for x in a.o if x not in('arm','than_nguoi','mat','mi','long_may','rang','toc')],goc=G,mat=W,mat_liec=EY)
    if KI: J['shinai']=KI
    if DC: J['do_roi']={'mon':a.dc[0],'khung':DC}
    json.dump(J,open(OUT+MA[c]+'.'+who+'.json','w'),separators=(',',':')); acts[MA[c]]=(R,names); print(c,who,n)
# tệp người: xương + động tác + thân có nét mặt
sc.clear(); a=Q0 and Nguoi.__new__(Nguoi); Q0(a,who,'x',()); A=a.arm; A.matrix_world=Matrix.Identity(4)
for b in A.pose.bones: b.rotation_mode='QUATERNION'
A.animation_data_create(); A.name='nguoi'
for nm,(R,names) in acts.items():
    ac=bpy.data.actions.new(nm); ac.use_fake_user=True; A.animation_data.action=ac; pq={}
    for k,fr in enumerate(R):
        for b,M in zip(names,fr):
            pb=A.pose.bones[b]; t,q,_=M.decompose()
            if b in pq and pq[b].dot(q)<0: q.negate()
            pq[b]=q.copy(); pb.rotation_quaternion=q; pb.keyframe_insert('rotation_quaternion',frame=k)
            if b in('Root','pelvis'): pb.location=t; pb.keyframe_insert('location',frame=k)
A.animation_data.action=None
for b in A.pose.bones: b.matrix_basis=Matrix.Identity(4)
o=a.o['than_nguoi']; o.modifiers.remove(o.modifiers['mask']); keep=o.vertex_groups['thay'].index; vis={v.index for v in o.data.vertices if any(g.group==keep for g in v.groups)}
o.vertex_groups.remove(o.vertex_groups['thay'])
def sk(o,D):
    P=getco(o); o.shape_key_add(name='nghi',from_mix=False)
    for n,d in sorted(D.items()): q=o.shape_key_add(name=n,from_mix=False); q.data.foreach_set('co',(P+d).ravel().astype('f'))
sk(o,a.U); 
for n in('mi','long_may'): V,i,w=a.fol[n]; sk(a.o[n],{u:(d[i]*w[...,None]).sum(1) for u,d in a.U.items() if np.abs((d[i]*w[...,None]).sum(1)).max()>1e-5})
t=np.zeros_like(a.teeth); t[a.low,2]=-a.jaw(); sk(a.o['rang'],{'mouth-open':t})
# bỏ hẳn phần da nằm dưới áo quần
for v in o.data.vertices: v.select=False
for e in o.data.edges: e.select=False
for p in o.data.polygons: p.select=not any(v in vis for v in p.vertices)
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.object.mode_set(mode='OBJECT')
for p in o.data.polygons: p.select=not any(v in vis for v in p.vertices)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
g=[x for x in bpy.context.selected_objects if x is not o][0]; bpy.data.objects.remove(g,do_unlink=True); o.name='than_nguoi'   # chỉ giữ đầu, cổ, tay, chân: luôn mặc áo quần
# hai mắt rời, gốc ở tâm mắt, gắn vào xương đầu
e=a.o['mat']; e.modifiers.clear(); e.parent=None; e.vertex_groups.clear(); import bmesh
for nm,m,cc in(('mat_trai',a.el,a.ec[0]),('mat_phai',~a.el,a.ec[1])):
    q=e.copy(); q.data=e.data.copy(); q.name=nm; bpy.context.scene.collection.objects.link(q); bm=bmesh.new(); bm.from_mesh(q.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if not m[v.index]],context='VERTS'); bm.to_mesh(q.data); bm.free(); q.data.transform(Matrix.Translation(-Vector(cc))); q.parent=A; q.parent_type='BONE'; q.parent_bone='head'; bpy.context.view_layer.update(); q.matrix_world=Matrix.Translation(Vector(cc))
bpy.data.objects.remove(e,do_unlink=True)
for k,n in(('mi','mi'),('long_may','long_may'),('rang','rang'),('toc','toc')): a.o[k].name=n
fixmats(); 
for i in bpy.data.images:
    if i.users and max(i.size)>1024: i.scale(1024,1024)
bpy.ops.object.select_all(action='SELECT')
kw=dict(export_format='GLB',export_yup=True,export_animations=True,export_animation_mode='ACTIONS',export_anim_slide_to_zero=True,export_force_sampling=False,export_optimize_animation_size=True,export_morph=True,export_morph_normal=False,export_try_sparse_sk=True,export_image_format='WEBP',export_image_quality=88,export_skins=True,export_frame_range=False)
bpy.ops.export_scene.gltf(filepath=OUT+f'{who}-dien.glb',**kw); print(os.path.getsize(OUT+f'{who}-dien.glb')//1024,'KB')
