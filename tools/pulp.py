"""Makes site/img/tex/pulp.webp: rough handmade paper, lit from the top left. Tiles without a seam."""
import random,math
from PIL import Image,ImageFilter,ImageChops,ImageDraw,ImageOps
N=520;random.seed(7)
def wrap(im,r):
    t=Image.new('L',(N*3,N*3));[t.paste(im,(x*N,y*N)) for x in range(3) for y in range(3)]
    return t.filter(ImageFilter.GaussianBlur(r)).crop((N,N,2*N,2*N))
def noise(r):return ImageOps.autocontrast(wrap(Image.effect_noise((N,N),90),r),cutoff=.5)
fib=Image.new('L',(N,N),0);d=ImageDraw.Draw(fib)
for _ in range(210):
    x,y,a=random.random()*N,random.random()*N,random.random()*6.28;k=random.uniform(-.09,.09);v=random.randint(90,255);p=[]
    for s in range(random.randint(8,30)):p.append((x,y));x+=math.cos(a)*2.6;y+=math.sin(a)*2.6;a+=k
    for ox in(-N,0,N):
        for oy in(-N,0,N):d.line([(q[0]+ox,q[1]+oy) for q in p],fill=v,width=random.choice((1,1,2)))
fib=wrap(fib,.7)
h=ImageChops.blend(noise(1.1),noise(3.2),.5);h=ImageChops.blend(h,noise(13),.42);h=ImageChops.add(h.point(lambda v:v*.72),fib.point(lambda v:v*.3))
lit=ImageChops.subtract(ImageChops.offset(h,2,2),h,1,128)
mot=noise(44)
light=ImageChops.add(lit.point(lambda v:max(0,min(255,128+(v-128)*1.5))),mot.point(lambda v:int(v*.16)),1,-20)
a=light.point(lambda v:min(120,int(abs(v-128)*1.25)));c=light.point(lambda v:255 if v>=128 else 0)
o=Image.merge('RGBA',(c.point(lambda v:v or 38),c.point(lambda v:v or 22),c.point(lambda v:v or 12),a.point(lambda v:int(v*.29))))
o.save('site/img/tex/pulp.webp',quality=20,alpha_quality=22,method=6)
