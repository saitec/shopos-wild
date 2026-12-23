#!/bin/sh
# every film and picture in showcase/. needs the site on localhost:4627, ffmpeg, and PYTHON with playwright and pillow
cd "$(dirname "$0")/.."; R="${PYTHON:-python3} tools/record.py"
gif(){ ffmpeg -v error -y -i showcase/$1.mp4 -vf "fps=$3,scale=$2:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" showcase/$1.gif; ls -la showcase/$1.gif | awk '{print $5,$9}'; }
want(){ [ -z "$ONLY" ] || case " $ONLY " in *" $1 "*) true;; *) false;; esac; }
want hello && $R hello 1280 720 index.html light "w18 >#dead:70 w22 >#story@.2:70 w14" && gif hello 900 12
want tear && $R tear 1280 720 index.html light ">#needs@1:2 w6 >#some:60 w8 >#needs@1:60 w4 >#some:60 w10" && gif tear 720 12
want grow && $R grow 1280 720 index.html light ">#grow:2 w10 >#grow@1:90 w12" && gif grow 720 12
want toys && $R toys 1280 720 more.html light ">.striker:2 w20 !#hit w34 !#hit w34 !#hit w44" && gif toys 720 12
want culture && $R culture 1280 720 culture.html light "w40 >.lab:60 w16 ![data-f=idea] w34 ![data-f=meet] w34" && gif culture 720 12
want stories && $R stories 1280 720 stories.html light "w14 700 700 700 700" && gif stories 720 12
want logo && $R logo 1280 720 index.html light "w8 h.logo w44 h w10" && ffmpeg -v error -y -i showcase/logo.mp4 -vf "crop=430:242:0:0,fps=12,scale=720:-1:flags=lanczos" showcase/logo.gif
want tour && $R tour 1440 810 index.html light "w24 >#dead:55 w20 >#story@.25:50 w14 >#story@.7:60 w12 >#needs@.6:60 w14 >#some@.4:60 w10 >#some@1:50 w8 >#taste@.5:70 w4 >#taste@1:60 w8 >#rollup@1:80 w14 >#studios@.6:60 w12 >#grow@.1:50 >#grow@1:110 w14 >.p0:50 w16 >#brands@.5:60 w14 >#cases@1:90 w14 >#show@.98:210 w20 >#cut@.6:80 w20 >#hi@1:80 w60"
want phone && $R phone 390 844 index.html light "w18 >#dead:50 w14 >#story@.6:70 w10 >#taste@1:90 w8 >#rollup@1:80 w12 >#grow@1:110 w12 >#show@.98:180 w24"
