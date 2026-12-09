#!/bin/sh
# Joins the source parts in order into index.html (the playable game).
set -e
cd "$(dirname "$0")/src"
cat p1.html fb.js p2.js p3.js p4.js p4b.js p5.js p6.js p7.js p9.js p10.js p11.js p12.js p13.js p14.js p15.js p16.js p17a.js p17.js p18.js pv/wsx.js p19.js p20.js p21.js p22.js p23.js p24.js p25.js p26.js p27.js p29.js p30.js p31.js p32.js p33.js p33b.js p34.js p35.js p36.js p37.js p38.js p39.js p40.js p41.js p42.js p43.js p44m.js p44a.js p44.js p45.js p46.js p47.js p48.js p49.js p50.js p51.js p52.js p8.js > ../index.html
echo "built index.html"
