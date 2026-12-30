# Dựng ảnh một sân mới: python3 chup.py san3 <góc máy, vd 123> [lo] ; thêm n vào góc máy để bỏ người. Góc 0 = máy quay trận.
import sys,importlib; from dung import *; import dung
t,q=sys.argv[1:3]; lo=len(sys.argv)>3; m=importlib.import_module(t); m.build(); m.sang()
if 'n' not in q: nguoi()
if hasattr(m,'chi_anh'): m.chi_anh()   # thứ chỉ có trong ảnh dựng: tuyết rơi, sương
print('tam giac',tamgiac()); W,H,S=(720,405,24) if lo else (1440,810,int(os.environ.get('SPP','64')))
for c in q:
    if c.isdigit(): chup(HERE+f'/r/{t}_{c}.png',may_tran() if c=='0' else may(*m.MAY[int(c)-1]),W,H,S,m.TT.get('phoi',.4))
if 's' in q: bpy.ops.wm.save_as_mainfile(filepath=HERE+f'/{t}.blend')
