# how wide a Wiggle headline is, in ems. usage: fit.py WiggleWiggle-Bold.otf "Average is free now."  ->  style="--em:9.12"
import sys
from PIL import ImageFont
f=ImageFont.truetype(sys.argv[1],1000)
for t in sys.argv[2:]: print(t,'--em:%.2f'%(f.getlength(t.upper())/1000*1.02))
