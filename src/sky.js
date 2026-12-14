function backdrop(){
 const c=document.createElement('canvas'),w=c.width=2400,h=c.height=1500,g=c.getContext('2d'),im=g.createImageData(w,h),p=im.data;
 let seed=317;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 let a=Float32Array.from({length:65536},rnd)
 function n(x,y){let i=Math.floor(x),j=Math.floor(y);x-=i;y-=j;x*=x*(3-2*x);y*=y*(3-2*y);let ix=i&255,ii=(i+1)&255,u=(j&255)<<8,v=((j+1)&255)<<8;return (a[u+ix]*(1-x)+a[u+ii]*x)*(1-y)+(a[v+ix]*(1-x)+a[v+ii]*x)*y}
 function f(x,y,s=.55){let sum=0,b=1;for(let i=0;i<9;i++){sum+=b*(n(x,y)-.5);b*=s;let t=x*1.72+y*1.1;y=y*1.72-x*1.1;x=t}return sum}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let u=x/w,v=y/h,i=(y*w+x)*4,dx=4*u,dy=2.5*v,q=f(dx+3,dy),k=f(dx+17,dy+q*.5),a=f(dx+q*.68,dy+k*.66,.63);
 let diag=v-.98+.84*u+.19*q, band=Math.exp(-diag*diag*23);
 let dust=Math.pow(Math.max(0,.52+a*.78+k*.22),2.65)*band;
 let cloud=Math.max(0,.46+q+k*.65)*(.34+band*.5),purple=Math.min(1,Math.max(0,1.3-1.6*u+q*.55));
 let lum=(1-Math.exp(-dust*1.45))*.9,fade=Math.min(1,.24+u*1.4)*Math.min(1,Math.sin(v*Math.PI)+.3),grain=(rnd()-.5)*(3+lum*12);
 p[i]=2+fade*(cloud*(6+18*purple)+lum*(29+41*purple)+band*6)+grain;
 p[i+1]=6+fade*(cloud*16+lum*(61-28*purple)+band*12)+grain;
 p[i+2]=15+fade*(cloud*40+lum*(97-16*purple)+band*22)+grain;
 p[i+3]=255
 }
 g.putImageData(im,0,0);
 for(let i=0;i<19000;i++){
 let x=rnd()*w,y=rnd()*h;if(i>8500)y=h*(.98-.84*x/w+(rnd()+rnd()+rnd()-1.5)*.24);
 let z=rnd()**8,r=.22+.96*z,col=['179,207,255','255,245,219','196,230,255','244,247,255'][i%4];
 g.fillStyle='rgba('+col+','+(.08+rnd()*.44+z*.37)+')';g.beginPath();g.arc(x,y,r,0,7);g.fill();
 if(z>.95){let l=6+rnd()*8,d=g.createRadialGradient(x,y,0,x,y,l);d.addColorStop(0,'rgba('+col+',.52)');d.addColorStop(.24,'rgba(97,168,255,.16)');d.addColorStop(1,'transparent');g.fillStyle=d;g.fillRect(x-l,y-l,2*l,2*l)}
 }
 return c.toDataURL('image/webp',.94)
}
