onerror=m=>{document.getElementById('say').textContent='Something broke: '+m};
// name, deity, colour, sky top, sky low, effect, call, what it did, effect text, story, source
const A=[
['Agneyastra','Agni, fire','#ff8a2a','#2a0b14','#e8601c','fire','Arjuna calls on Agni. The arrowhead bursts into flame.','It set ablaze the chariot of the Gandharva Chitraratha, who had challenged Arjuna by the Ganga at night.','Chitraratha fell senseless. Spared on Yudhishthira’s word, he became a friend of the Pandavas.','Adi Parva','Taught by Drona.'],
['Varunastra','Varuna, water','#3cc3ff','#08213f','#4b95b8','water','Arjuna calls on the lord of the waters.','At the Hastinapura tournament, Arjuna made fire with one weapon and then poured out water with this one.','A surge of water that answers fire. The crowd saw that he commanded opposing elements.','Adi Parva','Taught by Drona.'],
['Vayavyastra','Vayu, wind','#dff6ff','#27384a','#c2b79a','wind','The air goes still, then Vayu answers.','Buried under the arrows of the Samshaptakas, Arjuna released a storm.','Arrows and warriors were swept away like dry leaves, clearing the sky around Krishna.','Drona Parva','Taught by Drona.'],
['Sammohana','the weapon of stupor','#d18cff','#160a33','#7a4a8f','sleep','Arjuna raises his conch, then looses the weapon that steals the senses.','Alone against the Kuru army during the cattle raid on Virata, he put its great warriors to sleep. Bhishma knew the counter and stayed awake.','No one was slain by it. Prince Uttara gathered the sleepers’ bright upper garments for Princess Uttaraa.','Virata Parva','Part of his divine arsenal.'],
['Tvashtra','Tvashta, the divine maker','#5fffd0','#062a2a','#56806a','maya','A weapon of illusion leaves the string.','It raised thousands of separate forms before the Samshaptakas.','Bewildered, they struck one another, each taking the man beside him for Arjuna or Krishna.','Drona Parva','Part of his divine arsenal.'],
['Aindrastra','Indra, king of the gods','#ffe36b','#141a3d','#8b7ab0','indra','Arjuna calls on his father, Indra.','One arrow became thousands, falling on the Samshaptaka ranks.','A storm of shafts that broke bows, standards and whole formations.','Drona Parva','From Indra’s line of celestial weapons.'],
['Brahmastra','Brahma, the creator','#fff6c2','#120d24','#b8663a','brahma','Ashwatthama has released his weapon. Arjuna answers to stop it.','After the war, he invoked it to neutralise Ashwatthama’s Brahmastra. When the sages Vyasa and Narada intervened, he called it back.','Arjuna could withdraw it. Ashwatthama could not, and turned his toward the unborn heirs. Krishna later revived Parikshit.','Sauptika Parva','Taught by Drona.'],
['Pashupatastra','Shiva','#ff3b5c','#05020a','#4a1030','pashu','Above the sky city of Hiranyapura, Arjuna invokes Rudra’s own weapon.','He used it against the Paulomas and Kalakeyas, Danavas his other weapons could not finish. It was never used at Kurukshetra.','The demon host and their city were destroyed.','Vana Parva','Given by Shiva after Arjuna fought him, disguised as a hunter.']];
const $=id=>document.getElementById(id),c=$('c'),g=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a),E=1450,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,F,hz,k=0,a,state,t=0,last=0,charge=0,steer=0,U=[],S=[],cam={},ac,mute=false;
const dust=Array.from({length:260},()=>({x:R(-700,700),z:R(0,1500)}));
function size(){const d=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);F=Math.max(Math.min(W,H)*1.1,430);hz=H*.4}
onresize=size;size();
function reset(){a=A[k];state='idle';t=0;charge=0;S=[];cam={x:0,y:120,z:300};
U=Array.from({length:260},(_,i)=>({x:(i%20-9.5)*38+R(-12,12),z:1200+(i/20|0)*42+R(-9,9),y:0,vx:0,vy:0,vz:0,r:0,tr:0,hit:0,al:1,d:Math.random(),k:i%31==5?1:i%17==3?2:0}));
$('dock').hidden=false;$('card').hidden=true;say('Choose an astra, then hold the button to draw the bow.');
[...$('list').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==k))}
function say(s){$('say').textContent=s}
function P(x,y,z){const d=z-cam.z;if(d<12)return;const s=F/d;return[W/2+(x-cam.x)*s,hz+(cam.y-y)*s,s]}
function line(x,y,X,Y,col,w){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,Math.max(r,0),0,7);g.fill()}
function glow(x,y,r,col,al=1){if(r<1)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'transparent');g.globalAlpha=al;dot(x,y,r,q);g.globalAlpha=1}
function add(x,y,z,vx,vy,vz,life,col,sz,streak){if(S.length<900)S.push({x,y,z,vx,vy,vz,life,col,sz,streak})}
function ring(rad,col,w,h=0){g.beginPath();let on=false;for(let i=0;i<=56;i++){const q=i/56*6.283,p=P(Math.cos(q)*rad,h,E+Math.sin(q)*rad);if(p)g[on?'lineTo':'moveTo'](p[0],p[1]);on=!!p}g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function noise(dur,f0,f1,vol){if(!ac||mute)return;const n=ac.sampleRate*dur,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain(),now=ac.currentTime;s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(f0,now);f.frequency.exponentialRampToValueAtTime(f1,now+dur);v.gain.setValueAtTime(vol,now);v.gain.exponentialRampToValueAtTime(.001,now+dur);s.connect(f);f.connect(v);v.connect(ac.destination);s.start()}
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
function fire(){state='fly';t=0;$('dock').hidden=true;say(a[6]);noise(4.2,300,2400,.35)}
function strike(u){u.hit=t||.01;const f=a[5],side=Math.random()<.5?-1:1;u.tr=side*1.55;
if(f=='fire')u.col='#ff7a1a';
if(f=='water'){u.col='#0e3552';u.vx=Math.sign(u.x)*R(40,130);u.vz=(u.z-E)*.5;u.vy=R(40,100)}
if(f=='wind'){u.vy=R(90,230);u.spin=R(-7,7)}
if(f=='maya')u.col='#5fffd0';
if(f=='brahma')u.tr=side*.4}
function unit(u){const p=P(u.x,u.y,u.z);if(!p||u.al<=0||p[0]<-60||p[0]>W+60)return;const s=p[2],col=u.col||(a[5]=='pashu'?'#2b0713':'#1c0f17');
g.save();g.translate(p[0],p[1]);g.scale(s,s);g.rotate(u.r);g.globalAlpha=u.al;g.fillStyle=col;
if(u.k==1){g.beginPath();g.ellipse(0,-24,22,16,0,0,7);g.ellipse(21,-31,10,11,0,0,7);g.fill();g.fillRect(-16,-14,7,14);g.fillRect(8,-14,7,14);line(27,-30,32,-8,col,5);line(22,-26,34,-20,'#f6e8c6',2);g.fillStyle='#a52a16';g.fillRect(-12,-48,20,10)}
else if(u.k==2){g.fillRect(-18,-22,36,13);dot(-12,-8,8,col);dot(12,-8,8,col);g.fillRect(-4,-36,8,15);dot(0,-40,4,col);line(-14,-20,-14,-68,col,2);g.fillStyle=a[5]=='maya'&&u.hit?col:'#c4361f';g.beginPath();g.moveTo(-14,-68);g.lineTo(12,-61+Math.sin(t*5+u.d*9)*3);g.lineTo(-14,-54);g.fill()}
else{g.fillRect(-4,-16,8,11);line(-2,-6,-4,0,col,2.5);line(2,-6,4,0,col,2.5);dot(0,-20,3.8,col);line(7,0,7,-33,col,1.3);dot(-5,-11,4.5,u.hit&&a[5]=='maya'?col:'#8a5a24')}
if(a[5]=='pashu'){dot(-2,-21,1,'#ff2a2a');dot(2,-21,1,'#ff2a2a')}
g.restore();
if(a[5]=='sleep'&&u.hit&&u.d<.12){g.fillStyle='#e9ccff';g.font=`${10+u.d*80}px serif`;g.fillText('z',p[0],p[1]-25*s-((t*20+u.d*300)%30))}}
function arrow(x,y,len,w,col){line(x,y+len,x,y,'#6b4020',w);line(x-w*.2,y+len,x-w*.2,y,'#c99a5b',w*.3);glow(x,y-w,w*7,col,.9);g.fillStyle='#fff3d6';g.beginPath();g.moveTo(x,y-w*4);g.lineTo(x+w*1.5,y+w);g.lineTo(x,y);g.lineTo(x-w*1.5,y+w);g.fill()}
function frame(now){const dt=Math.min((now-last)/1000||0,.04);last=now;t+=dt;const f=a[5],col=a[2];
if(state=='draw'){charge=Math.min(1,charge+dt*1.2);if(charge==1)say('The string is taut. Release!')}
if(state=='fly'){const q=Math.min(t/4.2,1),e=q*q*(3-2*q);cam.z=300+750*e;cam.y=120+Math.sin(q*3.14)*150+q*100;cam.x+=(steer*170-cam.x)*dt*3;
if(t>2)say('You are the astra. Move your finger or mouse to steer.');
add(cam.x+R(-8,8),cam.y-35,cam.z+90,R(-20,20),R(-20,20),-60,.6,col,2);
if(q==1){state='hit';t=0;say(a[0]+' strikes.');noise(2.5,400,40,1.6)}}
else if(state=='hit'){cam.x*=.96;cam.y+=(230-cam.y)*dt*2;if(t>4.5&&$('card').hidden)showCard()}
const sh=!calm&&state=='hit'&&t<.8?(0.8-t)*14:0;g.save();g.translate(R(-sh,sh),R(-sh,sh));
let q=g.createLinearGradient(0,0,0,hz);q.addColorStop(0,a[3]);q.addColorStop(1,a[4]);g.fillStyle=q;g.fillRect(-20,-20,W+40,hz+20);
glow(W*.78-cam.x*.05,hz*.7,H*.18,'#ffd98a',.8);dot(W*.78-cam.x*.05,hz*.7,H*.03,'#ffe9b0');
g.fillStyle='#3a2030';g.beginPath();g.moveTo(-20,hz);for(let x=-20;x<=W+40;x+=20)g.lineTo(x,hz-18-Math.sin(x*.013+cam.x*.002)*14-Math.sin(x*.041)*6);g.lineTo(W+20,hz);g.fill();
q=g.createLinearGradient(0,hz,0,H);q.addColorStop(0,f=='pashu'?'#3b1530':'#a86c34');q.addColorStop(1,'#210f0d');g.fillStyle=q;g.fillRect(-20,hz,W+40,H-hz+20);
for(const d of dust){if(d.z<cam.z+12)d.z+=1500;const p=P(d.x,0,d.z);if(p){g.fillStyle='#f0c27855';g.fillRect(p[0],p[1],p[2]*5,p[2]*2)}}
U.sort((x,y)=>y.z-x.z);
for(const u of U){if(state=='hit'){if(!u.hit&&Math.hypot(u.x,u.z-E)<t*(f=='sleep'?150:260))strike(u);
if(u.hit){const age=t-u.hit;
if(f=='wind'){const x=u.x,z=u.z-E,r=dt*1.4;u.x=x*Math.cos(r)-z*Math.sin(r);u.z=E+x*Math.sin(r)+z*Math.cos(r);u.y+=u.vy*dt;u.vy-=45*dt;u.r+=u.spin*dt;if(u.y<0){u.y=u.vy=u.spin=0;u.r=u.tr}}
else{u.x+=u.vx*dt;u.z+=u.vz*dt;u.y+=u.vy*dt;u.vy-=150*dt;if(u.y<0)u.y=u.vy=u.vx=u.vz=0;
if(f!='maya'||age>1.8)u.r+=(u.tr-u.r)*Math.min(1,dt*(f=='sleep'?1.3:5));else u.x+=Math.sin(t*9+u.d*20)*dt*60}
if(f=='fire'){if(age<3&&Math.random()<.08)add(u.x,u.y+12,u.z,R(-8,8),R(25,70),0,.8,Math.random()<.5?'#ffcc33':'#ff5a1a',5);if(age>2)u.col='#2c1d1c'}
if(f=='pashu'){u.al=Math.max(0,1-age*.7);u.y+=dt*25;if(age<1&&Math.random()<.1)add(u.x,u.y+10,u.z,R(-20,20),R(30,90),0,1.4,col,3)}
if(f=='brahma'&&t>4)u.r*=.96}}
unit(u)}
if(state=='hit'){
if(f=='fire'||f=='water'){for(let i=0;i<3;i++){const r=t*260-i*45;if(r>0&&r<600)ring(r,col,8-i*2)}
if(t<2.5)for(let i=0;i<6;i++){const n=R(0,7),r=t*240;add(Math.cos(n)*r,3,E+Math.sin(n)*r,0,R(30,120),0,.7,col,f=='water'?4:7)}}
if(f=='wind'){for(let h=0;h<240;h+=30)ring(30+h*.9+Math.sin(t*8+h)*12,'#ffffff44',2,h);for(let i=0;i<5;i++){const n=R(0,7),r=R(40,280);add(Math.cos(n)*r,R(0,200),E+Math.sin(n)*r,-Math.sin(n)*260,30,Math.cos(n)*260,.6,'#e9dcc0',2,1)}}
if(f=='sleep'){g.fillStyle=`rgba(110,50,160,${Math.min(.3,t*.1)})`;g.fillRect(-20,-20,W+40,H+40);add(R(-300,300),R(0,60),R(1250,1650),R(-10,10),8,0,2,col,4)}
if(f=='maya')for(let i=0;i<2;i++)add(R(-300,300),R(0,70),R(1250,1700),0,20,0,.6,col,2);
if(f=='indra'){if(t<4)for(let i=0;i<9;i++)add(R(-380,380),R(250,420),R(1200,1800),30,-520,0,.7,col,2,1);
if(!calm&&t%1.3<.12){let x=W*(.2+(t/1.3|0)*.23%1),y=0;while(y<hz){const X=x+R(-25,25);line(x,y,X,y+=30,'#fffbe0',2);x=X}}}
if(f=='brahma'){const p=P(0,90,E);if(p){const m=Math.min(t/1.2,1);
if(t<1.2){for(const z of[1150+300*m,1750-300*m]){const o=P(0,90,z);if(o)glow(o[0],o[1],60,z<E?col:'#ff5030')}}
else{const r=t<4?Math.min((t-1.2)*500,260):Math.max(0,260-(t-4)*220);glow(p[0],p[1],r*p[2]*1.3,col,.9);ring(r,'#fff',3);if(t>4)say('Arjuna calls the weapon back.')}}}
if(f=='pashu'){g.fillStyle=`rgba(5,0,10,${Math.max(0,.55-Math.abs(t-1.5)*.2)})`;g.fillRect(-20,-20,W+40,H+40);
const x=W/2,y=hz*.75,s=Math.min(W,H)*.14;glow(x,y,s*2.6,col,Math.max(0,1-t/6));if(t<4){line(x,y-s,x,y+s*1.4,'#ffd6de',5);g.beginPath();g.arc(x,y-s*.8,s*.55,0,Math.PI);g.stroke();line(x,y-s*1.4,x,y-s,'#ffd6de',5)}}}
g.globalCompositeOperation='lighter';
S=S.filter(o=>(o.life-=dt)>0);for(const o of S){o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;const p=P(o.x,o.y,o.z);if(!p)continue;g.globalAlpha=Math.min(1,o.life*2);const r=Math.min(o.sz*p[2],14);
if(o.streak){const e=P(o.x-o.vx*.08,o.y-o.vy*.08,o.z-o.vz*.08);if(e)line(p[0],p[1],e[0],e[1],o.col,Math.max(1,r))}else dot(p[0],p[1],r,o.col)}
g.globalAlpha=1;g.globalCompositeOperation='source-over';g.restore();
const x=W/2;
if(state=='idle'||state=='draw'){const y=H*.69,w=Math.min(W*.44,330),pull=y+charge*H*.07;g.beginPath();g.moveTo(x-w,y);g.bezierCurveTo(x-w*.6,y-H*.17,x+w*.6,y-H*.17,x+w,y);g.strokeStyle='#f2c14e';g.lineWidth=9;g.stroke();
line(x-w,y,x,pull,'#fff3d6',2);line(x+w,y,x,pull,'#fff3d6',2);arrow(x,pull-H*.2,H*.2,5,charge?col:'#ffffff')}
if(state=='fly'){if(!calm)for(let i=0;i<22;i++){const n=R(0,7),r=R(.3,.7)*Math.max(W,H);line(x+Math.cos(n)*r,hz+Math.sin(n)*r,x+Math.cos(n)*r*1.18,hz+Math.sin(n)*r*1.18,'#ffffff55',1)}
const j=Math.sin(t*31)*2;arrow(x+j,H*.68,H*.4,10,col);if(f=='indra')for(let i=1;i<6;i++){const d=(i%2?1:-1)*Math.ceil(i/2);arrow(x+d*W*.14,H*.7+Math.abs(d)*30+j,H*.4,4,col)}}
requestAnimationFrame(frame)}
function showCard(){$('card').innerHTML=`<h2>${a[0]}</h2><p>Weapon of ${a[1]}</p><h3>What it did</h3><p>${a[7]}</p><h3>Its effect</h3><p>${a[8]}</p><h3>How he had it</h3><p>${a[10]} Story from the ${a[9]}.</p><button id="again">Shoot again</button><button id="next">Next astra</button>`;
$('card').hidden=false;$('again').onclick=reset;$('next').onclick=()=>{k=(k+1)%A.length;reset()}}
A.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x[0];b.style.setProperty('--c',x[2]);b.onclick=()=>{k=i;reset()};$('list').append(b)});
const d=$('draw');
d.onpointerdown=e=>{audio();d.setPointerCapture(e.pointerId);state='draw';charge=0;say('Drawing Gandiva…')};
d.onpointerup=()=>{if(state!='draw')return;if(charge>.4)fire();else{state='idle';charge=0;say('Hold a little longer to draw the string fully.')}};
d.onpointercancel=()=>{state='idle';charge=0};
d.onclick=e=>{if(!e.detail){audio();fire()}};
d.oncontextmenu=e=>e.preventDefault();
// iOS 12 and older have no pointer events: tap to shoot, touch to steer
if(!window.PointerEvent){d.textContent='Tap to shoot Gandiva';d.onclick=()=>{audio();fire()};ontouchmove=e=>steer=(e.touches[0].clientX/W-.5)*2}
onpointermove=e=>steer=(e.clientX/W-.5)*2;
$('snd').onclick=()=>{mute=!mute;$('snd').textContent=mute?'Sound off':'Sound on'};
reset();requestAnimationFrame(frame);
