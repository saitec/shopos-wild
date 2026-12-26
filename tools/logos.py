# every client logo in one picture: site/img/logos.webp, plus site/logos.js, which says where each one sits. To add a brand, put its cut-out logo in site/img/logos and run this
import os,glob,json,re
from PIL import Image
from playwright.sync_api import sync_playwright
NAMES={'hometown':'HomeTown','lukson-jewels':'Lukson','opptra':'Opptra','6th-street':'6thStreet','cred':'CRED','gap':'Gap','giva':'GIVA','r-and-b':'R&B','r-for-rabbit':'R for Rabbit','raid-london':'RAID London','shein':'SHEIN','story-tv':'Story TV','necesera':'NeceSera','one8':'one8','mcleod-russel':'McLeod Russel','vs-mani-co':'VS Mani & Co','the-elefant':'The EleFant','tipsyfly':'TipsyFly','coca-cola':'Coca-Cola','cult-fit':'Cult.fit','rangsutra':'RangSutra','babies-and-more':'Babies & More','holydrip':'HolyDrip'}
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell'))[-1]
def trim(im): im=im.convert('RGBA');return im.crop(im.getchannel('A').point(lambda v:255*(v>24)).getbbox())
os.makedirs('gen',exist_ok=True)
with sync_playwright() as p: # the one logo that is a drawing, not a picture
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'],executable_path=X);g=b.new_page(viewport={'width':700,'height':200});g.goto('file://'+os.path.abspath('site/img/logos/cosmix.svg'));g.screenshot(path='gen/cosmix.png',omit_background=True);b.close()
A=[(NAMES.get(n:=os.path.basename(f)[:-5],n.replace('-',' ').title()),trim(Image.open(f))) for f in sorted(glob.glob('site/img/logos/*.webp'))]+[('Cosmix',trim(Image.open('gen/cosmix.png')))]
out=[]
for n,im in A: # the same amount of paper each: long names wide, square marks tall
    r=im.width/im.height;h=min(112,(17500/r)**.5);w=h*r
    if w>270: w=270;h=w/r
    out.append((n,im.resize((round(w),round(h)),Image.LANCZOS)))
out.sort(key=lambda t:-t[1].height);W=1400;x=y=row=0;at=[]
for n,im in out:
    if x+im.width>W: x=0;y+=row+4;row=0
    at.append((n,x,y,im));x+=im.width+4;row=max(row,im.height)
O=Image.new('RGBA',(W,y+row),(255,255,255,0));[O.paste(im,(x,y)) for _,x,y,im in at];O.save('site/img/logos.webp',quality=70,alpha_quality=60,method=6)
open('site/logos.js','w').write('window.LOGOS='+json.dumps([[n,x,y,im.width,im.height] for n,x,y,im in at],separators=(',',':'),ensure_ascii=False)+';\n')
print(len(at),'logos',O.size,os.path.getsize('site/img/logos.webp')//1024,'KB')
