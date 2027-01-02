from PIL import Image,ImageDraw; import json,os
I=[i for i in json.load(open('/home/user/k/chat-lieu.json'))['mon'] if os.path.exists(f'/home/user/k/anh/{i}.png')]
W=Image.new('RGB',(6*300,4*300),(150,152,156)); d=ImageDraw.Draw(W)
for k,i in enumerate(I):
    a=Image.open(f'/home/user/k/anh/{i}.png'); a.thumbnail((300,300)); W.paste(a,(k%6*300,k//6*300),a); d.text((k%6*300+5,k//6*300+3),i,fill=(0,0,0))
W.save('/tmp/a.jpg',quality=90)
