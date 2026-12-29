# So từng món với ảnh thật cùng góc: python3 soi.py do tare kote men nguoi
import sys; sys.path.insert(0,'/home/user/k'); from bogu import *; import shinai,pose; from t_put import put
from mathutils import Matrix,Vector
want=sys.argv[1:]; khan_tex(); reset(); r=dress('nam'); P=r['pose']; k=1.; G={}
K=keikogi(r); H=hakama(r)
if 'nguoi' in want:
    d=poseddummy(r)
    for g,o in K:
        if g.startswith('tay'): pin=np.zeros(len(o.data.vertices)); pin[:48*4]=1; sim(o,[d],pin); solid(o,.3)
    bpy.data.objects.remove(d,do_unlink=True)
if set(want)&{'do','tare','nguoi'}: G['do']=[do_(r)]; t,z=tare(r); G['tare']=[t,z]
if set(want)&{'kote','nguoi'}: G['kote']=kote(r)
if set(want)&{'men','nguoi'}: G['men']=[men(r)]
if 'nguoi' in want:
    pose.apply(r['arm'],P); [setattr(x,'hide_viewport',False) for x in r['parts']]; tenugui(r); toc=[x for x in r['parts'] if 'Hair' in x.name]; s_=shinai.build('thuong'); put(s_,*P.sword)
S=bpy.context.scene; w0=bpy.data.worlds.new('w'); S.world=w0; w0.use_nodes=True; S.render.engine='CYCLES'; S.cycles.samples=32; S.cycles.use_denoising=True; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.render.image_settings.file_format='PNG'
def shot(nm,obs,d,up=(0,0,1),W=700,H_=700,bg=(.9,.9,.9),li=.5,only=None):
    only=toc if obs is None else None
    bpy.context.view_layer.update(); allm=[x for x in bpy.data.objects if x.type=='MESH']
    for x in allm: x.hide_render=(x not in obs) if obs else (x in only if only else False)
    co=np.concatenate([np.array([tuple(o.matrix_world@v.co) for v in list(o.data.vertices)[::5]]) for o in (obs or [x for x in allm if not x.hide_render])]); c=(co.min(0)+co.max(0))/2; R=np.linalg.norm(co.max(0)-co.min(0))/2; d=nrmz(np.array(d,float)); u=nrmz(np.array(up,float)-(np.array(up)@d)*d); x_=np.cross(u,d)
    for o in [x for x in bpy.data.objects if x.type in('LIGHT','CAMERA')]: bpy.data.objects.remove(o,do_unlink=True)
    M=np.eye(4); M[:3,:3]=np.stack([x_,u,d],-1); M[:3,3]=c+d*R*5; cd=bpy.data.cameras.new('c'); co_=bpy.data.objects.new('c',cd); S.collection.objects.link(co_); cd.lens=85; co_.matrix_world=Matrix(M.tolist()); S.camera=co_; S.render.resolution_x=W; S.render.resolution_y=H_
    w0.node_tree.nodes['Background'].inputs[0].default_value=(*bg,1); w0.node_tree.nodes['Background'].inputs[1].default_value=.8 if obs is None else .55
    for a,b,e,e2 in((-1.2,1.3,60,1.2),(1.5,.5,30,1.4),(.4,2.,40,1.)):
        q=max(R/.5,.35); l=bpy.data.lights.new('l','AREA'); l.energy=e*q*q*li; l.size=e2*q; o=bpy.data.objects.new('l',l); o.location=c+(x_*a+u*b+d*1.6)*q; S.collection.objects.link(o); aim(o,c)
    bpy.context.view_layer.update(); p,_=co_.camera_fit_coords(bpy.context.evaluated_depsgraph_get(),[float(v) for v in co.ravel()]); co_.location=p+(p-Vector(c)).normalized()*R*.3; S.render.filepath='/home/user/k/that/ta_%s.png'%nm; bpy.ops.render.render(write_still=True)
if 'do' in want: shot('do',G['do'],(.28,-1,.42))
if 'tare' in want: shot('tare',G['tare'][:1],(-.35,-1,.55),W=900,H_=600); shot('tare_ten',G['tare'],(-.1,-1,.15),W=700,H_=600)
if 'kote' in want:
    W=P.T['hand_r']; f=nrmz(W-P.T['lowerarm_r']); out=np.array([-.6,-.3,.75]); shot('kote',[G['kote'][1]],out,up=f,W=600,H_=750)
if 'men' in want: shot('men',G['men'],(0,-1,.05)); shot('men_n',G['men'],(-.9,-.6,.1))
if 'nguoi' in want:
    for n,d in(('truoc',(0,-1,.06)),('ben',(-1,-.12,.06)),('sau',(.1,1,.1))): shot(n,None,d,W=600,H_=900,bg=(.35,.36,.38))
