import sys; sys.path.insert(0,'/home/user/k'); from kb import *; import shinai
reset(); hi=[]; lo=[]
for t,q in shinai.TY.items():
    o=shinai.build(t); a=np.zeros(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',a); a=a.reshape(-1,3); a[:,:2]*=-1; a[:,2]+=(q['tsuka']+.2)*.01; o.data.vertices.foreach_set('co',a.ravel()); o.data.update()
    c=o.copy(); c.data=o.data.copy(); bpy.context.scene.collection.objects.link(c); n=sum(len(p.vertices)-2 for p in c.data.polygons); m=c.modifiers.new('d','DECIMATE'); m.ratio=min(1,9000/n); bpy.context.view_layer.objects.active=c; bpy.ops.object.modifier_apply(modifier='d'); o.name='cao_'+t; c.name='shinai_'+t; hi.append(o); lo.append(c); print(t,n,a[:,2].min(),a[:,2].max())
for p,O,i in(('out/shinai_choi.glb',lo,'NONE'),('out/shinai_cao.glb',hi,'AUTO')):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in O]; bpy.ops.export_scene.gltf(filepath='/home/user/k/'+p,use_selection=True,export_format='GLB',export_image_format=i,export_animations=False)
