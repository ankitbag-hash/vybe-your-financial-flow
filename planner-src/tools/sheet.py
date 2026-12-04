import sys
from PIL import Image, ImageDraw
files=sys.argv[2:]; out=sys.argv[1]
ims=[]
for f in files:
    try:
        im=Image.open(f).convert('RGB'); ims.append((f,im))
    except Exception as e: print('bad',f,e)
H=260; tiles=[]
for f,im in ims:
    w=int(im.width*H/im.height); t=im.resize((min(w,700),H)); 
    c=Image.new('RGB',(t.width,H+22),'white'); c.paste(t,(0,22)); ImageDraw.Draw(c).text((4,4),f"{f.split('/')[-1]} {im.size}",fill='black'); tiles.append(c)
W=sum(t.width+8 for t in tiles); s=Image.new('RGB',(W,H+22),'gray'); x=0
for t in tiles: s.paste(t,(x,0)); x+=t.width+8
s.save(out)
