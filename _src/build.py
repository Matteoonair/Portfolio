import re, json
import os
D = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(D, 'v1.html'), encoding='utf-8').read()
t = open(os.path.join(D, 'tun.html'), encoding='utf-8').read()
def block(x):
    a = x.index('const PROJECTS=['); b = x.index('const POSTS=[', a); c = x.index('\n];', b) + 3
    return a, c
a, c = block(s); ta, tc = block(t)
s = s[:a] + t[ta:tc] + s[c:]
# logo : nouveau logotype VDN
s = re.sub(r'<svg class="mk mk-f"[^>]*>.*?</svg>', '<img class="mk mk-f" src="logo/vdn-logo-court-blanc.svg" alt="">', s, flags=re.S)
s = re.sub(r'<svg class="mk"[^>]*>.*?</svg>', '<img class="mk" src="logo/vdn-logo-court-blanc.svg" alt="">', s, flags=re.S)
# icônes d'onglet : celles du nouveau logo
head_old = re.findall(r'<link rel="(?:icon|shortcut icon|apple-touch-icon|manifest)"[^>]*>\n?', s[:s.index('</head>')])
for h in head_old: s = s.replace(h, '', 1)
icons = ''.join(re.findall(r'<link rel="(?:icon|shortcut icon|apple-touch-icon|manifest)"[^>]*>\n', t[:t.index('</head>')]))
s = s.replace('<meta name="apple-mobile-web-app-title"', icons + '<meta name="apple-mobile-web-app-title"', 1)
# traductions des contenus ajoutés depuis
extra = json.load(open(os.path.join(D, 'tun-en.json'), encoding='utf-8'))
extra.update(json.load(open(os.path.join(D, 'extra-en.json'), encoding='utf-8')))
i = s.index('  const EN={'); j = s.index('\n', i)
s = s[:j+1] + '  (function(X){for(const k in X)if(!(k in EN))EN[k]=X[k];})(' + json.dumps(extra, ensure_ascii=False) + ');\n' + s[j+1:]
for k, v in json.load(open(os.path.join(D, 'fix.json'), encoding='utf-8')).items():
    assert k in s, k[:60]; s = s.replace(k, v)

s = re.sub(r'<svg class="lk"[^>]*>.*?</svg>', '<img class="lk" src="logo/vdn-logo-blanc.svg" alt="VDN Social Studio">', s, count=1, flags=re.S)
s = s.replace("['octobre-rose-porte-1','T-shirt Octobre Rose','p45',0,'octrose']", "['or-carrousel-v3-3','Carrousel Octobre Rose','p45',0,'orcar']", 1)
s = s.replace("['octobre-rose','T-shirt Octobre Rose','p169',0,'octrose']", "['or-tshirt-presentation','T-shirt Octobre Rose','p169',0,'octrose']", 1)
s, n = re.subn(r"poster:'media/octobre-rose\.jpg',images:\[\['media/octobre-rose\.jpg'.*?\]\],vids:", "poster:'media/or-tshirt-presentation.jpg',images:[['media/or-tshirt-presentation.jpg','T-shirt Octobre Rose : recto « Never Give Up » et verso Institut Rafaël']],vids:", s, count=1, flags=re.S)
assert n == 1

# Matchs en direct : bulles « story à la une » sous le compteur, à la place du grand bloc
i = s.index("  if(LIVE.length){const lg=groupBlock('En direct des matchs'"); j = s.index('\n', i)
s = s[:i] + """  if(LIVE.length){const dock=document.querySelector('#metropolitans .dock'),cnt=dock&&dock.querySelector('.counter');if(cnt){
    const hl=el('div','hl');const tot=LIVE.reduce((t,m)=>t+m.clips.length,0);
    const hh=el('p','mono hl-h');hh.appendChild(el('span','rec-dot'));hh.appendChild(document.createTextNode('En direct des matchs'));hl.appendChild(hh);
    const row=el('div','hl-row');const NM={fos:'Fos',poitiers:'Poitiers',orleans:'Orléans',asa:'Alsace'};
    LIVE.forEach(m=>{const k=((m.logos||[])[1]||'').split('/').pop().replace('.png','');const nm=NM[k]||(m.match.split(' – ')[1]||m.match).split(' ')[0];
      const b=el('button','hl-b');b.type='button';b.setAttribute('aria-label','Voir les stories : '+nm);b.addEventListener('click',()=>openViewer(livePlayer(m,0)));
      const ring=el('span','hl-ring'+(m.win===true?' w':''));const im=el('img');im.src='media/live/'+m.clips[Math.min(m.cover||0,m.clips.length-1)][0]+'.jpg';im.alt='';im.loading='lazy';ring.appendChild(im);
      if((m.logos||[])[1]){const lg=el('img','hl-logo');lg.src=m.logos[1];lg.alt='';ring.appendChild(lg);}
      b.appendChild(ring);b.appendChild(el('span','hl-n',nm));b.appendChild(el('span','hl-s mono',m.score||''));
      row.appendChild(b);});
    hl.appendChild(row);hl.appendChild(el('p','mono hl-t',tot+' vidéos · '+LIVE.length+' matchs · touchez une bulle pour les voir'));cnt.after(hl);}}""" + s[j:]
s = s.replace('</head>', """<style>
.hl{margin-top:22px}
.hl-h{display:flex;align-items:center;gap:8px;margin:0 0 12px}
.hl-h .rec-dot{width:8px;height:8px;border-radius:50%;background:var(--rec,#E5484D);box-shadow:0 0 0 4px rgba(229,72,77,.18)}
.hl-row{display:flex;gap:14px;flex-wrap:wrap}
.hl-b{background:none;border:0;padding:0;cursor:pointer;display:grid;justify-items:center;gap:4px;width:74px;color:var(--fg,#EDEAE4);font:inherit}
.hl-ring{position:relative;width:70px;height:70px;border-radius:50%;padding:3px;background:linear-gradient(135deg,#F2B33D,#E5484D)}
.hl-ring.w{background:linear-gradient(135deg,#F2B33D,#FFD978)}
.hl-ring>img:first-child{width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid var(--bg,#0E1013);display:block}
.hl-logo{position:absolute;right:-2px;bottom:-2px;width:26px;height:26px;border-radius:50%;background:#fff;padding:2px;object-fit:contain;border:2px solid var(--bg,#0E1013)}
.hl-b:hover .hl-ring,.hl-b:focus-visible .hl-ring{transform:scale(1.05)}
.hl-ring{transition:transform .2s}
.hl-n{font-size:13px;font-weight:600;line-height:1.1}
.hl-s{font-size:11px!important;letter-spacing:.04em}
.hl-t{margin:12px 0 0}
@media (prefers-reduced-motion:reduce){.hl-ring{transition:none}}
</style>
</head>""", 1)


s = s.replace("function closeViewer(){if(viewer.hidden)return;viewer.hidden=true;", "function closeViewer(){if(viewer.hidden)return;viewer.hidden=true;setU(null);", 1)
s = s.replace("function openViewer(nodes){if(viewer.hidden)lockScroll();", "function openViewer(nodes){setU(null);if(viewer.hidden)lockScroll();", 1)
_n1 = s.count("openViewer([projectSheet(p)])"); s = s.replace("openViewer([projectSheet(p)])", "openU(p)")
_n2 = s.count("openViewer(livePlayer("); s = s.replace("openViewer(livePlayer(", "openL(livePlayer(")
print('univers', _n1, _n2)
_k = "$('viewer-close').addEventListener('click',closeViewer);"
assert _k in s
s = s.replace(_k, open(os.path.join(D, 'uc.js'), encoding='utf-8').read() + open(os.path.join(D, 'u.js'), encoding='utf-8').read() + _k, 1)

# Octobre Rose : vidéos du t-shirt en bulle « story à la une »
s = s.replace("v.src='media/live/'+m.clips[i][0]+'.mp4';v.poster='media/live/'+m.clips[i][0]+'.jpg';", "v.src=(m.dir||'media/live/')+m.clips[i][0]+'.mp4';v.poster=(m.dir||'media/live/')+m.clips[i][0]+'.jpg';", 1)
_c = "+'. Vidéos filmées au téléphone pendant le match et publiées en direct en story Instagram, sans montage."
assert _c in s
i0 = s.index("  const cap=el('p','cap',", s.index('function livePlayer')); i1 = s.index('\n', i0)
s = s[:i0] + s[i0:i1].replace("const cap=el('p','cap',", "const cap=m.note?el('p','cap',m.note):el('p','cap',", 1) + "\n  if(m.back){const bk=el('button','btn small',m.back.label||'← Retour à la fiche');bk.type='button';bk.addEventListener('click',m.back);nav.prepend(bk);}" + s[i1:]
_o = s[s.index("  if(p.vids){const h=el('span','mono acc pjvh','Le t-shirt en vidéo');"):]
_o = _o[:_o.index("bd.appendChild(g);}")+len("bd.appendChild(g);}")]
s = s.replace(_o, """  if(p.vids){const h=el('span','mono acc pjvh','Le t-shirt en vidéo');bd.appendChild(h);
    const LM=LIVE.find(x=>x.date==='2026-10-23')||{};
    const mm={match:LM.match||'Metropolitans – Orléans Loiret Basket',logos:LM.logos||[],date:'2026-10-23',lieu:LM.lieu||'Palais des Sports Marcel-Cerdan',comp:'Octobre Rose Game',dir:'media/or-tshirt/',clips:p.vids,
      note:'Le t-shirt Octobre Rose porté par les joueurs et le staff le 23 octobre, à l’échauffement, à la présentation des joueurs et sur le banc.',back:()=>openU(p)};
    const b=el('button','hl-b pj-hl');b.type='button';b.setAttribute('aria-label','Le t-shirt en match, '+p.vids.length+' vidéos');
    const ring=el('span','hl-ring');const im=el('img');im.src='media/or-tshirt/'+p.vids[Math.min(7,p.vids.length-1)][0]+'.jpg';im.alt='';ring.appendChild(im);b.appendChild(ring);
    b.appendChild(el('span','hl-n','En match'));b.appendChild(el('span','hl-s mono',p.vids.length+' vidéos'));
    b.addEventListener('click',()=>{openViewer(livePlayer(mm,0));setU(p.id);});bd.appendChild(b);}""", 1)
s = s.replace('</head>', '<style>.pj-hl{width:auto;justify-items:start;grid-template-columns:auto;margin-top:-6px}.pj-hl .hl-ring{width:84px;height:84px;background:linear-gradient(135deg,#FFB3D6,#FF4F9A)}.pj-hl .hl-n{margin-top:4px}.lnav .btn{white-space:nowrap}</style>\n</head>', 1)

# animation d'ouverture : nouveau logo VDN (V, D, N qui arrivent l'un après l'autre)
_w = '<span class="w"><i>V</i><i>D</i><i>N</i></span>'
assert _w in s
_img = lambda c: f'<img src="logo/vdn-logo-court-blanc.svg" alt="" style="clip-path:inset({c})">'
s = s.replace(_w, '<span class="lg">' + _img('0 79.8% 0 0') + _img('0 29.1% 0 20.2%') + _img('0 0 0 70.9%') + '</span>', 1)
s = s.replace('</head>', '<style>#intro .disc,#intro .ring,#intro .dot{display:none!important}#intro .lg{position:relative;width:100%;aspect-ratio:154.2/89.8;margin-bottom:7%}#intro .lg img{position:absolute;inset:0;width:100%;height:100%;opacity:0;animation:tslam .42s cubic-bezier(.2,1.2,.3,1) both}#intro .lg img:nth-child(1){animation-delay:.5s}#intro .lg img:nth-child(2){animation-delay:.58s}#intro .lg img:nth-child(3){animation-delay:.66s}</style>\n</head>', 1)

s = s.replace('<span class="core"><i class="bdot"></i><b>VDN</b></span>', '<span class="core"><i class="bdot"></i><img class="blogo" src="logo/vdn-logo-court-noir.svg" alt=""></span>', 1)
s = s.replace('</head>', '<style>.badge .core img.blogo{display:block;width:62%!important;height:auto!important;max-width:none;position:static!important;inset:auto!important;object-fit:contain!important;transform:none!important;margin-bottom:6%}</style>\n</head>', 1)

# plus aucune pastille jaune : retrait de la pastille de l'accueil et du disque de l'ouverture
s, _n = re.subn(r'\s*<div class="badge" aria-hidden="true">.*?</div>', '', s, count=1, flags=re.S); assert _n == 1
s = re.sub(r'\s*<div class="disc"></div>', '', s, count=1)
s = re.sub(r'\s*<svg class="ring".*?</svg>', '', s, count=1, flags=re.S)
s = s.replace('<span class="dot"></span>', '', 1)

# Instagram : logo cliquable qui ouvre un profil (stories à la une + grille)
_a = "CATS.forEach(([k,t,d])=>{\n    const items"
assert _a in s
s = s.replace(_a, "CATS.forEach(([k,t,d])=>{if(k==='stories')return;if(k==='linkedin'){wrap.appendChild(netGroup());return;}\n    const items", 1)
_b = "if(ig.length){const igb=groupBlock('Posts Instagram','Carrousels et posts conçus pour le feed Instagram du club.',ig.map(projCard),'ig');wrap.insertBefore(igb,dg.nextSibling);}"
assert _b in s
s = s.replace(_b, "", 1)
s = s.replace(_k, open(os.path.join(D, 'ig.js'), encoding='utf-8').read() + open(os.path.join(D, 'li.js'), encoding='utf-8').read() + _k, 1)
s = s.replace('</head>', open(os.path.join(D, 'li.css'), encoding='utf-8').read() + '</head>', 1)
s = s.replace('</head>', open(os.path.join(D, 'ig.css'), encoding='utf-8').read() + '</head>', 1)
s = s.replace('</head>', open(os.path.join(D, 'u.css'), encoding='utf-8').read() + '</head>', 1)
s = s.replace('</head>', open(os.path.join(D, 'u2.css'), encoding='utf-8').read() + '</head>', 1)
s = s.replace('</head>', open(os.path.join(D, 'tint.css'), encoding='utf-8').read() + '</head>', 1)
s = s.replace('</head>', '<style>html,body{overflow-x:clip}@media (max-width:480px){.brand{font-size:0!important;gap:0!important}.brand .sep{display:none}}</style>\n</head>', 1)

# animation d'ouverture avec le personnage (1re visite), sinon intro classique
import re as _re
_m=_re.search(r"<script>\n\(function\(\)\{\n  var el=document\.getElementById\('intro'\);.*?\}\)\(\);\n</script>", s, flags=_re.S)
assert _m, 'intro script introuvable'
s = s[:_m.start()] + '<script>\n' + open(os.path.join(D, 'intro.js'), encoding='utf-8').read().replace('__STROKES__', open(os.path.join(D, 'intro-strokes.json'), encoding='utf-8').read().strip()) + '</script>' + s[_m.end():]
s = s.replace('</head>', '<style>#intro canvas.perso{position:absolute;inset:0;display:block}#intro .skip{position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);z-index:2;font:600 13px/1 Manrope,system-ui,sans-serif;color:#EDEAE4;background:rgba(14,16,19,.7);border:1px solid rgba(237,234,228,.25);border-radius:999px;padding:10px 16px;cursor:pointer}#intro .skip:focus-visible{outline:2px solid #F2B33D;outline-offset:2px}</style>\n</head>', 1)

# habitants : petits personnages de Mattéo qui se baladent sur le site
s = s.replace('</body>', '<script>\n' + open(os.path.join(D, 'habitants.js'), encoding='utf-8').read() + '</script>\n</body>', 1)
s = s.replace('</head>', '<style>.hab-layer{position:absolute;left:0;top:0;width:0;height:0;z-index:5;pointer-events:none}.hab{position:absolute;width:0;height:0;padding:0;border:0;background:none;pointer-events:none}.hab img{position:absolute;bottom:0;left:0;width:auto;max-width:none;display:block;transform-origin:50% 100%;filter:drop-shadow(0 5px 8px rgba(0,0,0,.45));user-select:none;pointer-events:auto;cursor:pointer}@media print{.hab-layer{display:none}}</style>\n</head>', 1)

# haut de page : le mur défilant est remplacé par le tag « VDN Social Studio » seul
_old = '<div class="ph">\n        <div class="hwall" id="hwall" aria-label="Aperçu de mes projets"></div>\n      </div>'
assert _old in s, 'mur défilant introuvable'
s = s.replace(_old, '<div class="htag"><img class="htag-logo" src="logo/vdn-logo-blanc.svg" alt="VDN Social Studio" width="312" height="152"></div>', 1)
s = s.replace('</head>', '<style>@media (min-width:761px){.portrait{grid-row:2!important;align-self:end!important;justify-self:end;margin:0 0 .5vw!important;width:min(26vw,380px)}}.hero h1{font-size:clamp(44px,9.2vw,132px)!important}.hero h1,.hero h1 span{white-space:nowrap}.htag{width:100%;max-width:400px;margin:0 auto;padding:6% 2%}.htag-logo{display:block;width:100%;height:auto;animation:htagin .8s .2s cubic-bezier(.2,1.3,.4,1) both}@keyframes htagin{from{opacity:0;transform:scale(.8) rotate(-6deg)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.htag-logo{animation:none}}@media (max-width:760px){.htag{max-width:320px;padding:2% 4% 6%}}.hero h1 .go{color:var(--accent)}</style>\n</head>', 1)

# arrière-plan discret : grain de pellicule + halos jaunes qui bougent lentement
_grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
import re as _re2
s = _re2.sub(r'(<body[^>]*>)', lambda m: m.group(1) + '<div class="amb" aria-hidden="true"><i class="h1"></i><i class="h2"></i><i class="h3"></i><b></b></div>', s, count=1)
s = s.replace('</head>', '<style>.amb{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}.amb i{position:absolute;border-radius:50%;filter:blur(90px);opacity:.16;will-change:transform}.amb .h1{width:46vmax;height:46vmax;left:-12vmax;top:-14vmax;background:#F2B33D;animation:ambA 48s ease-in-out infinite alternate}.amb .h2{width:38vmax;height:38vmax;right:-14vmax;top:30vh;background:#E0952A;opacity:.11;animation:ambB 62s ease-in-out infinite alternate}.amb .h3{width:30vmax;height:30vmax;left:30vw;bottom:-18vmax;background:#F2B33D;opacity:.08;animation:ambC 55s ease-in-out infinite alternate}.amb b{position:absolute;inset:-50%;background:' + _grain + ';background-size:160px;opacity:.07;animation:ambG 1.2s steps(4) infinite}@keyframes ambA{to{transform:translate(18vw,22vh) scale(1.15)}}@keyframes ambB{to{transform:translate(-22vw,-18vh) scale(.9)}}@keyframes ambC{to{transform:translate(-20vw,-30vh) scale(1.2)}}@keyframes ambG{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,-1%)}100%{transform:translate(0,0)}}@media (prefers-reduced-motion:reduce){.amb i,.amb b{animation:none}}@media (max-width:760px){.amb i{filter:blur(60px)}}@media print{.amb{display:none}}</style>\n</head>', 1)
open(os.path.join(D, '..', 'index.html'), 'w', encoding='utf-8').write(s)
print('ok', len(s))
