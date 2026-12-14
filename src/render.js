const $=id=>document.getElementById(id),PI=Math.PI,TAU=PI*2,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const atlas=/*maps*/,sheets={},sprites={},sky=new Image(),mosaikImg=new Image();
sky.src='@sky@';mosaikImg.src=SVG_DATA;
function surface(w,h=w){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function texture(id){
 if(!atlas[id])return;
 if(!sheets[id]){
 let img=new Image();img.src=atlas[id];
 sheets[id]=img.decode().then(()=>{let g=surface(img.width,img.height).getContext('2d');g.drawImage(img,0,0);return {w:img.width,h:img.height,p:g.getImageData(0,0,img.width,img.height).data}})
 }return sheets[id]
}
const textures={};
async function prepare(k){if(textures[k])return;let img=await texture(k);if(img)textures[k]=img}
const sample=(t,u,v)=>4*((Math.floor(u*t.w)&(t.w-1))+Math.min(t.h-1,Math.floor(v*t.h))*t.w);
function glow(g,x,y,r,col,amount=.6){
 let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,col);l.addColorStop(1,col+'00');g.save();g.globalAlpha*=amount;g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
}
function ball(e,d,turn=0){
 let id=e.id,t=textures[id==='proxima'?'mars':id],earth=id==='earth',sun=id==='sun',c=surface(d),g=c.getContext('2d'),im=g.createImageData(d,d),p=im.data;
 let cl=textures.clouds,nt=textures.nightmap;
 let offset=.5+turn+(earth?.075:id==='jupiter'?.06:0),tilt=earth?.34:.105,cs=Math.cos(tilt),sn=Math.sin(tilt);
 for(let y=0;y<d;y++)for(let x=0;x<d;x++){
 let X=(x+.5)*2/d-1,Y=(y+.5)*2/d-1,q=1-X*X-Y*Y;if(q<0)continue;
 let Z=Math.sqrt(q),U=(offset+Math.atan2(X,Z*cs+Y*sn)/TAU+100)%1,V=.5+Math.asin(Y*cs-Z*sn)/PI;
 let a=sample(t,U,V),i=(y*d+x)*4;
 let l=-.825*X-.436*Y+.32*Z,light=Math.pow(clamp(l*1.12+.09),.64),edge=(1-Z)**3,air=edge*(.08+clamp(l+.24));
 let red=t.p[a],green=t.p[a+1],blue=t.p[a+2];
 if(earth){
 let cloud=cl.p[sample(cl,U,V)]/255,night=sample(nt,U,V),lit=clamp(.65-l*4),spark=Math.max(0,nt.p[night]-14)*lit*1.65;
 let sea=blue>red*1.48,shine=sea?Math.pow(clamp(-.51*X-.27*Y+.814*Z),32)*52:0;
 cloud=clamp((cloud-.06)*1.48);
 red=(sea?red*.68:red*1.18)*(1-cloud)+cloud*260;
 green=(sea?green*1.39:green*1.16)*(1-cloud)+cloud*267;
 blue=(sea?blue*1.7:blue*1.03)*(1-cloud)+cloud*275;
 let haze=light*(1-Z)**1.35;
 p[i]=red*light+spark+air*100+shine+haze*19+2;
 p[i+1]=green*light+spark*.69+air*212+shine+haze*55+6;
 p[i+2]=blue*light+spark*.32+air*350+shine+haze*100+15+edge*27;
 }else if(sun){
 p[i]=255;p[i+1]=green*1.12+15;p[i+2]=green*.49
 }else{
 let lit=.062+light*1.1;
 p[i]=red*lit+air*60+2;p[i+1]=green*lit+air*73+3;p[i+2]=blue*lit+air*110+8;
 }
 p[i+3]=255*clamp(q*d/3)
 }g.putImageData(im,0,0);return c
}
function special(e){
 let c=surface(800),g=c.getContext('2d'),id=e.id;g.translate(400,400);
 if(id==='m51'){
 let seed=123,rnd=()=>((seed=seed*16807%2147483647)/2147483647);g.rotate(-.43);g.scale(1,.83);
 g.globalCompositeOperation='lighter';
 for(let i=0;i<47000;i++){
 let r=rnd()**.85*320,a=r*.017+PI*(i%2)+.32*(rnd()+rnd()+rnd()-1.5)+.19*Math.sin(r*.044);
 let x=r*Math.cos(a)+(rnd()+rnd()-1)*62,y=r*Math.sin(a)+(rnd()+rnd()-1)*62;
 let z=rnd();glow(g,x,y,z<.7?1.9:9,z>.97?'#ff446e':r<67?'#ffc68a':'#76baff',(.1+rnd()*.27)*(1-.68*r/320))
 }
 for(let [x,y,r] of [[0,0,82],[176,-283,52]]){glow(g,x,y,r*1.6,'#ffb078',.36);glow(g,x,y,r,'#ffd3a3');glow(g,x,y,r/2,'#fffada',1)}
 }else if(id==='sgr'||id==='bh'||e.type==='wormhole'){
 let col=id==='sgr'?'#ff9040':e.color==='#fff'?'#b772ff':'#e669ff';g.rotate(-.24);
 glow(g,0,0,400,col,.37);
 for(let j=0;j<2;j++){
 for(let i=0;i<145;i++){
 let r=148+i*1.67;g.strokeStyle=i%4?col:'#fff3df';g.lineWidth=i%8?1.6:4;g.globalAlpha=(1-i/145)**2*.9;g.beginPath();g.ellipse(0,0,r,j?r*.145:r,0,j?0:PI,j?PI:TAU);g.stroke()
 }g.globalAlpha=1;if(!j){g.fillStyle='#010008';g.beginPath();g.arc(0,0,145,0,TAU);g.fill()}
 }
 }else if(id==='hubble'){
 g.rotate(.63);
 for(let side of [-1,1]){
  g.save();g.scale(1,side);
  g.fillStyle='#b59461';g.fillRect(-97,84,21,94);
  g.fillStyle='#e3c88e';g.fillRect(-218,158,267,188);
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
   g.fillStyle=(i+j)%3?'#28558e':'#437db8';g.fillRect(-214+i*33,162+j*30,30,27)
  }
  g.restore()
 }
 let tube=g.createLinearGradient(0,-123,0,123);
 for(let [k,col] of [[0,'#33485d'],[.25,'#ffffff'],[.37,'#e5f4ff'],[.62,'#95a8bd'],[1,'#202736']])tube.addColorStop(k,col);
 g.fillStyle=tube;g.fillRect(-284,-127,302,254);g.fillRect(-8,-98,281,196);
 for(let x of [-262,-173,-71,-12,54,184,257]){
  g.fillStyle='#435469';let h=x<0?127:98;g.fillRect(x,-h,9,h*2)
 }
 g.fillStyle='#c9ddec';g.beginPath();g.ellipse(273,0,35,98,0,0,TAU);g.fill();
 g.fillStyle='#051326';g.beginPath();g.ellipse(278,0,28,88,0,0,TAU);g.fill();
 g.rotate(-.53);g.fillStyle='#ddefff';g.fillRect(167,20,78,11);
 }else if(e.type==='station'||e.type==='satellite'){
 g.rotate(-.45);g.scale(1.3,1.3);g.fillStyle='#c8dcef';g.fillRect(-255,-9,510,18);
 for(let s of [-1,1])for(let t of [-1,1]){g.save();g.scale(s,t);g.fillStyle='#d5bc8e';g.fillRect(82,26,164,159);g.fillStyle='#28558f';for(let i=0;i<5;i++)for(let j=0;j<6;j++)g.fillRect(86+i*32,30+j*25,28,23);g.restore()}
 let l=g.createLinearGradient(-54,0,54,0);l.addColorStop(0,'#526886');l.addColorStop(.33,'#f8feff');l.addColorStop(1,'#6e8093');g.fillStyle=l;
 for(let i=-2;i<3;i++)g.fillRect(i===0?-72:-50,i*55-26,i===0?144:100,51);
 if(e.type==='station'){g.strokeStyle=e.color;g.lineWidth=15;g.beginPath();g.arc(0,0,242,0,TAU);g.stroke()}
 }else if(id==='mosaik'&&mosaikImg.naturalWidth)g.drawImage(mosaikImg,-365,-365,730,730);
 else {let l=g.createRadialGradient(-140,-164,8,0,0,383);l.addColorStop(0,'#fff');l.addColorStop(.4,e.color);l.addColorStop(1,'#070019');g.fillStyle=l;g.beginPath();g.arc(0,0,378,0,7);g.fill()}
 return c
}
function sprite(e){
 if(!sprites[e.id]){
 if(atlas[e.id]||e.id==='proxima'){
 if(!textures[e.id==='proxima'?'mars':e.id]||e.id==='earth'&&(!textures.clouds||!textures.nightmap))return;
 sprites[e.id]=ball(e,e.id==='earth'?1080:640)
 }else sprites[e.id]=special(e)
 }return sprites[e.id]
}
function planet(g,e,x,y,r,img){
 img=img||sprite(e);if(!img)return;
 g.save();g.translate(x,y);
 let earth=e.id==='earth',ring=e.id==='saturn'||e.id==='uranus',sun=e.id==='sun';
 if(ring)g.rotate(e.id==='saturn'?-.35:1.26);
 function rings(front){
 for(let i=0;i<112;i++){
 let k=1.19+i*.01;
 if(i>74&&i<81||e.id==='uranus'&&i%27)continue;
 g.strokeStyle='rgba(233,216,185,'+((i<20?.16:i<75?.61:.4)+Math.sin(i*15)*.13)+')';g.lineWidth=r*.011;
 g.beginPath();g.ellipse(0,0,k*r,k*r*.242,0,front?0:PI,front?PI:TAU);g.stroke()
 }}
 if(ring)rings(false);
 if(e.radius||e.id==='proxima'){
 let a=g.createRadialGradient(0,0,r*.98,0,0,r*(sun?1.9:1.38));
 a.addColorStop(0,earth?'#57cfff':e.color+'a1');a.addColorStop(.09,earth?'#187cff82':e.color+'46');a.addColorStop(.4,earth?'#096df02c':e.color+'14');a.addColorStop(1,e.color+'00');
 g.fillStyle=a;g.fillRect(-2*r,-2*r,r*4,r*4);
 if(earth){glow(g,-r*.54,-r*.83,r*.65,'#37aeff',.46);glow(g,-r*.55,-r*.836,r*.21,'#c6fbff',.72)}
 }
 g.drawImage(img,-r,-r,r*2,r*2);
 if(ring)rings(true);
 g.restore()
}
function ship(g,x,y,angle,s,power){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
 let boost=rocket.speedMult>1?'#bd68ff':'#48eaff';
 g.save();g.translate(-16,0);g.scale(2.6+power*2,.68);glow(g,0,0,15,boost,.65);glow(g,-2,0,7,'#e1ffff',1);g.restore();
 function poly(points,col){g.fillStyle=col;g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.closePath();g.fill()}
 let grad=g.createLinearGradient(0,-8,0,8);grad.addColorStop(0,'#7096b6');grad.addColorStop(.32,'#fff');grad.addColorStop(.58,'#bcd5ef');grad.addColorStop(1,'#314563');
 for(let sign of [1,-1]){
 g.save();g.scale(1,sign);
 poly([11,3,-14,18,-18,18,-12,6],sign>0?'#889ab6':'#deecf9');
 poly([5,6,-14,14,-11,6],'#253a58');poly([-6,11,-17,20,-11,12],boost);
 g.fillStyle='#263a5b';g.fillRect(-17,5,14,4);g.fillStyle=boost;g.fillRect(-18,5,2,4);g.restore()
 }
 poly([-16,-6,9,-5,26,0,9,5,-16,6],grad);
 poly([3,0,9,-3,17,0,9,3],'#163654');poly([5,-1,10,-2,15,0],boost);
 poly([-18,0,3,-1,-11,3],'#4b6685');g.fillStyle='#cfffff';g.fillRect(-18,-4,2,8);
 g.restore()
}

