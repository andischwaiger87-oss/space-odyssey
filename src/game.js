const canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:false}),modal=$('modal'),radar=$('radar').getContext('2d');
const rocket={x:0,y:0,vx:0,vy:0,angle:0,speedMult:1},cam={x:0,y:0,z:1},keys=new Set();
let width,height,dpr,portrait,currentUniverseId='SOL',entities=[],particles=[],near=null,view=null,target=null,drag=null,clock=0,markers=[],autoSpeed=0;
let log={seen:[],solved:[],neon:false};
try{Object.assign(log,JSON.parse(localStorage.getItem('odyssey-v2')))}catch{}
function save(){try{localStorage.setItem('odyssey-v2',JSON.stringify(log))}catch{}}
function objects(zone){
 if(zone==='NEON')return UNIVERSE_NEON;
 let list=catalog.filter(e=>e.zone===zone);
 if(zone==='SOL'){list.push(base);if(log.seen.includes('uranus'))list.push(gate)}
 return list
}
function orbit(){
 for(let e of [by.iss,by.hubble]){
 let a=e.phase+clock*e.speed;
 e.x=by.earth.x+Math.cos(a)*e.dist;e.y=by.earth.y+Math.sin(a)*e.dist
 }}
function resize(){
 width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio,2);
 portrait=matchMedia('(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5)').matches;
 canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 camera(1)
}
const distance=e=>Math.hypot(e.x-rocket.x,e.y-rocket.y);
function destination(e){
 const off=e.type==='satellite'?36:e.r*1.35+9;
 return {x:e.x-.908*off,y:e.y+.419*off}
}
function arrive(e){
 target=null;autoSpeed=0;view=near=e;
 Object.assign(rocket,destination(e),{vx:0,vy:0,angle:-.433});
 if(e.type==='wormhole')return warp(e.zone==='NEON'?'SOL':'NEON');
 syncHUD();tone(660)
}
function warp(zone,e){
 currentUniverseId=zone;entities=objects(zone);particles=[];STATE.enemies=[];STATE.enemyProjectiles=[];STATE.projectiles=[];STATE.easterEgg=null;
 if(zone==='NEON'){log.neon=true;save();showNotification('Neon-Sektor entdeckt')}
 arrive(e||by[zone==='SOL'?'earth':zone==='NEON'?'mosaik':'proxima']);camera(1);
 if(!reduced.matches)canvas.animate([{opacity:.15},{opacity:1}],{duration:570})
}
function navigate(e){
 closePanel();release();
 if(e.zone!==currentUniverseId)return warp(e.zone,e);
 if(view===e)return;
 view=near=null;target=e;autoSpeed=0;syncHUD()
}
function release(){drag=null;keys.clear()}
function manual(){view=target=null;autoSpeed=0}
const movement=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(modal.open){
 if(e.key==='Enter'&&(e.target===modal||e.target===document.body)&&!e.repeat){e.preventDefault();closePanel()}
 return
 }
 if(movement.includes(e.code)){
 e.preventDefault();if(e.target instanceof HTMLElement)e.target.blur();keys.add(e.code)
 }else if(!e.repeat){
 if(e.code==='KeyM')showMap();
 if(e.code==='KeyL')showBook();
 if(e.key==='?')help();
 if(e.key==='Escape'){if(target)rocket.vx=rocket.vy=0;manual();syncHUD()}
 if(e.key==='Enter'&&!e.target.closest('button')&&near){e.preventDefault();interact(near)}
 }
});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',release);
canvas.onpointerdown=e=>{
 if(drag||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,moved:false}
};
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 drag.dx=e.clientX-drag.x;drag.dy=e.clientY-drag.y;
 if(Math.hypot(drag.dx,drag.dy)>8)drag.moved=true
};
canvas.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return;
 let hit=!drag.moved&&markers.find(m=>Math.hypot(e.clientX-m.x,e.clientY-m.y)<m.r);
 drag=null;
 if(hit)hit.e===near?interact(hit.e):navigate(hit.e)
};
canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
function camera(k){
 let look=target?9:16;
 let z=portrait?.74:1,x=rocket.x+rocket.vx*look,y=rocket.y+rocket.vy*look;
 if(view&&currentUniverseId!=='NEON'){
 let size=portrait?Math.min(width*.275,height*.148):Math.min(width*.181,height*.295);
 if(['saturn','uranus'].includes(view.id))size*=.59;
 z=clamp(size/view.r,.32,portrait?2.45:4.7);
 x=view.x-(portrait?0:width*.152)/z;y=view.y+(portrait?Math.min(height*.16,height/2-132-1.17*size):height*.009)/z
 }
 let prev=cam.z;
 cam.z+=(z-cam.z)*k;
 cam.x+=width/2*(1/prev-1/cam.z);cam.y+=height/2*(1/prev-1/cam.z);
 cam.x+=(x-width/2/cam.z-cam.x)*k;cam.y+=(y-height/2/cam.z-cam.y)*k
}
// A fixed 60 Hz simulation keeps the original turning, acceleration and drag.
function update(){
 clock+=1/60;orbit();
 let down=(a,b)=>Number(keys.has(a)||keys.has(b));
 let dx=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),dy=down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
 if(!dx&&!dy&&drag){dx=drag.dx/80;dy=drag.dy/80}
 let thrust=Math.min(1,Math.hypot(dx,dy));
 if(thrust>.1){
 if(target){rocket.vx=clamp(rocket.vx,-7,7);rocket.vy=clamp(rocket.vy,-7,7)}
 manual();
 let diff=Math.atan2(dy,dx)-rocket.angle;
 rocket.angle+=Math.atan2(Math.sin(diff),Math.cos(diff))*.1;
 rocket.vx+=Math.cos(rocket.angle)*.5*rocket.speedMult*thrust;
 rocket.vy+=Math.sin(rocket.angle)*.5*rocket.speedMult*thrust
 }
 if(target){
 let goal=destination(target),dx=goal.x-rocket.x,dy=goal.y-rocket.y,d=Math.hypot(dx,dy);
 if(d<2)arrive(target);
 else{
 autoSpeed=Math.min(autoSpeed+1,clamp(d*.085,1,55));
 rocket.angle=Math.atan2(dy,dx);rocket.vx=autoSpeed*dx/d;rocket.vy=autoSpeed*dy/d
 }
 }else if(view)Object.assign(rocket,destination(view));
 else{rocket.vx*=.96;rocket.vy*=.96}
 rocket.x+=rocket.vx;rocket.y+=rocket.vy;
 let speed=Math.hypot(rocket.vx,rocket.vy);
 if(speed>1)particles.push({x:rocket.x-16*Math.cos(rocket.angle),y:rocket.y-16*Math.sin(rocket.angle),life:20,vx:Math.random()- .5,vy:Math.random()-.5,color:rocket.speedMult>1?'#bd68ff':'#76eeff'});
 particles=particles.filter(p=>{p.x+=p.vx;p.y+=p.vy;return --p.life>0});
 if(!view&&!target){
 near=null;let min=Infinity;
 for(let e of entities){
 let d=distance(e);
 if(e.type==='wormhole'&&d<50){warp(e.zone==='NEON'?'SOL':'NEON');return}
 if(d<(e.type==='satellite'?60:e.r+300)&&d<min){near=e;min=d}
 }}
 extensionUpdate();camera(.1);syncHUD()
}
const stars=Array.from({length:350},()=>[Math.random(),Math.random(),.04+Math.random()*.27,Math.random()*6]);
function background(){
 let g=ctx,k=Math.max(width/2400,height/1500)*1.1;
 g.fillStyle='#020612';g.fillRect(0,0,width,height);
 if(sky.naturalWidth)g.drawImage(sky,(width-2400*k)*.5-40*Math.sin(cam.x*.00035),(height-1500*k)*.5-23*Math.sin(cam.y*.0005),2400*k,1500*k);
 if(currentUniverseId!=='SOL'){
 g.fillStyle=currentUniverseId==='NEON'?'#59005660':'#31075b44';g.fillRect(0,0,width,height)
 }
 let mod=(x,w)=>(x%w+w)%w;g.fillStyle='white';
 for(let [x,y,z,t] of stars){
 g.globalAlpha=.48+.28*Math.sin(t+clock*.6);
 g.fillRect(mod(x*width-cam.x*z,width),mod(y*height-cam.y*z,height),z*6,z*6)
 }
 g.globalAlpha=1
}
function drawRadar(){
 let g=radar;g.clearRect(0,0,180,180);g.save();g.translate(90,90);
 for(let r of [85,58,29]){
 g.beginPath();g.arc(0,0,r,0,TAU);g.strokeStyle=r===85?'#60dec599':'#66b8e055';g.lineWidth=2;g.stroke();
 if(r===85){g.fillStyle='#0a1e2bbd';g.fill();g.clip()}
 }
 g.fillStyle='#6cafda46';g.fillRect(-90,-1,180,2);g.fillRect(-1,-90,2,180);
 for(let e of entities){
 let d=Math.max(24,distance(e)/78);g.fillStyle=e.color;g.beginPath();g.arc((e.x-rocket.x)/d,(e.y-rocket.y)/d,clamp(e.r*.038,2,7),0,TAU);g.fill()
 }
 g.rotate(rocket.angle);g.fillStyle='#76ffe8';g.beginPath();g.moveTo(12,0);g.lineTo(-8,-8);g.lineTo(-4,0);g.lineTo(-8,8);g.fill();g.restore()
}
// Show a few useful bearings even when the ship is far outside the chart.
function directions(g,X,Y){
 const labels=[],mx=width/2,my=height/2;
 for(let e of [...entities].sort((a,b)=>distance(a)-distance(b))){
  let dx=X(e)-mx,dy=Y(e)-my;
  let k=Math.min((mx-62)/Math.abs(dx),(my-Math.min(my*.54,portrait?180:122))/Math.abs(dy));
  if(k>=1||k<=0||Math.abs(dx)<mx&&Math.abs(dy)<my)continue;
  let x=mx+dx*k,y=my+dy*k;
  if(labels.some(p=>Math.abs(p.x-x)<112&&Math.abs(p.y-y)<50)||Math.abs(x-mx)<125&&y<height*.25)continue;
  labels.push({x,y});g.save();g.translate(x,y);g.fillStyle=e.color;
  g.save();g.rotate(Math.atan2(dy,dx));g.beginPath();g.moveTo(9,0);g.lineTo(-6,-6);g.lineTo(-3,0);g.lineTo(-6,6);g.fill();g.restore();
  g.textAlign='center';g.fillStyle='#daeafe';g.font='600 12px Space,sans-serif';g.shadowColor='#020714';g.shadowBlur=6;g.fillText(e.name,0,22);g.restore();
  markers.push({x,y:y+8,r:29,e});
  if(labels.length===(portrait?3:5))break
 }
}
function draw(){
 background();markers=[];
 let g=ctx,z=cam.z,X=e=>(e.x-cam.x)*z,Y=e=>(e.y-cam.y)*z;
 if(currentUniverseId==='SOL'){
 for(let r of [195,244,257]){
 g.strokeStyle='#c0e0ff36';g.beginPath();g.arc(X(by.earth),Y(by.earth),r*z,0,TAU);g.stroke()
 }}
 let visible=entities.filter(e=>Math.abs(X(e)-width*.5)<width*.5+e.r*z*2.4&&Math.abs(Y(e)-height*.5)<height*.5+e.r*z*2.4);
 for(let e of visible){
 let x=X(e),y=Y(e),r=e.r*z;
 if(view===by.earth&&![by.earth,by.iss,by.hubble,by.moon].includes(e))continue;
  if(view&&e!==view&&view.id!=='earth'&&currentUniverseId!=='NEON'){
   g.save();g.globalAlpha=.22;planet(g,e,x,y,r);g.restore();continue
  }
  planet(g,e,x,y,r);markers.unshift({x,y,r:Math.max(r,19),e});
 if(e===view||view&&view.id!=='earth'||portrait&&view&&e.type==='satellite')continue;
 if(view&&e.id!=='moon'&&e.type!=='satellite')continue;
 let top=y+r+21;
 if(top>height*.87||top<height*.16||x<26||x>width-26)continue;
 g.save();g.textAlign='center';g.fillStyle='#d5e5f9';g.shadowBlur=6;g.shadowColor='#030916';g.font='600 13px Space, sans-serif';g.fillText(e.name,x,top);g.restore();
 markers.unshift({x,y:top-5,r:22,e})
 }
 if(view){
 let grad=portrait?g.createLinearGradient(0,height*.44,0,height*.78):g.createLinearGradient(0,0,width*.51,0);
 grad.addColorStop(0,portrait?'#01071500':'#010715a6');grad.addColorStop(1,portrait?'#010715cc':'#01071500');g.fillStyle=grad;g.fillRect(0,0,width,height)
 }
 for(let p of particles){g.globalAlpha=Math.min(1,p.life/20);g.fillStyle=p.color;g.fillRect(X(p),Y(p),2,2)}g.globalAlpha=1;
 g.save();g.scale(z,z);extensionDraw();g.restore();
 if(!view&&!target)directions(g,X,Y);
 ship(g,X(rocket),Y(rocket),rocket.angle,portrait?.78:view?1.27:1,Math.min(1,Math.hypot(rocket.vx,rocket.vy)/12));
 if(drag?.moved){
 let d=Math.max(1,Math.hypot(drag.dx,drag.dy)/80);
 g.strokeStyle='#7bffe2aa';g.fillStyle='#79f9dc66';g.beginPath();g.arc(drag.x,drag.y,80,0,TAU);g.stroke();g.beginPath();g.arc(drag.x+drag.dx/d,drag.y+drag.dy/d,17,0,TAU);g.fill()
 }
 let fade=g.createLinearGradient(0,0,0,height);
 fade.addColorStop(0,'#0206119c');fade.addColorStop(.15,'#02061100');fade.addColorStop(.83,'#02061100');fade.addColorStop(1,'#0206118a');
 g.fillStyle=fade;g.fillRect(0,0,width,height);
 drawRadar()
}
let last=0,acc=0;
function frame(now){
 acc+=Math.min(90,now-last);last=now;
 if(!modal.open&&document.visibilityState==='visible'){
 while(acc>=1000/60){update();acc-=1000/60}
 draw()
 }else acc=0;
 requestAnimationFrame(frame)
}

