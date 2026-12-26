// Faux micro : joue de vrais sons de trompette dans l'entrée de l'appli. SONS=dossier utilise d'autres sons que ceux du dépôt (A4.mp3, Gb4.mp3, Fs4.mp3…).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
exports.open=async(o={})=>{
  const port=process.env.PORT||8000,dir=process.env.SONS||path.join(__dirname,'../sons');
  const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11},files={};
  for(const f of fs.readdirSync(dir)){const m=f.match(/^([A-G])(s|b?)(\d)\.mp3$/);if(m)files[SEMI[m[1]]+(m[2]==='s'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)]=f}
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),p=await b.newPage({viewport:{width:844,height:600},...o});
  p.on('pageerror',e=>console.log('ERREUR PAGE',e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&console.log('CONSOLE',m.text().slice(0,200)));
  await p.route('**/essai-son/*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,path.basename(new URL(r.request().url()).pathname))),contentType:'audio/mpeg'}));
  await p.addInitScript(([files,salle])=>{
    let c,d,on=null;const bufs={},keys=Object.keys(files).map(Number);
    navigator.mediaDevices.getUserMedia=async()=>{c=new AudioContext();await c.resume();const out=c.createMediaStreamDestination();d=c.createGain();d.connect(out);
      if(salle){const n=c.sampleRate*1.2|0,ir=c.createBuffer(1,n,c.sampleRate),x=ir.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.exp(-i/c.sampleRate*6);const v=c.createConvolver(),g=c.createGain();v.buffer=ir;g.gain.value=salle;d.connect(v).connect(g).connect(out)} // pièce qui résonne
      const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*.0008;const s=c.createBufferSource();s.buffer=n;s.loop=true;s.connect(out);s.start();
      await Promise.all(keys.map(async k=>bufs[k]=await c.decodeAudioData(await(await fetch('/essai-son/'+files[k])).arrayBuffer())));return out.stream};
    // m : note écrite (trompette en Si♭). lie : sans coup de langue. creux : silence du coup de langue, en secondes. duree : 0 = tenue jusqu'à la suivante
    window.souffle=(m,{gain=.35,lie=false,creux=.035,cents=0,duree=0,vibrato=0}={})=>{const t=c.currentTime+.01,k=keys.reduce((a,b)=>Math.abs(b-m+2)<Math.abs(a-m+2)?b:a),at=t+(on&&!lie?creux:0);
      if(on){on.g.gain.cancelScheduledValues(t);on.g.gain.setTargetAtTime(0,t,lie?.006:.012);on.s.stop(t+.12)}
      const s=c.createBufferSource(),g=c.createGain();s.buffer=bufs[k];s.playbackRate.value=2**((m-2-k+cents/100)/12);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(gain,at+(lie?.012:.02));
      if(vibrato){const o=c.createOscillator(),a=c.createGain(),b=c.createGain();o.frequency.value=5.5;a.gain.value=vibrato;o.connect(a).connect(s.detune);b.gain.value=gain*.12;o.connect(b).connect(g.gain);o.start(at)}
      s.connect(g).connect(d);s.start(at,lie?.35:0);on={s,g};if(duree)silence(duree)};
    window.silence=(dans=0)=>{if(!on)return;const t=c.currentTime+dans;on.g.gain.setTargetAtTime(0,t,.015);on.s.stop(t+.2);on=null};
    // choc, frottement, clic des pistons : bruit bref autour de f hertz
    window.choc=(f,gain=.25)=>{const n=c.createBuffer(1,c.sampleRate*.12,c.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.exp(-i/c.sampleRate*35);const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();q.type='bandpass';q.frequency.value=f;q.Q.value=1;g.gain.value=gain;s.buffer=n;s.connect(q).connect(g).connect(d);s.start()};
  },[files,+(process.env.SALLE||0)]);
  await p.goto(`http://localhost:${port}/`);await p.waitForTimeout(600);return {b,p};
};
