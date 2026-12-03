(function(){
  var el=document.getElementById('intro');if(!el)return;
  var root=document.documentElement;
  if(root.classList.contains('nointro')){el.remove();return;}
  var done=false,stopFns=[];
  function stopAll(){stopFns.forEach(function(f){try{f();}catch(e){}});stopFns=[];}
  function end(){if(done)return;done=true;stopAll();el.classList.add('out');setTimeout(function(){el.remove();root.classList.add('nointro');},700);}
  var skipBound=false;
  function bindSkip(){if(skipBound)return;skipBound=true;
    el.addEventListener('click',end);
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '){end();document.removeEventListener('keydown',k);}});}
  function classic(){var t=setTimeout(end,1400);stopFns.push(function(){clearTimeout(t);});bindSkip();}

  var force=/[?&]intro=1/.test(location.search),seen=false;
  try{seen=localStorage.getItem('vdn-intro-perso')==='1';}catch(e){}
  if(seen&&!force){classic();return;}

  /* ── Animation du personnage (1re visite) ── */
  var NAMES=['run1','run2','run3','runb','run4','run5','brake','turn','shake','tag1','tag2','taglow','pivot','wink','peek','crouch','takeoff','jump'];
  var IMG={},left=NAMES.length+1,started=false;
  var cv=document.createElement('canvas');cv.className='perso';cv.setAttribute('aria-hidden','true');
  var skip=document.createElement('button');skip.type='button';skip.className='skip';skip.textContent=window.LANG==='en'?'Skip ›':'Passer ›';
  skip.addEventListener('click',function(e){e.stopPropagation();end();});
  var guard=setTimeout(function(){if(!started){started=true;classic();}},3000);
  function ready(){if(--left>0||started||done)return;started=true;clearTimeout(guard);run();}
  function fail(){if(!started){started=true;clearTimeout(guard);classic();}}
  NAMES.forEach(function(n){var i=new Image();i.decoding='async';i.onload=ready;i.onerror=fail;i.src='media/intro/'+n+'.webp';IMG[n]=i;});
  var SOC=new Image();SOC.onload=ready;SOC.onerror=fail;SOC.src='media/intro/social.webp';left++;
  var LOGO=new Image();LOGO.onload=ready;LOGO.onerror=fail;LOGO.src='logo/vdn-logo-court-blanc.svg';

  /* bornes du personnage dans les images d'origine (même échelle pour toutes les poses) */
  var BB={run1:[11,159,965,1420],run2:[167,51,819,1496],run3:[14,184,1006,1339],brake:[0,180,1023,1354],tag1:[111,31,945,1515],tag2:[111,19,908,1515],wink:[181,10,786,1520],crouch:[46,320,970,1399],jump:[185,13,836,1502],run5:[15,196,1008,1275],turn:[195,57,805,1506],run4:[185,139,820,1426],taglow:[18,165,947,1471],runb:[11,191,1004,1381],shake:[168,72,882,1504],pivot:[163,49,775,1497],peek:[131,241,887,1440],takeoff:[110,25,891,1427]};
  var NOZ={tag1:[0.985,0.115],tag2:[0.975,0.03],taglow:[0.987,0.4]}; /* buse de la bombe, en fraction de l'image détourée */
  /* tracés des lettres du logo, dans l'ordre d'écriture : [x, y, rayon] en fraction de la largeur/hauteur du logo */
  var STROKES=__STROKES__;

  function run(){
    try{localStorage.setItem('vdn-intro-perso','1');}catch(e){}
    var st=el.querySelector('.st');if(st)st.style.display='none';
    el.appendChild(cv);el.appendChild(skip);bindSkip();
    var SX=0.06,SW=0.92,SY=1.02,SOCH=SY+SW*0.1614*1.717+0.06;
    var ctx=cv.getContext('2d'),W=0,H=0,DPR=1,S=1,CH=0,G=0,MOB=false;
    var LW=0,LH=0,LX=0,LY=0,HX=0,RX=0,RY=0,X0=0;
    var yel=document.createElement('canvas'),yc=yel.getContext('2d');      /* logo jaune complet */
    var mask=document.createElement('canvas'),mc=mask.getContext('2d');   /* zones déjà peintes */
    var comp=document.createElement('canvas'),cc=comp.getContext('2d');   /* logo révélé */
    var painted=0;
    function size(){DPR=Math.min(2,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;MOB=W<700;
      cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';
      CH=Math.min(H*(MOB?0.42:0.5),W*0.78);S=CH/1500;G=H*(MOB?0.8:0.84);
      LW=Math.min(W*(MOB?0.52:0.36),580);LH=LW*89.8/154.2;LX=Math.max(W/2-LW/2,CH*0.45);LY=G-CH*1.22;
      RX=Math.max(48,CH*0.3);RY=RX*0.26;HX=Math.min(W-RX-14,MOB?W*0.8:W*0.84);
      [yel,mask,comp].forEach(function(c){c.width=Math.ceil(LW*DPR);c.height=Math.ceil(LH*SOCH*DPR);});
      yc.setTransform(DPR,0,0,DPR,0,0);yc.drawImage(LOGO,0,0,LW,LH);yc.globalCompositeOperation='source-in';yc.fillStyle='#F2B33D';yc.fillRect(0,0,LW,LH);yc.globalCompositeOperation='source-over';yc.drawImage(SOC,SX*LW,SY*LH,SW*LW,SW*LW*0.1614);
      mc.setTransform(DPR,0,0,DPR,0,0);painted=0;
      var p=STROKES[0][0],n=NOZ.tag2;X0=MOB?Math.max((BB.tag2[2]-BB.tag2[0])*S*0.42,LX+LW*0.05):LX+p[0]*LW-(BB.tag2[2]-BB.tag2[0])*S*(n[0]-0.5)-CH*0.06;}
    size();var onR=function(){size();};window.addEventListener('resize',onR);stopFns.push(function(){window.removeEventListener('resize',onR);});

    /* « Social Studio » sous VDN, en fractions de la largeur / hauteur de VDN */
    /* chemin du pinceau : points avec instant d'arrivée, lever de bombe entre les traits */
    var PATH=[],tot=0,LIFT=0.11;
    (function(){var len=0,i,j,s;for(i=0;i<STROKES.length;i++){s=STROKES[i];for(j=1;j<s.length;j++)len+=Math.hypot((s[j][0]-s[j-1][0])*1.72,s[j][1]-s[j-1][1]);}
      var DUR=2.3-LIFT*(STROKES.length-1),acc=0;
      for(i=0;i<STROKES.length;i++){s=STROKES[i];if(i)acc+=LIFT;for(j=0;j<s.length;j++){if(j)acc+=Math.hypot((s[j][0]-s[j-1][0])*1.72,s[j][1]-s[j-1][1])/len*DUR;PATH.push({x:s[j][0],y:s[j][1],r:s[j][2],t:acc,first:j===0});}}
      acc+=0.18;var sh=SW*0.1614*1.717,n=40;for(var k=0;k<=n;k++){var f=k/n;PATH.push({x:SX-0.01+f*(SW+0.02),y:SY+sh*(0.55+0.18*Math.sin(f*Math.PI*9)),r:sh*0.42/1.717,t:acc+f*1.0,first:k===0});}acc+=1.0;tot=acc;if(MOB){PATH.forEach(function(q){q.t*=0.6;});tot*=0.6;}})();
    function brushAt(t){if(t<=0)return {x:PATH[0].x,y:PATH[0].y,on:false};if(t>=tot){var l=PATH[PATH.length-1];return {x:l.x,y:l.y,on:false};}
      for(var i=1;i<PATH.length;i++){if(PATH[i].t>=t){var a=PATH[i-1],b=PATH[i];if(b.first){var k=(t-a.t)/(b.t-a.t||1);return {x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,on:false};}
        var k2=(t-a.t)/(b.t-a.t||1);return {x:a.x+(b.x-a.x)*k2,y:a.y+(b.y-a.y)*k2,r:a.r+(b.r-a.r)*k2,on:true};}}return {x:0,y:0,on:false};}
    function paintUntil(t){while(painted<PATH.length&&PATH[painted].t<=t){var a=PATH[painted],prev=painted>0&&!a.first?PATH[painted-1]:null;
        var steps=prev?Math.max(1,Math.ceil(Math.hypot((a.x-prev.x)*LW,(a.y-prev.y)*LH)/3)):1;
        for(var s=1;s<=steps;s++){var k=s/steps,x=prev?prev.x+(a.x-prev.x)*k:a.x,y=prev?prev.y+(a.y-prev.y)*k:a.y,r=prev?prev.r+(a.r-prev.r)*k:a.r;
          var g=mc.createRadialGradient(x*LW,y*LH,0,x*LW,y*LH,r*LW*1.15);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(0.75,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');
          mc.fillStyle=g;mc.beginPath();mc.arc(x*LW,y*LH,r*LW*1.15,0,Math.PI*2);mc.fill();}
        painted++;}}

    function sprite(n,x,y,o){o=o||{};var b=BB[n],w=(b[2]-b[0])*S,h=(b[3]-b[1])*S;
      ctx.save();if(o.a!=null)ctx.globalAlpha=o.a;ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.scale((o.flip?-1:1)*(o.sx||1),o.sy||1);
      ctx.drawImage(IMG[n],-w/2,-h,w,h);ctx.restore();return {w:w,h:h};}
    function cl(t){return t<0?0:t>1?1:t;}
    function eOut(t){t=cl(t);return 1-Math.pow(1-t,3);}
    function eIn(t){t=cl(t);return t*t;}
    function eIO(t){t=cl(t);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
    function rnd(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}

    function backdrop(){var x0=CAM-60,x1=CAM+W+60;ctx.fillStyle='#111317';ctx.fillRect(x0,0,x1-x0,H);
      var bh=Math.max(16,H*0.03),bw=bh*2.6;ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=1;
      for(var r=0,y=G-bh;y>-bh;r++,y-=bh){ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();for(var x=Math.floor(x0/bw)*bw+(r%2?bw/2:0);x<x1;x+=bw){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+bh);ctx.stroke();}}
      var gr=ctx.createRadialGradient(LX+LW/2,LY+LH/2,10,LX+LW/2,LY+LH/2,W*0.6);gr.addColorStop(0,'rgba(242,179,61,.09)');gr.addColorStop(1,'rgba(242,179,61,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#08090B';ctx.fillRect(x0,G,x1-x0,H-G);ctx.fillStyle='rgba(242,179,61,.5)';ctx.fillRect(x0,G,x1-x0,2);
      ctx.strokeStyle='rgba(255,255,255,.06)';ctx.lineWidth=2;var tw=CH*0.45;for(var gx=Math.floor(x0/tw)*tw;gx<x1;gx+=tw){ctx.beginPath();ctx.moveTo(gx,G+4);ctx.lineTo(gx-CH*0.25,H);ctx.stroke();}
      ctx.fillStyle='rgba(255,255,255,.05)';for(var q=Math.floor(x0/90);q*90<x1;q++){if(rnd(q)<0.5)continue;ctx.fillRect(q*90+rnd(q+1)*60,G+8+rnd(q+2)*(H-G-16),3+rnd(q+3)*10,2);}
      var vg=ctx.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(0,0,0,.4)');vg.addColorStop(.45,'rgba(0,0,0,0)');ctx.fillStyle=vg;ctx.fillRect(x0,0,x1-x0,H);}
    function holeY(){return G+RY*1.4;}
    function hole(open){var y=holeY();
      ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(HX,y,RX,RY,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#2A2E35';ctx.lineWidth=3;ctx.stroke();
      var off=eIO(open)*RX*2.2,lift=Math.sin(cl(open)*Math.PI)*RY*0.5;
      ctx.save();ctx.translate(HX+off,y-lift);
      ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(4,lift+4,RX,RY,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#3A3F48';ctx.beginPath();ctx.ellipse(0,0,RX,RY,0,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#22262C';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,RX*0.82,RY*0.82,0,0,Math.PI*2);ctx.stroke();
      ctx.save();ctx.beginPath();ctx.ellipse(0,0,RX*0.8,RY*0.8,0,0,Math.PI*2);ctx.clip();ctx.strokeStyle='rgba(0,0,0,.35)';for(var i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(i*RX*0.14,-RY);ctx.lineTo(i*RX*0.14,RY);ctx.stroke();}ctx.restore();
      ctx.fillStyle='#F2B33D';ctx.font='700 '+Math.round(RY*0.64)+'px Archivo,Arial Narrow,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('VDN',0,1);ctx.restore();}
    var dust=[],mist=[];
    function puff(x,y,n,spd,big){for(var i=0;i<n;i++)dust.push({x:x,y:y,vx:(Math.random()-0.5)*spd,vy:-Math.random()*spd*0.45,r:(big?6:3)+Math.random()*7,life:1});}
    function drawParticles(dt){
      for(var i=dust.length-1;i>=0;i--){var d=dust[i];d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=0.96;d.life-=dt*1.7;d.r+=dt*16;if(d.life<=0){dust.splice(i,1);continue;}
        ctx.fillStyle='rgba(176,180,188,'+(d.life*0.32)+')';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fill();}
      for(i=mist.length-1;i>=0;i--){var m=mist[i];m.k+=dt*m.sp;if(m.k>=1){mist.splice(i,1);continue;}
        var x=m.x+(m.tx-m.x)*m.k,y=m.y+(m.ty-m.y)*m.k;ctx.fillStyle='rgba(242,179,61,'+(0.55*(1-m.k*m.k))+')';ctx.beginPath();ctx.arc(x,y,0.8+m.k*m.s,0,Math.PI*2);ctx.fill();}}
    function drawLogo(t,drip,finish){
      if(t>0)paintUntil(t);cc.setTransform(1,0,0,1,0,0);cc.clearRect(0,0,comp.width,comp.height);cc.drawImage(yel,0,0);
      if(finish<1){cc.globalCompositeOperation='destination-in';cc.globalAlpha=1;cc.drawImage(mask,0,0);cc.globalCompositeOperation='source-over';
        if(finish>0){cc.globalAlpha=finish;cc.drawImage(yel,0,0);cc.globalAlpha=1;}}
      ctx.save();ctx.globalAlpha=0.5;ctx.filter='brightness(0)';ctx.drawImage(comp,LX+5,LY+6,LW,LH*SOCH);ctx.filter='none';ctx.globalAlpha=1;ctx.drawImage(comp,LX,LY,LW,LH*SOCH);
      if(drip>0){ctx.fillStyle='#F2B33D';for(var i=0;i<8;i++){var px=0.06+rnd(i)*0.88,py=0.55+rnd(i+4)*0.35,len=eOut(drip-rnd(i+7)*0.3)*(8+rnd(i+9)*LH*0.32);if(len<=0)continue;
        var dx=LX+px*LW,dy=LY+py*LH;ctx.fillRect(dx-1.4,dy,2.8,len);ctx.beginPath();ctx.arc(dx,dy+len,2.4,0,Math.PI*2);ctx.fill();}}
      ctx.restore();}

    /* chronologie (secondes) */
    var T={run:1.25,brake:1.55,turn:1.8,shake:2.3};T.tag=T.shake+0.05;T.tagEnd=T.tag+tot+0.1;T.pivot=T.tagEnd+0.15;T.wink=T.pivot+0.25;T.winkEnd=T.wink+0.7;T.run2=T.winkEnd+0.7;T.peek=T.run2+0.5;T.crouch=T.peek+0.25;T.take=T.crouch+0.14;T.up=T.take+0.14;T.fall=T.up+0.32;T.iris=T.fall+0.65;
    if(MOB){T={run:0.9,brake:1.12,turn:1.3};T.shake=T.turn;T.tag=T.turn+0.05;T.tagEnd=T.tag+tot+0.1;T.pivot=T.tagEnd+0.1;T.wink=T.pivot;T.winkEnd=T.wink+0.55;T.run2=T.winkEnd+0.5;T.peek=T.run2;T.crouch=T.peek+0.2;T.take=T.crouch;T.up=T.take+0.12;T.fall=T.up+0.3;T.iris=T.fall+0.55;}
    var RUNSEQ=['run1','run2','run3','runb','run4','run5'],BOB={run1:0,run2:-0.03,run3:-0.075,runb:0,run4:-0.03,run5:-0.075};
    var lastArgs=null,CAM=0,prevPose=null,prevArgs=null,poseT=0,curPose=null,cx=-W*0.15,last=performance.now(),t0=last,raf,flags={},prevFrame=-1,tagPose='tag2';
    function once(k,f){if(!flags[k]){flags[k]=1;f();}}
    function runPose(dist,x){var f=Math.floor(dist/(CH*0.13))%6,n=RUNSEQ[f];if(f!==prevFrame){prevFrame=f;if(n==='run1'||n==='runb')puff(x-CH*0.12,G,2,50);}return n;}
    function frame(now){if(done)return;var t=(now-t0)/1000,dt=Math.min(0.05,(now-last)/1000);last=now;
      ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);ctx.translate(-CAM,0);backdrop();
      var open=cl((t-(T.run2-0.15))/0.55);hole(open);
      var bt=t-T.tag,b=brushAt(bt);
      drawLogo(bt,cl((t-T.tagEnd+0.2)/1.3),cl((t-T.tagEnd+0.15)/0.35));
      var pose,x=cx,y=G,o={},shadow=true,clipFall=false;
      if(t<T.run){var p=t/T.run,pp=p<0.8?p/0.8*0.86:0.86+0.14*eOut((p-0.8)/0.2);x=-W*0.15+(X0+W*0.15)*pp;pose=runPose(x+W,x);
        var ph=(x+W)/(CH*0.39)*Math.PI*2;y=G-Math.abs(Math.sin(ph))*CH*0.045;o.rot=0.05;o.sy=1-0.03*Math.cos(ph*2);
        ctx.strokeStyle='rgba(237,234,228,.25)';ctx.lineWidth=2;for(var i=0;i<4;i++){var yy=G-CH*(0.25+i*0.16),l=30+rnd(i+prevFrame)*70;ctx.beginPath();ctx.moveTo(x-CH*0.32-l,yy);ctx.lineTo(x-CH*0.32,yy);ctx.stroke();}}
      else if(t<T.brake){var q=eOut((t-T.run)/(T.brake-T.run));x=X0+CH*0.08*q;pose='brake';o.rot=-0.05*(1-q);once('br',function(){puff(X0+CH*0.15,G,12,150,1);});if(Math.random()<0.5)puff(x+CH*0.18,G,1,80);}
      else if(t<T.turn){x=X0+CH*0.08;pose='turn';var k=cl((t-T.brake)/0.12);o.sx=0.85+0.15*eOut(k);}
      else if(t<T.shake){x=X0+CH*0.08;cx=x;pose='shake';o.rot=Math.sin(t*38)*0.012;y=G-Math.abs(Math.sin(t*19))*CH*0.006;}
      else if(t<T.pivot){ /* tag : il suit le tracé du pinceau */
        var by=LY+b.y*LH,bx=LX+b.x*LW;var lv=b.y<0.34?'tag2':b.y<0.68?'tag1':'taglow';if(lv!==tagPose){if(tagPose==='tag2'&&b.y<0.4)lv='tag2';else if(tagPose==='taglow'&&b.y>0.6)lv='taglow';}tagPose=lv;pose=tagPose;
        var bw=(BB[pose][2]-BB[pose][0])*S,bh=(BB[pose][3]-BB[pose][1])*S,nz=NOZ[pose];
        var want=MOB?Math.max(bw*0.42,LX+LW*0.05):bx-bw*(nz[0]-0.5)-CH*0.06;cx+= (want-cx)*Math.min(1,dt*5);x=cx;
        var moving=Math.abs(want-cx)>CH*0.02;y=G-(moving?Math.abs(Math.sin(t*14))*CH*0.012:0);
        var nx=x-bw/2+bw*nz[0],ny=y-bh+bh*nz[1];
        if(b.on&&bt>0){for(var s=0;s<5;s++)mist.push({x:nx,y:ny,tx:bx+(Math.random()-0.5)*b.r*LW*2.2,ty:by+(Math.random()-0.5)*b.r*LW*2.2,k:0,sp:5+Math.random()*3,s:2+Math.random()*4});
          ctx.save();var gr=ctx.createLinearGradient(nx,ny,bx,by);gr.addColorStop(0,'rgba(242,179,61,.5)');gr.addColorStop(1,'rgba(242,179,61,.05)');ctx.fillStyle=gr;
          var ang=Math.atan2(by-ny,bx-nx),len=Math.hypot(bx-nx,by-ny),spread=b.r*LW*1.1;ctx.translate(nx,ny);ctx.rotate(ang);ctx.beginPath();ctx.moveTo(0,-1.5);ctx.lineTo(len,-spread);ctx.lineTo(len,spread);ctx.lineTo(0,1.5);ctx.fill();ctx.restore();}}
      else if(t<T.wink){x=cx;pose='pivot';var kp=cl((t-T.pivot)/0.1);o.sx=0.9+0.1*eOut(kp);}
      else if(t<T.winkEnd){x=cx;pose='wink';var k3=cl((t-T.wink)/0.2);once('wk',function(){puff(cx,G-CH*0.5,6,60);});o.sy=0.92+0.08*eOut(k3);o.sx=1.06-0.06*eOut(k3);
        if(t>T.wink+0.15){var a=Math.sin(cl((t-T.wink-0.15)/0.5)*Math.PI),sw=(BB.wink[2]-BB.wink[0])*S;ctx.save();ctx.translate(x+sw*0.2,G-CH*0.93);ctx.rotate(t*2.5);ctx.fillStyle='rgba(242,179,61,'+a+')';ctx.beginPath();
          for(var j=0;j<8;j++){var rr=j%2?3:12*a+3;ctx.lineTo(Math.cos(j*Math.PI/4)*rr,Math.sin(j*Math.PI/4)*rr);}ctx.fill();ctx.restore();}}
      else if(t<T.run2){var PX=HX-RX*1.05,p2=eIO((t-T.winkEnd)/(T.run2-T.winkEnd));x=cx+(PX-cx)*p2;pose=runPose(x*1.3,x);var ph2=x*1.3/(CH*0.39)*Math.PI*2;y=G-Math.abs(Math.sin(ph2))*CH*0.04;o.rot=0.05;
        if(p2>0.88){pose='brake';once('br2',function(){puff(PX+CH*0.1,G,8,120);});}}
      else if(t<T.peek){x=HX-RX*1.05;pose='peek';var kk=cl((t-T.run2)/0.15);o.sy=0.95+0.05*eOut(kk);}
      else if(t<T.crouch){var kc=eOut((t-T.peek)/(T.crouch-T.peek));x=HX-RX*1.05+RX*1.05*kc;y=G-Math.sin(kc*Math.PI)*CH*0.06;pose='crouch';o.sy=0.94+0.06*kc;}
      else if(t<T.take){x=HX;pose='crouch';o.sy=0.9+0.1*Math.cos((t-T.crouch)/(T.take-T.crouch)*Math.PI/2);}
      else if(t<T.up){x=HX;pose='takeoff';shadow=true;y=G-eOut((t-T.take)/(T.up-T.take))*CH*0.12;}
      else if(t<T.fall){x=HX;pose='jump';shadow=false;var u=(t-T.up)/(T.fall-T.up),rise=CH*0.12+Math.sin(Math.min(u,0.45)/0.45*Math.PI/2)*CH*0.1;
        y=G+RY*1.4-rise+(u>0.45?eIn((u-0.45)/0.55)*CH*1.3:0);clipFall=u>0.45;o.sx=u>0.45?1-0.1*eIn((u-0.45)/0.55):1;}
      if(pose){if(shadow){ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(x,G+3,CH*0.15,CH*0.022,0,0,Math.PI*2);ctx.fill();}
        if(clipFall){ctx.save();ctx.beginPath();ctx.rect(0,0,W,holeY());ctx.ellipse(HX,holeY(),RX*0.96,RY*0.96,0,0,Math.PI*2);ctx.clip();sprite(pose,x,y,o);ctx.restore();}
        else{if(pose!==curPose){prevPose=curPose;prevArgs=lastArgs;curPose=pose;poseT=t;}var fk=cl((t-poseT)/0.05);
          if(prevPose&&fk<1&&prevArgs&&Math.abs(prevArgs.x-x)<CH*0.05){var po=Object.assign({},prevArgs.o,{a:1-fk});sprite(prevPose,x+(prevArgs.x-x)*0.3,prevArgs.y,po);o.a=fk*0.6+0.4;}
          sprite(pose,x,y,o);lastArgs={x:x,y:y,o:Object.assign({},o,{a:null})};}}
      var tgt=t<T.run?Math.max(-W*0.06,(x-X0)*0.25):t<T.winkEnd?0:t<T.peek?Math.max(0,Math.min((x-cx)*0.1,HX+RX*1.2-W+20)):Math.max(0,Math.min((HX-cx)*0.1,HX+RX*1.2-W+20));
      if(t<0.05)CAM=tgt;CAM+=(tgt-CAM)*Math.min(1,dt*3.5);
      if(t>=T.fall)once('sp',function(){puff(HX,holeY(),12,140,1);});
      drawParticles(dt);
      if(t>=T.fall+0.05){var ir=eIn(cl((t-T.fall-0.05)/(T.iris-T.fall-0.05))),R=RX*0.6+ir*Math.hypot(W,H)*1.05;
        ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.ellipse(HX,holeY(),R,R*(0.26+0.74*ir),0,0,Math.PI*2);ctx.fill();ctx.globalCompositeOperation='source-over';el.style.background='transparent';}
      if(t>=T.iris){done=true;stopAll();el.remove();root.classList.add('nointro');return;}
      raf=requestAnimationFrame(frame);}
    stopFns.push(function(){cancelAnimationFrame(raf);});
    raf=requestAnimationFrame(frame);
  }
})();
