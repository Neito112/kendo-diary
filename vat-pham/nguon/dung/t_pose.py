from kb import *; import body,pose,shinai
reset(); r=body.make('nam'); P=pose.chudan(r['J']); pose.apply(r['arm'],P)
s=shinai.build('thuong'); g,h=P.sword; from mathutils import Matrix
def put(s,g,h,tsuka=37.5):
    z=h; y=nrmz(np.array([0,0,1.])-z[2]*z); x=np.cross(y,z); o=g+h*(tsuka-4.2); M=np.eye(4); M[:3,:3]=np.stack([x,y,z],-1); M[:3,3]=o*.01; s.matrix_world=Matrix(M.tolist())
put(s,g,h); print({n:P.T[n].round(1).tolist() for n in('hand_l','hand_r','lowerarm_l','lowerarm_r','upperarm_l')})
floor(0,(.45,.46,.48)); lights(.9)
for l in [x for x in bpy.data.objects if x.type=='LIGHT']: l.location.z+=1.; aim(l,(0,0,1.2))
render('ren/p1.png',cam((-1.7,-2.9,1.35),(0,-.15,.9),50),700,900,16); render('ren/p2.png',cam((.55,-.95,1.45),(0,-.32,1.05),60),700,900,20); render('ren/p3.png',cam((-.7,-.95,1.35),(0,-.32,1.05),60),700,900,20)
from PIL import Image
W=Image.new('RGB',(2100,900)); [W.paste(Image.open(f'ren/p{i+1}.png').convert('RGB'),(700*i,0)) for i in range(3)]; W.save('/tmp/p.jpg')
