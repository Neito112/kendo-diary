#!/usr/bin/env python3
"""Nén GLB: thu nhỏ texture nhúng, bỏ thumbnail/normal/orm thừa. Giữ hình học/xương."""
import json, struct, io, sys, os
from PIL import Image

def load(p):
    d=open(p,'rb').read(); ln=struct.unpack('<I',d[12:16])[0]
    g=json.loads(d[20:20+ln]); off=20+ln
    bln=struct.unpack('<I',d[off:off+4])[0]; buf=d[off+8:off+8+bln]
    return g, bytearray(buf)

def save(p,g,buf):
    js=json.dumps(g,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
    b=bytes(buf); b+=b'\0'*((4-len(b)%4)%4)
    out=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(b))+struct.pack('<I',len(js))+b'JSON'+js+struct.pack('<I',len(b))+b'BIN\0'+b
    open(p,'wb').write(out)

def compress(p,max_size=512):
    g,buf=load(p); views=g['bufferViews']
    # collect image bufferViews to replace
    repl={}
    for im in g.get('images',[]):
        bv=im.get('bufferView')
        if bv is None: continue
        v=views[bv]; data=bytes(buf[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])
        name=(im.get('name') or '').lower()
        try: img=Image.open(io.BytesIO(data))
        except Exception: continue
        if 'thumbnail' in name or 'normal' in name or '_nml' in name or name in ('orm','normal') or '_spe' in name or 'matcap' in name:
            img=Image.new('RGBA',(4,4),(128,128,255,255))
        else:
            img.thumbnail((max_size,max_size),Image.LANCZOS)
        o=io.BytesIO()
        if img.mode in ('RGBA','LA','P'):
            img.convert('RGBA').save(o,'PNG',optimize=True); im['mimeType']='image/png'
        else:
            img.convert('RGB').save(o,'JPEG',quality=82); im['mimeType']='image/jpeg'
        repl[bv]=o.getvalue()
    # rebuild buffer: keep non-image views verbatim, replace image views
    new=bytearray(); 
    for i,v in enumerate(views):
        while len(new)%4: new.append(0)
        data=repl.get(i, bytes(buf[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
        v['byteOffset']=len(new); v['byteLength']=len(data); new+=data
    g['buffers'][0]['byteLength']=len(new)
    before=os.path.getsize(p); save(p,g,new); after=os.path.getsize(p)
    print(p, round(before/1e6,2),'->',round(after/1e6,2),'MB')

for p in sys.argv[1:]: compress(p)
