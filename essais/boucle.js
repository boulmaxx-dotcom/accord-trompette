// Boucle A-B au doigt, dans les quatre modes. Formats : couché (750 = iPhone sans les bords de l'encoche), debout, ordinateur ; un seul : son nom en argument
const banc=require('./banc.js'),tmp=require('os').tmpdir();(async()=>{
const ok=(n,v,x='')=>{console.log(v?'ok   ':'ÉCHEC',n,x);if(!v)process.exitCode=1};
for(const [nom,w,ht,tel] of [['couché',750,390,1],['debout',390,844,1],['ordinateur',1440,780,0]].filter(x=>!process.argv[2]||x[0]===process.argv[2])){
 const {b,p}=await banc.open({viewport:{width:w,height:ht},hasTouch:!!tel,isMobile:!!tel,deviceScaleFactor:tel?2:1});p.on('pageerror',e=>ok('erreur de page',false,e.message));
 const tap=q=>tel?p.tap(q):p.click(q),st=()=>p.evaluate(()=>{const {S}=trompetteDebug;return {A:S.A,B:S.B,loop:S.loop}}),lbl=()=>p.textContent('#tlLabel');
 await p.evaluate(()=>{const D=trompetteDebug,l=D.LESSONS.find(l=>{if(!l.grid&&!l.notes)return false;D.build(l);return !l.m0&&l.beats>=6*l.meas});D.pick(l.id)});await p.waitForTimeout(200);
 const M=await p.evaluate(()=>trompetteDebug.S.lesson.meas);
 // place la tête de lecture au milieu d'une mesure, en touchant la barre du haut
 const va=async m=>{const r=await p.locator('#tl').boundingBox(),f=await p.evaluate(m=>(m-.5)*trompetteDebug.S.lesson.meas/trompetteDebug.S.lesson.beats,m);await p.mouse.click(r.x+r.width*f,r.y+r.height/2);await p.waitForTimeout(60)};
 const vus=await p.evaluate(()=>['#loopA','#loopB','#loop','#listen','#tPlus'].filter(q=>{const r=document.querySelector(q).getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.left>=0&&r.right<=innerWidth&&e&&e.closest(q)}));
 ok(nom+' : A, B, boucle, tempo et Écouter entiers à l\'écran',vus.length===5,vus.join(' '));
 await va(3);await tap('#loopA');await p.waitForTimeout(60);ok(nom+' : A posé',(await st()).A===2*M&&/A : mesure 3/.test(await lbl()),await lbl());
 await va(4);await tap('#loopB');await p.waitForTimeout(60);let s=await st();ok(nom+' : B posé, boucle active',s.B===4*M&&s.loop&&/boucle 3 à 4/.test(await lbl()),await lbl());
 await p.waitForTimeout(400);await p.screenshot({path:`${tmp}/trompette-boucle-${nom}.png`});
 for(const mode of ['ecouter','wait','follow','tempo']){
  if(mode!=='ecouter')await p.evaluate(m=>document.querySelector({wait:'#mWait',follow:'#mFollow',tempo:'#mTempo'}[m]).click(),mode);
  await va(4);await tap(mode==='ecouter'?'#listen':'#play');
  // la touche Entrée joue ce qui est attendu ; on compte les retours de B vers A
  const r=await p.evaluate(async()=>{const {S,P}=trompetteDebug;let n=0,max=0,min=1e9,last=P.pos,k=0;const t0=Date.now();
   while(Date.now()-t0<20000&&n<2){await new Promise(r=>setTimeout(r,20));if(P.count)continue;if(P.pos<last-S.lesson.meas)n++;last=P.pos;if(n){max=Math.max(max,P.pos);min=Math.min(min,P.pos)}
    if(!P.demo&&k++%5===0)document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true}))}
   return {n,min,max}});
  ok(`${nom}, ${mode} : revient deux fois de B à A`,r.n===2&&r.min>=2*M-.01&&r.max<4*M+.01,JSON.stringify(r));
  await tap('#pause');await p.waitForTimeout(60)}
 await tap('#loop');await p.waitForTimeout(60);ok(nom+' : boucle coupée',!(await st()).loop&&!/boucle/.test(await lbl()));
 await tap('#loop');await p.waitForTimeout(60);s=await st();ok(nom+' : mêmes points au rallumage',s.loop&&s.A===2*M&&s.B===4*M);
 await va(6);await tap('#loopA');s=await st();ok(nom+' : A après B recommence une boucle',s.A===5*M&&s.B===null&&!s.loop);
 await b.close()}
})()
