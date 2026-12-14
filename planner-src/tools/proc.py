import sys, json
from PIL import Image, ImageDraw
import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lovable','public','creditcardplanner','cards')+os.sep
def finish(im, cid, rot=0, round_=True, maxw=640):
    im=im.convert('RGBA')
    if rot: im=im.rotate(rot, expand=True, resample=Image.BICUBIC)
    if im.width>maxw: im=im.resize((maxw, round(im.height*maxw/im.width)), Image.LANCZOS)
    if round_:
        r=round(im.width*0.045); m=Image.new('L',im.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,im.width-1,im.height-1],r,fill=255)
        a=im.getchannel('A'); from PIL import ImageChops; im.putalpha(ImageChops.multiply(a,m))
    im.save(OUT+cid+'.webp','WEBP',quality=88,method=6); print(cid, im.size)
def warp(src, quad, w=640):
    # quad: TL, TR, BR, BL in source; output landscape w x w/1.586
    h=round(w/1.586)
    im=Image.open(src).convert('RGBA')
    (x0,y0),(x1,y1),(x2,y2),(x3,y3)=quad
    return im.transform((w,h), Image.QUAD, (x0,y0,x3,y3,x2,y2,x1,y1), Image.BICUBIC)
def inset(q, f=0.025):
    cx=sum(p[0] for p in q)/4; cy=sum(p[1] for p in q)/4
    return [(x+(cx-x)*f, y+(cy-y)*f) for x,y in q]
