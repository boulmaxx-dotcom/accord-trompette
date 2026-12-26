// node essais/micro.js morceau [attente|suivi|tempo] [cas] [notes]
// cas : langue (défaut), lie = notes liées, faux = fausses notes ajoutées, bruit = chocs et notes tenues très longtemps,
//       haut = trompette accordée 35 centièmes trop haut, vibrato, doux = très faible, fort = saturé
// SALLE=.3 ajoute l'écho d'une pièce. LOG=1 affiche chaque décision.
const banc=require('./banc.js');(async()=>{
  const [,,id='ode',mode='attente',cas='langue',max='24']=process.argv,{b,p}=await banc.open();
  await p.evaluate(i=>trompetteDebug.pick(i),id);await p.waitForTimeout(300);await p.click({attente:'#mWait',suivi:'#mFollow',tempo:'#mTempo'}[mode]);await p.click('#srcMic');await p.waitForFunction(()=>trompetteDebug.S.src==='mic');await p.waitForTimeout(500);await p.click('#play');
  const st=()=>p.evaluate(()=>{const {P}=trompetteDebug;return {ok:P.res.filter(r=>r.ok).length,errs:P.errs.map(e=>[e.m,e.lips])}});
  const {G,bps}=await p.evaluate(()=>({G:trompetteDebug.S.lesson.G,bps:trompetteDebug.S.lesson.bpm*trompetteDebug.S.pct/6000})),n=Math.min(+max,G.length),say=[];
  const o={lie:cas==='lie',cents:cas==='haut'?35:0,vibrato:cas==='vibrato'?25:0,gain:{doux:.02,fort:3}[cas]||.35};
  const joue=(m,x={})=>p.evaluate(([m,o])=>souffle(m,o),[m,{...o,...x}]);
  const fin=async()=>{if(process.env.LOG)console.log(JSON.stringify(await p.evaluate(()=>trompetteDebug.hits)).replace(/\},/g,'},\n'));await b.close()};
  if(mode==='tempo'){
    for(let k=0;k<n;k++){await p.waitForFunction(x=>trompetteDebug.P.pos>=x&&!trompetteDebug.P.count,G[k].b,{polling:'raf'});await joue(G[k].m,{creux:0,duree:G[k].d/bps*.9})}
    await p.waitForTimeout(700);const r=await p.evaluate(n=>trompetteDebug.P.res.slice(0,n).map(r=>r.ok?Math.round(r.off*1000):r.miss?'manqué':'?'),n),s=await st();
    console.log(id,mode,cas,'reconnues',r.filter(x=>typeof x==='number').length+'/'+n,'| fausses signalées',s.errs.length,'| décalages ms',r.join(' '));return fin();
  }
  let ok=0,early=0,nf=0,named=0,lat=[];
  for(let k=0;k<n;k++){
    await p.waitForTimeout(cas==='bruit'&&k%4===1?1500:120+Math.random()*250);let s=await st();
    if(cas==='bruit'&&k%4===2)for(const f of [200,900,2500]){await p.evaluate(f=>choc(f),f);await p.waitForTimeout(300)}
    s=await st();if(s.ok>k){early+=s.ok-k;say.push(`avance à tort avant ${k}`);k=s.ok;if(k>=n)break}
    if(cas==='faux'&&k%3===1){ // une fois sur deux, bons pistons mais mauvaise hauteur ; sinon un demi-ton à côté
      const w=await p.evaluate(([m,lev,near])=>{const S=trompetteDebug.steps(trompetteDebug.fing(m)).filter(x=>x>=54&&x<=80&&x!==m&&!near.includes(x));return lev&&S.length?[S[0],Math.sign(m-S[0])]:[[1,-1,2,-2,3].map(d=>m+d).find(x=>!near.includes(x)&&!trompetteDebug.steps(trompetteDebug.fing(m)).includes(x)),0]},[G[k].m,nf%2===0,G.slice(k,k+4).map(g=>g.m)]);
      nf++;const e0=s.errs.length;await joue(w[0]);await p.waitForTimeout(450);s=await st();if(s.ok>k){say.push(`${w[0]} accepté pour ${G[k].m}`);k=s.ok-1;continue}
      const e=s.errs.slice(e0);if(e.some(x=>x[0]===w[0]&&x[1]===w[1]))named++;else say.push(`${w} jouée, dit ${JSON.stringify(e)}`);
    }
    const e0=s.errs.length,same=k&&G[k-1].m===G[k].m;await joue(G[k].m,same?{lie:false}:{});const t=Date.now();let d=false;
    while(Date.now()-t<800){s=await st();if(s.ok>k){d=true;break}await p.waitForTimeout(8)}
    if(d){ok++;lat.push(Date.now()-t)}else{say.push(`${G[k].m} (${k}) non reconnue`);await p.evaluate(()=>trompetteDebug.P.res.find(r=>!r.ok).ok=true)}
    if(s.errs.length>e0)say.push(`${G[k].m} juste, mais accusée ${JSON.stringify(s.errs.slice(e0))}`);
  }
  lat.sort((a,b)=>a-b);console.log(id,mode,cas,'| reconnues',ok+'/'+n,'| avances à tort',early,cas==='faux'?`| fausses nommées ${named}/${nf}`:'','| réponse',lat[lat.length>>1],'ms',say.length?'| '+say.join(' ; '):'');
  await fin()})();
