/* Archer's Valley – game logic. By paricodes16 */
(function(){
  var $=function(i){return document.getElementById(i)},cv=$('c'),cx=cv.getContext('2d'),bgc=document.createElement('canvas'),bx=bgc.getContext('2d');
  var VH=540,GY=470,B={x:150,y:395},AX=105,MAXP=240,VK=3.1,VP=.28,GR=480,MINP=30,DEG=Math.PI/180;
  var W,H,S,VW,DPR,th,Lv,P=load(),mode='title',sel=P.lv,paused=false;
  var pull=0,aim=0,drag=null,fl=null,stuck=[],parts=[],texts=[],clouds=[],time=0,shake=0,vib=0,cool=0,shots=0,score=0,streak=0,ending=0;

  function load(){try{var p=JSON.parse(localStorage.getItem('av-p'));if(p&&p.lv)return p}catch(e){}return {lv:1,st:{}}}
  function save(){try{localStorage.setItem('av-p',JSON.stringify(P))}catch(e){}}

  function mk(n){
    var r=Art.rng(n*977+13),c=n<3?1:n<6?2:3,R=Math.max(26,Math.round(58-n*2)),ar=5+c*2,T=[];
    var ws=n<2?0:Math.min(2.4,.4+n*.12)*(.5+.5*r())*(r()<.5?-1:1);
    for(var i=0;i<c;i++){
      var ay=n>=3&&r()<.7?Math.min(80,25+n*5):0,ax=n>=6&&r()<.5?Math.min(50,20+n*3):0;
      T.push({fx:.42+.46*(i+.25+r()*.5)/c,y0:230+r()*(ay?90:150),R:R,ay:ay,ax:ax,sp:.7+r()*.9,ph:r()*6,cx:0,cy:0});
    }
    return {n:n,arrows:ar,wind:ws,t:T,st:[ar*5,Math.round(ar*6.5),ar*8]};
  }
  function rebuildBg(){bx.setTransform(DPR*S,0,0,DPR*S,0,0);th=Art.bg(bx,VW,Lv.n-1)}
  function resize(){
    W=innerWidth;H=innerHeight;DPR=Math.min(2,window.devicePixelRatio||1);S=H/VH;VW=W/S;
    cv.width=bgc.width=Math.round(W*DPR);cv.height=bgc.height=Math.round(H*DPR);cv.style.width=W+'px';cv.style.height=H+'px';
    rebuildBg();clouds=[];var r=Art.rng(3);for(var i=0;i<6;i++)clouds.push({x:r()*VW,y:40+r()*150,s:.6+r(),v:4+r()*8});
  }
  function startLevel(n){
    Lv=mk(n);score=0;shots=Lv.arrows;streak=0;stuck=[];parts=[];texts=[];fl=null;drag=null;pull=0;cool=.5;ending=0;paused=false;mode='play';
    rebuildBg();$('title').classList.add('hide');$('end').classList.add('hide');$('hud').classList.remove('hide');hud();
  }
  function hud(){
    var mx=Lv.arrows*10,w=Lv.wind,k=Math.max(1,Math.round(Math.abs(w)/2.4*5));
    $('hl').textContent='Level '+Lv.n;$('hs').textContent=score+' / '+Lv.st[0];$('mb').style.width=Math.min(100,score/mx*100)+'%';
    for(var i=0;i<3;i++){var u=$('s'+(i+1));u.style.left=(Lv.st[i]/mx*100)+'%';u.className=score>=Lv.st[i]?'on':''}
    $('ha').textContent=shots>0?'🏹'.repeat(shots):'No arrows';$('hw').textContent=w?'Wind '+(w>0?'→ ':'← ')+k:'Calm';
  }
  function stars(n){var s=P.st[n]||0;return '★★★'.slice(0,s)+'☆☆☆'.slice(0,3-s)}
  function title(){
    mode='title';Lv=mk(sel);rebuildBg();$('hud').classList.add('hide');$('end').classList.add('hide');$('title').classList.remove('hide');
    $('tl').textContent='Level '+sel;$('ts').textContent=stars(sel);$('lp').disabled=sel<=1;$('ln').disabled=sel>=P.lv;
  }
  function ov(t,m,st,l1,f1,l2,f2){
    $('et').textContent=t;$('em').textContent=m;$('es').textContent=st||'';$('e1').textContent=l1;$('e2').textContent=l2;
    $('e1').onclick=f1;$('e2').onclick=f2;$('end').classList.remove('hide');
  }
  function finish(){
    var n=Lv.n,s=score>=Lv.st[2]?3:score>=Lv.st[1]?2:score>=Lv.st[0]?1:0;
    if(s>(P.st[n]||0))P.st[n]=s;if(s>0&&P.lv<=n)P.lv=n+1;save();mode='end';
    if(s>0){SFX.win();ov('Level cleared!','Score '+score+' of '+(Lv.arrows*10),'★★★'.slice(0,s)+'☆☆☆'.slice(0,3-s),'Retry',function(){startLevel(n)},'Next level ▶',function(){sel=n+1;startLevel(n+1)})}
    else{SFX.lose();ov('Out of arrows','You scored '+score+'. You need '+Lv.st[0]+' for one star.','☆☆☆','Menu',function(){sel=Math.min(sel,P.lv);title()},'Try again',function(){startLevel(n)})}
  }
  function setPause(p){
    if(mode!=='play'||paused===p)return;paused=p;drag=null;pull=0;
    if(p)ov('Paused','','','Menu',function(){paused=false;title()},'Resume',function(){paused=false;$('end').classList.add('hide')});
    else $('end').classList.add('hide');
  }

  /* ---------- effects ---------- */
  function burst(x,y,col,n){for(var i=0;i<n;i++){var a=Math.random()*7,v=60+Math.random()*180;parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:.7,m:.7,c:col,r:2+Math.random()*3})}}
  function txt(x,y,t,c,s){texts.push({x:x,y:y,t:t,c:c,s:s,l:1.1})}
  function after(){cool=.7;hud();if(shots<=0)ending=1.1}
  function hit(t,d){
    var q=d/t.R,p=q<.2?10:q<.4?8:q<.6?6:q<.8?4:2;streak++;var b=Math.min(3,streak-1);score+=p+b;
    stuck.push({t:t,ox:fl.x-t.cx,oy:fl.y-t.cy,a:fl.a});if(stuck.length>40)stuck.shift();
    burst(fl.x,fl.y,q<.2?'#ffd23f':'#d9b36a',q<.2?26:12);
    txt(fl.x,fl.y-24,(q<.2?'BULLSEYE! ':'')+'+'+(p+b),q<.2?'#ffd23f':'#fff',q<.2?32:24);
    if(q<.2){SFX.ding();shake=8}else SFX.thunk();
    if(navigator.vibrate)navigator.vibrate(q<.2?30:15);
    fl=null;after();
  }
  function miss(ground){
    streak=0;if(ground){stuck.push({gx:fl.x,gy:GY-2,a:fl.a});if(stuck.length>40)stuck.shift();burst(fl.x,GY,'#9a7b4f',8)}
    txt(Math.min(VW-60,Math.max(60,fl.x)),Math.min(GY-30,fl.y),'Miss','#c8d0e6',22);SFX.miss();fl=null;after();
  }

  /* ---------- update ---------- */
  function upd(dt){
    Lv.t.forEach(function(t){t.cx=t.fx*VW+t.ax*Math.sin(time*t.sp*.8+t.ph);t.cy=t.y0+t.ay*Math.sin(time*t.sp+t.ph)});
    clouds.forEach(function(c){c.x+=c.v*dt;if(c.x>VW+120)c.x=-140});
    parts.forEach(function(p){p.vy+=500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});parts=parts.filter(function(p){return p.l>0});
    texts.forEach(function(t){t.y-=30*dt;t.l-=dt});texts=texts.filter(function(t){return t.l>0});
    shake=Math.max(0,shake-30*dt);vib=Math.max(0,vib-dt*2.2);if(cool>0)cool-=dt;
    if(ending>0){ending-=dt;if(ending<=0)finish()}
    if(fl){
      var n=Math.ceil(dt*120),h=dt/n;
      for(var i=0;i<n&&fl;i++){
        var x0=fl.x;fl.vx+=Lv.wind*60*h;fl.vy+=GR*h;fl.x+=fl.vx*h;fl.y+=fl.vy*h;fl.a=Math.atan2(fl.vy,fl.vx);
        if(++fl.k%4===0){fl.tr.push([fl.x,fl.y]);if(fl.tr.length>14)fl.tr.shift()}
        for(var j=0;j<Lv.t.length;j++){var t=Lv.t[j],dy=fl.y-t.cy;if(x0<t.cx&&fl.x>=t.cx&&Math.abs(dy)<=t.R){hit(t,Math.abs(dy));break}}
        if(fl){if(fl.y>=GY-1)miss(true);else if(fl.x>VW+80||fl.x<-80||fl.y>VH+80)miss(false)}
      }
    }
  }

  /* ---------- draw ---------- */
  function draw(){
    cx.setTransform(1,0,0,1,0,0);cx.drawImage(bgc,0,0);cx.setTransform(DPR*S,0,0,DPR*S,0,0);
    if(shake>.2)cx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
    var ca=th?th.cl:.8;clouds.forEach(function(c){Art.cloud(cx,c.x,c.y,c.s,ca)});
    Lv.t.forEach(function(t){Art.target(cx,t.cx,t.cy,t.R)});
    stuck.forEach(function(s){if(s.t)Art.arrow(cx,s.t.cx+s.ox,s.t.cy+s.oy,s.a);else Art.arrow(cx,s.gx,s.gy,s.a)});
    Art.flag(cx,VW-34,Lv.wind,time);
    var nocked=mode==='play'&&!fl&&shots>0&&cool<=.25,p=drag?pull*VP:0,a=drag?aim:(mode==='title'?-12*DEG:aim);
    var v=vib>0?Math.sin(time*70)*vib*7:0;
    Art.archer(cx,AX,B.x,B.y,a,p);Art.bow(cx,B.x,B.y,a,p,v,nocked||mode==='title');
    if(fl){
      cx.lineCap='round';fl.tr.forEach(function(q,i){cx.globalAlpha=i/fl.tr.length*.5;cx.fillStyle='#fff';cx.beginPath();cx.arc(q[0],q[1],2.5,0,7);cx.fill()});cx.globalAlpha=1;
      Art.arrow(cx,fl.x,fl.y,fl.a);
    }
    if(drag&&pull>MINP){
      var vx=pull*VK*Math.cos(aim),vy=pull*VK*Math.sin(aim),px=B.x+Math.cos(aim)*(56-pull*VP),py=B.y+Math.sin(aim)*(56-pull*VP),nd=Math.max(0,13-Lv.n);
      for(var i=0;i<nd;i++){for(var k=0;k<5;k++){vy+=GR*.012;px+=vx*.012;py+=vy*.012}
        cx.globalAlpha=1-i/nd*.8;cx.fillStyle='#fff';cx.beginPath();cx.arc(px,py,3.4,0,7);cx.fill()}
      cx.globalAlpha=1;
      var f=pull/MAXP;cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(B.x-62,GY+16,124,12);cx.fillStyle=f<.5?'#4ade80':f<.8?'#ffd23f':'#ff6b4a';cx.fillRect(B.x-60,GY+18,120*f,8);
    }
    if(mode==='play'&&Lv.n===1&&!drag&&shots===Lv.arrows&&!fl){
      var o=Math.sin(time*4)*14;cx.fillStyle='#fff';cx.font='bold 22px Trebuchet MS,sans-serif';cx.textAlign='left';cx.fillText('Drag back to pull the string',B.x+70,B.y-70);
      cx.strokeStyle='#fff';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(B.x+60,B.y-45);cx.lineTo(B.x+10+o,B.y-45);cx.moveTo(B.x+22+o,B.y-55);cx.lineTo(B.x+10+o,B.y-45);cx.lineTo(B.x+22+o,B.y-35);cx.stroke();
    }
    parts.forEach(function(q){cx.globalAlpha=Math.max(0,q.l/q.m);cx.fillStyle=q.c;cx.fillRect(q.x,q.y,q.r,q.r)});cx.globalAlpha=1;
    cx.textAlign='center';texts.forEach(function(t){cx.globalAlpha=Math.min(1,t.l*2);cx.font='bold '+t.s+'px Trebuchet MS,sans-serif';cx.lineWidth=5;cx.strokeStyle='rgba(0,0,0,.5)';cx.strokeText(t.t,t.x,t.y);cx.fillStyle=t.c;cx.fillText(t.t,t.x,t.y)});cx.globalAlpha=1;
  }

  /* ---------- input: pull the string ---------- */
  function pt(e){return {x:e.clientX/S,y:e.clientY/S}}
  function canDraw(){return mode==='play'&&!paused&&!fl&&shots>0&&cool<=0}
  function setPull(e){
    var q=pt(e),vx=drag.x-q.x,vy=drag.y-q.y,len=Math.sqrt(vx*vx+vy*vy),a0=Math.atan2(vy,vx);
    aim=Math.max(-80*DEG,Math.min(25*DEG,a0));pull=Math.min(MAXP,len*Math.max(0,Math.cos(a0-aim)));
  }
  cv.addEventListener('pointerdown',function(e){
    e.preventDefault();SFX.init();if(drag||!canDraw())return;
    try{cv.setPointerCapture(e.pointerId)}catch(x){}
    drag=pt(e);drag.id=e.pointerId;pull=0;aim=0;SFX.creak();
  });
  cv.addEventListener('pointermove',function(e){if(drag&&e.pointerId===drag.id){e.preventDefault();setPull(e)}});
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    var ok=e.type==='pointerup'&&pull>=MINP&&canDraw();
    if(ok){
      var v=pull*VK;fl={x:B.x+Math.cos(aim)*(56-pull*VP),y:B.y+Math.sin(aim)*(56-pull*VP),vx:v*Math.cos(aim),vy:v*Math.sin(aim),a:aim,tr:[],k:0};
      shots--;vib=1;SFX.twang(pull/MAXP);hud();
    }
    drag=null;pull=0;
  }
  cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
  document.addEventListener('contextmenu',function(e){e.preventDefault()});
  document.addEventListener('gesturestart',function(e){e.preventDefault()});

  /* ---------- buttons ---------- */
  $('pl').onclick=function(){SFX.init();startLevel(sel)};
  $('lp').onclick=function(){if(sel>1){sel--;title()}};
  $('ln').onclick=function(){if(sel<P.lv){sel++;title()}};
  $('bp').onclick=function(){setPause(!paused)};
  $('bm').onclick=function(){$('bm').textContent=SFX.toggle()?'🔊':'🔇'};
  $('bf').onclick=function(){var d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch(x){}};
  document.addEventListener('visibilitychange',function(){if(document.hidden)setPause(true)});
  window.addEventListener('resize',resize);window.addEventListener('orientationchange',function(){setTimeout(resize,200)});

  /* ---------- go ---------- */
  Lv=mk(sel);resize();title();
  var last=0;
  function loop(t){requestAnimationFrame(loop);var dt=Math.min(.033,(t-last)/1000||0);last=t;if(!paused){time+=dt;upd(dt)}draw()}
  requestAnimationFrame(loop);
})();
