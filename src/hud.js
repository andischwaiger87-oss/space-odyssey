const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const paths={
 flight:'M21 3 3 11l8 2 2 8Z M11 13 21 3',orbit:'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M5 10C-3 22 6 23 15 15S24 0 14 5 M4 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 mute:'M11 4 5 9H2v6h3l6 5Z M16 9l6 6m0-6-6 6',audio:'M11 4 5 9H2v6h3l6 5Z M15 8q4 4 0 8m3-11q7 7 0 14',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4.5 2.6Q12 12 12 14m0 3v.2',
 engine:'M3 18a10 10 0 1 1 18 0 M12 14l5-6 M10 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 close:'M6 6l12 12M6 18 18 6',back:'M20 12H4m7-7-7 7 7 7',check:'M4 13l5 5L20 6',
 scan:'M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3M8 21H5q-2 0-2-2v-3 M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16'
};
function icon(key,w=19){return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`}
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const button=(act,txt,cls='secondary',id='')=>`<button class="${cls}" data-do="${act}" data-id="${id}">${txt}</button>`;
const round=(act,key,label)=>`<button class="round" aria-label="${label}" title="${label}" data-do="${act}">${icon(key)}</button>`;
let sound=null,muted=true,timer,hud='';
function tone(hz){
 if(!sound||muted)return;
 const osc=sound.createOscillator(),gain=sound.createGain();osc.frequency.value=hz;
 gain.gain.value=.045;gain.gain.exponentialRampToValueAtTime(.0001,sound.currentTime+.36);osc.connect(gain);gain.connect(sound.destination);osc.start();osc.stop(sound.currentTime+.4)
}
function showNotification(s){clearTimeout(timer);$('toast').textContent=s;$('toast').className='show';timer=setTimeout(()=>$('toast').className='',3000)}
const seen=e=>log.seen.includes(e.id);
function syncHUD(){
 let power=Math.round(Math.min(100,Math.hypot(rocket.vx,rocket.vy)/(.12*rocket.speedMult)));
 if($('speed').textContent!==power+' %'){$('speed').textContent=power+' %';$('fill').style.width=power+'%'}
 let e=near,hash=[view?.id,e?.id,target?.id,log.seen.length,currentUniverseId,rocket.speedMult,STATE.hasCannon].join('|');
 if(hash===hud)return;hud=hash;
 $('region').textContent=zones[currentUniverseId];let list=catalog.filter(i=>i.zone===currentUniverseId);
 $('progress').innerHTML=list.length?`<strong>${list.filter(seen).length} / ${list.length}</strong> erkundet`:'Fiktiver Sektor';
 $('engine').textContent=rocket.speedMult>1?'Hyperantrieb':'Antrieb';
 $('fire').hidden=currentUniverseId!=='NEON'||!STATE.hasCannon;
 let label=e?.type==='station'?'Andocken':e?.type==='wormhole'?'Durchfliegen':seen(e||{})?'Lexikon öffnen':'Erkunden';
 let action=button('interact',icon('scan',21)+label+' <kbd>↵</kbd>','primary');
 $('focus').innerHTML=view?`<div><div class="over">${planets.includes(e.id)?'Planet 0'+(planets.indexOf(e.id)+1)+' · ':e.zone==='NEON'?'Fiktion · ':''}${e.sub}</div><h1 class="${e.name.length>7?'long':''}">${e.name}</h1><p>${e.brief}</p>${action}</div>`:'';
 $('route').innerHTML=target?button('stop',icon('flight')+'Anflug · '+target.name+icon('close'),''):view?'':e?button('interact',icon('scan')+e.name+' · '+label,''):button('map',icon('orbit')+'Flugziel wählen','')
}
function panel(title,sub,content,narrow=false,back=''){
 release();
 modal.className=narrow?'narrow':'';
 modal.innerHTML=`<div class="bar">${back?round(back,'back','Zurück'):''}<div><div class="over">${sub}</div><h2 id="heading">${title}</h2></div>${round('close','close','Schließen')}</div>${content}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;modal.focus({preventScroll:true})
}
function closePanel(){modal.close();modal.replaceChildren();document.activeElement?.blur();syncHUD()}
modal.oncancel=e=>{e.preventDefault();closePanel()};
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}};
function interact(e){
 if(!e)return;
 if(e.type==='wormhole')return navigate(e);
 if(e.type==='station'){
 let upgrade=e===base,done=upgrade?rocket.speedMult>1:STATE.hasCannon;
 return panel(e.name,'Raumhafen',`<div class="pad"><h3>${upgrade?'Hyperantrieb':'Bordsystem'}</h3><p>${upgrade?'Mit dem Hyperantrieb beschleunigt dein Schiff doppelt so stark.':'Schalte die Verteidigung für den Neon-Sektor frei.'}</p>${done?'Bereits installiert.':button('upgrade','Kostenlos installieren','primary',e.id)}</div>`,true)
 }
 if(catalog.includes(e)&&!seen(e)){log.seen.push(e.id);save();entities=objects(currentUniverseId);syncHUD();tone(790)}
 detail(e)
}
