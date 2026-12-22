# cuts the ants and their loads out of gen/ants/sheet.jpg into one strip: site/img/ants.webp, seven squares of 150 px (four ants, brush, leaf, tag)
from PIL import Image,ImageFilter
import numpy as np
S=Image.open('gen/ants/sheet.jpg').convert('RGB');W,H=S.size;N=150;O=Image.new('RGBA',(N*7,N))
for k,(c,r) in enumerate([(0,0),(1,0),(2,0),(3,0),(1,1),(2,1),(3,1)]):
    im=S.crop((c*W//4+20,r*H//2+10,(c+1)*W//4-20,(r+1)*H//2-10));a=np.asarray(im).astype(int);dark=255-a.min(2);sat=a.max(2)-a.min(2)
    m=(np.where((dark>120)|(sat>38),255,0)).astype('uint8');m=Image.fromarray(m).filter(ImageFilter.MedianFilter(5));b=m.getbbox();im=im.crop(b);m=m.crop(b)
    L=(N-22)/max(im.size);z=(round(im.width*L),round(im.height*L));im=im.resize(z,Image.LANCZOS);m=m.resize(z,Image.LANCZOS)
    p=Image.new('L',(N,N));at=((N-z[0])//2,(N-z[1])//2);p.paste(m,at);edge=p.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(.8)).point(lambda v:min(255,v*2))
    t=Image.new('RGBA',(N,N),(255,253,246,0));t.putalpha(edge);q=Image.new('RGBA',(N,N));q.paste(im,at);q.putalpha(p);t.alpha_composite(q);O.paste(t,(k*N,0))
O.save('site/img/ants.webp',quality=80,method=6);b=Image.new('RGB',O.size,'#12305c');b.paste(O,(0,0),O);b.save('gen/a.png')
