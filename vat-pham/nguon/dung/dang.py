# Chồng bóng mô hình lên bóng người thật. python3 dang.py dung | xem
import sys; sys.path.insert(0,'/home/user/k'); from bogu import *; import shinai,pose; from t_put import put
from mathutils import Matrix
VIEW=dict(sau=('sau_that.png',-24,'sau'),truoc=('sau_that.png',34,'truoc'),cheo=('truoc_that.png',0,'cheo'))
def build():
    khan_tex(); reset(); r=dress('nam'); P=r['pose']; K=keikogi(r); H=hakama(r); d=poseddummy(r)
    for g,o in K:
        if g.startswith('tay'): pin=np.zeros(len(o.data.vertices)); pin[:48*4]=1; sim(o,[d],pin); muot(o); solid(o,.3)
    bpy.data.objects.remove(d,do_unlink=True); do_(r); tare(r); kote(r); men(r); pose.apply(r['arm'],P); tenugui(r)
    for x in r['parts']:
        if 'Hair' in x.name: bpy.data.objects.remove(x,do_unlink=True)
    s_=shinai.build('thuong'); put(s_,*P.sword); s_.name='kiem'; bpy.ops.wm.save_as_mainfile(filepath='/tmp/dang.blend')
def shots():
    bpy.ops.wm.open_mainfile(filepath='/tmp/dang.blend'); S=bpy.context.scene; w0=bpy.data.worlds.new('w'); S.world=w0; w0.use_nodes=True; w0.node_tree.nodes['Background'].inputs[1].default_value=.7
    S.render.engine='CYCLES'; S.cycles.samples=12; S.cycles.use_denoising=True; S.render.film_transparent=True; S.view_settings.view_transform='AgX'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.resolution_x=700; S.render.resolution_y=1000
    for l,e in(((-2,-3,3),90),((2.5,2.5,3),90),((3,-1.5,2),50)):
        q=bpy.data.lights.new('l','AREA'); q.energy=e; q.size=1.5; o=bpy.data.objects.new('l',q); o.location=l; S.collection.objects.link(o); aim(o,(0,0,1))
    A=dict(sau=(-.36,.93),truoc=(.55,-.83),cheo=(.82,.57),t0=(0,-1),b0=(-1,0),s0=(0,1))
    for n,(x,y) in A.items():
        c=bpy.data.cameras.new('c'); c.lens=85; c.sensor_width=36; o=bpy.data.objects.new('c',c); S.collection.objects.link(o); o.location=(x*6.2,y*6.2,1.35); aim(o,(0,0,.9)); S.camera=o; S.render.filepath=f'/tmp/d_{n}.png'; bpy.ops.render.render(write_still=True)
if 'dung' in sys.argv: build()
if 'xem' in sys.argv: shots()
