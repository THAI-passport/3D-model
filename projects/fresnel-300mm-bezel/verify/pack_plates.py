import sys, json, numpy as np, cv2, math
# usage: python3 pack_plates.py <dir with exported STLs (exports/toolless_twist_lock)> ; writes placements.json + plates_preview.png there
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'tools'))
from stlcheck import load
O=sys.argv[1].rstrip('/')+'/'
RES=0.5; GAP=2.0; BEDW,BEDH=330.0,320.0; EDGE=2.0
def plate_info(name):
    v=load(O+name); lo=v.reshape(-1,3).min(0); hi=v.reshape(-1,3).max(0)
    cx,cy=(lo[0]+hi[0])/2,(lo[1]+hi[1])/2
    return v,(cx-BEDW/2,cy-BEDH/2)
def raster(v,x0,y0,W,H):
    img=np.zeros((int(H/RES),int(W/RES)),np.uint8)
    for t in v:
        pts=np.round(np.array([[(p[0]-x0)/RES,(p[1]-y0)/RES] for p in t])).astype(np.int32)
        cv2.fillConvexPoly(img,pts,1)
    return img
def disk(r):
    k=int(round(r/RES)); y,x=np.ogrid[-k:k+1,-k:k+1]; return (x*x+y*y<=k*k).astype(np.uint8)
plates={}
for pn,fn in [('plate_2','plate_2.stl'),('plate_1','plate_1.stl')]:
    v,(x0,y0)=plate_info(fn)
    occ=raster(v,x0,y0,BEDW,BEDH)
    m=np.zeros_like(occ); e=int(EDGE/RES)
    m[:e,:]=1;m[-e:,:]=1;m[:,:e]=1;m[:,-e:]=1
    plates[pn]=dict(x0=x0,y0=y0,occ=np.maximum(occ,m),base=occ)
parts=[('tilt_trunnion',2),('tilt_trunnion',1),('tripod_boss',1),('focal_rail_bracket',1),('focal_target_collar',1),
       ('rail_wedge',1),('rail_wedge',1),('safety_pin',4),('bowtie_key',4)]
# expand
jobs=[]
for n,c in parts: jobs += [n]*c
# order by bbox area desc
def pv(n): return load(O+n+'.stl')
V={n:pv(n) for n in set(jobs)}
def area(n):
    v=V[n].reshape(-1,3); return np.ptp(v[:,0])*np.ptp(v[:,1])
jobs=sorted(jobs,key=lambda n:-area(n))
res=[]
for idx,n in enumerate(jobs):
    best=None
    for pn in ['plate_2','plate_1']:
        P=plates[pn]
        occd=cv2.dilate(P['occ'],disk(GAP)).astype(np.float32)
        near=cv2.dilate(P['occ'],disk(GAP+10)).astype(np.float32)
        for th in range(0,360,5):
            c,s=math.cos(math.radians(th)),math.sin(math.radians(th))
            v=V[n]; xy=v[:,:,:2].reshape(-1,2)
            xr=xy[:,0]*c-xy[:,1]*s; yr=xy[:,0]*s+xy[:,1]*c
            minx,miny=xr.min(),yr.min()
            w=int(math.ceil((xr.max()-minx)/RES))+2; h=int(math.ceil((yr.max()-miny)/RES))+2
            tmpl=np.zeros((h,w),np.uint8)
            X=((xr-minx)/RES).reshape(-1,3); Y=((yr-miny)/RES).reshape(-1,3)
            for a,b in zip(X,Y):
                cv2.fillConvexPoly(tmpl,np.round(np.stack([a,b],1)).astype(np.int32),1)
            if h>=occd.shape[0] or w>=occd.shape[1]: continue
            tf=tmpl.astype(np.float32)
            r=cv2.matchTemplate(occd,tf,cv2.TM_CCORR)
            ok=r<0.5
            if not ok.any(): continue
            rn=cv2.matchTemplate(near,tf,cv2.TM_CCORR)
            score=np.where(ok,rn,-1)
            j=np.unravel_index(np.argmax(score),score.shape)
            sc=score[j]
            if best is None or sc>best[0]:
                best=(sc,pn,th,j[1],j[0],minx,miny,tmpl)
        if best is not None and best[1]==pn: break   # prefer plate_2 first
    if best is None: print('FAILED',n); continue
    sc,pn,th,col,row,minx,miny,tmpl=best
    P=plates[pn]
    P['occ'][row:row+tmpl.shape[0],col:col+tmpl.shape[1]]|=tmpl
    tx=P['x0']+col*RES-minx; ty=P['y0']+row*RES-miny
    res.append(dict(part=n,plate=pn,rot=th,tx=round(tx,2),ty=round(ty,2)))
    print(n,pn,th,round(tx,2),round(ty,2))
json.dump(res,open(O+'placements.json','w'),indent=1)
for pn,P in plates.items(): print(pn,'bed origin',P['x0'],P['y0'])
# preview image
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig,ax=plt.subplots(1,2,figsize=(16,8))
for a,(pn,P) in zip(ax,plates.items()):
    a.imshow(P['occ'][::-1],extent=[P['x0'],P['x0']+BEDW,P['y0'],P['y0']+BEDH]); a.set_title(pn); a.set_aspect('equal')
plt.savefig(O+'plates_preview.png',dpi=70)
