# makes the pictures as light as they can be without anyone noticing: tools/slim.py try | go. The heavy originals are kept in heavy/
import os,glob,sys,shutil,io
from PIL import Image
CAP={'img/tex':0,'img/night':1050,'img/cast':1050,'img/stories':1400,'img/mix':0,'img':0}
tot=new=0;rows=[]
for p in sorted(glob.glob('site/img/**/*.webp',recursive=True)):
    h='heavy/'+p[5:];src=h if os.path.exists(h) else p;b=os.path.getsize(src);im=Image.open(src)
    if getattr(im,'n_frames',1)>1 or b<30000: continue
    cap=CAP.get(os.path.dirname(p)[5:],1100);im=im.convert('RGBA' if im.has_transparency_data else 'RGB')
    if cap and max(im.size)>cap: k=cap/max(im.size);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    o=io.BytesIO();im.save(o,'WEBP',quality=66 if 'tex/' in p else 78,alpha_quality=80,method=6);n=len(o.getvalue())
    if n>b*.88: continue
    tot+=b;new+=n;rows.append((b-n,b,n,p,Image.open(src).size,im.size))
    if sys.argv[1]=='go':
        if src==p: os.makedirs(os.path.dirname(h),exist_ok=True);shutil.copy(p,h)
        open(p,'wb').write(o.getvalue())
print(len(rows),'files',tot//1024,'KB ->',new//1024,'KB')
for r in sorted(rows,reverse=True)[:25]: print(r[1]//1024,r[2]//1024,r[3],r[4],r[5])
