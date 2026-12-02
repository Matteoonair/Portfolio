/* ── univers : animations de fond réalistes (canvas, profondeur de champ, vent, reflets) ── */
const UFX=(()=>{
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv=document.createElement('canvas');cv.className='u-cv';const cx=cv.getContext('2d');
  let W=0,H=0,DPR=1,raf=0,last=0,T=0,parts=[],lights=[],beams=[],mode=null,grain=null,leaks=[];
  const R=(a,b)=>a+Math.random()*(b-a);
  const CAN_BLUR=typeof cx.filter==='string'&&cx.filter!==undefined;
  function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  /* sprites pré-rendus, en 3 niveaux de flou (loin, milieu, près) */
  function blurSet(draw,w,h){const out=[];[0,2.5,6].forEach(b=>{const p=Math.ceil(b*3)+2;const c=mk(w+p*2,h+p*2),g=c.getContext('2d');if(b&&CAN_BLUR)g.filter=`blur(${b}px)`;g.translate(p,p);draw(g);out.push(c);});return out;}
  const RIB=new Path2D('M12 1C8.7 1 6.4 3.6 6.4 7c0 2.3 1.1 4.2 2.8 6.1L3.5 24.5l3.6 1.4L12 17.6l4.9 8.3 3.6-1.4-5.7-11.4c1.7-1.9 2.8-3.8 2.8-6.1C17.6 3.6 15.3 1 12 1zm0 3c1.7 0 2.8 1.3 2.8 3.1 0 1.4-.9 2.8-2.8 4.6C10.1 9.9 9.2 8.5 9.2 7.1 9.2 5.3 10.3 4 12 4z');
  /* ruban rose satiné : boucle en larme, croisement avec ombre portée, pointes coupées en V, reflet doux */
  function ribbon(dark){return blurSet(g=>{
      const W=22,back=new Path2D('M98 156C84 130 68 110 60 93C48 70 26 54 30 35C35 8 85 8 90 35C91 39 90.5 42 89.5 45'),front=new Path2D('M90 35C94 54 74 70 60 93C52 110 36 130 22 156');
      const gr=g.createLinearGradient(10,10,110,160);
      if(dark){gr.addColorStop(0,'#8E2457');gr.addColorStop(.5,'#B8396F');gr.addColorStop(1,'#7A1C4B');}
      else{gr.addColorStop(0,'#C2376F');gr.addColorStop(.25,'#FF6FAE');gr.addColorStop(.45,'#FFB8D8');gr.addColorStop(.62,'#FF7DB7');gr.addColorStop(1,'#B42F6E');}
      g.lineJoin='round';g.lineCap='butt';g.lineWidth=W;g.strokeStyle=gr;g.stroke(back);
      g.save();if(CAN_BLUR)g.filter='blur(3px)';g.globalAlpha=.55;g.strokeStyle='#2a0012';g.translate(2.5,3.5);g.stroke(new Path2D('M62 89C54 106 40 128 24 154'));g.restore();
      g.lineWidth=W;g.strokeStyle=gr;g.stroke(front);
      if(!dark){g.save();if(CAN_BLUR)g.filter='blur(1.2px)';g.globalAlpha=.4;g.lineWidth=W*.14;g.strokeStyle='#FFE9F3';g.translate(-W*.22,-W*.1);g.stroke(back);g.stroke(front);g.restore();}
      g.globalCompositeOperation='destination-out';
      const notch=(ex,ey,dx,dy)=>{const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,px=-uy,py=ux,h=W*.8;g.beginPath();g.moveTo(ex-ux*W*.45,ey-uy*W*.45);g.lineTo(ex+px*h+ux*4,ey+py*h+uy*4);g.lineTo(ex-px*h+ux*4,ey-py*h+uy*4);g.closePath();g.fill();};
      notch(98,156,14,26);notch(22,156,-14,26);g.globalCompositeOperation='source-over';
    },120,165);}
  function flake(){return blurSet(g=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.45,'rgba(240,248,255,.85)');r.addColorStop(1,'rgba(220,238,255,0)');g.fillStyle=r;g.beginPath();g.arc(16,16,16,0,7);g.fill();},32,32);}
  function crystal(){return blurSet(g=>{g.translate(32,32);g.strokeStyle='rgba(235,246,255,.95)';g.lineWidth=2.2;g.lineCap='round';
      for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-28);g.moveTo(0,-12);g.lineTo(-7,-19);g.moveTo(0,-12);g.lineTo(7,-19);g.moveTo(0,-21);g.lineTo(-5,-26);g.moveTo(0,-21);g.lineTo(5,-26);g.stroke();g.restore();}},64,64);}
  function bokeh(col){return blurSet(g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,col.replace('A','.9'));r.addColorStop(.7,col.replace('A','.55'));r.addColorStop(.86,col.replace('A','.7'));r.addColorStop(1,col.replace('A','0'));g.fillStyle=r;g.beginPath();g.arc(32,32,32,0,7);g.fill();},64,64);}
  function glint(col){return blurSet(g=>{g.translate(32,32);const r=g.createRadialGradient(0,0,0,0,0,30);r.addColorStop(0,col+'ff');r.addColorStop(.25,col+'66');r.addColorStop(1,col+'00');g.fillStyle=r;g.beginPath();g.arc(0,0,30,0,7);g.fill();
      g.fillStyle='#fffbe8';g.beginPath();g.moveTo(0,-30);g.quadraticCurveTo(2,-2,30,0);g.quadraticCurveTo(2,2,0,30);g.quadraticCurveTo(-2,2,-30,0);g.quadraticCurveTo(-2,-2,0,-30);g.fill();},64,64);}
  function shamrock(dark){return blurSet(g=>{g.translate(32,30);const c=dark?'#1F7A43':'#3DBE6B';const gr=g.createRadialGradient(-6,-10,2,0,0,26);gr.addColorStop(0,dark?'#2E9A57':'#7FE0A0');gr.addColorStop(1,c);g.fillStyle=gr;
      [[0,-10],[-10,4],[10,4]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,10.5,0,7);g.fill();});g.strokeStyle=c;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(3,16,10,28);g.stroke();},64,64);}
  function confetti(col,dark){return blurSet(g=>{g.fillStyle=dark?col.d:col.l;g.beginPath();g.roundRect?g.roundRect(0,0,26,16,3):g.rect(0,0,26,16);g.fill();g.globalAlpha=.25;g.fillStyle='#fff';g.fillRect(2,2,22,3);},26,16);}
  function ball(){return blurSet(g=>{g.translate(40,40);const r=g.createRadialGradient(-12,-14,4,0,0,38);r.addColorStop(0,'#FFB070');r.addColorStop(.55,'#E86A1E');r.addColorStop(1,'#8A3208');g.fillStyle=r;g.beginPath();g.arc(0,0,36,0,7);g.fill();
      g.strokeStyle='rgba(40,14,2,.85)';g.lineWidth=2.2;g.beginPath();g.moveTo(-36,0);g.lineTo(36,0);g.moveTo(0,-36);g.lineTo(0,36);g.stroke();g.beginPath();g.ellipse(-30,0,14,34,0,-1.2,1.2);g.stroke();g.beginPath();g.ellipse(30,0,14,34,0,Math.PI-1.2,Math.PI+1.2);g.stroke();},80,80);}
  function dust(col){return blurSet(g=>{const r=g.createRadialGradient(6,6,0,6,6,6);r.addColorStop(0,col+'ff');r.addColorStop(1,col+'00');g.fillStyle=r;g.beginPath();g.arc(6,6,6,0,7);g.fill();},12,12);}
  const SP={};function sp(k,f){return SP[k]||(SP[k]=f());}
  function lvl(z){return z<.35?2:(z>.93?1:(z<.6?1:0));}
  /* vent : rafales lentes, différentes selon la hauteur */
  const wind=(y)=>Math.sin(T*.13+y*.0021)*14+Math.sin(T*.047+y*.0007)*22+Math.sin(T*.31)*5;
  function falling(n,kinds,o){for(let i=0;i<n;i++){const z=Math.pow(Math.random(),.8);parts.push(Object.assign({k:kinds[i%kinds.length],x:R(-50,W+50),y:R(-H,H),z,rot:R(0,6.28),vr:R(-.6,.6)*(o.spin??1),fl:R(0,6.28),vf:R(.6,1.8)*(o.flip??1),sw:R(0,6.28),sf:R(.25,.7)},o));}}
  function build(u){parts=[];lights=[];beams=[];leaks=[];const n=Math.round(Math.min(1,W*H/(1440*900))*1)||1;
    const S=(x)=>Math.round(x*(.55+.45*n));
    if(u==='rose'){falling(S(26),['rib'],{dir:1,size:[30,92],spd:[12,34],flip:.45,spin:0,soft:1});for(let i=0;i<S(14);i++)lights.push({k:'bokehP',x:R(0,W),y:R(0,H),z:R(0,1),r:R(40,140),a:R(.05,.16),ph:R(0,6.28),vx:R(-4,4),vy:R(-6,-1)});}
    if(u==='neige'){falling(S(220),['flk'],{dir:1,size:[4,20],spd:[18,70],flip:0,spin:0});falling(S(16),['cry'],{dir:1,size:[16,44],spd:[22,58],flip:.4,spin:.5});for(let i=0;i<S(10);i++)lights.push({k:'bokehB',x:R(0,W),y:R(0,H),z:R(0,1),r:R(50,160),a:R(.04,.12),ph:R(0,6.28),vx:R(-3,3),vy:R(-2,2)});}
    if(u==='fetes'){for(let i=0;i<S(26);i++)lights.push({k:'glint',x:R(0,W),y:R(0,H),z:R(0,1),r:R(14,46),a:R(.5,1),ph:R(0,6.28),tw:R(.4,1.2),vx:0,vy:R(-3,-1)});falling(S(18),['sham'],{dir:1,size:[20,54],spd:[14,34],flip:.8});for(let i=0;i<S(12);i++)lights.push({k:'bokehG',x:R(0,W),y:R(0,H),z:R(0,1),r:R(50,150),a:R(.05,.14),ph:R(0,6.28),vx:R(-3,3),vy:R(-3,0)});}
    if(u==='fringues'){falling(S(80),['c0','c1','c2','c3'],{dir:1,size:[14,36],spd:[20,52],flip:2.4,spin:1.5});}
    if(u==='ville'){for(let i=0;i<S(40);i++)lights.push({k:Math.random()<.7?'bokehB':'bokehW',x:R(0,W),y:R(H*.45,H*1.05),z:R(0,1),r:R(10,70),a:R(.08,.3),ph:R(0,6.28),vx:R(-2,2),vy:R(-1,1)});falling(S(7),['ball'],{dir:-1,size:[40,110],spd:[10,24],flip:0,spin:.35});}
    if(u==='metros'||u==='emploi'||u==='terrain'){const c=u==='terrain'?'255,214,140':'255,230,90';for(let i=0;i<3;i++)beams.push({x:W*(.2+.3*i),a:R(-.25,.25),sp:R(.07,.14),ph:R(0,6.28),c,w:R(.16,.26)});
      for(let i=0;i<S(120);i++)parts.push({k:'mote',x:R(0,W),y:R(0,H),z:R(0,1),vx:R(-6,6),vy:R(-5,5),ph:R(0,6.28)});for(let i=0;i<S(12);i++)lights.push({k:u==='terrain'?'bokehO':'bokehY',x:R(0,W),y:R(0,H*.5),z:R(0,1),r:R(30,110),a:R(.05,.14),ph:R(0,6.28),vx:R(-2,2),vy:0});
      if(u!=='terrain')falling(S(6),['ball'],{dir:-1,size:[34,80],spd:[8,18],flip:0,spin:.3});}
    if(u==='film'){for(let i=0;i<3;i++)leaks.push({x:R(0,W),y:R(0,H),r:R(.35,.6)*Math.max(W,H),c:['255,120,40','255,60,60','255,190,90'][i],ph:R(0,6.28),sp:R(.03,.07)});
      for(let i=0;i<S(30);i++)parts.push({k:'speck',x:R(0,W),y:R(0,H),z:R(0,1),life:R(0,1),vx:0,vy:0});
      grain=mk(220,220);const g=grain.getContext('2d'),id=g.createImageData(220,220);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255|0;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}g.putImageData(id,0,0);}
    parts.sort((a,b)=>a.z-b.z);}
  const CONF=[{l:'#F28C8C',d:'#B85A5A'},{l:'#F5C451',d:'#B88E2A'},{l:'#7CC8FF',d:'#4A8DBF'},{l:'#9FD8A8',d:'#5E9E69'}];
  function sprite(k,back){switch(k){
    case 'rib':return sp(back?'ribB':'rib',()=>ribbon(back));case 'flk':return sp('flk',flake);case 'cry':return sp('cry',crystal);
    case 'sham':return sp(back?'shamB':'sham',()=>shamrock(back));case 'ball':return sp('ball',ball);
    case 'c0':case 'c1':case 'c2':case 'c3':return sp(k+(back?'b':''),()=>confetti(CONF[+k[1]],back));}}
  const BK={bokehP:'rgba(255,140,200,A)',bokehB:'rgba(140,200,255,A)',bokehW:'rgba(255,244,220,A)',bokehG:'rgba(255,214,120,A)',bokehY:'rgba(255,230,110,A)',bokehO:'rgba(255,200,130,A)'};
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;draw(dt);}
  function draw(dt){cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);
    /* reflets de lumière (film) */
    leaks.forEach(l=>{const x=l.x+Math.sin(T*l.sp+l.ph)*W*.25,y=l.y+Math.cos(T*l.sp*.8+l.ph)*H*.2,a=.10+.06*Math.sin(T*l.sp*3+l.ph);const g=cx.createRadialGradient(x,y,0,x,y,l.r);g.addColorStop(0,`rgba(${l.c},${a})`);g.addColorStop(1,`rgba(${l.c},0)`);cx.globalCompositeOperation='screen';cx.fillStyle=g;cx.fillRect(0,0,W,H);});
    /* faisceaux de projecteurs (salle) */
    beams.forEach(b=>{const ang=b.a+Math.sin(T*b.sp+b.ph)*.22;cx.save();cx.translate(b.x,-20);cx.rotate(ang);const L=H*1.4,w=L*b.w;const g=cx.createLinearGradient(0,0,0,L);g.addColorStop(0,`rgba(${b.c},.20)`);g.addColorStop(.6,`rgba(${b.c},.05)`);g.addColorStop(1,`rgba(${b.c},0)`);cx.globalCompositeOperation='lighter';cx.fillStyle=g;cx.beginPath();cx.moveTo(-6,0);cx.lineTo(6,0);cx.lineTo(w/2,L);cx.lineTo(-w/2,L);cx.closePath();cx.fill();cx.restore();});
    /* lumières floues (bokeh) et scintillements */
    lights.forEach(l=>{l.x+=l.vx*dt;l.y+=l.vy*dt;if(l.y<-200)l.y=H+150;if(l.y>H+200)l.y=-150;if(l.x<-200)l.x=W+150;if(l.x>W+200)l.x=-150;
      if(l.k==='glint'){const s=Math.max(0,Math.sin(T*l.tw+l.ph));const im=sp('glint',()=>glint('#ffd770'))[l.z<.4?2:0];const r=l.r*(.4+.6*s);cx.globalCompositeOperation='lighter';cx.globalAlpha=l.a*s*s;cx.drawImage(im,l.x-r,l.y-r,r*2,r*2);return;}
      const im=sp(l.k,()=>bokeh(BK[l.k]))[l.z<.5?2:1];const r=l.r;cx.globalCompositeOperation='lighter';cx.globalAlpha=l.a*(.75+.25*Math.sin(T*.5+l.ph));cx.drawImage(im,l.x-r,l.y-r,r*2,r*2);});
    cx.globalCompositeOperation='source-over';
    /* particules : rubans, neige, confettis, trèfles, ballons, poussière */
    for(const p of parts){
      if(p.k==='mote'){p.x+=(p.vx+Math.sin(T*.3+p.ph)*4)*dt;p.y+=(p.vy+Math.cos(T*.27+p.ph)*4)*dt;if(p.x<0)p.x+=W;if(p.x>W)p.x-=W;if(p.y<0)p.y+=H;if(p.y>H)p.y-=H;
        const im=sp('mote',()=>dust('#FFF2C0'))[p.z<.5?1:0];const r=1.5+p.z*3.5;cx.globalCompositeOperation='lighter';cx.globalAlpha=(.15+.5*p.z)*(.6+.4*Math.sin(T*.8+p.ph));cx.drawImage(im,p.x-r,p.y-r,r*2,r*2);cx.globalCompositeOperation='source-over';continue;}
      if(p.k==='speck'){p.life+=dt*.35;if(p.life>1){p.life=0;p.x=R(0,W);p.y=R(0,H);}const a=Math.sin(p.life*Math.PI);cx.globalAlpha=a*.5;cx.fillStyle=Math.random()<.5?'#fff':'#000';cx.fillRect(p.x,p.y,1+p.z*2,1+p.z*3);continue;}
      const sz=p.size[0]+(p.size[1]-p.size[0])*p.z,spd=p.spd[0]+(p.spd[1]-p.spd[0])*p.z;
      p.y+=p.dir*spd*dt;p.x+=(wind(p.y)*(.3+.7*p.z)+Math.sin(T*p.sf+p.sw)*10*(.4+p.z))*dt;p.rot+=p.vr*dt;p.fl+=p.vf*dt;
      const m=sz*1.6;if(p.dir>0&&p.y>H+m){p.y=-m;p.x=R(-50,W+50);}if(p.dir<0&&p.y<-m){p.y=H+m;p.x=R(-50,W+50);}if(p.x>W+m)p.x=-m;if(p.x<-m)p.x=W+m;
      const c=p.flip?Math.cos(p.fl):1,back=c<0;const set=sprite(p.k,back);if(!set)continue;const im=set[lvl(p.z)];
      const asp=im.height/im.width;cx.save();cx.translate(p.x,p.y);if(p.soft){cx.rotate((p.rot%1-.5)*.5+Math.sin(T*.45+p.sw)*.3);cx.scale(.55+.45*Math.abs(c),1);}else{cx.rotate(p.rot+Math.sin(T*.6+p.sw)*.25);cx.scale(Math.max(.08,Math.abs(c)),1);}
      cx.globalAlpha=(.28+.72*p.z)*(p.z>.93?.75:1);cx.drawImage(im,-sz/2,-sz*asp/2,sz,sz*asp);cx.restore();}
    cx.globalAlpha=1;
    /* grain de pellicule */
    if(grain){cx.globalCompositeOperation='overlay';cx.globalAlpha=.09;const ox=-(Math.random()*220|0),oy=-(Math.random()*220|0);for(let x=ox;x<W;x+=220)for(let y=oy;y<H;y+=220)cx.drawImage(grain,x,y);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;}}
  function resize(){DPR=Math.min(1.5,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR|0;cv.height=H*DPR|0;cv.style.width=W+'px';cv.style.height=H+'px';}
  function start(u,host){stop();mode=u;host.prepend(cv);resize();build(u);T=R(0,40);last=0;if(RM){draw(0);return;}raf=requestAnimationFrame(frame);}
  function stop(){cancelAnimationFrame(raf);raf=0;mode=null;parts=[];lights=[];beams=[];leaks=[];grain=null;if(cv.parentNode)cv.remove();}
  addEventListener('resize',()=>{if(mode){const u=mode,h=cv.parentNode;start(u,h);}});
  document.addEventListener('visibilitychange',()=>{if(!mode||RM)return;if(document.hidden){cancelAnimationFrame(raf);raf=0;}else if(!raf){last=0;raf=requestAnimationFrame(frame);}});
  return {start,stop};
})();
