# images finales : iPhone 6,9 (2868x1320), iPad 13 (2752x2064), Android (1920x1080)
mkdir -p fin
f(){ n=$1;shift; [ -n "$ONLY" ] && [ "$ONLY" != "$n" ] && return; case $n in
 iphone) env T=956x440 D=3 O=fin/iphone-$P "$@" node g.js mag.js;;
 ipad) env T=1376x1032 D=2 O=fin/ipad-$P "$@" node g.js mag.js;;
 android) env T=960x540 D=2 O=fin/android-$P "$@" node g.js mag.js;; esac; }
for n in android iphone ipad; do
P=1neon; [ -f fin/android-1neon0.png -a $n = android ] || f $n MP=neon N=150
P=2lagon; f $n MP=lagon V=requin,plage,raie N=580
P=3volcan; f $n MP=volcan V=dragster,lave,ovni N=380
P=4ruines; f $n MP=ruines V=kart,or,dragon N=575
P=5boutique; f $n MP=neon V=pirate,or,dragon E=shop
P=6coupes; f $n MP=lagon E=cups
P=7neige; f $n MP=neige V=glacier,glace,papillon N=550
P=8accueil; f $n MP=ruines E=home
done; echo DONE
