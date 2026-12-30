# -*- coding: utf-8 -*-
# Sinh kho-kich-ban.md, kich-ban.json, ma-c++/LobbyScenes.cpp từ kho.py, có kiểm lỗi
import json,os; from kho import *
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+"/"  # trong repo: thư mục kich-ban/
RAR=dict(thuong=('Common','hay gặp'),vua=('Uncommon','thỉnh thoảng'),hiem=('Rare','hiếm'),cuc=('VeryRare','rất hiếm'))
GR=dict(mot=('Solo','Một mình'),nhieu=('Many','Từ hai người'),phanung=('Reaction','Phản ứng theo người chơi'),hiem=('Rare','Hiếm'))
V=list(VAI); out=[]; seen=set(); tha={d.get('tha') for _,d in K}
for a,d in K:
    m,ten,nh,vai,cho,hi,nghi,giay,nhip,ket,mat,dc,tieng,cat=a
    assert m not in seen and nh in GR and hi in RAR and set(vai)<=set(V) and len(ket)==3 and len(nhip)>=2,m; seen.add(m); assert 'can' not in d or d['can'] in tha,m
    assert set(d)<={'dung','xong','thua','thang','gio','vang','moi','len','can','tha','dem'},m
    for x in nhip+ket+[mat,cat]: assert '—' not in x and '–' not in x,m
    out.append(dict(ma=m,ten=ten,nhom=nh,vai=vai,cho=cho,hiem=hi,nghi_phut=nghi,giay=giay,dieu_kien=d,nhip=nhip,ket=ket,mat_nguoi=mat,dao_cu=dc,tieng=tieng,cat_ngang=cat))
goi=[dict(ma=g[0],ten=g[1],chu_de=g[2],dong_tac=[dict(ten=t,giay=s) for t,s in g[3]],may_quay=g[4],tieng=g[5],cach_mo=g[6]) for g in G]
json.dump(dict(vai=VAI,kich_ban=out,goi_an_mung=goi),open(R+'kich-ban.json','w'),ensure_ascii=False,indent=1)
q=lambda s:json.dumps(s,ensure_ascii=False); L=[]
for o in out:
    d=o['dieu_kien']; g=d.get('gio',(-1,-1))
    L.append('  {%s, Group::%s, Rarity::%s, 0x%x, %s, %g, %g, %d, %g, Result::%s, %d, %d, %d, %d, %d, %s, %s, %d, %s, %s},'%(q(o['ma']),GR[o['nhom']][0],RAR[o['hiem']][0],sum(1<<V.index(v) for v in o['vai']),q(o['cho']),o['nghi_phut'],o['giay'],len(o['ket']),d.get('dung',0),{'thua':'Lost','thang':'Won'}.get(d.get('xong'),'Any'),d.get('thua',0),d.get('thang',0),*g,d.get('vang',0),'true' if d.get('moi') else 'false','true' if d.get('len') else 'false',d.get('dem',0),q(d.get('can','')),q(d.get('tha',''))))
open(R+'ma-c++/LobbyScenes.cpp','w').write('// Sinh tự động từ nguon/kho.py, đừng sửa tay.\n#include "LobbyDirector.h"\nnamespace kendo::lobby {\nconst std::vector<Scene>& allScenes() {\n  static const std::vector<Scene> v = {\n'+'\n'.join('  '+x for x in L)+'\n  };\n  return v;\n}\n}  // namespace kendo::lobby\n')
def dk(d):
    s=[]
    if 'dung' in d: s.append(f"bạn đứng yên từ {d['dung']} giây")
    if 'xong' in d: s.append('vừa '+d['xong'].replace('thang','thắng'))
    if 'thua' in d: s.append(f"thua {d['thua']} trận liền")
    if 'thang' in d: s.append(f"thắng {d['thang']} trận liền")
    if 'gio' in d: s.append(f"từ {d['gio'][0]} giờ tới {d['gio'][1]} giờ")
    if 'vang' in d: s.append(f"vắng {d['vang']} ngày")
    if 'moi' in d: s.append('vừa mặc đồ mới')
    if 'len' in d: s.append('vừa lên cấp')
    if 'dem' in d: s.append(f"đã vào sảnh {d['dem']} lần")
    if 'can' in d: s.append('đã xem '+' hoặc '.join(f'"{k_[1]}"' for k_,e in K if e.get('tha')==d['can']))
    return ', '.join(s) or 'lúc nào cũng được'
from collections import Counter
n=Counter(o['nhom'] for o in out)
M=['# Nhật ký Kendo: kịch bản ở sảnh và gói ăn mừng','',f"{len(out)} kịch bản, mỗi cái ba kết: {len(out)*3} cách diễn. {len(goi)} gói ăn mừng, {sum(len(g['dong_tac']) for g in goi)} động tác.",'','Luật chung của cái hài: ai cũng diễn nghiêm túc hết mức, không ai biết mình đang buồn cười. Không múa, không mặt hoạt hình, không trêu người thật, tôn giáo hay vùng miền.','','## Nhân vật','']+[f'- {v}' for v in VAI.values()]
for g,(_,t) in GR.items():
    M+=['',f'## {t} ({n[g]})']
    for o in out:
        if o['nhom']!=g: continue
        M+=['',f"### {o['ten']}",'',f"*{RAR[o['hiem']][1].capitalize()}, {o['giay']} giây, {o['cho']}. Khi nào: {dk(o['dieu_kien'])}. Vai: {', '.join(VAI[v].split(':')[0] if v!='ban' else 'bạn' for v in o['vai'])}.*",'']+[f'{i}. {x}' for i,x in enumerate(o['nhip'],1)]+['']+[f"- **Kết {'ABC'[i]}:** {x}" for i,x in enumerate(o['ket'])]+['',f"Mặt và người: {o['mat_nguoi']}. Đạo cụ: {o['dao_cu']}. Tiếng: {o['tieng']}. Bấm phím giữa chừng: {o['cat_ngang']}"]
M+=['','## Gói ăn mừng','','Chỉ diễn sau khi hai bên đã cúi chào, ra khỏi sân và cởi men. Luật thi đấu cho phép hủy ippon nếu người ghi điểm có cử chỉ phô trương (luật FIK, điều 27 và điều 24 phần chi tiết), nên trong sân không có nút ăn mừng. Kịch bản "Ăn mừng sớm" ở trên là chuyện của người quên điều đó.','','Mở bằng cách chơi, không bán. Chọn gói ở phòng thay đồ, cạnh giá kiếm; mỗi trận thắng game bốc một trong ba động tác, không lặp động tác vừa rồi. Bấm F là bỏ qua. Thua thì không phải xem gói của đối thủ lần thứ hai trong ngày.','']
for g in goi: M+=['',f"### {g['ten']}",'',f"{g['chu_de']}. Cách mở: {g['cach_mo'].lower() if g['cach_mo']=='Có sẵn' else g['cach_mo']}.",'']+[f"{i}. {x['ten']} ({x['giay']:g} giây)" for i,x in enumerate(g['dong_tac'],1)]+['',f"Máy quay: {g['may_quay']}. Tiếng: {g['tieng']}."]
open(R+'kho-kich-ban.md','w').write('\n'.join(M)+'\n'); print(dict(n),len(out),len(goi))
