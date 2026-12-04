/* ── Habitants : des versions dessinées de Mattéo, chacune à sa place dans la page.
   Chaque personnage est posé sur un titre (comme sur un sol), bouge sur place,
   et n'est jamais placé sur un texte ou une image : on calcule un emplacement libre. ── */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var R=1490; /* hauteur de référence d'une pose debout dans les images d'origine */
  var BH={walk1:1398,walk2:1421,backpack:1433,dribble1:1332,dribble2:1334,sit:1427,sitwave:1438,wink:1490,surprise:1493,peek:1137,phone:1481,paper:1476,laptop:1223,camera:1476};
  var AR={walk1:241/400,walk2:187/400,backpack:240/400,dribble1:261/400,dribble2:262/400,sit:212/400,sitwave:189/400,wink:148/400,surprise:178/400,phone:177/400,paper:139/400,laptop:308/400,camera:190/400};
  /* qui va où, et comment il bouge */
  var CAST=[
    {sel:'.htag-logo',oval:true,poses:['walk1','walk2'],every:0.32,patrol:true},
    {sel:'#metropolitans h2, #metropolitans .mghead h3, #metropolitans h3',poses:['dribble1','dribble2'],every:0.3,bounce:0.025},
    {sel:'#yoagency h2',word:'nc',poses:['camera'],sway:0.025},
    {sel:'#travaux h2',poses:['backpack'],bob:0.012},
    {sel:'#services h2',word:'pour',poses:['laptop'],type:true},
    {sel:'#cv h2',poses:['paper'],sway:0.03},
    {sel:'#contact .ccard',edge:true,poses:['sit','sitwave'],every:1.6,swing:true}
  ];
  var layer,actors=[],raf=0,mob=false;
  function src(p){return 'media/hab/'+p+'.webp';}
  function sizeFor(h){var fs=parseFloat(getComputedStyle(h).fontSize)||60;return Math.round(Math.max(mob?78:120,Math.min(mob?110:190,fs*(mob?1.7:1.9))));}

  /* rectangles occupés (textes, images, vidéos, champs) en coordonnées de la page */
  function obstacles(){var out=[],sx=scrollX,sy=scrollY,tw=document.createTreeWalker(document.querySelector('main')||document.body,NodeFilter.SHOW_TEXT),n,rg=document.createRange();
    while(n=tw.nextNode()){if(!n.nodeValue.trim())continue;var pe=n.parentElement;if(!pe||pe.closest('.hab-layer,script,style'))continue;
      rg.selectNodeContents(n);var rs=rg.getClientRects();for(var i=0;i<rs.length;i++){var r=rs[i];if(r.width&&r.height)out.push([r.left+sx,r.top+sy,r.right+sx,r.bottom+sy]);}}
    document.querySelectorAll('main img,main video,main canvas,main svg,main input,main textarea,main select,main button,main .netrow,main .tile,main iframe,header.top').forEach(function(e){var r=e.getBoundingClientRect();if(r.width&&r.height)out.push([r.left+sx,r.top+sy,r.right+sx,r.bottom+sy]);});
    return out;}
  function free(box,obs){var m=6;for(var i=0;i<obs.length;i++){var o=obs[i];if(box[0]-m<o[2]&&box[2]+m>o[0]&&box[1]-m<o[3]&&box[3]+m>o[1])return false;}
    return box[0]>=8&&box[2]<=document.documentElement.clientWidth-8;}
  function lines(h){var rg=document.createRange();rg.selectNodeContents(h);var rs=[].slice.call(rg.getClientRects()).filter(function(r){return r.width>4;});
    rs.sort(function(a,b){return a.top-b.top||a.left-b.left;});var L=[];rs.forEach(function(r){var l=L[L.length-1];if(l&&Math.abs(l.bottom-r.bottom)<r.height*0.4){l.left=Math.min(l.left,r.left);l.right=Math.max(l.right,r.right);l.top=Math.min(l.top,r.top);}else L.push({left:r.left,right:r.right,top:r.top,bottom:r.bottom});});return L;}

  /* cherche une place : debout sur le haut d'une ligne, ou à côté d'une ligne (pieds sur sa base) */
  function place(a,obs){var h=a.h,w=h*Math.max.apply(null,a.c.poses.map(function(p){return AR[p];}))*(BH[a.c.poses[0]]/R),sx=scrollX,sy=scrollY,L=lines(a.anchor),C=[];
    if(!L.length)return false;var g=Math.max(10,h*0.12),k=a.c.sit?0.5:0;
    L.forEach(function(l,i){var base=l.bottom-(l.bottom-l.top)*0.16;
      var top=l.top+(l.bottom-l.top)*0.14;
      if(a.c.patrol){var x1=l.left+w*0.5,x2=l.right-w*0.5;if(x2>x1+w)C.push({x:x1,y:top,x2:x2,why:'patrol'});}
      C.push({x:l.right-w*0.55,y:top,why:'top'});C.push({x:l.left+w*0.55,y:top,why:'topl'});C.push({x:(l.left+l.right)/2,y:top,why:'topm'});
      C.push({x:l.right+g+w/2,y:base,why:'right'});C.push({x:l.left-g-w/2,y:base,why:'left'});});
    C.sort(function(p,q){return (p.why==='patrol'?0:1)-(q.why==='patrol'?0:1);});
    for(var i=0;i<C.length;i++){var c=C[i],x2=c.x2||c.x;
      while(x2>c.x+w&&!free([c.x-w/2+sx,c.y-h+sy,x2+w/2+sx,c.y+sy],obs))x2-=w*0.25;
      var box=[c.x-w/2+sx,c.y-h+sy,x2+w/2+sx,c.y+sy];if(free(box,obs)){a.x=c.x+sx;a.y=c.y+sy;a.x2=c.x2?x2+sx:0;a.w=w;return true;}}
    return false;}

  /* emplacements choisis : sur un mot précis, ou assis sur le bord haut d'un bloc */
  function wordRect(el,word){var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,best=null;
    while(n=tw.nextNode()){var v=n.nodeValue.toLowerCase().replace(/\u00ad/g,'\u0000'),i=v.lastIndexOf(word);if(i<0)continue;var rg=document.createRange();rg.setStart(n,i);rg.setEnd(n,i+word.length);var rs=rg.getClientRects();if(rs.length)best=rs[rs.length-1];}
    return best;}
  function placeExact(a,obs){var c=a.c,sx=scrollX,sy=scrollY,el=document.querySelector(c.sel);if(!el)return false;
    if(c.word){var r=wordRect(el,c.word);if(!r)return false;var base=sizeFor(el);a.x=r.left+r.width/2+sx;a.y=r.top+r.height*0.16+sy;
      var top=r.top+sy,bot=r.bottom+sy,O=obs.filter(function(o){var m=(o[1]+o[3])/2;return !(m>=top&&m<=bot);});
      return [1,0.85,0.72,0.6,0.5].some(function(f){a.h=Math.round(base*f);var w=a.h*0.55;return free([a.x-w/2,a.y-a.h,a.x+w/2,a.y-8],O);});}
    if(c.edge){var b=el.getBoundingClientRect();a.h=Math.round(Math.max(mob?90:130,Math.min(mob?120:190,b.width*0.42)));var w=a.h*AR.sit*BH.sit/R;
      a.x=b.right-Math.max(w*0.75,b.width*0.2)+sx;a.y=b.top+a.h*0.4+sy;return true;}
    return false;}
  /* le haut de l'ovale du logo (géométrie du SVG : centre 160,78 ; rayons 153.5 x 71.5 dans une boîte 4..316 x 6..158) */
  function ovalOf(img){var b=img.getBoundingClientRect(),k=b.width/312;return {cx:b.left+(156)*k,rx:153.5*k,cy:b.top+72*(b.height/152),ry:71.5*(b.height/152)};}
  function ovalY(o,x){var u=(x-o.cx)/o.rx;return o.cy-o.ry*Math.sqrt(Math.max(0,1-u*u));}
  function placeOval(a,obs){var img=document.querySelector(a.c.sel);if(!img)return false;var b=img.getBoundingClientRect();if(b.width<200)return false;
    var o=ovalOf(img),sx=scrollX,sy=scrollY;a.h=Math.round(Math.max(110,Math.min(170,b.width*0.45)));var w=a.h*0.5,run=[],best=[];
    var O=obs.filter(function(q){return !(q[0]>=b.left+sx-1&&q[2]<=b.right+sx+1&&q[1]>=b.top+sy-1&&q[3]<=b.bottom+sy+1);});
    for(var x=o.cx-o.rx*0.62;x<=o.cx+o.rx*0.62;x+=4){var y=ovalY(o,x)+2;if(free([x-w/2+sx,y-a.h+sy,x+w/2+sx,y-6+sy],O))run.push(x);else{if(run.length>best.length)best=run;run=[];}}
    if(run.length>best.length)best=run;if(best.length<3)return false;
    a.ref=img;a.ox=best[0]-o.cx;a.ox2=best[best.length-1]-o.cx;a.w=w;return true;}
  function build(){mob=innerWidth<700;layer.textContent='';actors=[];var obs=obstacles();
    CAST.forEach(function(c,i){var a={c:c,t0:Math.random()*3,react:0},ok=false;if(c.word||c.edge){ok=placeExact(a,obs);a.w=a.h*0.5;}
      if(c.oval){if(!placeOval(a,obs))return;}else{
      var list=[].slice.call(document.querySelectorAll(c.sel));if(!list.length)return;if(!ok)
      list.some(function(anchor){a.anchor=anchor;var base=sizeFor(list[0]);return [1,0.85,0.7,0.58].some(function(f){a.h=Math.round(base*f);return ok=place(a,obs);});});if(!ok)return;obs.push([a.x-a.w/2,a.y-a.h,(a.x2||a.x)+a.w/2,a.y]);
      /* on retient la place par rapport à son titre : si la page bouge, le personnage suit son titre au lieu de chercher une autre place */
      a.ref=a.anchor||document.querySelector(c.sel);var rb=a.ref.getBoundingClientRect();a.dx=a.x-(rb.left+scrollX);a.dy=a.y-(rb.top+scrollY);a.dx2=a.x2?a.x2-(rb.left+scrollX):0;}
      var el=document.createElement('button');el.type='button';el.className='hab';el.tabIndex=-1;el.setAttribute('aria-hidden','true');
      var im=document.createElement('img');im.alt='';im.draggable=false;im.decoding='async';el.appendChild(im);layer.appendChild(el);
      a.el=el;a.im=im;a.pose=null;
      el.addEventListener('click',function(){a.react=performance.now();});
      c.poses.forEach(function(p){var x=new Image();x.src=src(p);});actors.push(a);});
    ['surprise','wink'].forEach(function(p){var x=new Image();x.src=src(p);});}
  function setPose(a,p){if(a.pose===p)return;a.pose=p;a.im.src=src(p);a.im.style.height=Math.round(a.h*BH[p]/R)+'px';}
  function tick(now){var t=now/1000,vh=innerHeight,sy=scrollY;
    actors.forEach(function(a){var rb=a.ref.getBoundingClientRect(),o=null;
      if(a.c.oval){o=ovalOf(a.ref);a.x=o.cx+a.ox+scrollX;a.x2=o.cx+a.ox2+scrollX;a.y=ovalY(o,o.cx+a.ox)+2+sy;}
      else{a.x=rb.left+scrollX+a.dx;a.y=rb.top+sy+a.dy;if(a.dx2)a.x2=rb.left+scrollX+a.dx2;}
      a.el.style.top=a.y+'px';if(!(a.c.patrol&&a.x2>a.x+2))a.el.style.left=a.x+'px';if(a.y<sy-50||a.y-a.h>sy+vh+50)return;var c=a.c,tt=t+a.t0,p=c.poses[0],sc=1,rot=0,dy=0;
      if(a.react&&now-a.react<1700){p=now-a.react<500?'surprise':'wink';sc=now-a.react<120?1.08:1;}
      else{a.react=0;if(c.poses.length>1)p=c.poses[Math.floor(tt/c.every)%c.poses.length];
        sc=1+Math.sin(tt*2.2)*0.012;
        if(c.bounce)dy=-Math.abs(Math.sin(tt*Math.PI/c.every))*a.h*c.bounce;
        if(c.sway)rot=Math.sin(tt*1.6)*c.sway;
        if(c.bob)dy=-Math.abs(Math.sin(tt*3.2))*a.h*c.bob;
        if(c.type)dy=-(Math.floor(tt*7)%2)*a.h*0.006;if(c.swing)rot=Math.sin(tt*2.4)*0.02;}
      var flip=false;if(c.patrol&&a.x2>a.x+2&&!a.react){var span=a.x2-a.x,per=span/(a.h*0.9)+1.2,ph=(tt%(2*per))/per,f=ph<1?ph:2-ph;f=f<0.06?0:f>0.94?1:(f-0.06)/0.88;
        var px=a.x+span*f;a.el.style.left=px+'px';if(o)a.el.style.top=(ovalY(o,px-scrollX)+2+sy)+'px';flip=ph>=1;if(f===0||f===1){p='walk1';dy=0;}else dy=-Math.abs(Math.sin(tt*Math.PI/c.every))*a.h*0.015;}
      setPose(a,p);a.im.style.transform=(flip?'scaleX(-1) ':'')+'translateX('+(flip?'50%':'-50%')+') translateY('+dy.toFixed(1)+'px) rotate('+rot.toFixed(3)+'rad) scale('+(1/sc*1+0*sc).toFixed(3)+','+sc.toFixed(3)+')';});
    raf=requestAnimationFrame(tick);}
  var rt,lw=0;function rebuild(){clearTimeout(rt);rt=setTimeout(function(){lw=innerWidth;build();},250);}
  function onResize(){if(innerWidth!==lw)rebuild();}
  function start(){layer=document.createElement('div');layer.className='hab-layer';document.body.appendChild(layer);
    build();raf=requestAnimationFrame(tick);
    lw=innerWidth;window.addEventListener('resize',onResize);
    /* places choisies une fois la page chargée, puis figées (seul un changement de largeur les recalcule) */
    var settled=false;function settle(){if(settled)return;settled=true;rebuild();}
    if(document.readyState==='complete')setTimeout(settle,300);else window.addEventListener('load',function(){(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(settle);});}
  function whenReady(){var root=document.documentElement;if(!document.getElementById('intro')||root.classList.contains('nointro')){start();return;}
    var mo=new MutationObserver(function(){if(!document.getElementById('intro')){mo.disconnect();start();}});mo.observe(document.body,{childList:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',whenReady);else whenReady();
})();
