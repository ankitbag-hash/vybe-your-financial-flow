import cv2, numpy as np
def find_quad(path, box, maskfn, show=None):
    im=cv2.imread(path, cv2.IMREAD_UNCHANGED)
    if im.shape[2]==4: im=im[:,:,:3]
    x0,y0,x1,y1=box; sub=im[y0:y1,x0:x1]
    m=maskfn(sub).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(cs,key=cv2.contourArea)
    hull=cv2.convexHull(c); peri=cv2.arcLength(hull,True)
    for e in np.linspace(0.01,0.1,40):
        ap=cv2.approxPolyDP(hull,e*peri,True)
        if len(ap)==4: break
    pts=ap.reshape(-1,2).astype(float)+[x0,y0]
    # order TL,TR,BR,BL
    s=pts.sum(1); d=pts[:,1]-pts[:,0]
    o=[pts[np.argmin(s)],pts[np.argmin(d)],pts[np.argmax(s)],pts[np.argmax(d)]]
    if show:
        v=im.copy(); cv2.polylines(v,[np.array(o,np.int32)],True,(0,255,0),2); cv2.imwrite(show,v)
    return [tuple(map(float,p)) for p in o], len(ap)
