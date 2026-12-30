# habillage sobre des menus
exec(open('f24.py').read().split("op('p1.js')")[0])
def rx(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
op('head.html')
rx("@font-face{font-family:'Lilita One';src:url(ui/lilita.woff2) format('woff2');font-display:swap}","@font-face{font-family:Barlow;src:url(ui/barlow7.woff2) format('woff2');font-display:swap}@font-face{font-family:Barlow;font-style:italic;src:url(ui/barlow7i.woff2) format('woff2');font-display:swap}")
s=s.replace("'Lilita One'","Barlow")
rx('<script src="world.js"></script>','<script src="world.js"></script>\n<script src="pilotes.js"></script>')
rx("Polices : Lilita One et Inter (licence OFL).","Polices : Barlow Condensed et Inter (licence OFL). Pictogrammes : game-icons.net (CC BY 3.0) et Tabler (MIT).")
rx("Case un cube","Casse un cube") if s.count("Case un cube") else None
i=s.index("</style>")
s=s[:i]+"""
/* ---------- habillage adulte : acier sombre, orange, angles coupés ---------- */
:root{--or:#e8600f;--night:#101318;--pn:rgba(16,19,24,.94);--ln:#4a515c;--cut:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)}
#pos,.tag,.go,.alt,.sg button,#lv button,.pill,#msg,h1,h2,#spd,#tb td:first-child,#sn,#maps b,#chars b,#skins b,#tools button,.tg,.kn,#kin,#cl b,#cil b{font-weight:700;letter-spacing:.02em}
.logo{font-style:italic;text-transform:uppercase;transform:none;letter-spacing:-.005em;line-height:.86;font-size:clamp(52px,16.5vw,96px)}.logo span{color:#fff;-webkit-text-stroke:0;text-shadow:0 3px 14px rgba(0,0,0,.65)}.logo span+span{color:#ff7a22;font-size:.62em;margin-top:.04em;letter-spacing:.03em}
.go,.alt,.red{border:0!important;border-image:none!important;border-radius:0;clip-path:var(--cut);filter:none;text-shadow:none!important;text-transform:uppercase;font-style:italic;transition:transform .07s,filter .12s}
.go{background:linear-gradient(#f26a1b,#cf4d0c)!important;color:#fff!important}.alt{background:linear-gradient(rgba(58,65,75,.94),rgba(33,38,46,.94))!important;color:#f1f3f6!important}.red{background:linear-gradient(#a3272a,#7c1719)!important}
.go:active,.alt:active{transform:scale(.97);filter:brightness(1.2)}
.sg,#lv{border:0!important;border-image:none!important;background:rgba(16,19,24,.88)!important;padding:4px;gap:3px;filter:none;clip-path:var(--cut)}.sg button,#lv button{border-radius:0;color:#c3c9d2;text-shadow:none}
#lv button[aria-pressed=true],.sg button[aria-pressed=true]{border:0!important;border-image:none!important;background:linear-gradient(#f26a1b,#cf4d0c)!important;color:#fff!important;text-shadow:none!important;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}
.tag,.pill,#live,#tools button,#how{background:rgba(16,19,24,.80)!important;box-shadow:inset 3px 0 0 #e8600f!important;border-radius:0!important;text-shadow:none}body[data-ui=t] #tools button{border-radius:50%!important;box-shadow:0 0 0 2px #5d6570!important}
#pos{-webkit-text-stroke:0!important;text-shadow:0 3px 12px rgba(0,0,0,.75)!important}#pos[data-p="1"]{color:#ffb52e}#pos[data-p="3"]{color:#d98a4a}
#msg{font-style:italic;text-transform:uppercase;text-shadow:0 4px 18px rgba(0,0,0,.8)}
#pause,.dl{background:rgba(8,10,13,.74)}#pause>div,.dl>div{border:0!important;border-image:none!important;background:linear-gradient(rgba(30,35,42,.97),rgba(16,19,24,.97));box-shadow:none;border-radius:0;filter:none;clip-path:polygon(24px 0,100% 0,100% calc(100% - 24px),calc(100% - 24px) 100%,0 100%,0 24px)}
#pause h2,.dl h2,#shop h2{color:#fff;-webkit-text-stroke:0;font-style:italic;text-transform:uppercase;font-size:34px;text-shadow:none}#pause h2::after,.dl h2::after{content:'';display:block;height:4px;width:56px;margin:5px auto 0;background:#e8600f}
#gar{border:0!important;border-image:none!important;background:rgba(16,19,24,.92);border-radius:0;clip-path:var(--cut)}.col{border-radius:0;background:linear-gradient(#262b33,#8b939f 34%,#aab1bc 50%,#8b939f 66%,#262b33);box-shadow:none}#gar::after{border:3px solid #e8600f;border-radius:0;box-shadow:none}
#st b{border-radius:0;background:#0b0d10;box-shadow:0 0 0 1px #4a515c}#st i{border-radius:0;background:linear-gradient(90deg,#cf4d0c,#ff8a34)}
.strip button{border:0;border-radius:0;background:rgba(16,19,24,.88);box-shadow:inset 0 0 0 1px #4a515c}.strip button[aria-pressed=true]{box-shadow:inset 0 0 0 3px #f26a1b}#maps b{text-transform:uppercase;font-size:14px}
#cl button{border:0;border-radius:0;background:linear-gradient(90deg,#343b45,#1d2229);clip-path:var(--cut)}#cl b{color:#fff}
.dl input{border-radius:0;background:#e8eaee}kbd{border-radius:4px;background:linear-gradient(#f1f3f6,#c3c9d2);box-shadow:0 2px 0 #5d6570}
.kn em{color:#ff8a34}#kin,#nua b{-webkit-text-stroke:0!important;text-shadow:0 2px 6px #000,0 0 3px #000;color:#fff}#nua img{filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))}#nua{transform:translateY(-60vh)}#nua i{width:46%;margin:0 auto 8px}#nua b{animation:none;text-transform:uppercase;font-style:italic}
#kic{background:#e8600f;color:#fff;border-color:#101318;border-radius:0}#ki i{border-radius:0;inset:13%}#ki.has i,#ki.has i[class]{background:none!important;box-shadow:none!important}#ki.has{animation:none;filter:drop-shadow(0 0 7px var(--c))}#ki.has i::before{content:'';position:absolute;inset:0;background:var(--c);opacity:.42}#ki img{position:relative}
#ncode{color:#ff8a34}#tb .me td{background:#cf4d0c;color:#fff}#tb .me td:first-child,#tb .me td:last-child{border-radius:0}.nt,.tip{border-radius:0;background:rgba(16,19,24,.82)}
#pl img{background:linear-gradient(#343b45,#1d2229);padding:7px;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}
#home .go img,.sg img,.alt img,#tabs img{filter:none}#home,#shop{--x:0}
body:not([data-ui=t])[data-scr=race] #keys{border-radius:0;background:rgba(16,19,24,.8)}button.fo{outline:3px solid #ff8a34!important;box-shadow:none!important}
@media(min-aspect-ratio:23/20){#home,#shop{background:linear-gradient(90deg,rgba(10,12,15,.80),rgba(10,12,15,.46) 72%,transparent)}}
"""+s[i:]
op('')
