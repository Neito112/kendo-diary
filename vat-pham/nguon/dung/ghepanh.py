from PIL import Image
def H(ps,h=560):
    I=[Image.open(p).convert('RGB') for p in ps]; I=[i.resize((round(i.width*h/i.height),h)) for i in I]; W=Image.new('RGB',(sum(i.width+6 for i in I),h),(255,255,255)); x=0
    for i in I: W.paste(i,(x,0)); x+=i.width+6
    return W
t='/home/user/k/that/'
a=H([t+'do.png',t+'ta_do.png',t+'kote.png',t+'ta_kote.png']); b=H([t+'tare.png',t+'ta_tare.png',t+'ta_men.png'],470); c=H([t+'nguoi.png',t+'ta_truoc.png',t+'ta_ben.png',t+'ta_sau.png'],800)
W=Image.new('RGB',(max(a.width,b.width),a.height+b.height),(255,255,255)); W.paste(a,(0,0)); W.paste(b,(0,a.height)); W.save('/tmp/m1.jpg',quality=88); c.save('/tmp/m2.jpg',quality=88)
