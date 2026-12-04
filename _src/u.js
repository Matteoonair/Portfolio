/* ── univers par projet : décor et couleurs du viewer selon le projet ouvert ── */
const UNI={orcar:'rose',octrose:'rose',ody:'rose',ft:'emploi',bil:'metros',sdlv:'ville',ftf:'fringues',snow:'neige',mallette:'film',affiches:'fetes'};
const USVG={
 ruban:'<svg viewBox="0 0 24 32"><path d="M12 1C8.7 1 6.4 3.6 6.4 7c0 2.3 1.1 4.2 2.8 6.1L3.5 24.5l3.6 1.4L12 17.6l4.9 8.3 3.6-1.4-5.7-11.4c1.7-1.9 2.8-3.8 2.8-6.1C17.6 3.6 15.3 1 12 1zm0 3c1.7 0 2.8 1.3 2.8 3.1 0 1.4-.9 2.8-2.8 4.6C10.1 9.9 9.2 8.5 9.2 7.1 9.2 5.3 10.3 4 12 4z"/></svg>',
 flocon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2M6 8.7 3.4 9.4M6 8.7 5.3 6M18 15.3l2.6-.7M18 15.3l.7 2.7M6 15.3l-2.6-.7M6 15.3 5.3 18M18 8.7l2.6.7M18 8.7l.7-2.7"/></svg>',
 etoile:'<svg viewBox="0 0 24 24"><path d="M12 1c.7 6.3 4.7 10.3 11 11-6.3.7-10.3 4.7-11 11-.7-6.3-4.7-10.3-11-11 6.3-.7 10.3-4.7 11-11z"/></svg>',
 trefle:'<svg viewBox="0 0 24 24"><circle cx="12" cy="6.5" r="4.3"/><circle cx="6.8" cy="12.5" r="4.3"/><circle cx="17.2" cy="12.5" r="4.3"/><path d="M12 12c0 4 1 7 3 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
 cintre:'<svg viewBox="0 0 32 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8V6.5c1.8 0 3-1.1 3-2.6S17.7 1.2 16 1.2s-3 1.2-3 2.6M16 8 2 17.5c-.9.6-.5 2 .6 2h26.8c1.1 0 1.5-1.4.6-2z"/></svg>',
 ballon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2v20M5 5c3 3 3 11 0 14M19 5c-3 3-3 11 0 14"/></svg>',
 billet:'<svg viewBox="0 0 36 20"><path d="M2 2h32v5a3 3 0 0 0 0 6v5H2v-5a3 3 0 0 0 0-6z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M24 3v14" stroke="currentColor" stroke-width="1.2" stroke-dasharray="1.5 2"/></svg>',
 chevron:'<svg viewBox="0 0 30 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l4 4-4 4M12 2l4 4-4 4M22 2l4 4-4 4"/></svg>',
 rec:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg>'
};
const UCFG={
 rose:{f:['ruban'],n:0,mode:'up'},
 neige:{f:['flocon'],n:0,mode:'down'},
 fetes:{f:['etoile','trefle'],n:0,mode:'up'},
 fringues:{f:['cintre'],n:0,mode:'up'},
 ville:{f:['ballon'],n:0,mode:'up'},
 metros:{f:['billet','ballon'],n:0,mode:'up'},
 emploi:{f:['chevron'],n:0,mode:'side'},
 film:{f:['rec'],n:0,mode:'up'},
 terrain:{f:['ballon'],n:0,mode:'up'}
};
const uDeco=(()=>{const d=document.createElement('div');d.className='u-deco';d.setAttribute('aria-hidden','true');viewer.insertBefore(d,viewer.firstChild);return d;})();
function uRand(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return ((x>>>0)%10000)/10000;};}
function setU(id){
  id=null; /* fonds à thème désactivés : fond sombre neutre pour tous les projets */
  const u=id==null?null:(UNI[id]||id);
  if(!u){viewer.removeAttribute('data-u');UFX.stop();uDeco.innerHTML='';return;}
  viewer.setAttribute('data-u',u);const c=UCFG[u]||{f:[],n:0};const r=uRand([...u].reduce((a,ch)=>a*31+ch.charCodeAt(0),7));
  let h='<div class="u-glow"></div><div class="u-extra"></div>';
  for(let i=0;i<c.n;i++){const k=c.f[i%c.f.length],sz=(18+r()*34)|0,x=(r()*100).toFixed(1),y=(r()*100).toFixed(1),dur=(38+r()*40).toFixed(1),del=(-r()*70).toFixed(1),rot=(r()*60-30)|0,op=(.18+r()*.35).toFixed(2);
    h+=`<span class="u-f u-${c.mode} u-${k}" style="left:${x}%;top:${y}%;width:${sz}px;--d:${dur}s;--r:${rot}deg;--o:${op};animation-delay:${del}s">${USVG[k]}</span>`;}
  uDeco.innerHTML=h;UFX.start(u,uDeco);}
function openU(p){openViewer([projectSheet(p)]);setU(p.id);}
function openL(nodes){openViewer(nodes);setU('terrain');}
