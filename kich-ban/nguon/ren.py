# python3 ren.py nen | thu <cảnh> t1,t2.. | dung <cảnh> i n   (n tiến trình, khung i::n)
import sys; from canh import *; from PIL import Image; FPS=24
def goc(c,t): return [k for u,k in c['cat'] if u<=t][-1]
if sys.argv[1]=='nen': nenroi({k:v for c in C.values() for k,v in c['may'].items()}); sys.exit()
def vien(s):
    from bpy_extras.object_utils import world_to_camera_view as W
    bpy.context.view_layer.update(); P=[]
    for o in s.objects:
        if o.type=='ARMATURE': P+=[W(s,CAMR(),o.matrix_world@b.head) for b in o.pose.bones]
        if o.name.startswith(('shinai','dc_')): P+=[W(s,CAMR(),o.matrix_world@Vector(v)) for v in o.bound_box]
    P=[p for p in P if p.z>0]; r=s.render; r.use_border=True; r.use_crop_to_border=True; z=min(p.z for p in P); m=.30/z*CAMR().data.lens/36
    r.border_min_x=max(0,min(p.x for p in P)-m); r.border_max_x=min(1,max(p.x for p in P)+m); r.border_max_y=min(1,max(p.y for p in P)+m*1.5); r.border_min_y=max(0,min(p.y for p in P)-m)
CAMR=lambda:bpy.context.scene.camera
c=C[sys.argv[2]]; thu=sys.argv[1]=='thu'; O='/root/w/out/'
i,n=(0,1) if thu else map(int,sys.argv[4:6]) if 0 else ((0,1) if len(sys.argv)<5 else (int(sys.argv[3]),int(sys.argv[4])))
sankhau(6 if thu else 8,*((480,270) if thu else (960,540)),4 if thu else max(1,4//n)); f=c['dung'](); fixmats(); s=bpy.context.scene; fr=[]
TS=[float(q) for q in sys.argv[3].split(',')] if thu else [q/FPS for q in range(int(c['dai']*FPS)) if (q//2+q%2)%n==i]
os.makedirs(O+sys.argv[2],exist_ok=True)
def dau(t):
    f(t); bpy.context.view_layer.update(); P=[]
    for o in s.objects:
        if o.type=='ARMATURE': P+=[tuple(o.matrix_world@(b.matrix@Vector(q))) for b in o.pose.bones for q in ((0,0,0),(.13,0,0),(0,0,.13))]
        if o.name.startswith(('shinai','dc_','muoi')): P+=[tuple(o.matrix_world@Vector(q)) for q in ((0,0,0),(0,0,.8))]
        if o.name.endswith('_than_nguoi'): v=getco(o); P+=[tuple(3*x) for x in v[::7]]
        if o.name.endswith('_mat'): v=getco(o); P+=[tuple(5*x) for x in v[::25]]
    return np.array(P)
if not thu:
    A=[(q,)+((int(round(q*FPS))%2==0) or max(np.linalg.norm(dau(q-1/FPS)-dau(q+1/FPS),axis=1).max(),0)>.007 or goc(c,q-1/FPS)!=goc(c,q+1/FPS) or q+1/FPS>=c['dai']-1e-6,) for q in TS]; TS=[q for q,b in A if b]; print('can dung',len(TS),'/',len(A),flush=True)
for t in TS:
    k=int(round(t*FPS)); p=f'{O}{sys.argv[2]}/{k:04d}.jpg'
    if not thu and os.path.exists(p): continue
    g=goc(c,t); f(t); may(*c['may'][g]); s.cycles.seed=k; q=f'{O}{sys.argv[2]}/x{k}.png'; s.render.filepath=q; vien(s); bpy.ops.render.render(write_still=True)
    bg=O+f'nen_{g}.jpg'; I=Image.open(q); r=s.render; Z=Image.new('RGBA',(r.resolution_x,r.resolution_y),(0,0,0,0)); Z.paste(I,(int(r.border_min_x*r.resolution_x),r.resolution_y-int(r.border_min_y*r.resolution_y)-I.height)); I=Z; B=Image.open(bg).convert('RGB').resize(I.size) if os.path.exists(bg) else Image.new('RGB',I.size,(60,50,44)); B.paste(I,(0,0),I); os.remove(q)
    if thu: fr.append(B)
    else: B.save(p,quality=93)
if thu:
    m=4; W=Image.new('RGB',(480*m,270*((len(fr)+m-1)//m))); [W.paste(b,(j%m*480,j//m*270)) for j,b in enumerate(fr)]; W.save(O+'thu_'+sys.argv[2]+'.jpg',quality=88)
