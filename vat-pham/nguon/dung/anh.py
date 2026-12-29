# Ảnh xem trước từng món, dựng bằng Blender từ chính mô hình. python3 anh.py <nhóm...>
import sys,json; sys.path.insert(0,'/home/user/k'); from bogu import *; import shinai
from mathutils import Vector
C=json.load(open('/home/user/k/chat-lieu.json')); want=sys.argv[1:]; khan_tex(); reset(); OB={}
import os; os.makedirs('anh',exist_ok=True)
def cl(k):
    q=C['chat_lieu'][k]; tn='/home/user/k/tex/'; nm='x_'+k
    if nm in bpy.data.materials: return bpy.data.materials[nm]
    m=mat(nm,tex=(tn+q['c']+'_c.jpg') if 'c' in q else None,color=q.get('t') if 'c' not in q else None,tint=q.get('t') if 'c' in q else None,rough=q.get('h',.6),metal=q.get('k',0),coat=q.get('s',0),sheen=q.get('v',0),ntex=(tn+q['n']+'_n.png') if 'n' in q else None,otex=None)
    nt=m.node_tree; b=nt.nodes['Principled BSDF']
    if 'r' in q:
        o=nt.nodes.new('ShaderNodeTexImage'); o.image=img(tn+q['r']+'_orm.jpg',True); s=nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(o.outputs[0],s.inputs[0]); nt.links.new(s.outputs[1],b.inputs['Roughness'])
    if 'n' in q and 'c' not in q:
        n=nt.nodes.new('ShaderNodeTexImage'); n.image=img(tn+q['n']+'_n.png',True); p=nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs[0],p.inputs[1]); nt.links.new(p.outputs[0],b.inputs['Normal'])
    return m
if any(not w.startswith('shinai') for w in want):
    r=dress('nam')
    if 'kote' in want: OB['kote']=kote(r)
    if 'men' in want: OB['men']=[men(r)]
    if 'tenugui' in want: OB['tenugui']=[tenugui(r)]
    if set(want)&{'keikogi','hakama','do','tare','zekken'}:
        K=keikogi(r); H=hakama(r); OB['hakama']=[o for _,o in H]
        if 'keikogi' in want:
            d=poseddummy(r); OB['keikogi']=[o for _,o in K]+[vat_ao(r)]
            for g,o in K:
                if g.startswith('tay'): pin=np.zeros(len(o.data.vertices)); pin[:48*4]=1; sim(o,[d],pin); solid(o,.3)
        OB['do']=[do_(r)]; t,z=tare(r); OB.update(tare=[t],zekken=[z])
for w in want:
    if w.startswith('shinai'):
        for t in shinai.TY: OB['shinai_'+t]=[shinai.build(t)]
s=bpy.context.scene; w0=bpy.data.worlds.new('w'); s.world=w0; w0.use_nodes=True; w0.node_tree.nodes['Background'].inputs[0].default_value=(.8,.85,.9,1); w0.node_tree.nodes['Background'].inputs[1].default_value=.32
s.render.engine='CYCLES'; s.cycles.samples=48; s.cycles.use_denoising=True; s.render.film_transparent=True; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.35; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
for id,(g,rm) in C['mon'].items():
    if g not in OB or not any(g.startswith(w) for w in want): continue
    sh=g.startswith('shinai'); obs=OB[g]
    for x in list(bpy.data.objects):
        x.hide_render=x not in obs
        if x.type in('LIGHT','CAMERA'): bpy.data.objects.remove(x,do_unlink=True)
    old=[(o,i,m) for o in obs for i,m in enumerate(o.data.materials)]
    for o,i,m in old:
        n=m.name.split('.')[0]; k=rm.get(n) or C['o_chat_lieu'].get(n)
        if k: o.data.materials[i]=cl(k)
    if sh:
        for o in obs: o.rotation_euler=(math.pi/2,0,0); o.rotation_euler=(0,math.radians(62),math.radians(0))
    bpy.context.view_layer.update(); co=np.concatenate([np.array([tuple(o.matrix_world@v.co) for v in list(o.data.vertices)[::7]]) for o in obs]); lo,hi=co.min(0),co.max(0); c=(lo+hi)/2; R=np.linalg.norm(hi-lo)/2
    d=nrmz(np.array([-.5,-1,.28])) if not sh else np.array([0,-.94,.34])
    if g=='kote': d=nrmz(np.array([-.9,-.8,.55]))
    if g=='men': d=nrmz(np.array([-.62,-1,.12]))
    if g=='zekken': d=nrmz(np.array([-.2,-1,.05]))
    for loc,e,sz,cc in(((-1.2,-1.6,1.5),75,1.2,(1,.96,.9)),((1.8,-.9,.7),35,1.5,(.86,.93,1)),((.5,1.6,1.5),70,1.,(1,1,1))):
        q=max(R/.5,.35); l=bpy.data.lights.new('l','AREA'); l.energy=e*q*q*.36; l.size=sz*q; l.color=cc; o=bpy.data.objects.new('l',l); o.location=c+np.array(loc)*q; s.collection.objects.link(o); aim(o,c)
    W,H=(960,640) if sh else (640,640); cd=bpy.data.cameras.new('c'); co_=bpy.data.objects.new('c',cd); s.collection.objects.link(co_); cd.lens=85; co_.location=c+d*R*5; aim(co_,c); s.camera=co_; s.render.resolution_x=W; s.render.resolution_y=H; bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
    p,sc=co_.camera_fit_coords(dg,[float(x) for x in co.ravel()]); co_.location=p+(p-Vector(c)).normalized()*R*.35; s.render.filepath='/home/user/k/anh/%s.png'%id; bpy.ops.render.render(write_still=True); print('anh',id)
    for o,i,m in old: o.data.materials[i]=m
