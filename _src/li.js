/* ── LinkedIn : un logo dans la page, et au clic un fil d'actualité avec tous les posts rédigés ── */
function liIcon(cls){const s=el('span',cls);s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 10.5v6M7.5 7.4v.2M11.3 16.5v-6M11.3 13.2c0-1.7 1.1-2.8 2.5-2.8s2.4 1 2.4 2.8v3.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';return s;}
function liPosts(){return POSTS.filter(p=>p.reseau==='linkedin'&&p.copy);}
function liTile(){const n=liPosts().length;
  const b=netRow('Ouvrir le fil LinkedIn de mes posts',liIcon('libig'),'LinkedIn','Fil · '+n+' posts rédigés',liPosts().filter(p=>p.image).slice(0,4).map(p=>p.image),false);
  b.addEventListener('click',openLI);return b;}
function openLI(){
  const ps=liPosts();const root=el('div','lip');
  const lav=el('span','liav');const ai=el('img');ai.src='media/metropolitans-logo.png';ai.alt='';lav.appendChild(ai);
  root.appendChild(profHead({art:LIART,avatar:lav,kicker:'LinkedIn · page du club',name:'Levallois Metropolitans',sub:'Basket · Élite 2 · Saison 2026-27',
    stats:[[ps.length,'posts rédigés'],[ps.filter(p=>p.image||p.video).length,'avec visuels ou photos'],[ps.filter(p=>p.full).length,'visuel + texte de moi']],
    chips:['Après-match','Annonces','Partenaires','Engagement'],note:'J’écris les textes de ces posts. Sauf mention contraire, les visuels et photos sont réalisés par le club. Aperçu façon fil d’actualité, ce n’est pas la page officielle.',tone:'li'}));
  const grid=el('div','ligrid');
  ps.forEach(p=>{const b=el('button','licell');b.type='button';b.setAttribute('aria-label','Lire le post : '+(p.texte||''));
    const q=(p.texte||'').match(/«\s*(.+?)\s*»/);const hook=q?q[1]:(p.copy.split('\n')[0]||'');
    if(p.image){const im=el('img');im.src=p.image;im.alt='';im.loading='lazy';b.appendChild(im);}
    else{b.classList.add('txt');b.appendChild(el('span','lihook',hook));}
    if(p.video)b.appendChild(el('span','livid','▶'));
    const f=el('span','licf');f.appendChild(el('span','lictx',(p.texte||'').split(':')[0]));f.appendChild(el('span','mono lir','Lire le post →'));b.appendChild(f);
    b.addEventListener('click',()=>openLIPost(p));grid.appendChild(b);});
  root.appendChild(grid);
  openViewer([root]);}
function netGroup(){const g=el('div','mgroup');const h=el('div','mghead');const ht=el('div');ht.appendChild(el('h3',null,'Mes applis'));
  ht.appendChild(el('p',null,'Chaque format a son appli : les films dans VDN Tube, les stories, les reels, les posts, les textes LinkedIn, le design et les photos. Ouvrez une appli pour voir tout ce que j’ai réalisé dans ce format.'));
  h.append(ht);const list=el('div','netlist applist');APPKEYS.forEach(k=>list.appendChild(appTile(k)));g.append(h,list);return g;}
function openLIPost(p,back){const root=el('div','lip');const bk=el('button','btn small',back?'← Retour à VDN Link':'← Retour au fil');bk.type='button';bk.addEventListener('click',back||openLI);root.appendChild(bk);
  const c=el('article','lif');const top=el('div','lift');const a=el('span','liav sm');const i=el('img');i.src='media/metropolitans-logo.png';i.alt='';a.appendChild(i);
  const w=el('div');w.appendChild(el('b',null,'Levallois Metropolitans'));w.appendChild(el('span',null,(p.date?new Date(p.date+'T12:00:00').toLocaleDateString(window.LANG==='en'?'en-GB':'fr-FR',{day:'numeric',month:'long',year:'numeric'}):'Saison 2026-27')+' · '+(p.full==='video'?'vidéo + texte de Mattéo':p.full?'visuel + texte de Mattéo':'texte de Mattéo')));
  top.append(a,w);c.appendChild(top);c.appendChild(el('p','libody open',p.copy.trim()));
  if(p.video){const v=el('video');v.src=p.video;v.controls=true;v.playsInline=true;if(p.image)v.poster=p.image;c.appendChild(v);}
  else if(p.image){const im=el('img','limg');im.src=p.image;im.alt=p.texte||'';c.appendChild(im);}
  if(p.gallery){const g=el('div','cgal');p.gallery.forEach(src=>{const im=el('img');im.src=src;im.alt='';im.loading='lazy';g.appendChild(im);});c.appendChild(g);}
  if(p.credit)c.appendChild(el('p','licred',p.credit));root.appendChild(c);openViewer([root]);}

/* ── Design : présenté comme une appli, comme Instagram et LinkedIn ── */
const DZSVG='<svg viewBox="0 0 24 24"><path d="M4 18C6 8 18 8 20 18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M4 18L9 5M20 18L15 5" fill="none" stroke="#8E939C" stroke-width="1.1"/><rect x="2" y="16" width="4" height="4" rx=".6" fill="#FFE000"/><rect x="18" y="16" width="4" height="4" rx=".6" fill="#FFE000"/><circle cx="9" cy="5" r="1.9" fill="#FF7FB8"/><circle cx="15" cy="5" r="1.9" fill="#7CC8FF"/></svg>';
function dzIcon(cls){const s=el('span',cls);s.setAttribute('aria-hidden','true');s.innerHTML=DZSVG;return s;}
function dzProjects(){return PROJECTS.filter(p=>HOME[p.id]&&HOME[p.id][0]==='metro'&&HOME[p.id][1]==='design');}
function dzTile(){const ps=dzProjects();
  const b=netRow('Ouvrir mes créations design',dzIcon('dzbig'),'Design','Projets · '+ps.length+' créations pour le club',ps.filter(p=>p.poster).slice(0,4).map(p=>p.poster),false);
  b.addEventListener('click',openDZ);return b;}
function openDZ(){if(typeof setU==='function')setU(null);
  const ps=dzProjects();const root=el('div','lip dzp');
  const tags=[...new Set(ps.flatMap(p=>(p.tags||[]).slice(0,2)))].slice(0,5);
  root.appendChild(profHead({art:DZART,avatar:dzIcon('dzbig'),kicker:'Design · créations graphiques',name:'Design',sub:'Pour les Levallois Metropolitans · par Mattéo Vandenesse',
    stats:[[ps.length,'projets'],[ps.reduce((t,p)=>t+(p.images||[]).length,0),'visuels'],[tags.length,'thèmes']],
    chips:tags,note:'Textile solidaire, visuels et logos de partenariat, billets et signatures mail. Ouvrez un projet pour voir toutes les créations.',tone:'dz'}));
  const grid=el('div','ligrid');
  ps.forEach(p=>{const b=el('button','licell');b.type='button';b.setAttribute('aria-label','Voir le projet : '+(p.titre||''));
    if(p.poster){const im=el('img');im.src=p.poster;im.alt='';im.loading='lazy';b.appendChild(im);}else b.style.background=p.c1;
    const f=el('span','licf');f.appendChild(el('span','lictx',p.titre||''));f.appendChild(el('span','mono lir','Voir le projet →'));b.appendChild(f);
    b.addEventListener('click',()=>openDZProject(p));grid.appendChild(b);});
  root.appendChild(grid);openViewer([root]);}
function openDZProject(p){const bk=el('button','btn small dzback','← Retour aux projets');bk.type='button';bk.addEventListener('click',openDZ);
  openViewer([bk,projectSheet(p)]);if(typeof setU==='function')setU(p.id);}

/* ── En-tête de profil commun (LinkedIn, Design) ── */
function profHead(o){const h=el('header','ph ph-'+o.tone);
  const cov=el('div','phcov');cov.setAttribute('aria-hidden','true');cov.innerHTML=o.art||'';h.appendChild(cov);
  const body=el('div','phb');const av=el('div','phav');av.appendChild(o.avatar);body.appendChild(av);
  const id=el('div','phid');id.appendChild(el('span','mono phk',o.kicker));id.appendChild(el('h2','phn',o.name));id.appendChild(el('p','phs',o.sub));body.appendChild(id);
  const st=el('dl','phst');o.stats.forEach(([n,l])=>{const d=el('div');d.appendChild(el('dt','mono',l));d.appendChild(el('dd',null,String(n)));st.appendChild(d);});body.appendChild(st);
  h.appendChild(body);
  if(o.chips&&o.chips.length){const c=el('div','phch');o.chips.forEach(t=>c.appendChild(el('span','mono',t)));h.appendChild(c);}
  if(o.note)h.appendChild(el('p','phnote',o.note));return h;}

const LIART='<svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lig" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E0D08"/><stop offset=".55" stop-color="#2A2306"/><stop offset="1" stop-color="#5A4A06"/></linearGradient></defs><rect width="1200" height="200" fill="url(#lig)"/><g fill="none" stroke="#FFE000" stroke-opacity=".28" stroke-width="2"><circle cx="600" cy="100" r="62"/><circle cx="600" cy="100" r="16"/><line x1="600" y1="-10" x2="600" y2="210"/><path d="M1210 -20 L1010 -20 L1010 220 L1210 220"/><path d="M1210 40 L1080 40 L1080 160 L1210 160"/><path d="M1080 60 A40 40 0 0 0 1080 140"/><path d="M1210 -60 A210 210 0 0 0 1210 260"/><path d="M-10 -20 L190 -20 L190 220 L-10 220"/><path d="M-10 40 L120 40 L120 160 L-10 160"/><path d="M120 60 A40 40 0 0 1 120 140"/><path d="M-10 -60 A210 210 0 0 1 -10 260"/></g><g transform="skewX(-24)"><rect x="830" y="0" width="34" height="200" fill="#FFE000" fill-opacity=".85"/><rect x="876" y="0" width="10" height="200" fill="#FFE000" fill-opacity=".5"/><rect x="898" y="0" width="4" height="200" fill="#FFE000" fill-opacity=".35"/></g></svg>';
const DZART='<svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMid slice"><defs><pattern id="dzd" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" fill-opacity=".14"/></pattern><linearGradient id="dzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#101219"/><stop offset="1" stop-color="#1B2236"/></linearGradient></defs><rect width="1200" height="200" fill="url(#dzg)"/><rect width="1200" height="200" fill="url(#dzd)"/><g fill="none" stroke-linecap="round"><path d="M-20 170 C180 20 360 210 560 90 S900 -10 1220 120" stroke="#fff" stroke-opacity=".85" stroke-width="3"/><path d="M-20 60 C200 140 420 10 640 150 S1000 60 1220 30" stroke="#FF7FB8" stroke-opacity=".7" stroke-width="2.5"/><path d="M100 210 C300 120 500 160 700 30 S1050 170 1220 190" stroke="#7CC8FF" stroke-opacity=".55" stroke-width="2"/></g><g stroke="#8E939C" stroke-width="1.2"><line x1="560" y1="90" x2="430" y2="168"/><line x1="560" y1="90" x2="690" y2="12"/></g><circle cx="430" cy="168" r="6" fill="#FF7FB8"/><circle cx="690" cy="12" r="6" fill="#7CC8FF"/><rect x="553" y="83" width="14" height="14" rx="2" fill="#FFE000"/><rect x="633" y="143" width="12" height="12" rx="2" fill="#0E1013" stroke="#FF7FB8" stroke-width="2"/><rect x="1003" y="53" width="12" height="12" rx="2" fill="#0E1013" stroke="#fff" stroke-width="2"/><g fill="none" stroke="#FFE000" stroke-width="1.5" stroke-dasharray="6 5"><rect x="860" y="96" width="180" height="78"/></g><g fill="#0E1013" stroke="#FFE000" stroke-width="1.5"><rect x="855" y="91" width="10" height="10"/><rect x="1035" y="91" width="10" height="10"/><rect x="855" y="169" width="10" height="10"/><rect x="1035" y="169" width="10" height="10"/></g><path d="M1062 150 l22 9 -9 4 -4 9z" fill="#fff"/><g fill="#FFE000" fill-opacity=".9"><rect x="90" y="40" width="22" height="22" rx="4"/><circle cx="150" cy="51" r="11" fill="#FF7FB8"/><circle cx="185" cy="51" r="11" fill="#7CC8FF"/></g></svg>';

/* ── Feeds YO Agency et École : même présentation que Design ── */
const YOSVG='<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 6.5L4 20M14.5 6.5L20 20" stroke="#fff" stroke-width="2"/><path d="M4 20C8 18.6 16 18.6 20 20" stroke="#8E939C" stroke-width="1.1"/><rect x="8.5" y="2.8" width="7" height="3.8" rx="1" fill="#FFE000" stroke="none"/><circle cx="9.5" cy="15" r="1.7" fill="#FF7FB8" stroke="none"/><circle cx="14.5" cy="12.5" r="1.7" fill="#7CC8FF" stroke="none"/></svg>';
const ECSVG='<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5L2.5 9.5 12 14l9.5-4.5z" stroke="#fff" stroke-width="2"/><path d="M6.5 11.5v4c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8v-4" stroke="#fff" stroke-width="2"/><path d="M20 10.2v5" stroke="#8E939C" stroke-width="1.1"/><rect x="18.3" y="15" width="3.4" height="3.4" rx=".5" fill="#FFE000" stroke="none"/><circle cx="9.5" cy="9.5" r="1.5" fill="#FF7FB8" stroke="none"/><circle cx="14.5" cy="9.5" r="1.5" fill="#7CC8FF" stroke="none"/></svg>';
const YOART='<svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="yog" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a0710"/><stop offset="1" stop-color="#3a0d1f"/></linearGradient><linearGradient id="yob" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB27A" stop-opacity=".55"/><stop offset="1" stop-color="#FFB27A" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="200" fill="url(#yog)"/><g fill="url(#yob)"><path d="M180 -10 L120 210 L300 210z"/><path d="M520 -10 L420 210 L640 210z"/><path d="M880 -10 L800 210 L1000 210z"/></g><g fill="#FFD2B0"><circle cx="180" cy="0" r="9"/><circle cx="520" cy="0" r="9"/><circle cx="880" cy="0" r="9"/></g><g fill="#fff" fill-opacity=".9"><rect x="0" y="176" width="1200" height="24" fill="#0B0306"/></g><g fill="#0B0306">'+Array.from({length:40},(_,i)=>'<circle cx="'+(i*31+12)+'" cy="'+(168+(i%3)*4)+'" r="'+(10+(i%4)*2)+'"/>').join('')+'</g><g fill="none" stroke="#E8124F" stroke-width="2" stroke-opacity=".7"><rect x="1030" y="40" width="120" height="80" rx="8"/><circle cx="1050" cy="58" r="5" fill="#E8124F"/></g></svg>';
const ECART='<svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMid slice"><defs><pattern id="ecp" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#7CC8FF" stroke-opacity=".12"/></pattern><linearGradient id="ecg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A1A16"/><stop offset="1" stop-color="#0F2B24"/></linearGradient></defs><rect width="1200" height="200" fill="url(#ecg)"/><rect width="1200" height="200" fill="url(#ecp)"/><line x1="90" y1="0" x2="90" y2="200" stroke="#FF7FB8" stroke-opacity=".45" stroke-width="2"/><g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.5" stroke-linecap="round"><path d="M160 70 h220 M160 104 h160 M160 138 h190"/></g><g fill="none" stroke="#FFE000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M640 120 l18 18 34-44"/></g><g fill="none" stroke="#22D3A6" stroke-width="2.5" stroke-opacity=".8"><circle cx="840" cy="100" r="46"/><path d="M800 60 l80 80"/></g><g fill="#fff" fill-opacity=".9" transform="translate(1000 54) rotate(18)"><rect width="110" height="16" rx="3" fill="#FFE000"/><path d="M110 0 l22 8 -22 8z" fill="#F3D9B1"/><rect width="14" height="16" fill="#FF7FB8"/></g></svg>';
const FEEDS={
  yo:{svg:YOSVG,bg:'',name:'YO Agency',kicker:'Agence événementielle · alternance',sub:'Assistant chef de projet · 2024-2026 · Clichy',art:YOART,
    list:()=>PROJECTS.filter(p=>HOME[p.id]&&HOME[p.id][0]==='yo'),rowSub:n=>'Projets · '+n+' réalisations en agence',
    chips:['Aftermovie','Vidéo','Newsletter','Affiches','Comm’ interne'],note:'Vidéos d’événement et communication interne pour les clients de l’agence. Ouvrez un projet pour voir le brief, la problématique et les résultats.'},
  ecole:{svg:ECSVG,bg:'',name:'École',kicker:'Formation · BTS & Bachelor',sub:'Projets menés pendant mes études',art:ECART,
    list:()=>PROJECTS.filter(p=>!HOME[p.id]),rowSub:n=>'Projets · '+n+(n>1?' projets d’école':' projet d’école'),
    chips:null,note:'Projets menés pendant ma formation en école. Ouvrez un projet pour voir le brief, la problématique et les résultats.'}
};
function feedIcon(k,cls){const f=FEEDS[k];const s=el('span','dzbig '+(cls||''));s.setAttribute('aria-hidden','true');if(f.bg)s.style.background=f.bg;s.innerHTML=f.svg;return s;}
function feedTile(k){const f=document.createDocumentFragment();APPKEYS.filter(a=>APPS[a].items().some(x=>x.origin===k)).forEach(a=>f.appendChild(appTile(a,k)));return f;}
function openFeed(k){if(typeof setU==='function')setU(null);const f=FEEDS[k];const ps=f.list();const root=el('div','lip dzp');
  const tags=f.chips||[...new Set(ps.flatMap(p=>(p.tags||[]).slice(0,1)))].slice(0,6);
  root.appendChild(profHead({art:f.art,avatar:feedIcon(k),kicker:f.kicker,name:f.name,sub:f.sub,
    stats:(()=>{const c=ps.reduce((t,p)=>t+(p.images||[]).length+(p.video?1:0),0),v=ps.filter(p=>p.video).length;return [[ps.length,ps.length>1?'projets':'projet'],[c,c>1?'créations':'création'],[v,v>1?'vidéos':'vidéo']];})(),chips:tags,note:f.note,tone:'dz'}));
  const grid=el('div','ligrid');
  ps.forEach(p=>{const b=el('button','licell');b.type='button';b.setAttribute('aria-label','Voir le projet : '+(p.titre||''));
    if(p.poster){const im=el('img');im.src=p.poster;im.alt='';im.loading='lazy';b.appendChild(im);}else b.style.background=p.c1;
    if(p.video)b.appendChild(el('span','livid','▶'));
    const fo=el('span','licf');fo.appendChild(el('span','lictx',p.titre||''));fo.appendChild(el('span','mono lir','Voir le projet →'));b.appendChild(fo);
    b.addEventListener('click',()=>{const bk=el('button','btn small dzback','← Retour au feed '+f.name);bk.type='button';bk.addEventListener('click',()=>openFeed(k));openViewer([bk,projectSheet(p)]);if(typeof setU==='function')setU(p.id);});
    grid.appendChild(b);});
  root.appendChild(grid);openViewer([root]);}

/* ── Applis VDN : chaque contenu est rangé dans l'appli de son format ── */
const PRJ=id=>PROJECTS.find(p=>p.id===id);
const ORIG={metro:'Metropolitans',yo:'YO Agency',ecole:'École'};
const origOf=p=>p&&HOME[p.id]?HOME[p.id][0]:'ecole';
const projItem=(p,app)=>({origin:origOf(p),thumb:p.poster||(p.images&&p.images[0]&&p.images[0][0]),title:p.titre,video:!!p.video,
  open:back=>{const bk=el('button','btn small dzback','← Retour à '+APPS[app].name);bk.type='button';bk.addEventListener('click',back);openViewer([bk,projectSheet(p)]);if(typeof setU==='function')setU(p.id);}});
const APPS={
  tube:{name:'VDN Tube',kicker:'Films et vidéos montées',
    note:'Les vidéos que j’ai tournées et montées de A à Z : aftermovie, vidéo de présentation et films de campagne. Ouvrez une vidéo pour voir le brief, la problématique et les résultats.',
    items:()=>['ftf','flunch','snow','mallette'].map(PRJ).filter(Boolean).map(p=>projItem(p,'tube')),unit:['vidéo','vidéos']},
  stories:{name:'VDN Stories',kicker:'Stories Instagram du club',
    note:'Stories tournées au téléphone pour le compte Instagram des Levallois Metropolitans : entraînements, avant-match et matchs publiés en direct.',
    items:()=>{const {tr,train}=igData();const out=[];
      if(tr.length)out.push({origin:'metro',thumb:'media/'+train.clips[0][0]+'.jpg',title:'Entraînements',sub:tr.length+' stories',story:true,open:back=>{back.label='← Retour à VDN Stories';openViewer(livePlayer(Object.assign({},train,{back}),0));}});
      LIVE.forEach(m=>{const nm=(m.match.split(' – ')[1]||m.match);out.push({origin:'metro',thumb:'media/live/'+m.clips[Math.min(m.cover||0,m.clips.length-1)][0]+'.jpg',title:nm,sub:m.clips.length+' stories · '+(m.score||''),story:true,
        open:back=>{back.label='← Retour à VDN Stories';openViewer(livePlayer(Object.assign({},m,{back}),0));}});});
      return out;},unit:['série','séries']},
  reels:{name:'VDN Reels',kicker:'Vidéos courtes verticales',
    note:'Vidéos verticales tournées pendant l’Octobre Rose Game : le t-shirt solidaire porté à l’échauffement et en match.',
    items:()=>{const p=PRJ('octrose');if(!p||!p.vids)return [];const m={match:'T-shirt Octobre Rose',logos:[],date:'',lieu:'',dir:'media/or-tshirt/',clips:p.vids,note:'Vidéos verticales tournées pendant l’Octobre Rose Game contre Orléans.'};
      return p.vids.map((c,i)=>({origin:'metro',thumb:'media/or-tshirt/'+c[0]+'.jpg',title:c[1],video:true,reel:true,open:back=>{back.label='← Retour à VDN Reels';openViewer(livePlayer(Object.assign({},m,{back}),i));}}));},unit:['vidéo','vidéos']},
  post:{name:'VDN Post',kicker:'Carrousels Instagram',
    note:'Carrousels conçus pour le compte Instagram du club. Ouvrez un post pour le faire défiler slide par slide.',
    items:()=>{const p=PRJ('orcar');return p?[{origin:'metro',thumb:p.images[0][0],title:p.titre,sub:p.images.length+' slides',open:back=>{back.label='← Retour à VDN Post';igCarousel(p,back);}}]:[];},unit:['post','posts']},
  link:{name:'VDN Link',kicker:'Posts LinkedIn rédigés',
    note:'J’écris les textes de ces posts pour la page LinkedIn du club. Sauf mention contraire, les visuels et photos sont réalisés par le club.',
    items:()=>liPosts().map(p=>{const q=(p.texte||'').match(/«\s*(.+?)\s*»/);return {origin:'metro',thumb:p.image,hook:q?q[1]:(p.copy.split('\n')[0]||''),title:(p.texte||'').split(':')[0],video:!!p.video,read:true,open:back=>openLIPost(p,back)};}),unit:['post','posts']},
  design:{name:'VDN Design',kicker:'Créations graphiques',
    note:'Identités, visuels de partenariat, billets, textile, newsletter et affiches. Ouvrez un projet pour voir toutes les créations.',
    items:()=>['tshirt','bil','ft','sdlv','octrose','ody','affiches'].map(PRJ).filter(Boolean).map(p=>projItem(p,'design')),unit:['projet','projets']}
};
APPS.photos={name:'VDN Photos',kicker:'Photographie',soon:'Photos en cours de retouche, bientôt en ligne.',
  note:'Les photos que je prends : matchs, événements et shootings. Ouvrez une série pour la voir en grand.',
  items:()=>PHOTOSETS.map(ps=>({origin:ps.origin,thumb:ps.dir+'01-t.jpg',title:ps.titre,sub:ps.n+' photos · '+ps.date,open:back=>openPhotoSet(ps,back)})),unit:['série','séries']};
/* séries photo de Mattéo : fichiers <dir>01.jpg … et miniatures <dir>01-t.jpg */
var PHOTOSETS=[{id:'sdlv-fcc',origin:'metro',titre:'Sport dans la Ville × FCC Environnement',date:'28 novembre 2026',lieu:'Terrain Sport dans la Ville',n:38,dir:'media/photos/sdlv-fcc/',
  note:'Deuxième session des Levallois Metropolitans avec les jeunes de Sport dans la Ville, avec FCC Environnement, partenaire du club.'}];
function openPhotoSet(ps,back){const root=el('div','lip phset');const bk=el('button','btn small dzback','← Retour à VDN Photos');bk.type='button';bk.addEventListener('click',back);root.appendChild(bk);
  const h=el('header','phsh');h.appendChild(el('span','mono phk',ps.date+' · '+ps.lieu));h.appendChild(el('h2','phn',ps.titre));h.appendChild(el('p','phs',ps.note));h.appendChild(el('p','mono phcr','Photos : Mattéo Vandenesse'));root.appendChild(h);
  const g=el('div','phgrid');const src=i=>ps.dir+String(i).padStart(2,'0');
  for(let i=1;i<=ps.n;i++){const b=el('button','phcell');b.type='button';b.setAttribute('aria-label','Voir la photo '+i+' sur '+ps.n);const im=el('img');im.src=src(i)+'-t.jpg';im.alt='';im.loading='lazy';im.decoding='async';b.appendChild(im);b.addEventListener('click',()=>big(i));g.appendChild(b);}
  root.appendChild(g);
  let lb=null,cur=1;
  function big(i){cur=i;if(!lb){lb=el('div','phlb');lb.setAttribute('role','dialog');lb.setAttribute('aria-label',ps.titre);
      const im=el('img');im.alt='';lb.appendChild(im);const cnt=el('span','mono phcnt');lb.appendChild(cnt);
      const mk=(c,t,f)=>{const b=el('button','phnav '+c,t);b.type='button';b.addEventListener('click',e=>{e.stopPropagation();f();});lb.appendChild(b);return b;};
      mk('prev','‹',()=>big(cur>1?cur-1:ps.n));mk('next','›',()=>big(cur<ps.n?cur+1:1));const cl=mk('close','✕',close);cl.setAttribute('aria-label','Fermer la photo');
      lb.addEventListener('click',close);let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});lb.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)big(dx<0?(cur<ps.n?cur+1:1):(cur>1?cur-1:ps.n));x0=null;});
      window.addEventListener('keydown',key,true);root.appendChild(lb);}
    lb.querySelector('img').src=src(i)+'.jpg';lb.querySelector('.phcnt').textContent=i+' / '+ps.n;lb.hidden=false;lb.querySelector('.close').focus();}
  function close(){if(lb){lb.hidden=true;}}
  function key(e){if(!lb||lb.hidden||!document.body.contains(lb))return;if(e.key==='ArrowRight')big(cur<ps.n?cur+1:1);else if(e.key==='ArrowLeft')big(cur>1?cur-1:ps.n);else if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();close();return;}else return;e.stopImmediatePropagation();}
  openViewer([root]);}
const APPKEYS=['tube','stories','reels','post','link','design','photos'];
function appIcon(k,cls){const s=el('span','appic '+(cls||''));s.setAttribute('aria-hidden','true');const i=el('img');i.src='media/apps/'+k+'.webp';i.alt='';i.decoding='async';s.appendChild(i);return s;}
function appTile(k,origin){const a=APPS[k];let it=a.items();if(origin)it=it.filter(x=>x.origin===origin);
  const n=it.length,u=a.unit[n>1?1:0];const sub=!n&&a.soon?a.kicker+' · bientôt':a.kicker+' · '+n+' '+u;
  const b=netRow('Ouvrir '+a.name,appIcon(k),a.name,sub,it.map(x=>x.thumb).filter(Boolean).slice(0,4),k==='stories'||k==='reels');
  b.addEventListener('click',()=>openApp(k,origin||''));return b;}
function openApp(k,origin){if(typeof setU==='function')setU(null);const a=APPS[k];const all=a.items();
  const origins=[...new Set(all.map(x=>x.origin))];let cur=origins.includes(origin)?origin:'';
  const root=el('div','lip dzp appv');
  const head=el('header','apph');const cov=el('div','appcov');const nm=el('img');nm.src='media/apps/'+k+'-nom.webp';nm.alt=a.name;cov.appendChild(nm);head.appendChild(cov);
  const body=el('div','apphb');body.appendChild(appIcon(k,'big'));const id=el('div','phid');id.appendChild(el('span','mono phk',a.kicker));id.appendChild(el('h2','phn',a.name));id.appendChild(el('p','phs',a.note));body.appendChild(id);head.appendChild(body);
  root.appendChild(head);
  const tabs=el('div','apptabs');const grid=el('div','ligrid'+(k==='stories'||k==='reels'?' tall':''));
  const draw=()=>{grid.textContent='';const it=all.filter(x=>!cur||x.origin===cur);
    [...tabs.children].forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.o===cur)));
    it.forEach(x=>{const b=el('button','licell'+(x.thumb?'':' txt'));b.type='button';b.setAttribute('aria-label',(x.read?'Lire le post : ':'Voir : ')+x.title);
      if(x.thumb){const im=el('img');im.src=x.thumb;im.alt='';im.loading='lazy';b.appendChild(im);}else b.appendChild(el('span','lihook',x.hook||x.title));
      if(x.video||x.story)b.appendChild(el('span','livid','▶'));
      const f=el('span','licf');f.appendChild(el('span','lictx',x.title));if(x.sub)f.appendChild(el('span','mono lir',x.sub));
      if(origins.length>1)f.appendChild(el('span','mono appo',ORIG[x.origin]));
      b.appendChild(f);const back=()=>openApp(k,cur);b.addEventListener('click',()=>x.open(back));grid.appendChild(b);});};
  if(origins.length>1){[['','Tout'],...origins.map(o=>[o,ORIG[o]])].forEach(([o,l])=>{const t=el('button','mono',l);t.type='button';t.dataset.o=o;t.addEventListener('click',()=>{cur=o;draw();});tabs.appendChild(t);});root.appendChild(tabs);}
  root.appendChild(grid);draw();if(!all.length&&a.soon){const e=el('div','appsoon');e.appendChild(appIcon(k,'big'));e.appendChild(el('p',null,a.soon));root.appendChild(e);}openViewer([root]);}
