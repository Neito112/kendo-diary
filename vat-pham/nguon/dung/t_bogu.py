from bogu import *; import sys,shinai; from t_put import put
who=sys.argv[1]; khan_tex(); reset(); r=dress(who); pose.apply(r['arm'],r['pose']); d=poseddummy(r)
K=keikogi(r); H=hakama(r)
for g,o in K:
    if g.startswith('tay'):
        n=len(o.data.vertices); pin=np.zeros(n); pin[:48*4]=1; sim(o,[d],pin); solid(o,.3)
bpy.data.objects.remove(d,do_unlink=True)
for p in r['parts']:
    if 'Cloth' in p.name: p.hide_render=True
B=[do_(r),tare(r),*kote(r),men(r),tenugui(r)]
for p in r['parts']:
    if 'Hair' in p.name: p.hide_render=True
def an(o,names_,wm,thr=.5):
    import bmesh
    ix=wm[:,[r['names'].index(n) for n in r['names'] if n.startswith(names_)]].sum(1)>thr
    bm=bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if ix[v.index]],context='VERTS'); bm.to_mesh(o.data); bm.free()
an(r['o'],('hand','thumb','index','middle','ring','pinky'),r['wm'],.6)
s=shinai.build('thuong'); put(s,*r['pose'].sword)
floor(0,(.45,.46,.48)); lights(1.)
for l in [x for x in bpy.data.objects if x.type=='LIGHT']: l.location.z+=1.; aim(l,(0,0,1.2))
bpy.ops.wm.save_as_mainfile(filepath=f'/home/user/k/out/{who}.blend')
K_=r['k']; V=[((-1.9,-2.7,1.35),(0,-.15,.88),52),((2.5,1.6,1.4),(0,-.05,.88),52),((.95,-1.75,1.25*K_),(0,-.15,1.08*K_),50)]
for i,v in enumerate(V): render(f'ren/b{i+1}.png',cam(*v),700,950,20)
from PIL import Image
W=Image.new('RGB',(2100,950)); [W.paste(Image.open(f'ren/b{i+1}.png').convert('RGB'),(700*i,0)) for i in range(3)]; W.save(f'/tmp/p_{who}.jpg')
