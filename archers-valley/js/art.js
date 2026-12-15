/* Archer's Valley – all the drawing code. By paricodes16 */
var Art=(function(){
  var GY=470;
  var TH=[
    {sky:['#6ec3ff','#bfe8ff','#eafaff'],far:'#9bc0e0',mid:'#6fa88f',near:'#4a8a4f',gr:'#58b45a',gd:'#3f8f45',sun:'#fff2a8',sx:.8,sy:.2,cl:.85},
    {sky:['#4b2f7f','#ff7a5c','#ffd19a'],far:'#8a5a8f',mid:'#6a4a7a',near:'#3f4f5f',gr:'#4a7a58',gd:'#35604a',sun:'#ffe0a0',sx:.25,sy:.55,cl:.55},
    {sky:['#0b1233','#1c2b66','#3a4a8a'],far:'#2a3a73',mid:'#1f3a5f',near:'#17324a',gr:'#2c6a55',gd:'#1f4f40',sun:'#f4f1d0',sx:.78,sy:.18,cl:.18,night:1}
  ];
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function hill(c,w,base,amp,f,ph,col){c.fillStyle=col;c.beginPath();c.moveTo(0,540);
    for(var x=0;x<=w+8;x+=8)c.lineTo(x,base-amp*(Math.sin(x*f+ph)+.5*Math.sin(x*f*2.3+ph*2)));c.lineTo(w+8,540);c.fill()}
  function pine(c,x,y,h,col){c.fillStyle=col;for(var i=0;i<3;i++){var w=h*.32*(1-i*.22),t=y-h*(.3+i*.25);c.beginPath();c.moveTo(x-w,t);c.lineTo(x,t-h*.42);c.lineTo(x+w,t);c.fill()}c.fillRect(x-2,y-h*.3,4,h*.3)}
  function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  var A={
    rng:rng,
    theme:function(n){return TH[n%TH.length]},
    bg:function(c,w,n){
      var th=TH[n%TH.length],r=rng(n*31+5),g=c.createLinearGradient(0,0,0,GY),i;
      th.sky.forEach(function(s,k){g.addColorStop(k/(th.sky.length-1),s)});c.fillStyle=g;c.fillRect(0,0,w+8,540);
      if(th.night){c.fillStyle='#fff';for(i=0;i<80;i++){c.globalAlpha=.4+r()*.6;c.fillRect(r()*w,r()*320,1.8,1.8)}c.globalAlpha=1}
      var sx=th.sx*w,sy=th.sy*540,rg=c.createRadialGradient(sx,sy,8,sx,sy,th.night?80:140);
      rg.addColorStop(0,th.sun);rg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=rg;c.fillRect(sx-150,sy-150,300,300);
      circ(c,sx,sy,th.night?26:34,th.sun);if(th.night)circ(c,sx+10,sy-6,22,th.sky[1]);
      hill(c,w,330,60,.006,n,th.far);hill(c,w,392,45,.01,n*2,th.mid);hill(c,w,442,28,.014,n*3,th.near);
      for(i=0;i<w/40;i++)pine(c,r()*w,432+r()*30,48+r()*40,th.night?'#0f2a36':'#2f6b45');
      c.fillStyle=th.gr;c.fillRect(0,GY,w+8,80);c.fillStyle=th.gd;c.fillRect(0,GY,w+8,5);
      for(i=0;i<w/5;i++){var gx=r()*w,gy=GY+8+r()*60;c.strokeStyle=r()<.5?th.gd:th.near;c.lineWidth=2;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+(r()-.5)*5,gy-6-r()*6);c.stroke()}
      return th},
    cloud:function(c,x,y,s,a){c.globalAlpha=a;c.fillStyle='#fff';[[0,0,22],[24,-8,28],[52,0,22],[26,6,24]].forEach(function(p){c.beginPath();c.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,7);c.fill()});c.globalAlpha=1},
    arrow:function(c,x,y,a){c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';c.strokeStyle='#e8d6a8';c.lineWidth=3;
      c.beginPath();c.moveTo(-62,0);c.lineTo(-4,0);c.stroke();c.fillStyle='#cfd6df';c.beginPath();c.moveTo(5,0);c.lineTo(-8,-5);c.lineTo(-8,5);c.fill();
      c.fillStyle='#e8403d';c.beginPath();c.moveTo(-64,0);c.lineTo(-54,-7);c.lineTo(-44,-7);c.lineTo(-49,0);c.lineTo(-44,7);c.lineTo(-54,7);c.fill();c.restore()},
    target:function(c,x,y,R){
      c.strokeStyle='#6b4a2a';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x-R*.55,GY);c.lineTo(x,y+R*.4);c.moveTo(x+R*.55,GY);c.lineTo(x,y+R*.4);c.moveTo(x,GY);c.lineTo(x,y);c.stroke();
      circ(c,x,y,R*1.12,'#c9a35a');var cl=['#f4f4f4','#262626','#2a7de1','#e8403d','#ffd23f'];
      for(var i=0;i<5;i++)circ(c,x,y,R*(1-i*.2),cl[i]);
      c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.5;for(i=1;i<5;i++){c.beginPath();c.arc(x,y,R*(1-i*.2),0,7);c.stroke()}},
    archer:function(c,ax,bx,by,a,p){
      var nx=bx-(6+p)*Math.cos(a),ny=by-(6+p)*Math.sin(a);c.lineCap='round';c.lineJoin='round';
      c.strokeStyle='#2b2f4a';c.lineWidth=10;c.beginPath();c.moveTo(ax-7,GY);c.lineTo(ax-5,430);c.moveTo(ax+9,GY);c.lineTo(ax+7,430);c.stroke();
      c.fillStyle='#3b6ea5';c.beginPath();c.ellipse(ax,402,18,36,0,0,7);c.fill();
      c.fillStyle='#8a5a2b';c.fillRect(ax-17,418,34,6);
      c.strokeStyle='#2f5a85';c.lineWidth=9;c.beginPath();c.moveTo(ax+4,386);c.lineTo(nx,ny);c.stroke();
      circ(c,ax+2,350,14,'#f2c9a0');c.fillStyle='#2f5a85';c.beginPath();c.arc(ax+1,348,17,Math.PI*.95,Math.PI*2.05);c.lineTo(ax-26,372);c.closePath();c.fill();
      circ(c,ax+8,351,2,'#222');
      c.strokeStyle='#2f5a85';c.lineWidth=9;c.beginPath();c.moveTo(ax+10,388);c.lineTo(bx,by);c.stroke();
      circ(c,bx,by,6,'#f2c9a0');circ(c,nx,ny,5,'#f2c9a0')},
    bow:function(c,bx,by,a,p,v,arrow){
      c.save();c.translate(bx,by);c.rotate(a);var t=6+p*.22,L=62,nk=-(6+p)+v;c.lineCap='round';
      c.strokeStyle='#8a5a2b';c.lineWidth=7;c.beginPath();c.moveTo(-t,-L);c.quadraticCurveTo(20,-L*.5,0,-8);c.moveTo(-t,L);c.quadraticCurveTo(20,L*.5,0,8);c.stroke();
      c.strokeStyle='#5c3a18';c.lineWidth=11;c.beginPath();c.moveTo(0,-10);c.lineTo(0,10);c.stroke();
      c.strokeStyle='#f6f6f6';c.lineWidth=1.8;c.beginPath();c.moveTo(-t,-L);c.lineTo(nk,0);c.lineTo(-t,L);c.stroke();
      if(arrow)A.arrow(c,nk+62,0,0);c.restore()},
    flag:function(c,x,w,t){
      var y=GY-100,d=w<0?-1:1,l=18+Math.abs(w)*26,top=[],bot=[],i;
      c.strokeStyle='#ddd';c.lineWidth=4;c.beginPath();c.moveTo(x,GY);c.lineTo(x,y);c.stroke();
      for(i=0;i<=8;i++){var px=x+d*l*i/8,o=w?Math.sin(t*7-i*.8)*3*i/8:0,dr=w?0:i*1.5;top.push([px,y+o+dr]);bot.push([px,y+17*(1-i/12)+o+dr])}
      c.fillStyle='#e8403d';c.beginPath();top.forEach(function(p){c.lineTo(p[0],p[1])});bot.reverse().forEach(function(p){c.lineTo(p[0],p[1])});c.fill()}
  };
  return A;
})();
