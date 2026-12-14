let mapZone,mapList,selected,zoom,center,points;
function showMap(zone=currentUniverseId){
 mapZone=zone;mapList=objects(zone);
 selected=zone===currentUniverseId?(target||near||mapList.reduce((a,b)=>distance(a)<distance(b)?a:b)):mapList[0];
 panel('Sternkarte','Navigation',`<div class="pad"><div class="line"><div class="segments">${Object.keys(zones).filter(z=>z!=='NEON'||log.neon).map(z=>button('zone',zones[z],zone===z?'active':'',z)).join('')}</div><select id="destination" aria-label="Flugziel">${mapList.map(e=>`<option value="${e.id}">${e.name}${seen(e)?' ✓':''}</option>`).join('')}</select></div><div class="chart"><canvas id="mapCanvas" aria-label="Verschiebbare Spielkarte"></canvas><div class="zoom">${zone==='SOL'?button('orbit','Erdorbit','pill'):''}${round('minus','minus','Verkleinern')+round('plus','plus','Vergrößern')+round('reset','expand','Übersicht')}</div></div><div id="selection" class="line"></div><small style="display:block;margin-top:12px">Spielkarte · Größen und Abstände sind vereinfacht. ${zone==='NEON'?'Dieser Sektor ist erfunden.':'Wähle ein Ziel auf der Karte oder in der Liste.'}</small></div>`);
 const c=$('mapCanvas');let origin;
 c.onpointerdown=p=>{origin={x:p.clientX,y:p.clientY,c:{...center}};c.setPointerCapture(p.pointerId)};
 c.onpointermove=p=>{if(!origin)return;center.x=origin.c.x+(origin.x-p.clientX)/zoom;center.y=origin.c.y+(origin.y-p.clientY)/zoom;chart()};
 c.onpointerup=p=>{
 if(origin&&Math.hypot(p.clientX-origin.x,p.clientY-origin.y)<6){
 let hit=points.map(m=>({...m,d:Math.hypot(m.x-p.offsetX,m.y-p.offsetY)})).sort((a,b)=>a.d-b.d)[0];if(hit.d<28)pick(hit.e)
 }origin=null
 };
 c.onpointercancel=()=>origin=null;
 c.onwheel=p=>{p.preventDefault();scaleMap(p.deltaY>0?.8:1.25,p.offsetX,p.offsetY)};
 $('destination').onchange=p=>{pick(by[p.target.value],true)};
 resetMap();pick(selected)
}
function resetMap(){
 let c=$('mapCanvas'),xs=mapList.map(e=>e.x),ys=mapList.map(e=>e.y);
 if(currentUniverseId===mapZone){xs.push(rocket.x);ys.push(rocket.y)}
 let x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 center={x:x+w/2,y:y+h/2};zoom=Math.min((c.clientWidth-88)/w,(c.clientHeight-90)/h);chart()
}
function scaleMap(f,x,y){
 let c=$('mapCanvas'),next=clamp(zoom*f,.002,2);
 if(x!==undefined){center.x+=(x-c.clientWidth/2)*(1/zoom-1/next);center.y+=(y-c.clientHeight/2)*(1/zoom-1/next)}
 else center={x:selected.x,y:selected.y};
 zoom=next;chart()
}
function pick(e,recenter=false){
 selected=e;$('destination').value=e.id;
 if(recenter)center={x:e.x,y:e.y};
 if(['iss','hubble','moon'].includes(e.id)&&zoom<.24){
 center={x:e.x,y:e.y};zoom=.44
 }
 $('selection').innerHTML=`<div><h3>${e.name}</h3><small>${e.sub}${seen(e)?' · Erkundet':''}</small></div><div class="line">${catalog.includes(e)?button('preview','Lexikon','secondary',e.id):''}${button('go',icon('flight')+(e.zone===currentUniverseId?'Anfliegen':'Sektorsprung'),'primary',e.id)}</div>`;
 chart()
}
function chart(){
 const c=$('mapCanvas');if(!c)return;
 const g=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight;
 c.width=w*dpr;c.height=h*dpr;g.scale(dpr,dpr);
 if(sky.naturalWidth){g.globalAlpha=.48;g.drawImage(sky,0,0,w,h);g.globalAlpha=1}
 let X=e=>w/2+(e.x-center.x)*zoom,Y=e=>h/2+(e.y-center.y)*zoom;
 g.strokeStyle='#b9dbff11';g.beginPath();
 for(let x=X({x:0})%44;x<w;x+=44){g.moveTo(x,0);g.lineTo(x,h)}
 for(let y=Y({y:0})%44;y<h;y+=44){g.moveTo(0,y);g.lineTo(w,y)}g.stroke();
 if(currentUniverseId===mapZone){
 g.strokeStyle='#73f6da99';g.setLineDash([5,6]);g.beginPath();g.moveTo(X(rocket),Y(rocket));g.lineTo(X(selected),Y(selected));g.stroke();g.setLineDash([])
 }
 const hidden=e=>zoom<.24&&e!==selected&&(['iss','hubble','moon'].includes(e.id)||zoom<.048&&['io','titan','triton','europa'].includes(e.id));
 points=mapList.filter(e=>!hidden(e)).map(e=>({e,x:X(e),y:Y(e),r:clamp(e.r*zoom*1.25,6,36)})).sort((a,b)=>Number(b.e===selected)-Number(a.e===selected)||b.r-a.r);
 for(let {e,x,y,r} of [...points].reverse()){
 if(e===selected){g.beginPath();g.arc(x,y,r+6,0,TAU);g.strokeStyle='#65f3dc';g.lineWidth=1.6;g.stroke()}
 planet(g,e,x,y,r)
 }
 let labels=[];g.font='600 12px Space, sans-serif';g.textAlign='center';g.shadowBlur=6;g.shadowColor='#030916';
 for(let {e,x,y,r} of points){
 let l=g.measureText(e.name).width/2+6;
 for(let a of [y+r+22,y-r-15]){
 if(a<12||a>h-5||labels.some(b=>Math.abs(b.x-x)<b.l+l&&Math.abs(b.a-a)<18)||points.some(p=>p.e!==e&&Math.abs(p.y-a+4)<p.r+7&&Math.abs(p.x-x)<p.r+l))continue;
 g.fillStyle=e===selected?'#65f3dc':'#e0eafa';g.fillText(e.name,x,a);labels.push({x,l,a});break
 }}
 if(currentUniverseId===mapZone)ship(g,X(rocket),Y(rocket),rocket.angle,.55,0)
}
function help(){
 panel('Steuerung','Space Odyssey',`<div class="pad"><p>Starte bei der Erde. Fliege nahe an ein Objekt heran und öffne seinen Eintrag, um es als erkundet zu markieren. In der Sternkarte kannst du auch einen automatischen Anflug starten.</p>${[['Fliegen','WASD · Pfeiltasten · Ziehen'],['Interagieren','Enter · Ziel antippen'],['Sternkarte und Lexikon','M und L'],['Anflug abbrechen','Selbst steuern · Esc'],['Fenster schließen','Esc · ×'],['Neon-Sektor','Leertaste · Feuertaste']].map(([a,b])=>`<div class="keyrow"><span>${a}</span><b>${b}</b></div>`).join('')}<p>Am Raumhafen Gateway Alpha erhältst du mehr Schub. Untersuche Uranus vor Ort, um einen verborgenen Weg in den fiktiven Neon-Sektor zu finden.</p><h3>Über die Darstellung</h3><p class="note">Größen, Flugzeiten und Positionen sind für das Spiel angepasst. Der Vergleich im Lexikon verwendet mittlere Radien. Rotationszeiten beziehen sich auf die Sterne. Bei Gasplaneten gilt die Schwerkraft nahe dem Druckniveau von einem Bar. Lj bedeutet Lichtjahr, AE steht für den mittleren Abstand der Erde von der Sonne.</p><p class="note">Fachquellen findest du bei jedem Eintrag. Oberflächen nach <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener">Solar System Scope</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>) und NASA. Texturen wurden skaliert, auf Kugeln projiziert und neu beleuchtet. Fortschritt wird lokal im Browser gespeichert.</p></div>`,true)
}
document.addEventListener('click',async ev=>{
 let b=ev.target.closest('button[data-do]');if(!b)return;
 let {id,do:act}=b.dataset,e=by[id];b.blur();tone(470);
 switch(act){
 case 'close':closePanel();break;
 case 'fly':if(view){manual();syncHUD()}else if(near&&!target&&near.type!=='wormhole')arrive(near);break;
 case 'interact':interact(near);break;
 case 'help':help();break;
 case 'book':showBook();break;
 case 'filter':filter=id;results();break;
 case 'read':bookY=modal.scrollTop;detail(e,true);break;
 case 'back':showBook(true);break;
 case 'preview':detail(e);break;
 case 'map':showMap();break;
 case 'zone':showMap(id);break;
 case 'orbit':zoom=Math.min($('mapCanvas').clientWidth/690,$('mapCanvas').clientHeight/590);pick(by.earth,true);break;
 case 'reset':resetMap();break;
 case 'plus':scaleMap(1.7);break;
 case 'minus':scaleMap(1/1.7);break;
 case 'go':navigate(e);break;
 case 'stop':manual();rocket.vx=rocket.vy=0;syncHUD();break;
 case 'tab':article(id);break;
 case 'answer':answer(b,id);break;
 case 'upgrade':if(e===base)rocket.speedMult=2;else STATE.hasCannon=true;closePanel();showNotification('Upgrade installiert');break;
 case 'audio':
 try{sound??=new AudioContext();await sound.resume();muted=!muted;b.innerHTML=icon(muted?'mute':'audio');b.title=muted?'Ton einschalten':'Ton ausschalten';b.setAttribute('aria-label',b.title);tone(660)}catch{showNotification('Ton ist hier nicht verfügbar')}break;
 case 'screen':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{showNotification('Vollbild ist hier nicht verfügbar')}break
 }
});
$('fire').onpointerdown=ev=>{ev.preventDefault();canvas.dispatchEvent(new KeyboardEvent('keydown',{code:'Space',bubbles:true}))};
addEventListener('resize',()=>{resize();if($('mapCanvas')&&modal.open)resetMap()});
async function start(){
 orbit();resize();entities=objects('SOL');
 await Promise.all([sky.decode(),...['earth','clouds','nightmap','moon'].map(prepare)]);
 arrive(by.earth);camera(1);draw();requestAnimationFrame(frame);
 await Promise.all(Object.keys(atlas).map(prepare));
 if(modal.open&&$('results'))results();
 for(let e of catalog){
  await new Promise(resolve=>setTimeout(resolve,130));
  sprite(e)
 }
}
start();
