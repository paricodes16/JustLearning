// Game layer: pull-the-string bow, waves, cooldowns, HUD
const RAD={fire:190,water:250,wind:230,sleep:300,maya:250,indra:330,brahma:280,pashu:700},CD=[3,3,5,8,7,6,14,0],DL=720,PULL=Math.min(innerWidth,innerHeight)*.28;
let G,cd,fury=0,shot={n:0},pull,PX=0,PY=0,PW=0,AIM=0,DIST=400,gt=0,best=0,Ex=0,Ez=0;
try{best=+localStorage.getItem('astra-best')||0}catch(e){}
const chips=[...$('list').children],ready=i=>i==7?fury>=100:cd[i]<=0;
function ov(h,p,b){const o=$('over');o.innerHTML=`<h2>${h}</h2><p>${p}</p><button id="go">${b}</button>`;o.hidden=false;$('go').onclick=()=>{o.hidden=true;audio();if(G.over)newGame()}}
function spawn(){U=U.filter(u=>!u.br);const n=Math.min(100+G.wave*20,230),ox=R(-120,120);for(let i=0;i<n;i++)U.push({x:(i%20-9.5)*38+R(-12,12)+ox,z:1300+(i/20|0)*42+R(-9,9),y:0,vx:0,vy:0,vz:0,r:0,tr:0,hit:0,al:1,d:Math.random(),k:i%31==5?1:i%17==3?2:0})}
function newGame(){G={hp:100,score:0,wave:1,over:0};cd=A.map(()=>0);fury=0;U=[];S=[];spawn();state='idle';cam={x:0,y:120,z:300};pick(0);say('Drag back to pull the string, release to loose.')}
function pick(i){if(state=='fly'||state=='hit')return;k=i;a=A[i];chips.forEach((b,j)=>b.setAttribute('aria-pressed',j==i))}
function shift(dx,dz){U.forEach(u=>{u.x+=dx;u.z+=dz});cam.x+=dx;cam.z+=dz}
function beginHit(){U=U.filter(u=>!u.br);Ex=cam.x;Ez=cam.z+400;shift(-Ex,E-Ez);shot={n:0,s:0};if(a[5]=='pashu')fury=0;navigator.vibrate&&navigator.vibrate([40,30,80])}
function hitFx(u){shot.n++;G.score+=a[5]=='sleep'?20:10;if(a[5]!='pashu')fury=Math.min(100,fury+1.5)}
function veil(){const v=$('veil');v.style.transition='none';v.style.opacity=.9;requestAnimationFrame(()=>requestAnimationFrame(()=>{v.style.transition='opacity .7s';v.style.opacity=0}))}
function endShot(){shift(Ex,Ez-E);U=U.filter(u=>!u.hit);const n=shot.n;if(n>=20)G.score+=n*5;
say(`${n} warriors ${a[5]=='sleep'?'put to sleep':'struck'}${n>=20?' · Maharathi bonus!':''}`);cam={x:0,y:120,z:300};S=[];state='idle';t=0;veil();const j=A.findIndex((_,i)=>ready(i));if(j>=0&&!ready(k))pick(j)}
function march(u,dt){if(G.over)return;u.z-=(24+G.wave*4)*(u.k==1?.7:1)*dt;u.y=Math.abs(Math.sin(gt*7+u.d*30))*(u.k?1:2.5);
if(u.z<DL){G.hp-=u.k==1?8:u.k==2?5:2;u.hit=1e-4;u.br=1;u.al=0;noise(.25,700,150,.4);navigator.vibrate&&navigator.vibrate(30)}}
function tick(dt){gt+=dt;if(G.over)return;
for(let i=0;i<8;i++){if(i<7&&cd[i]>0)cd[i]-=dt;const b=chips[i],l=A[i][0]+(i==7?' '+(fury|0)+'%':cd[i]>0?' '+Math.ceil(cd[i])+'s':'');if(b._l!=l){b._l=l;b.textContent=l}b.disabled=!ready(i)}
if(state=='idle'||state=='draw')for(let i=0;i<2;i++)add(R(-450,450),0,R(500,1300),R(-12,12),R(25,60),-4,4,'#ff9a3c',3);
const h=`<i style="width:${Math.max(0,G.hp)}%"></i>Wave ${G.wave} · ${G.score}`;if($('hud')._h!=h){$('hud')._h=h;$('hud').innerHTML=h}
if(state=='hit'&&t>1&&!shot.s){shot.s=1;say(a[8])}
if(G.hp<=0){G.over=1;state='idle';best=Math.max(best,G.score);try{localStorage.setItem('astra-best',best)}catch(e){}ov('The line is broken',`You reached wave ${G.wave} with ${G.score} points. Best: ${best}.`,'Fight again');return}
if(state!='hit'&&!U.some(u=>!u.hit)){G.wave++;G.score+=50;spawn();say('Wave '+G.wave+' approaches!')}}
c.onpointerdown=e=>{if(G.over||state!='idle'||!$('over').hidden)return;if(!ready(k)){say('Recharging. Choose another astra.');return}audio();c.setPointerCapture(e.pointerId);pull={x:e.clientX,y:e.clientY};state='draw';PX=PY=PW=0;say('Pull back, then release.')};
c.onpointermove=e=>{if(state!='draw'||!pull)return;let dx=e.clientX-pull.x,dy=Math.max(0,e.clientY-pull.y);const m=Math.hypot(dx,dy),s=Math.min(m,PULL)/(m||1);dx*=s;dy*=s;PX=dx*.6;PY=dy*.6;PW=Math.hypot(dx,dy)/PULL;AIM=-dx/PULL*300};
c.onpointerup=c.onpointercancel=e=>{if(state!='draw')return;const p=PW;PX=PY=PW=0;if(e.type=='pointercancel'||p<.2){state='idle';say('Pull further to loose the arrow.');return}
DIST=120+580*p;steer=0;if(k<7)cd[k]=CD[k];fire()};
function bow(){const x=W/2,y=H*.74,w=Math.min(W*.4,330),tx=w*(1-.1*PW),px=x+PX,py=y+PY,cl=a[2],hy=y-H*.2,cy=y-H*.17*(1-.1*PW);
if(state=='draw'){const ez=820+580*PW,rad=RAD[a[5]];g.beginPath();for(let i=0;i<=40;i++){const q=i/40*6.283,p=P(AIM+Math.cos(q)*rad,0,ez+Math.sin(q)*rad);if(p)g[i?'lineTo':'moveTo'](p[0],p[1])}g.fillStyle=cl+'30';g.fill();g.setLineDash([10,8]);g.strokeStyle=cl;g.lineWidth=3;g.stroke();g.setLineDash([])}
g.fillStyle='#1d0e0a';g.fillRect(0,H*.88,W,H*.12);g.fillStyle='#7a4420';g.fillRect(0,H*.88,W,7);g.lineCap='round';
g.beginPath();g.moveTo(x-tx,y);g.bezierCurveTo(x-tx*.6,cy,x+tx*.6,cy,x+tx,y);g.strokeStyle='#120a08';g.lineWidth=15;g.stroke();g.strokeStyle='#f2c14e';g.lineWidth=8;g.stroke();
line(x-tx,y,px,py,'#fff3d6',2);line(x+tx,y,px,py,'#fff3d6',2);line(px,py,x,hy,'#c99a5b',5);g.fillStyle='#fff3d6';g.beginPath();g.moveTo(x,hy-14);g.lineTo(x+7,hy+4);g.lineTo(x-7,hy+4);g.fill();glow(x,hy-6,30+PW*40,cl,.5+PW*.4)}
$('cdx').onclick=()=>showCard();
ov('Kurukshetra','You are Arjuna. Drag back anywhere to pull the string. The farther you pull, the deeper the shot, and the dotted ring shows where it lands. Release, then steer the astra with your finger. Stop the hosts before they break your line. Sleep spares lives and scores extra.','Begin');
newGame();
requestAnimationFrame(frame);
