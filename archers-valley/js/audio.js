/* Archer's Valley – tiny WebAudio synth, no sound files needed. By paricodes16 */
var SFX=(function(){
  var a=null,on=true;
  function ctx(){if(!a){try{a=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(a&&a.state==='suspended')a.resume();return a}
  function tone(f,d,ty,v,f2,t0){var c=ctx();if(!c||!on)return;var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(t0||0);
    o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d)}
  function noise(d,v,fc){var c=ctx();if(!c||!on)return;var n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);
    for(var i=0;i<n;i++)x[i]=Math.random()*2-1;var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
    s.buffer=b;f.type='lowpass';f.frequency.value=fc||1200;g.gain.setValueAtTime(v||.2,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+d);
    s.connect(f);f.connect(g);g.connect(c.destination);s.start()}
  return {
    init:ctx,
    toggle:function(){on=!on;return on},
    creak:function(){tone(90,.1,'sawtooth',.03,130)},
    twang:function(p){tone(260+p*200,.4,'triangle',.2,80);noise(.09,.14,3200)},
    thunk:function(){noise(.12,.3,500);tone(110,.14,'sine',.25,50)},
    ding:function(){tone(1320,.6,'sine',.14);tone(1980,.7,'sine',.09,0,.06)},
    miss:function(){noise(.2,.1,700)},
    win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.3,'triangle',.15,0,i*.12)})},
    lose:function(){[392,330,262].forEach(function(f,i){tone(f,.35,'triangle',.14,0,i*.16)})}
  };
})();
