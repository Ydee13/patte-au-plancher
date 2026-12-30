exec(open('f24.py').read().split("op('p1.js')")[0])
op('p4.js');r("const o=i=>{const b=(save.best||{})[i];return b};","")
op('head.html')
r("""</div><button class="alt" id="bcir">Voir les 30 circuits</button>
 <div id="lv\"""","""</div>
 <div class="lig"><button class="alt" id="bcir">Voir les 30 circuits</button><div id="lv\"""")
r("""<button data-l="2">Difficile</button></div>
 <div class="btns">""","""<button data-l="2">Difficile</button></div></div>
 <div class="btns">""")
i=s.index("</style>")
s=s[:i]+"""/* grille des circuits */
.lig{display:flex;align-items:center;justify-content:center;gap:4px 14px;flex-wrap:wrap}#bcir{height:44px;font-size:16px;padding:0 16px}
#cir>div{width:min(860px,100%)}#cil{display:grid!important;grid-template-columns:repeat(3,1fr);gap:9px!important}#cil h3{grid-column:1/-1;margin:8px 0 0;font:400 19px 'Lilita One',Inter,sans-serif;color:#ffd23a;text-align:left}#cil h3:first-child{margin-top:0}
#cil button,#nmap button{display:block;padding:0;border:3px solid #7f8cab;border-radius:16px;overflow:hidden;background:#1c2542;color:#fff;text-align:center}#cil button[aria-pressed=true]{border-color:#ffd23a;box-shadow:0 0 0 2px #0b1228}#cil span,#nmap span{display:block;aspect-ratio:16/10;background:#33406a center/cover}#cil b,#nmap b{display:block;padding:5px 3px 6px;font:400 15px/1.05 'Lilita One',Inter,sans-serif}#cil button:hover{filter:brightness(1.13)}
.dl #nmap{display:flex;background:none;border:0;border-image:none;box-shadow:none;padding:0}.dl #nmap button{height:auto!important;width:190px;border-image:none!important;background:#1c2542!important}#nmap span{aspect-ratio:16/7}
@media(max-width:480px){#cil b{font-size:13px}#cil{gap:7px!important}#cir>div{padding:26px 16px 20px}}
@media(max-height:560px) and (orientation:landscape){#cil{grid-template-columns:repeat(6,1fr)}#cil h3{display:none}#cir>div{width:min(860px,100%);padding:18px 22px 16px;gap:8px}#bcir{height:36px;font-size:14px}#lv{margin:0}.lig{margin:6px 0}#cl{display:grid!important;grid-template-columns:repeat(4,1fr)}#nmap button{width:150px}}
@media(min-width:900px) and (min-height:561px){#cups>div{width:min(820px,100%)}#cl{display:grid!important;grid-template-columns:1fr 1fr}#cil{grid-template-columns:repeat(6,1fr)}#cil h3{display:none}}
"""+s[i:]
op('')
