#!/usr/bin/env python3
"""Validate printable STLs: watertight, volume, size, bed fit, edge margin, overhang/bridge report.
usage: stlcheck.py [--bed WxH] [--max-z Z] [--margin M] [--big F] [--big-ok "name ..."] [--time "layer line flow calib"]
                   [--profile "name:walls:tb:infill% ..."] file.stl ...
Exit 1 on an open mesh, a mesh that is not a closed oriented 2-manifold once welded at float32 as Studio stores it (NOT MANIFOLD:
a doubled edge or a flipped face; triangles that collapse at float32 are dropped first, as the 3MF writers drop them, and noted;
the open-edge count welds at 1e-4 mm and only compares counts, so it missed the doubled edges Studio flagged on pivot_puck, Dec 21), a part larger than the bed or taller than MAX_Z.  Margins below M only warn.
Margin assumes the slicer centres the part's bounding box on the bed.
--big F warns when one part's footprint (bounding box) covers more than F of the bed area: a part sized to fill the bed takes a plate
       (or two) by itself and leaves the rest of the plate empty.  Split it into modules that nest on one plate (AGENTS.md design
       rule 9).  --big-ok lists parts that must stay one piece (build.conf BIG_PARTS_OK, "name reason; name reason").  plate_*.stl are skipped.  Only warns.
ovh  = area (mm2) of downward faces steeper than 45 deg from vertical, not on the bed (needs support unless it bridges)
brg  = area of flat downward faces above the bed (bridges / roofs; fine when short)
--time adds the estimated print hours and grams per part (tools/pack_parts.py model; build.sh passes the printer profile's
       PRINT_LAYER PRINT_LINE PRINT_FLOW TIME_CALIB and the project's PRINT_PROFILE).  Whether a part needs supports: tools/overhang_scan.py"""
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
def open_edges(f):
    """directed edges (a,b) whose count differs from the count of (b,a): 0 for a closed, consistently oriented mesh.
    Vectorised (Dec 21): the dict loop it replaces took ~0.25 s per 100k triangles and was most of build_viewer's check time."""
    f=np.asarray(f,dtype=np.int64)
    if not len(f): return 0
    a=np.concatenate([f[:,0],f[:,1],f[:,2]]); b=np.concatenate([f[:,1],f[:,2],f[:,0]]); n=int(max(a.max(),b.max()))+1
    keys,cnt=np.unique(a*n+b,return_counts=True)
    rev=(keys%n)*n+keys//n; i=np.searchsorted(keys,rev); i[i>=len(keys)]=0
    rc=np.where(keys[i]==rev,cnt[i],0)
    return int((rc!=cnt).sum())
def info(p,v=None,strict_check=True):
    """v: the triangles if already loaded (skips a second read); strict_check=False skips the float32 manifold check"""
    v=load(p) if v is None else v
    vol=np.einsum('ij,ij->i',v[:,0],np.cross(v[:,1],v[:,2])).sum()/6
    lo=v.reshape(-1,3).min(0); hi=v.reshape(-1,3).max(0)
    q=np.round(v.reshape(-1,3),4); u,inv=np.unique(q,axis=0,return_inverse=True)
    bad=open_edges(inv.reshape(-1,3))
    cr=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]); ar=np.linalg.norm(cr,axis=1)/2
    nz=np.divide(cr[:,2],2*ar,out=np.zeros_like(ar),where=ar>0)
    above=v[:,:,2].min(1)>lo[2]+0.05
    ovh=ar[above&(nz<-0.7072)&(nz>-0.999)].sum(); brg=ar[above&(nz<=-0.999)].sum()
    return dict(tris=len(v),vol=round(vol,1),bbox=(lo.round(2).tolist(),hi.round(2).tolist()),size=(hi-lo).round(2).tolist(),
                open_edges=bad,ovh=round(float(ovh)),brg=round(float(brg)),manifold=strict(v) if strict_check else None)
def strict(v):
    """(reasons the mesh is not a closed oriented 2-manifold once welded at float32 the way Studio stores it, with the triangles that
    collapse there dropped as tools/make3mf.py drops them; number of such collapsed triangles)"""
    import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from check3mf import mesh_checks
    u,inv=np.unique(v.reshape(-1,3).astype(np.float32),axis=0,return_inverse=True); f=inv.reshape(-1,3)
    rep=(f[:,0]==f[:,1])|(f[:,1]==f[:,2])|(f[:,0]==f[:,2])
    return mesh_checks(u.astype(float),f[~rep])[0],int(rep.sum())
if __name__=='__main__':
    args=sys.argv[1:]; bed=None; maxz=None; mm=0.0; rc=0; tm=None; prof=''; big=None; bigok=set(); nbig=0
    while args and args[0].startswith('--'):
        k=args.pop(0); val=args.pop(0)
        if k=='--bed': bed=[float(x) for x in val.lower().split('x')]
        elif k=='--max-z': maxz=float(val)
        elif k=='--margin': mm=float(val)
        elif k=='--time': tm=[float(x) for x in val.split()]
        elif k=='--profile': prof=val
        elif k=='--big': big=float(val) if val else None
        elif k=='--big-ok': bigok=set(val.split())
    if tm:
        import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import pack_parts as pp
        pp.LAYER,pp.LINE_W,pp.FLOW,pp.TIME_CALIB=tm
        for e in prof.split():
            nm,w_,tb_,f_=e.split(':'); pp.PROFILE[nm]=(int(w_),int(tb_),float(f_.rstrip('%'))/100.0)
        tot=[0.0,0.0]
    for p in args:
        i=info(p); sz=i['size']; flag=[]; marg=''
        if i['open_edges']: flag.append('NOT WATERTIGHT'); rc=1
        if i['manifold'][0] and not i['open_edges']: flag.append('NOT MANIFOLD at float32 (%s)'%'; '.join(i['manifold'][0])); rc=1
        elif i['manifold'][1]: flag.append('note: %d sub-float32 sliver triangle(s), dropped by the 3MF writers'%i['manifold'][1])
        if bed:
            m=min((bed[0]-sz[0])/2,(bed[1]-sz[1])/2); marg=' margin=%5.1f'%m
            if m<0: flag.append('EXCEEDS BED'); rc=1
            elif m<mm: flag.append('WARN margin<%g'%mm)
            share=sz[0]*sz[1]/(bed[0]*bed[1]); base_=p.split('/')[-1].rsplit('.',1)[0]
            if big and share>big and base_ not in bigok and not base_.startswith('plate'):   # plate_N.stl are whole plates
                flag.append('WARN big part: covers %d%% of the bed, split it into modules that nest (AGENTS.md rule 9)'%round(share*100)); nbig+=1
        if maxz and sz[2]>maxz: flag.append('TOO TALL'); rc=1
        est=''
        if tm and not i['open_edges']:
            v=load(p); v=v-[0,0,v[:,:,2].min()]; base=p.split('/')[-1].rsplit('.',1)[0]
            h,g=pp.estimate(v,abs(float(i['vol'])),float(sz[2]),base); tot[0]+=h; tot[1]+=g; est=' ~%.2f h ~%.0f g'%(h,g)
        print('%-30s vol=%9.1f mm3 size=%s%s ovh=%d brg=%d%s  %s'%(p.split('/')[-1],float(i['vol']),[float(x) for x in sz],marg,i['ovh'],i['brg'],est,' '.join(flag) or 'ok'))
    if nbig: print('%d part(s) cover more than %d%% of the bed on their own: modular parts that share a plate print in fewer, shorter plates'%(nbig,round(big*100)))
    if tm: print('(time: layer %g, line %g, flow %g mm3/s, calib x%g; one of each part, no plate setup)'%tuple(tm))
    sys.exit(rc)
