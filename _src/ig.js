/* ── Instagram : un logo dans la page, et au clic un profil avec les stories à la une et la grille ── */
function igData(){
  const tr=POSTS.filter(p=>p.reseau==='instagram'&&p.type==='Story'&&p.video);
  const trLab=t=>(t.split(':')[0]||t).replace(/[«»]/g,'').trim().slice(0,22);
  const train={match:'Entraînements',logos:[],date:'',lieu:'',dir:'media/',clips:tr.map(p=>[p.video.replace('media/','').replace('.mp4',''),trLab(p.texte)]),
    note:'Stories tournées et montées pour le compte Instagram du club : séances d’entraînement, shooting, avant-match.'};
  const car=PROJECTS.find(p=>p.id==='orcar');
  return {tr,train,car};
}
function igIcon(cls){const s=el('span',cls);s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor"/></svg>';return s;}
function netRow(lab,icon,title,sub,thumbs,tall){const b=el('button','netrow');b.type='button';b.setAttribute('aria-label',lab);
  const t=el('span','nr-t');t.appendChild(el('b',null,title));t.appendChild(el('span','mono',sub));
  const st=el('span','nr-stack'+(tall?' tall':''));thumbs.slice(0,4).forEach((s,i)=>{const im=el('img');im.src=s;im.alt='';im.loading='lazy';im.style.setProperty('--i',i);st.appendChild(im);});
  b.append(icon,t,st,el('span','nr-go','→'));return b;}
function igTile(){
  const {tr,car}=igData();
  const b=netRow('Ouvrir le profil Instagram de mes créations',igIcon('igbig'),'Instagram','Profil · stories à la une · grille',[car&&car.images?car.images[0][0]:null,...tr.slice(0,3).map(p=>p.image)].filter(Boolean),true);
  b.addEventListener('click',openIG);return b;}
function igBubble(label,img,sub,fn){const b=el('button','hl-b');b.type='button';b.setAttribute('aria-label',label+(sub?', '+sub:''));
  const r=el('span','hl-ring');const i=el('img');i.src=img;i.alt='';i.loading='lazy';r.appendChild(i);b.appendChild(r);b.appendChild(el('span','hl-n',label));if(sub)b.appendChild(el('span','hl-s mono',sub));b.addEventListener('click',fn);return b;}
function openIG(){
  const {tr,train,car}=igData();
  const back=()=>openIG();back.label='← Retour au profil';
  const root=el('div','igp');
  const hd=el('div','igh');const av=el('span','igav');const ai=el('img');ai.src='media/metropolitans-logo.png';ai.alt='';av.appendChild(ai);
  const who=el('div','igwho');who.appendChild(el('b',null,'Levallois Metropolitans'));who.appendChild(el('span',null,'Mes créations pour le compte Instagram du club'));
  const st=el('div','igst');[[car?1:0,'publication'],[tr.length,'stories'],[LIVE.reduce((t,m)=>t+m.clips.length,0),'stories en direct']].forEach(([v,l])=>{const d=el('div');d.appendChild(el('b',null,String(v)));d.appendChild(el('span',null,l));st.appendChild(d);});
  hd.append(av,who,st);root.appendChild(hd);
  root.appendChild(el('p','igbio','Contenus réalisés par Mattéo Vandenesse en alternance aux Levallois Metropolitans : stories d’entraînement, stories en direct des matchs et carrousels. Aperçu présenté façon profil, ce n’est pas le compte officiel.'));
  const hl=el('div','ighl');
  if(tr.length)hl.appendChild(igBubble('Entraînements','media/'+train.clips[0][0]+'.jpg',tr.length+' stories',()=>openViewer(livePlayer(Object.assign({},train,{back}),0))));
  const NM={fos:'Fos',poitiers:'Poitiers',orleans:'Orléans',asa:'Alsace'};
  LIVE.forEach(m=>{const k=((m.logos||[])[1]||'').split('/').pop().replace('.png','');const nm=NM[k]||(m.match.split(' – ')[1]||m.match).split(' ')[0];
    hl.appendChild(igBubble(nm,'media/live/'+m.clips[Math.min(m.cover||0,m.clips.length-1)][0]+'.jpg',m.score||'',()=>openViewer(livePlayer(Object.assign({},m,{back}),0))));});
  root.appendChild(hl);
  const tabs=el('div','igtabs');const t1=el('span','on');t1.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';t1.appendChild(document.createTextNode('Publications'));tabs.appendChild(t1);root.appendChild(tabs);
  const grid=el('div','iggrid');
  const tile=(img,label,kind,fn)=>{const b=el('button','igcell');b.type='button';b.setAttribute('aria-label',label);const i=el('img');i.src=img;i.alt='';i.loading='lazy';b.appendChild(i);
    const ic=el('span','igk '+kind);ic.setAttribute('aria-hidden','true');ic.innerHTML=kind==='car'?'<svg viewBox="0 0 24 24"><rect x="7" y="3" width="14" height="14" rx="2" fill="currentColor"/><path d="M4 7v12a2 2 0 0 0 2 2h12" fill="none" stroke="currentColor" stroke-width="2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';b.appendChild(ic);
    b.appendChild(el('span','igcap',label));b.addEventListener('click',fn);return b;};
  if(car&&car.images)grid.appendChild(tile(car.images[0][0],'Carrousel Octobre Rose · '+car.images.length+' slides','car',()=>igCarousel(car,back)));
  root.appendChild(grid);
  openViewer([root]);}
function igCarousel(p,back){
  const imgs=p.images;let i=0;const box=el('div','igcar');const fig=el('figure');const im=el('img');fig.appendChild(im);
  const dots=el('div','igdots');imgs.forEach(()=>dots.appendChild(el('i')));
  const nav=el('div','lnav');const bk=el('button','btn small',(back&&back.label)||'← Retour au profil'),pv=el('button','btn small','‹'),cnt=el('span','mono',''),nx=el('button','btn small','›');[bk,pv,nx].forEach(b=>b.type='button');nav.append(bk,pv,cnt,nx);
  const show=()=>{im.src=imgs[i][0];im.alt=imgs[i][1]||'';cnt.textContent=(i+1)+' / '+imgs.length;[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));pv.disabled=i===0;nx.disabled=i===imgs.length-1;};
  pv.addEventListener('click',()=>{if(i>0){i--;show();}});nx.addEventListener('click',()=>{if(i<imgs.length-1){i++;show();}});bk.addEventListener('click',back);
  let x0=null;fig.addEventListener('pointerdown',e=>x0=e.clientX);fig.addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;if(d<-40&&i<imgs.length-1){i++;show();}if(d>40&&i>0){i--;show();}});
  box.append(fig,dots,nav,el('p','cap',p.titre||''));show();openViewer([box]);}
