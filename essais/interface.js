// Tout ce qui se fait sans trompette : morceaux, écran, bilans, imports, téléphone. CAPTURES=dossier enregistre des images.
const banc=require('./banc.js'),fs=require('fs'),D=process.env.CAPTURES;let ko=0;
const ok=(n,x,d='')=>{console.log(x?'ok ':'KO ',n,x?'':d);if(!x)ko++};
const vlq=v=>{const o=[v&127];while(v>>=7)o.unshift(v&127|128);return o};
const midi=(tr,prog)=>{const T=tr.map((ns,k)=>{const ev=ns.flatMap(([m,b,d])=>[[b*96,[0x90|k,m,90]],[(b+d)*96-1,[0x80|k,m,0]]]).sort((a,b)=>a[0]-b[0]);let t=0;const b=[0,0xC0|k,prog[k]];ev.forEach(([at,x])=>{b.push(...vlq(at-t),...x);t=at});b.push(0,255,47,0);return [77,84,114,107,0,0,b.length>>8,b.length&255,...b]});return Buffer.from([77,84,104,100,0,0,0,6,0,1,0,tr.length,0,96,...T.flat()])};
(async()=>{
  const {b,p}=await banc.open({viewport:{width:1440,height:780}}),cap=async(n,q=p)=>D&&q.screenshot({path:`${D}/${n}.png`});
  const e=(f,a)=>p.evaluate(f,a);
  // morceaux : mesures pleines, notes jouables, doigtés cohérents
  ok('morceaux',...await e(()=>{const D=trompetteDebug,bad=[];for(const l of D.LESSONS){if(!l.notes)continue;D.build(l);const w=(l.beats-l.m0)/l.meas;if(Math.abs(w-Math.round(w))>1e-6)bad.push(l.id+' mesures');const t=l.G.at(-1);if((l.beats-t.b-t.d)>=l.meas&&!l.imported)bad.push(l.id+' fin vide');l.G.forEach(g=>{if(g.m<54||g.m>84||!D.steps(D.fing(g.m)).includes(g.m))bad.push(l.id+' '+g.m)})}return [!bad.length,bad.join()]}));
  ok('catalogue chargé',await e(()=>['lib:longtime-melodie','lib:longtime-solo','lib:longtime'].every(id=>trompetteDebug.LESSONS.some(l=>l.id===id))));
  for(const id of ['lib:longtime-melodie','lib:longtime-solo','lib:longtime']){await e(i=>trompetteDebug.pick(i),id);await p.waitForTimeout(250);ok(id+' ouvert',await e(i=>{const D=trompetteDebug,l=D.S.lesson;if(l.id!==i||l.G.length<=40)return false;const w=(l.beats-l.m0)/l.meas,t=l.G.at(-1);return Math.abs(w-Math.round(w))<1e-6&&(l.beats-t.b-t.d)<l.meas&&l.G.every(g=>g.m>=54&&g.m<=84&&D.steps(D.fing(g.m)).includes(g.m))},id))}
  await cap('longtime');
  // jouer un morceau entier à la touche Entrée, avec une erreur de lèvres et une de pistons
  await e(()=>trompetteDebug.pick('cinq'));await p.click('#play');await p.keyboard.press('KeyS');await p.waitForTimeout(80);
  ok('erreur de lèvres : descendre',await e(()=>trompetteDebug.P.err?.lips===-1));await cap('levres');await p.keyboard.down('2');await p.keyboard.press('KeyA');await p.keyboard.up('2');
  ok('erreur de pistons',await e(()=>trompetteDebug.P.err?.lips===0));
  await e(()=>{const D=trompetteDebug;D.S.pct=150});const n=await e(()=>trompetteDebug.S.lesson.G.length);
  for(let k=0;k<n;k++){await p.keyboard.press('Enter');await p.waitForTimeout(40)}
  await p.waitForSelector('#ov:not([hidden])',{timeout:9000});ok('bilan',/de lèvres|bons pistons/.test(await p.textContent('#report')),await p.textContent('#report'));await cap('bilan');
  ok('score gardé',await e(()=>!!JSON.parse(localStorage['trompette.best']).cinq));
  // écouter
  await p.click('#ovX');await e(()=>{trompetteDebug.S.pct=100;trompetteDebug.pick('saints')});await p.click('#listen');await p.waitForTimeout(1500);ok('écouter avance',await e(()=>trompetteDebug.P.demo&&trompetteDebug.P.pos>1.5));await cap('ecouter');await p.keyboard.press('Escape');
  // hauteur du morceau
  await p.click('#trDown');ok('plus grave',await e(()=>trompetteDebug.S.lesson.G[0].m===59));await p.click('#trZero');ok('hauteur d\'origine',await e(()=>trompetteDebug.S.lesson.G[0].m===60));
  await p.click('#chart');ok('doigtés',await p.locator('.chart button').count()===31);await cap('doigtes');await p.click('#help');await cap('debuter');await p.click('#ovX');
  // imports : la piste de trompette est gardée, et notée un ton plus haut que le son réel
  await p.setInputFiles('#file',{name:'essai.mid',mimeType:'audio/midi',buffer:midi([[[40,0,4],[47,0,4],[52,0,4],[40,4,4]],[[58,0,1],[60,1,1],[62,2,2]]],[0,56])});await p.waitForTimeout(300);
  ok('import MIDI',await e(()=>trompetteDebug.S.lesson.G.map(g=>g.m).join()==='60,62,64'),await p.textContent('#status'));
  await p.setInputFiles('#file',{name:'faux.mid',mimeType:'audio/midi',buffer:Buffer.from('rien du tout')});await p.waitForTimeout(200);ok('mauvais fichier expliqué',/Import impossible/.test(await p.textContent('#status')));
  await p.setInputFiles('#file',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('{"t":"<b>x</b>","notes":[[60,0,1],[200,1,1],["a",2,1]]}')});await p.waitForTimeout(200);ok('import .json nettoyé',await e(()=>trompetteDebug.S.lesson.G.length===1&&!document.querySelector('#lessons b b')));
  // accordeur
  await p.click('#tune');await p.waitForTimeout(700);await e(()=>souffle(67,{cents:22}));await p.waitForTimeout(900);const tu=await e(()=>trompetteDebug.tune);ok('accordeur',tu&&tu.n===67&&Math.abs(tu.c-22)<6,JSON.stringify(tu));await cap('accordeur');await e(()=>silence());await p.click('#ovX');
  // au micro : bille et consigne
  await e(()=>trompetteDebug.pick('ode'));await p.click('#play');await p.waitForTimeout(500);await e(()=>souffle(64));await p.waitForTimeout(700);await e(()=>souffle(64));await p.waitForTimeout(600);await e(()=>souffle(58));await p.waitForTimeout(400);await cap('micro');await p.keyboard.press('Escape');
  ok('rien ne dépasse',await e(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight+1),await e(()=>document.documentElement.scrollHeight));
  await b.close();
  for(const [n,w,h] of [['tel',844,390],['debout',390,844]]){const {b,p}=await banc.open({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:+(process.env.DPR||1)});
    await p.evaluate(()=>trompetteDebug.pick('ode'));await p.click('#menuBtn');await p.waitForTimeout(150);ok(n+' : réglages dans le menu',await p.isVisible('#sheet #trDown')&&await p.isVisible('#sheet #key'));await cap(n+'-menu',p);await p.click('#sheet #srcMic');await p.waitForTimeout(500);await p.click('#sheetX');
    await p.click('#play');await p.waitForTimeout(500);await p.evaluate(()=>souffle(64));await p.waitForTimeout(600);await p.evaluate(()=>souffle(64));await p.waitForTimeout(500);await cap(n+'-jeu',p);await p.evaluate(()=>souffle(58));await p.waitForTimeout(300);await cap(n+'-levres',p);await b.close()}
  console.log(ko?ko+' échec(s)':'Tout est bon');process.exit(ko?1:0)})();
