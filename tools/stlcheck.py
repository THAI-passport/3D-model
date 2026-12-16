import sys, numpy as np, struct, re
def load(p):
    b=open(p,'rb').read()
    if b[:5]==b'solid' and b'facet' in b[:300]:
        v=np.array(re.findall(rb'vertex\s+(\S+)\s+(\S+)\s+(\S+)',b),dtype=float).reshape(-1,3,3)
    else:
        n=struct.unpack('<I',b[80:84])[0]
        d=np.frombuffer(b[84:84+50*n],dtype=np.dtype([('n','<3f4'),('v','<9f4'),('a','<u2')]))
        v=d['v'].reshape(-1,3,3).astype(float)
    return v
def info(p):
    v=load(p)
    vol=np.einsum('ij,ij->i',v[:,0],np.cross(v[:,1],v[:,2])).sum()/6
    lo=v.reshape(-1,3).min(0); hi=v.reshape(-1,3).max(0)
    q=np.round(v.reshape(-1,3),4); u,inv=np.unique(q,axis=0,return_inverse=True)
    f=inv.reshape(-1,3); e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]])
    d={}
    for a,b in e: d[(a,b)]=d.get((a,b),0)+1
    bad=sum(1 for (a,b),c in d.items() if d.get((b,a),0)!=c)
    return dict(tris=len(v),vol=round(vol,1),bbox=(lo.round(2).tolist(),hi.round(2).tolist()),size=(hi-lo).round(2).tolist(),open_edges=bad)
if __name__=='__main__':
    # usage: stlcheck.py [--bed WxH] file.stl ...   -> prints volume/bbox/open edges; exit 1 on open edges or bed overflow
    args=sys.argv[1:]; bed=None; rc=0
    if args and args[0]=='--bed':
        bed=[float(x) for x in args[1].lower().split('x')]; args=args[2:]
    for p in args:
        i=info(p); sz=i['size']; flag=[]
        if i['open_edges']: flag.append('NOT WATERTIGHT'); rc=1
        if bed and (sz[0]>bed[0] or sz[1]>bed[1]): flag.append('EXCEEDS BED'); rc=1
        print('%-34s vol=%9.1f mm3  size=%s  tris=%d  %s'%(p.split('/')[-1],float(i['vol']),[float(x) for x in sz],i['tris'],' '.join(flag) or 'ok'))
    sys.exit(rc)
