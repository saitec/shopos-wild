# measure every .fit line in Wiggle and write --em (one line) and --pem (broken on phones); real image sizes too
import re,html
from PIL import Image,ImageFont
S=re.search(r'^S="(.*)"',open('tools/fonts.sh').read(),re.M)[1]
f=ImageFont.truetype(S+'/wiggle/WiggleWiggle-Bold.otf',1000,layout_engine=ImageFont.Layout.BASIC)
def w(t): return f.getlength(html.unescape(t).upper())/1000*1.012
def strip(x): return re.sub(r'\s+',' ',re.sub(r'<svg.*?</svg>|<[^>]+>','',x,flags=re.S)).strip()
def m(inner,pad):
    b=[strip(x) for x in re.findall(r'<b>(.*?)</b>',inner)];one=strip(inner)
    return w(one)+pad,(max(map(w,b)) if b else w(one))+pad
if __name__=='__main__':
    import sys;p=sys.argv[1] if len(sys.argv)>1 else 'site/index.html';t=open(p).read()
    def go(x):
        tag,attrs,inner=x[1],x[2],x[3];pad=float((re.search(r'data-pad="([\d.]+)"',attrs) or [0,0])[1]);e,pe=m(inner,pad)
        attrs=re.sub(r' style="--em[^"]*"','',attrs);return f'<{tag}{attrs} style="--em:{e:.2f};--pem:{pe:.2f}">{inner}</{tag}>'
    t=re.sub(r'<(span|h2|a)((?=[^>]*class="[^"]*\bfit\b)[^>]*)>((?:(?!<\1[ >]).|<span>.*?</span>)*?)</\1>(?=\s*(?:<|$))',go,t,flags=re.S)
    def im(x):
        W,H=Image.open('site/'+x[1]).size;return f'src="{x[1]}" width="{W}" height="{H}"'
    t=re.sub(r'src="(img/[^"]+\.webp)" width="\d+" height="\d+"',im,t);open(p,'w').write(t)
    for l in re.findall(r'class="[^"]*fit[^>]*style="[^"]*">.{0,40}',t): print(re.sub(r'data-d.*?style','',l)[:110])
    print(len(re.findall('class="[^"]*\\bfit\\b',t)),t.count('--pem'))
