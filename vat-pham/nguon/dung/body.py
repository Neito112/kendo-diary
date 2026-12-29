from kb import *
import gzip, json, sys
D='/home/claude/makehumancommunity/mpfb2/src/mpfb/data/'
SK='/home/user/src/skins/'; GL='/home/user/src/glb/'
def readobj():
    V=[];VT=[];F=[];FT=[];G=[];g=''
    for l in open(D+'3dobjs/base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': V.append(list(map(float,p[1:4])))
        elif p[0]=='vt': VT.append(list(map(float,p[1:3])))
        elif p[0]=='g': g=p[1]
        elif p[0]=='f': a=[q.split('/') for q in p[1:]]; F.append([int(q[0])-1 for q in a]); FT.append([int(q[1])-1 for q in a]); G.append(g)
    return np.array(V),np.array(VT),F,FT,np.array(G)
def target(V,name,w):
    for l in gzip.open(D+'targets/'+name+'.target.gz','rt'):
        p=l.split()
        if len(p)==4 and p[0]!='#': V[int(p[0])]+=w*np.array([float(p[1]),float(p[2]),float(p[3])])
CFG=dict(
 nam=dict(sex='male',H=174.,m=.12,skin='op_ghost_m_young_lightskinned_male_diffuse3.png',hair='hair_short02',brow=1.0,
   extra=[('torso/measure-shoulder-dist-decr',1.),('torso/torso-scale-horiz-decr',.25),('arms/{s}-upperarm-fat-decr',.3),('torso/torso-muscle-dorsi-decr',.35),('arms/{s}-upperarm-shoulder-muscle-decr',.5),('neck/neck-trans-backward',.35),('head/head-square',.25),('nose/nose-width1-incr',.1),('eyes/{s}-eye-eyefold-down',.35),('eyes/{s}-eye-epicanthus-in',.35),('eyebrows/eyebrows-angle-up',.8),('eyebrows/eyebrows-trans-up',.35),('chin/chin-prominent-incr',.15),('cheek/{s}-cheek-bones-incr',.25)]),
 nu=dict(sex='female',H=162.,m=.1,skin='op_nova_f_young_lightskinned_female_diffuse3.png',hair='hair_ponytail01',brow=.8,
   extra=[('torso/measure-shoulder-dist-decr',.5),('arms/{s}-upperarm-shoulder-muscle-decr',.4),('neck/neck-trans-backward',.35),('buttocks/buttocks-volume-decr',.3),('eyebrows/eyebrows-angle-up',.9),('eyebrows/eyebrows-trans-up',.4),('head/head-oval',.35),('eyes/{s}-eye-eyefold-down',.25),('eyes/{s}-eye-epicanthus-in',.3)]))
def cv(V): return np.stack([V[:,0],-V[:,2],V[:,1]],-1)   # Y lên -> Z lên, mặt nhìn -Y
def shape(c):
    V,VT,F,FT,G=readobj(); V=V.copy(); s=c['sex']; m=c['m']
    target(V,f'macrodetails/asian-{s}-young',1.)
    target(V,f'macrodetails/universal-{s}-young-averagemuscle-averageweight',1-m); target(V,f'macrodetails/universal-{s}-young-maxmuscle-averageweight',m)
    target(V,f'macrodetails/proportions/{s}-young-averagemuscle-averageweight-idealproportions',.55)
    for n,w in c['extra']:
        for q in(['l','r'] if '{s}' in n else ['']):
            p=n.format(s=q)
            if os.path.exists(D+'targets/'+p+'.target.gz'): target(V,p,w)
            else: print('thieu',p)
    body=[i for i,g in enumerate(G) if g=='body']; bv=np.unique(np.concatenate([F[i] for i in body])); P=cv(V); z0=P[bv,2].min(); k=c['H']/(P[bv,2].max()-z0); P=(P-[0,0,z0])*k
    return P,VT,F,FT,G,body
def rigjoints(P,F,G):
    rig=json.load(open(D+'rigs/standard/rig.game_engine.json')); cubes={}
    for g in set(G):
        if g.startswith('joint-'): cubes[g]=P[np.unique(np.concatenate([F[i] for i in np.where(G==g)[0]]))].mean(0)
    def pt(e):
        st=e.get('strategy')
        if st=='CUBE': return cubes[e['cube_name']]
        if st=='VERTEX': return P[e['vertex_index']]
        if st=='MEAN': return P[e['vertex_indices']].mean(0)
        raise Exception(e)
    J={n:(pt(b['head']),pt(b['tail']),b['parent'],b['roll']) for n,b in rig.items()}
    for s in'lr': h,t,_,r=J['upperarm_'+s]; e=J['lowerarm_'+s][0]; J['upperarm_twist_01_'+s]=((h+e)/2,e,'upperarm_'+s,r)   # xương xoắn: vai chỉ vung, phần xoắn dồn xuống gần khuỷu
    return J
def make(who):
    c=CFG[who]; P,VT,F,FT,G,body=shape(c); J=rigjoints(P,F,G)
    W=json.load(open(D+'rigs/standard/weights.game_engine.json'))['weights']
    # thân: tách đỉnh theo uv để chuyển tóc, mắt
    nb=13380; fb=[F[i] for i in body]; me=bpy.data.meshes.new(who+'_than'); me.from_pydata((P[:nb]*.01).tolist(),[],fb); l=me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv',VT[np.concatenate([FT[i] for i in body])].ravel()); me.polygons.foreach_set('use_smooth',[True]*len(fb))
    o=bpy.data.objects.new(who+'_than',me); bpy.context.scene.collection.objects.link(o)
    me.materials.append(mat('da_'+who,tex=SK+c['skin'],rough=.46,sss=.12,ntex='/home/user/k/tex/da_nguoi_n.png' ,ns=.35))
    # chuyển phụ kiện từ thân kblood
    b0=set(bpy.data.objects); parts=[]
    bpy.ops.import_scene.gltf(filepath=GL+'base_body.glb'); bpy.ops.import_scene.gltf(filepath=GL+c['hair']+'.glb'); und=['clothing_shorts'] if who=='nam' else ['clothing_shorts','clothing_bra']
    for u in und: bpy.ops.import_scene.gltf(filepath=GL+u+'.glb')
    new=[x for x in bpy.data.objects if x not in b0]; src=next(x for x in new if x.name.startswith('Body'))
    def co(x):
        a=np.zeros(len(x.data.vertices)*3); x.data.vertices.foreach_get('co',a); return (a.reshape(-1,3)@np.array(x.matrix_world.to_3x3()).T+np.array(x.matrix_world.translation))*100
    S=co(src); uvs=np.zeros(len(src.data.loops)*2); src.data.uv_layers[0].data.foreach_get('uv',uvs); vi=np.zeros(len(src.data.loops),int); src.data.loops.foreach_get('vertex_index',vi); su=np.zeros((len(S),2)); su[vi]=uvs.reshape(-1,2)
    li=np.concatenate(fb); lu=VT[np.concatenate([FT[i] for i in body])]; dd,ii=cKDTree(lu).query(su); mp=li[ii]; print(who,'khop uv',np.percentile(dd,[50,99,100]))
    good=dd<2e-4; S=S[good]; Tt=P[mp[good]]; kt=cKDTree(S)
    for x in new:
        n=x.name.split('.')[0]
        if x is src or x.type!='MESH' or n in('Icosphere','Tongue'): continue
        C=co(x); d,i=kt.query(C,k=12); w=1/(d**2+.05); w/=w.sum(1,keepdims=True)
        # biến đổi affine cục bộ: dịch + tỉ lệ
        sc=np.linalg.norm(Tt[mp[good]<9e9].std(0))/np.linalg.norm(S.std(0)); hs=(S[:,2]>S[:,2].max()-22); kh=(Tt[hs].max(0)-Tt[hs].min(0))/(S[hs].max(0)-S[hs].min(0)); head=n.startswith(('Hair','Eye','Teeth')); k=kh if head else sc
        Q=((Tt[i]+(C[:,None]-S[i])*k)*w[...,None]).sum(1)
        if x.data.shape_keys: x.shape_key_clear()
        uv=np.zeros(len(x.data.loops)*2); x.data.uv_layers[0].data.foreach_get('uv',uv); 
        x.parent=None; x.matrix_world.identity(); x.data.vertices.foreach_set('co',(Q*.01).ravel()); x.data.update()
        for g in list(x.modifiers): x.modifiers.remove(g)
        x.vertex_groups.clear(); x.name=who+'_'+n; x.data.name=x.name; parts.append(x)
    keep=set(parts)|{o}
    for x in new:
        if x not in keep: bpy.data.objects.remove(x,do_unlink=True)
    for x in parts:
        n=x.name.split('_')[1]; 
        for i,m in enumerate(x.data.materials):
            b_=m.node_tree.nodes.get('Principled BSDF'); L=m.node_tree.links
            def tint(t,ex=1.):
                lk=b_.inputs['Base Color'].links
                if not lk: b_.inputs['Base Color'].default_value=(*[c for c in t],1); return
                q=m.node_tree.nodes.new('ShaderNodeMix'); q.data_type='RGBA'; q.blend_type='MULTIPLY'; q.inputs[0].default_value=1; L.new(lk[0].from_socket,q.inputs[6]); q.inputs[7].default_value=(*t,1); L.new(q.outputs[2],b_.inputs['Base Color'])
            if n=='Hair': tint((.20,.20,.22)); b_.inputs['Roughness'].default_value=.62; b_.inputs['Specular IOR Level'].default_value=.25; b_.inputs['Metallic'].default_value=0
            if n=='Hair' and b_.inputs['Alpha'].links:
                q=m.node_tree.nodes.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.use_clamp=True; q.inputs[1].default_value=2.6; L.new(b_.inputs['Alpha'].links[0].from_socket,q.inputs[0]); L.new(q.outputs[0],b_.inputs['Alpha'])
            if n in('Eyebrows','Eyelashes'): tint((.35,.33,.33))
            if m.name.startswith('Iris'): tint((.16,.075,.035)) if not b_.inputs['Base Color'].links else tint((.13,.065,.035))
            if n=='Cloth': 
                for lk in list(b_.inputs['Base Color'].links): L.remove(lk)
                b_.inputs['Base Color'].default_value=(.02,.021,.024,1); b_.inputs['Roughness'].default_value=.85
    # xương
    ar=bpy.data.armatures.new(who+'_xuong'); ao=bpy.data.objects.new(who+'_xuong',ar); bpy.context.scene.collection.objects.link(ao); bpy.context.view_layer.objects.active=ao; bpy.ops.object.mode_set(mode='EDIT')
    for n,(h,t,p,r) in J.items(): b=ar.edit_bones.new(n); b.head=h*.01; b.tail=t*.01; b.roll=r
    for n,(h,t,p,r) in J.items():
        if p: ar.edit_bones[n].parent=ar.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT')
    wm=np.zeros((nb,len(J))); names=list(J)
    for k,n in enumerate(names):
        for v,w in W.get(n,[]):
            if v<nb: wm[v,k]=w
    for s in'lr':
        a,b=names.index('upperarm_'+s),names.index('upperarm_twist_01_'+s); q=phan_xoan(P[:nb],J['upperarm_'+s][0],J['lowerarm_'+s][0]); wm[:,b]=wm[:,a]*q; wm[:,a]*=1-q
    setw(o,wm,names,ao)
    kb_=cKDTree(P[:nb])
    for x in parts:
        a=np.zeros(len(x.data.vertices)*3); x.data.vertices.foreach_get('co',a); A=a.reshape(-1,3)*100
        if x.name.split('_')[1] in('Hair','Eyes','Eyebrows','Eyelashes','Teeth'): w=np.zeros((len(A),len(J))); w[:,names.index('head')]=1
        else: d,i=kb_.query(A,k=6); q=1/(d+.2); q/=q.sum(1,keepdims=True); w=(wm[i]*q[...,None]).sum(1)
        setw(x,w,names,ao)
    return dict(o=o,parts=parts,arm=ao,P=P[:nb],wm=wm,names=names,J=J,F=fb)
def phan_xoan(V,S,E):
    u=E-S; t=np.clip(((V-S)@u/(u@u)-.1)/.75,0,1); return t*t*(3-2*t)
def setw(o,w,names,ao):
    w=np.where(w<.01,0,w); o4=np.sort(w,1)[:,-4][:,None]; w=np.where(w<o4,0,w); w/=np.maximum(w.sum(1,keepdims=True),1e-9)
    for k,n in enumerate(names):
        ix=np.where(w[:,k]>0)[0]
        if len(ix)==0: continue
        g=o.vertex_groups.new(name=n)
        for i in ix: g.add([int(i)],float(w[i,k]),'REPLACE')
    m=o.modifiers.new('arm','ARMATURE'); m.object=ao; o.parent=ao
if __name__=='__main__':
    reset()
    for i,w in enumerate(('nam','nu')):
        r=make(w); r['arm'].location=(i*.75-.37,0,0); print(w,[(p.name,len(p.data.vertices),[m.name for m in p.data.materials]) for p in r['parts']]); print({k:v[0].round(1).tolist() for k,v in r['J'].items() if k in('head','hand_l','upperarm_l','lowerarm_l','thigh_l','calf_l','foot_l','spine_03','neck_01','pelvis')})
    floor(0,(.45,.46,.48)); lights(.9)
    for l in [x for x in bpy.data.objects if x.type=='LIGHT']: l.location.z+=1.; aim(l,(0,0,1.2))
    render('ren/ng_a.png',cam((0,-3.6,1.15),(0,0,.9),50),1000,1000,32); render('ren/ng_b.png',cam((0,-1.35,1.62),(0,0,1.56),42),1300,650,48)
