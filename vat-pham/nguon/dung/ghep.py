# Đặt màu riêng từng ô chất liệu để công cụ nén không gộp chúng, rồi nén
import json,struct,sys,subprocess
B='/home/claude/kendo-diary/vat-pham/mo-hinh/'
def fix(i,o):
    b=open(i,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; g=json.loads(b[20:20+n]); r=b[20+n:]
    for k,m in enumerate(g['materials']): m.clear() if False else None; nm=m['name']; m.clear(); m.update(name=nm,doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[(k+1)/64,.5,.5,1]))
    j=json.dumps(g).encode(); j+=b' '*(-len(j)%4); open(o,'wb').write(struct.pack('<4sII',b'glTF',2,20+len(j)+len(r))+struct.pack('<I4s',len(j),b'JSON')+j+r)
P=[]
for a,c in(('nam_choi','nam-do'),('nu_choi','nu-do'),('shinai_choi','shinai')):
    fix(f'out/{a}.glb',f'/tmp/{a}.glb'); P.append(subprocess.Popen(['npx','gltf-transform','optimize',f'/tmp/{a}.glb',B+c+'.glb','--compress','meshopt','--simplify','false','--join','false','--flatten','false','--palette','false','--instance','false','--prune-attributes','false'],cwd='/home/user/w',stdout=subprocess.DEVNULL))
[p.wait() for p in P]
P=[subprocess.Popen(['npx','gltf-transform','optimize',f'out/{a}_nguoi.glb' if 0 else f'/home/user/k/out/{a}_nguoi.glb',B+f'{a}-nguoi.glb','--compress','meshopt','--texture-compress','webp','--texture-size','1024','--simplify','false','--join','false','--flatten','false','--palette','false','--instance','false','--prune-attributes','false'],cwd='/home/user/w',stdout=subprocess.DEVNULL) for a in('nam','nu')]
[p.wait() for p in P]
