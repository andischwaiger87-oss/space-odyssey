const related={sun:'mercury proxima',mercury:'sun venus',venus:'earth mars',earth:'moon iss hubble',moon:'earth europa',mars:'earth titan',jupiter:'io europa',io:'jupiter europa',europa:'io titan',saturn:'titan uranus',titan:'saturn earth',uranus:'saturn neptune',neptune:'triton uranus',triton:'neptune moon',iss:'earth hubble',hubble:'m51 iss',proxima:'earth sun',sgr:'m51 proxima',m51:'hubble sgr'};
let filter='Alle',search='',bookY=0;
const categories={'Alle':()=>true,'Planeten':e=>planets.includes(e.id),'Monde':e=>e.type==='moon','Raumfahrt':e=>e.type==='satellite','Ferner Kosmos':e=>e.zone==='DEEP','Offen':e=>!seen(e)};
function showBook(back=false){
 if(!back){filter='Alle';search='';bookY=0}
 panel('Lexikon',`${log.seen.length} von ${catalog.length} erkundet · ${log.solved.length} Quiz gelöst`,`<div class="pad"><div class="line"><div class="segments" id="filters"></div><input id="query" type="search" aria-label="Lexikon durchsuchen" placeholder="Objekt oder Thema suchen"></div><div class="grid" id="results"></div></div>`);
 $('query').value=search;$('query').oninput=e=>{search=e.target.value;results()};results();modal.scrollTop=bookY
}
function results(){
 $('filters').innerHTML=Object.keys(categories).map(f=>button('filter',f,filter===f?'active':'',f)).join('');
 let list=catalog.filter(e=>categories[filter](e)&&[e.name,e.sub,e.brief,e.desc,e.detail,e.research].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
 $('results').innerHTML=list.map(e=>button('read',`<canvas width="410" height="232" id="pic-${e.id}"></canvas><b>${e.name}</b><small>${e.sub}</small>${seen(e)?'<span class="done" title="Erkundet">'+icon('check')+'</span>':''}`,'card',e.id)).join('')||'<p>Keine Treffer. Versuche einen anderen Suchbegriff.</p>';
 list.forEach(e=>planet($('pic-'+e.id).getContext('2d'),e,205,116,e.id==='saturn'?83:e.id==='uranus'?52:93))
}
function model(e){
 const c=$('model'),g=c.getContext('2d'),r=e.id==='saturn'?189:e.id==='uranus'?161:307;
 let rot=0,last,queued=false;
 const drawModel=img=>{g.clearRect(0,0,840,840);planet(g,e,420,420,r,img)};
 drawModel();
 if(!atlas[e.id]&&e.id!=='proxima'){c.style.cursor='auto';return}
 function spin(dx){
 rot-=dx; if(queued)return;queued=true;
 requestAnimationFrame(()=>{queued=false;drawModel(ball(e,320,rot))})
 }
 c.onpointerdown=p=>{last=p.clientX;c.setPointerCapture(p.pointerId)};
 c.onpointermove=p=>{if(c.hasPointerCapture(p.pointerId)){spin((p.clientX-last)/c.clientWidth*.55);last=p.clientX}};
 c.onlostpointercapture=()=>requestAnimationFrame(()=>drawModel(ball(e,660,rot)));
 c.onkeydown=p=>{if(p.key.startsWith('Arrow')){p.preventDefault();spin(p.key==='ArrowRight'?.04:-.04)}}
}
const fmt=n=>n.toLocaleString('de-AT',{maximumFractionDigits:2});
const stats=values=>'<div class="stats">'+Object.entries(values).map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')+'</div>';
let entry,compareId='earth';
function detail(e,back=false){
 entry=e;compareId=e.id==='earth'?'moon':'earth';
 const spin=!!atlas[e.id]||e.id==='proxima';
 panel(e.name,e.zone==='NEON'?'Fiktion · '+e.sub:e.sub+(seen(e)?' · Erkundet':''),`<div class="detail"><div class="model"><canvas id="model" width="840" height="840" aria-label="${e.name}${spin?', mit Pfeiltasten drehen':''}" ${spin?'tabindex="0"':''}></canvas><small>${spin?'Ziehen zum Drehen':'Illustration'}</small></div><div class="pad"><div class="tabs" id="tabs"></div><section id="article"></section><div class="bottom line">${e.source||e.link?`<a href="${e.source||e.link}" target="_blank" rel="noopener">${e.link?'MOSAIK':'Quelle · NASA'} ↗</a>`:''}${e===near&&seen(e)||e.zone==='NEON'?button('close','Weiterfliegen','secondary'):e===near?button('interact','Erkunden','primary'):button('go',icon('flight')+'Anfliegen','primary',e.id)}</div></div></div>`,false,back?'back':'');
 model(e);article('Überblick')
}
function article(t){
 let e=entry;
 const tabs=['Überblick',...(e.research?['Forschung']:[]),...(e.radius?['Vergleich']:[]),...(e.question?['Quiz']:[])];
 $('tabs').innerHTML=tabs.map(a=>button('tab',a+(a==='Quiz'&&log.solved.includes(e.id)?' ✓':''),t===a?'active':'',a)).join('');
 let content=$('article');
 if(t==='Überblick'){
 let facts=e.stats||{'Mittlerer Radius':fmt(e.radius)+' km','Schwerkraft':fmt(e.gravity)+' m/s²','Rotation':e.rotation,[e.type==='moon'?'Umlauf um den Planeten':'Umlauf um die Sonne']:e.year};
 if(e.id==='sun'){delete facts['Umlauf um die Sonne'];facts['Oberfläche']='ca. 5.500 °C'}
 content.innerHTML=`<h3>${e.brief}</h3>${e.brief!==e.desc?'<p>'+e.desc+'</p>':''}${stats(facts)}${e.id==='uranus'&&seen(e)?button('go','Anomalie entdeckt · Wurmloch anfliegen','pill','wormhole'):''}${e.comp?'<p>'+e.comp+'</p>':''}`;
 }else if(t==='Forschung')content.innerHTML=`<h3>Was wir wissen</h3><p>${e.detail}</p><h3>Wie wir es herausfinden</h3><p>${e.research}</p><div class="over">Passende Reiseziele</div><div class="line" style="justify-content:flex-start;margin-top:12px">${related[e.id].split(' ').map(id=>button('go',icon('flight',16)+by[id].name,'pill',id)).join('')}</div>`;
 else if(t==='Vergleich'){
 let b=by[compareId],m=Math.max(e.radius,b.radius),ratio=e.radius/b.radius;
 content.innerHTML=`<div class="line"><b>${e.name} im Vergleich mit</b><select aria-label="Vergleichsobjekt" id="comp">${catalog.filter(a=>a.radius&&a!==e).map(a=>`<option value="${a.id}" ${b===a?'selected':''}>${a.name}</option>`).join('')}</select></div><div class="compare">${[e,b].map(a=>`<div style="--col:${a.color};width:min(${a.radius/m*133}px,${a.radius/m*31}vw);aspect-ratio:1"></div>`).join('')}</div>${stats({[e.name]:fmt(e.radius)+' km',[b.name]:fmt(b.radius)+' km'})}<p>${e.name} hat ${ratio<1?fmt(ratio*100)+' % des Radius von '+b.name:'einen rund '+fmt(ratio)+'-mal so großen Radius wie '+b.name}.</p>`;
 $('comp').onchange=p=>{compareId=p.target.value;article(t)}
 }else{
 let order=[0,1,2];for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 content.innerHTML=`<h3>${e.question}</h3><div class="answers">${order.map(i=>button('answer',e.choices[i],'',i)).join('')}</div><div id="feedback" role="status"></div>`
 }
}
function answer(b,id){
 let correct=id==='0';b.className=correct?'correct':'wrong';
 document.querySelectorAll('.answers button').forEach(el=>{el.disabled=true;if(el.dataset.id==='0')el.className='correct'});
 if(correct&&!log.solved.includes(entry.id)){log.solved.push(entry.id);save();$('tabs').lastElementChild.textContent='Quiz ✓'}
 tone(correct?840:190);
 $('feedback').innerHTML='<b>'+(correct?'Richtig!':'Noch nicht ganz.')+'</b><p>'+entry.why+'</p>'+button('tab','Noch einmal','pill','Quiz')
}
