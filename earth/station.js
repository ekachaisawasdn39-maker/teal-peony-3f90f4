(()=>{
 const el=id=>document.getElementById(id), panel=el('station'), screen=el('skycam'), g=screen.getContext('2d',{alpha:false});
 const PI=Math.PI, tau=PI*2, clamp=(v,l=0,h=1)=>Math.min(h,Math.max(l,v)), mix=(a,b,f)=>a+(b-a)*f;
 function s(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
 const color=(a,b,f)=>'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],clamp(f)))).join(',')+')';
 const photo=url=>{
   const p=new Image();
   p.decoding='async';
   p.fetchPriority='low';
   p.dataset.source=url;
   return p
 };
 const land=photo('earth/shore.png'),high=photo('earth/range.png'),moon=photo('earth/moon.jpeg');
 const farRange=photo('earth/valley.png'),basin=photo('earth/lake.png');
 const scenery=[land,high,moon,farRange,basin];
 const progressBox=el('mountainLoad'), retryBtn=el('retryMountain');
 let attempt=0;
 function loadScenery(retry,report=()=>{}){
  let loaded=0;
  return Promise.all(scenery.map(async p=>{
    if(!p.src)p.src=p.dataset.source;
    if(retry)p.fetchPriority='high';
    if(retry&&p.complete&&!p.naturalWidth)p.src=p.src;
    if(!p.complete){
     await new Promise(resolve=>{
       const done=()=>{p.removeEventListener('load',done);p.removeEventListener('error',done);resolve()};
       p.addEventListener('load',done);p.addEventListener('error',done);
       if(p.complete)done()
     })
    }
    if(!p.naturalWidth)return false;
    report(++loaded);return true
  })).then(flags=>flags.every(Boolean))
 }
 
 const make=(w,h)=>{const b=document.createElement('canvas');b.width=w;b.height=h;return b};
 let seed=24953;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const points=Array.from({length:1240},()=>[rand(),rand(),.25+rand()**5*1.15,.19+rand()*.68]);
 function disk(b,x,y,r,c){b.fillStyle=c;b.beginPath();b.arc(x,y,r,0,tau);b.fill()}
 function glow(b,x,y,r,stops){
  let gr=b.createRadialGradient(x,y,0,x,y,r);
  for(let [p,c] of stops)gr.addColorStop(p,c);
  disk(b,x,y,r,gr)
 }
 function haze(){
  const b=make(560,350),d=b.getContext('2d'),o=d.createImageData(b.width,b.height),v=o.data;
  const values=Float32Array.from({length:65536},rand);
  function fog(x,y){
   const X=Math.floor(x),Y=Math.floor(y),u=s(0,1,x-X),w=s(0,1,y-Y);
   const get=(j,k)=>values[((Y+k)&255)*256+((X+j)&255)];
   return mix(mix(get(0,0),get(1,0),u),mix(get(0,1),get(1,1),u),w)
  }
  for(let y=0;y<b.height;y++)for(let x=0;x<b.width;x++){
   let u=x/b.width,q=y/b.height,n=0,scale=4.3;
   for(let i=0;i<7;i++){n+=fog(12+u*scale,7+q*scale*.76)*(.48*.56**i);scale*=2.12}
   let k=(x+y*b.width)*4;
   let a=s(1,.18,Math.hypot(2*u-1,2*q-1))*s(.21,.7,n);
   let z=clamp((n+.2-q*.35)*1.4);
   v[k]=146+109*z;v[k+1]=175+80*z;v[k+2]=201+54*z;v[k+3]=255*a
  }
  d.putImageData(o,0,0);return b
 }
 let fog,glaciers=[],disc;
 function prepare(){
  if(disc&&glaciers.length===3)return;
  glaciers=[];disc=null;
  if(!fog)fog=haze();
  for(let [fill,deep] of [['#ffffff',0],['#779ac9',.22],['#4d6892',.48]]){
   let c=make(land.width,land.height),b=c.getContext('2d');b.drawImage(land,0,0);
   if(deep){
    b.globalCompositeOperation='multiply';b.fillStyle=fill;b.fillRect(0,0,c.width,c.height);
    b.globalCompositeOperation='source-atop';b.fillStyle='rgba(2,13,33,'+deep+')';b.fillRect(0,0,c.width,c.height);
    b.globalCompositeOperation='destination-in';b.drawImage(land,0,0)
   }
   glaciers.push(c)
  }
  disc=make(700,700);let b=disc.getContext('2d');
  b.beginPath();b.arc(350,350,350,0,tau);b.clip();
  b.drawImage(moon,50,50,924,924,0,0,700,700)
 }
 let w,h,aspect,short,active=false,flight=0,direction=1,last=0,scale=1,goal=1,panX=0,panY=0;
 let progress=0,running=true,lunar=false,speed=1,night=0,origin,wait=0,ready=false,done=false,autoHold=true;
 let frameHandle,prevSize='',atReturn=0;
 const stages=['初亏','食既','食甚','生光','复圆'];
 const dock=panel.querySelector('.lower');
 let dockHeight=0;
 new ResizeObserver(()=>{dockHeight=dock.offsetHeight}).observe(dock);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){
  const key=innerWidth+'x'+innerHeight;
  if(prevSize===key)return;
  prevSize=key;const dpr=Math.min(2,devicePixelRatio,Math.sqrt(2850000/(innerWidth*innerHeight)));
  screen.width=w=Math.round(innerWidth*dpr);screen.height=h=Math.round(innerHeight*dpr);
  short=Math.min(w,h);aspect=w/h;g.imageSmoothingEnabled=true
 }
 // Local contact times in Bhutan (UTC+6), counted from midnight of the first day.
 const events=[
  {day:'2009.07.22',times:[21649,25079,25165,25253,29079],ratio:1.068,impact:.047,
   tips:['月缘刚触到太阳','最后一线阳光消失','月影笼罩山谷，日冕显现','第一缕阳光重现','太阳恢复完整']},
  {day:'2025.09.07',times:[80822,84641,87103,89567,93386],ratio:.7364*3600/969.8,impact:.2720*3600/969.8,
   tips:['月面开始进入地球本影','整个月面进入地球本影','穿过大气的红光照亮月面','月面一侧重新变亮','月面完全离开地球本影']}
 ];
 function sample(t,isMoon=lunar){
  const event=events[+isMoon],n=Math.min(3,Math.floor(4*t));
  let fraction=t*4-n;
  const R=event.ratio,b=event.impact;
  const outside=Math.sqrt((1+R)**2-b*b),inside=Math.sqrt((R-1)**2-b*b);
  const contact=[-outside,-inside,0,inside,outside];
  // Match the limb velocity on both sides of each solar contact. The clock,
  // diagram and sky share this continuous mapping, including when scrubbing.
  if(!isMoon&&(n===0||n===3)){
    const u=n===0?1-fraction:fraction;
    const slope=inside/(outside-inside);
    const travel=u*(slope+(1-slope)*u);
    fraction=n===0?1-travel:travel;
  }
  const offset=mix(contact[n],contact[n+1],fraction);
  const time=Math.round(mix(event.times[n],event.times[n+1],fraction));
  const D=Math.hypot(offset,b);
  let covered=0;
  if(D<=R-1+1e-8)covered=1;
  else if(D<1+R-1e-8){
   const x=clamp((D*D+1-R*R)/(2*D),-1,1);
   covered=clamp((Math.acos(x)+R*R*Math.acos(clamp((D-x)/R,-1,1))-D*Math.sqrt(1-x*x))/PI)
  }
  return {offset,b,D,R,time,covered,day:time>=86400?'2025.09.08':event.day}
 }
 function clock(sec){
  return [Math.floor(sec/3600)%24,Math.floor(sec/60)%60,sec%60].map(v=>String(v).padStart(2,'0')).join(':')
 }
 // A two-dimensional polar brightness field for coronal plumes. Illumination
 // is built once, independent of the apparent Moon's subsequent motion.
 let plasma,skyStars,lightMask;
 function solarWind(){
   const n=1080,k=make(n,n),ctx=k.getContext('2d'),pixels=ctx.createImageData(n,n),a=pixels.data;
   const count=4096,streams=new Float32Array(count);
   for(let j=0;j<count;j++)streams[j]=.12+rand()**3;
   const wave=(u,step)=>{
    const q=u*count/step,p=Math.floor(q),i=p*step;
    return mix(streams[i&4095],streams[(i+step)&4095],s(0,1,q-p))
   };
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
     const x=(i-n/2)*10/n,y=(j-n/2)*10/n,d=Math.sqrt(x*x+y*y);
     if(d>5||d<.955)continue;
     const h=Math.max(0,d-1),phi=Math.atan2(y,x),u=phi/tau+.52+.011*Math.sin(3*phi+.48)*h/(1+h);
     const lobe=.76+.18*Math.cos(2*phi-.25)+.19*Math.cos(5*phi)+.12*Math.sin(8*phi-.8);
     const radial=.20+wave(u,256)*.6+wave(u,64)*.61+wave(u,16)*.47+wave(u,4)*.32;
     const k0=(.81*Math.exp(-h*9)+(.27+.6*radial)*Math.exp(-h*2.15/lobe)+.215*Math.exp(-h*1.1))*(1-s(2.5,4,h));
     const z=(j*n+i)*4;
     a[z]=255-30*s(.08,1.5,h);a[z+1]=247;a[z+2]=226+29*s(0,.64,h);
     a[z+3]=255*clamp(k0)
   }
   ctx.putImageData(pixels,0,0);return k
 }
 function galaxy(){
  const layer=make(2200,1250),b=layer.getContext('2d');
  for(let j=0;j<18500;j++){
    let x=rand(),y=rand();
    const band=j<13500;
    if(band)x=.89-y*.64+.16*(rand()+rand()+rand()-1.5)+.019*Math.cos(y*25);
    const brightness=rand()**5;
    b.globalAlpha=band?.065+brightness*.18:.19+brightness*.57;
    const sz=(band?.27:.42)+(band?.56:1.32)*brightness;
    b.fillStyle=['#e6f3ff','#a6cbff','#ffdda2','#fff'][j%4];
    b.fillRect(x*2200,y*1250,sz,sz)
  }
  b.globalAlpha=1;return layer
 }
 function solar(x,y,r,t,ts){
  const {offset,b,R,D,covered}=sample(t,false),missing=D-(R-1);
  const shine=1-covered;
  // A dim corona persists while the first photospheric sliver grows.
  const total=1-s(0,.19,missing);
  const burst=s(-.004,0,missing)*(1-s(.004,.105,missing));
  const halo=shine**.38;
  if(!plasma&&total>0)plasma=solarWind();
  g.save();
  const fade=g.globalAlpha;
  g.translate(x,y);g.rotate(1.20);
  if(total>0){
    g.globalAlpha=fade*total*.34;g.drawImage(plasma,-5*r,-5*r,10*r,10*r);
    for(let j=0;j<7;j++){
      const a=[.15,.18,1.52,2.92,4.38,4.42,5.68][j];
      const xx=Math.cos(a)*r,yy=Math.sin(a)*r;
      glow(g,xx,yy,r*.093,[[0,'#fff3d9'],[.4,'#ff5e48cc'],[1,'#ef343400']])
    }
  }
  if(shine>0){
    g.globalAlpha=fade*halo;
    glow(g,0,0,7.8*r,[[0,'#fffbedec'],[.135,'#fff8daba'],[.24,'#fff0c742'],[.58,'#ffe5a21a'],[1,'#ffd79000']])
  }
  if(!lightMask)lightMask=make(720,720);
  const ctx=lightMask.getContext('2d');
  ctx.clearRect(0,0,720,720);
  glow(ctx,360,360,358,[[0,'#ffffff'],[.8,'#fffde6'],[1,'#ffd691']]);
  ctx.globalCompositeOperation='destination-out';
  disk(ctx,360+offset*358,360+b*358,R*358,'#000');
  ctx.globalCompositeOperation='source-over';
  if(total>0){
    g.globalAlpha=fade*total;
    disk(g,r*offset,r*b,r*R,'#07101c')
  }
  g.globalAlpha=fade;
  if(shine>0)g.drawImage(lightMask,-r,-r,2*r,2*r);
  if(burst>0){
   g.globalAlpha=fade*burst*.94;
   const angle=Math.atan2(-b,-offset),dx=Math.cos(angle)*r,dy=Math.sin(angle)*r;
   glow(g,dx,dy,r*(1.35+.55*s(0,.04,missing)),[[0,'#fff'],[.075,'#ffffea'],[.26,'#ffdc9ba5'],[1,'#fbc77d00']]);
   for(let j=-4;j<=4;j++){
    const phi=angle+j*.066;
    disk(g,Math.cos(phi)*r,Math.sin(phi)*r,r*(j===0?.072:.008+.019*points[j+20][0]),'#fffef7')
   }
  }
  g.restore()
 }
 function lunarDisk(x,y,r,t){
  const {offset,b,R,covered}=sample(t,true);
  g.save();g.translate(x,y);g.rotate(.15);
  const alpha=g.globalAlpha;
  g.globalAlpha=alpha*(1-covered*.88);
  glow(g,0,0,5*r,[[0,'#e6f0ff89'],[.23,'#a8caff46'],[.55,'#aad0ff0e'],[1,'#93b0ff00']]);
  g.globalAlpha=alpha;
  g.beginPath();g.arc(0,0,r,0,tau);g.clip();
  g.drawImage(disc,-r,-r,2*r,2*r);
  g.globalCompositeOperation='multiply';
  const penumbra=(1.2655/.7364),d=r*R;
  const shadow=g.createRadialGradient(offset*r,-b*r,0,offset*r,-b*r,d*penumbra);
  for(const [pos,c] of [[0,'#4a1115'],[.30,'#8c301e'],[.57,'#c6582b'],[.82,'#e68d51'],[.952,'#fcb17b'],[1,'#d1a590'],[1.067,'#aca8af'],[1.24,'#dce0e9'],[penumbra,'#fff']])shadow.addColorStop(pos/penumbra,c);
  g.fillStyle=shadow;g.fillRect(-r,-r,2*r,2*r);g.restore()
 }

 function drawSky(ts,p){
  const covered=sample(progress,false).covered;
  // Keep twilight through the diamond ring and restore daylight over several seconds.
  const visible=1-covered;
  const peak=1-(.32*visible+.68*s(0,.52,visible));
  const lunarShadow=sample(progress,true).covered;
  const e=peak*(1-night),a=night,dim=clamp(e+a);
  const reveal=s(.786,1,p),flyHeight=(1-reveal);
  const width=Math.max(w*1.09,h*1.90)*(1-.043*flyHeight),height=Math.min(h*.86,width*land.height/land.width);
  let left=(w-width)*.5,top=h*1.008-height-flyHeight*h*.014;
  // Keep a strip of lake above the controls without scaling the mountains.
  if(!panel.classList.contains('bare')){
   const free=h*(1-dockHeight/innerHeight);
   top-=reveal*clamp(top+.703*height-free+.09*h,0,.14*h);
  }
  const orbit=sample(progress,lunar), f=lunar?(orbit.time-80822)/12564:(orbit.time-21649)/7430;
  const cx=w*(aspect<1?.55:.604)+w*(lunar?.137:.063)*(f-.5),
   cy=h*((aspect<1?.356:.319)-(lunar?.071*Math.sin(f*PI):.111*f))+flyHeight*h*.04;
  const r=short*(aspect<1?.052:.038);
  const horizon=clamp((top+height*.52)/h,.42,.78);
  g.save();
  
  const z=1+(scale-1)*reveal,track=s(1,4,z);
  let ox=clamp(cx*(1-z)+track*(w*.50-cx)+panX*reveal,w-(left+width)*z,-left*z);
  let oy=clamp(cy*(1-z)+track*(h*.451-cy)+panY*reveal,Math.min(0,h-(top+height)*z),h*.2);
    g.translate(ox,oy);g.scale(z,z);
  const base=g.createLinearGradient(0,0,0,h);
  const tones=[[0,[16,82,158],[4,18,39],[2,6,20]],[horizon*.54,[76,157,219],[32,64,90],[5,16,41]],[horizon*.85,[166,211,240],[144,133,130],[9,28,59]],[horizon,[241,247,255],[253,173,105],[28,53,83]],[1,[111,157,195],[58,84,115],[8,22,42]]];
  for(let [pos,day,tw,ng] of tones)base.addColorStop(pos,color(day.map((v,j)=>mix(v,tw[j],peak)),ng,a));
  g.fillStyle=base;g.fillRect(-w,-h,3*w,3*h);
  if(a>.002){
   if(!skyStars)skyStars=galaxy();
   g.globalAlpha=a*(.39+.61*lunarShadow)/Math.sqrt(z);g.drawImage(skyStars,-w*.24,-h*.26,w*1.46,h*1.21);g.globalAlpha=1
  }
  if(dim>.07){
   g.fillStyle='#fff';
   for(let j=0;j<points.length;j++){
    const [u,v,size,alpha]=points[j],intensity=a*(.54+.46*lunarShadow)+e**5*(j%73===0?.77:0);
    if(intensity<.01)continue;
    g.globalAlpha=intensity*alpha*(.84+.16*Math.cos(ts*1.35+j));
    let d=Math.max(.62,size*short/710)/Math.pow(z,.78);
    g.fillRect(u*w,v*h*.66-.08*h,d,d)
   }
   g.globalAlpha=1
  }
  if(a<1){g.globalAlpha=1-s(.02,.62,a);solar(cx,cy,r,progress,ts)}
  if(a>0){g.globalAlpha=s(.36,.98,a);lunarDisk(cx,cy,r,progress)}
  g.globalAlpha=1;
  const waterTop=Math.round(top+.703*height);
  if(glaciers[0]){
   g.drawImage(glaciers[0],left,top,width,height);
   if(dim>0){g.globalAlpha=dim;g.drawImage(glaciers[1],left,top,width,height)}
   if(a>0){g.globalAlpha=a*(.69+.31*lunarShadow);g.drawImage(glaciers[2],left,top,width,height)}
   g.globalAlpha=1;
   let start=Math.max(0,Math.ceil(oy+waterTop*z)),end=Math.min(h,Math.floor(oy+(top+.949*height)*z));
   if(start<end){
    g.save();g.resetTransform();
    if(pool.width!==w||pool.height!==h){pool.width=w;pool.height=h} pool.getContext("2d").drawImage(screen,0,start,w,end-start,0,start,w,end-start);
    const inc=Math.max(1,Math.round(h/530));
    for(let y=start;y<end;y+=inc){
     let q=(y-start)/(end-start),off=(Math.sin(y*.29+ts*1.4)+.49*Math.cos(y*.143-ts*2.4))*short*.002*q;
     g.drawImage(pool,0,y,w,inc,off,y,w,inc)
    }
    g.restore();
    g.fillStyle=a>.48?color([217,231,254],[242,144,71],lunarShadow):'#fff2c9';
    for(let j=0;j<82;j++){
     let [u,v]=points[j],yy=waterTop+(.013+.214*u)*height;
     g.globalAlpha=(.08+.21*Math.sin(ts*1.3+v*50)**2)*(1-a*(.27+.39*lunarShadow))*(1-e*.92);
     g.fillRect(cx+(v-.5)*r*u*2.4+Math.sin(ts+j)*r*.17,yy,r*(.08+u*.75),Math.max(1,h/960))
    }
    g.globalAlpha=1
   }
  }
  g.globalAlpha=.15*(1-.75*dim);
  g.drawImage(fog,left+width*(.08+.03*Math.sin(ts*.024)),top+.32*height,width*.27,height*.18);
  g.restore()
 }
 const pool=make(1,1);

 function overcast(p,mid,span,thick){
  const q=(p-mid)/span,alpha=1-s(0,1,Math.abs(q));
  if(alpha<=0)return;
  g.save();
  let light=1-.74*night*s(.54,.78,p);
  g.globalAlpha=alpha*thick;g.fillStyle=color([16,33,51],[210,227,242],light);g.fillRect(0,0,w,h);
  for(let j=0;j<8;j++){
   const u=(q+1)*.5,theta=j*2.4,v=Math.exp(1.16*q+points[j][1]*.67);
   let x=w*(.5+.35*Math.cos(theta)*v),y=h*(.5+.41*Math.sin(theta)*v-.17*q);
   let size=Math.max(w,h)*(.64+.24*u)*v;
   g.globalAlpha=.85*alpha*light;
   g.drawImage(fog,x-size*.5,y-size*.32,size,size*.64)
  }
  g.restore()
 }
 // Pinhole projection of horizontal terrain ribbons. z is measured
// in local units, where the water in the basin is one unit away.
const terrain = [
 {lake:.573, center:.494, sky:.18, focus:.18, maxTravel:.551, fall:.227, pitch:-.001, depth:.52, range:.48},
 {lake:.538, center:.502, sky:.15, focus:.15, maxTravel:.828, fall:.309, pitch:.118, depth:.29, range:.49},
 {lake:.72, center:.494, sky:.145, focus:.145, maxTravel:.56, fall:.254, pitch:.203, depth:.345, range:.575}
];
function ribbon(id,y){
 const m=terrain[id];
 const k=s(m.sky+.026,m.range,y);
 const valleyDepth=.118/(.309-.828*(clamp(y,.15,.49868)-.268));
 const inverse=(id===1?valleyDepth:m.depth+(1-m.depth)*k)+(id===1?.11:.29)*s(m.lake+.053,1,y);
 return {z:1/inverse, elevation:(m.focus-y)/inverse, uv:y}
}
const ribbons=terrain.map((_,id)=>Array.from({length:385},(_,i)=>ribbon(id,i/384)));
function project(id,q,row,drift){
 const m=terrain[id],z=row.z-q*m.maxTravel;
 const focus=m.focus+q*m.pitch;
 const scale=row.z/z;
 const cx=.5+drift/z;
 const top=focus-(row.elevation+q*m.fall)/z;
 return {top,x:Math.min(-.001,Math.max(1.001-scale,cx-m.center*scale)),width:Math.max(1.002,scale)}
}
function terrainPass(id,tex,q,drift,opacity){
 if(opacity<=0||!tex.naturalWidth)return;
 const rows=ribbons[id],bw=Math.max(w,h*1.77778),bh=bw/1.77778;
 // Crop about the lake, keeping the destination in frame on portrait displays.
 const lake=project(id,q,ribbon(id,terrain[id].lake),drift);
 const shiftX=(w-bw)/2,shiftY=(h-bh)*clamp(lake.top,.38,.79);
 const tw=tex.naturalWidth,th=tex.naturalHeight;
 const b=flightLayer.getContext('2d',{alpha:false});
 if(flightLayer.width!==w||flightLayer.height!==h){flightLayer.width=w;flightLayer.height=h}
 let offset=0,from=project(id,q,rows[0],drift),prev=Math.round(shiftY+from.top*bh);
 // The skyline can drop just below the top of the lens as it levels out.
 if(prev>0)b.drawImage(tex,0,0,tw,2,shiftX+from.x*bw,0,from.width*bw,prev+1);
 for(let j=1;j<rows.length;j++){
   const to=project(id,q,rows[j],drift),end=Math.round(shiftY+to.top*bh);
   if(end<=prev)continue;
   if(prev>=h)break;
   if(end>=0){
     const span=th*(j-offset)/384;
     const dx=shiftX+(from.x+to.x)*.5*bw,ww=(from.width+to.width)*.5*bw;
     b.drawImage(tex,0,th*offset/384,tw,span,dx,prev,ww,end-prev)
   }
   offset=j;from=to;prev=end
 }
 if(prev<h)b.drawImage(tex,0,th-1,tw,1,0,prev,w,h-prev);
 // Refine the lake bed as the basin comes into range, independently of the ridgeline.
 if(id===1 && q>.34){
   if(!lakeDetail){
     lakeDetail=make(basin.naturalWidth,basin.naturalHeight);
     const db=lakeDetail.getContext('2d'),dw=lakeDetail.width,dh=lakeDetail.height;
     db.drawImage(basin,0,0);db.globalCompositeOperation='destination-in';
     const mask=db.createLinearGradient(0,dh*.32,0,dh);
     mask.addColorStop(0,'#0000');mask.addColorStop(.38,'#000');mask.addColorStop(.82,'#000');mask.addColorStop(1,'#0000');
     db.fillStyle=mask;db.fillRect(0,0,dw,dh);
     const sides=db.createLinearGradient(0,0,dw,0);
     sides.addColorStop(0,'#0000');sides.addColorStop(.14,'#000');sides.addColorStop(.86,'#000');sides.addColorStop(1,'#0000');
     db.fillStyle=sides;db.fillRect(0,0,dw,dh)
   }
   const size=lake.width*.1718,center=shiftX+(lake.x+lake.width*.502)*bw;
   const lakeY=shiftY+bh*lake.top;
   b.globalAlpha=s(.34,.80,q);
   b.drawImage(lakeDetail,center-bw*size*.494,lakeY-bh*size*.72,bw*size,bh*size);
   b.globalAlpha=1
 }
 g.globalAlpha=opacity;g.drawImage(flightLayer,0,0);g.globalAlpha=1
}
let lakeDetail=null;
const flightLayer=make(1,1),blend=make(1,1);
function wisps(p,mid,length,level,amount){
 const t=(p-mid)/length;
 if(Math.abs(t)>=1)return;
 const soft=(1-s(.03,1,Math.abs(t)))*amount;
 for(let j=0;j<4;j++){
   const z=1.24-.64*t+.11*j;
   const size=Math.max(w,h)*(.96+.12*j)/z;
   const cx=w*(.5+(j%2===0?-1:1)*(.21+.035*j)/z);
   const cy=h*(level+.055*Math.sin(j*4)+.21*t);
   g.globalAlpha=soft*(1-.12*j);
   g.drawImage(fog,cx-size*.5,cy-size*.16,size,size*.32)
 }
 g.globalAlpha=1
}
const duration=10;
const survey=[photo('earth/hfar.jpeg'),photo('earth/hmid.jpeg'),photo('earth/hnear.jpeg')];
const clip=document.createElement('video'),flip=el('flipClip');
clip.muted=true;clip.playsInline=true;clip.preload='auto';
const clipSources=[
 'https://videos.pexels.com/video-files/19279025/19279025-hd_1920_1080_30fps.mp4',
 'https://www.pexels.com/download/video/19279025/',
 'https://videos.pexels.com/video-files/19279025/19279025-hd_1920_1080_29fps.mp4'
];
let clipIndex=0,reverseClip=false,hasFrame=false,fadeStart=0,clipVisible=false;
function nextClip(){
 hasFrame=false;clipVisible=false;
 if(active&&clipIndex<clipSources.length)clip.src=clipSources[clipIndex++];
 lastPause=-1
}
clip.onerror=nextClip;
clip.onloadeddata=clip.onseeked=()=>{hasFrame=true;lastPause=-1};
flip.onclick=()=>{
 reverseClip=!reverseClip;lastPause=-1;
 flip.setAttribute('aria-pressed',reverseClip);flip.textContent=reverseClip?'正放航拍':'倒放航拍'
};
function prepareViews(){
 for(const frame of survey){frame.onload=()=>{lastPause=-1};if(!frame.src)frame.src=frame.dataset.source}
 if(!clip.src||clip.error){clipIndex=0;nextClip()}
}
function cover(source,scale,focusX,focusY,alpha){
 const iw=source.naturalWidth||source.videoWidth,ih=source.naturalHeight||source.videoHeight;
 if(!iw||!ih||alpha<=0)return;
 const ratio=Math.max(w/iw,h/ih)*scale;
 g.save();g.globalAlpha=alpha;
 g.drawImage(source,(w-iw*ratio)*focusX,(h-ih*ratio)*focusY,iw*ratio,ih*ratio);
 g.restore()
}
function photoView(id,q,alpha){
 const image=survey[id];
 if(!image.naturalWidth){terrainPass(id,[high,farRange,basin][id],q,0,alpha);return}
 const zoom=[.31,.23,.32][id];
 cover(image,1+q*zoom,[.47,.54,.44][id],mix([.19,.34,.46][id],[.49,.54,.56][id],q),alpha)
}
function aerial(p,ts){
 clipVisible=false;
 if(p<.505||p>=.906||!hasFrame||!isFinite(clip.duration)){
   if(!clip.paused)clip.pause();
   fadeStart=0;return
 }
 if(!fadeStart)fadeStart=ts;
 const seconds=Math.min((.906-.505)*duration,clip.duration-.15);
 const q=clamp((p-.505)/.401);
 const target=(reverseClip?1-q:q)*seconds;
 const playing=!pausedFlight&&direction===1&&!reverseClip;
 if(!playing&&!clip.paused)clip.pause();
 if(!clip.seeking&&Math.abs(clip.currentTime-target)>(playing?.35:.045))clip.currentTime=target;
 if(playing&&clip.paused&&!clip.seeking)clip.play().catch(()=>{});
 const opacity=s(.505,.567,p)*(pausedFlight?1:s(0,.48,ts-fadeStart));
 // Browsers retain the last decoded frame while seeking in reverse.
 if(clip.videoWidth&&opacity>0){
   cover(clip,1,.5,.5,opacity);clipVisible=opacity>.5
 }
}

let lastPause=-1,pausedSize="",pausedFlight=false, lastLabel='';
function flightLabel(p){
 const id=p<.35?0:p<.512?1:2;
 const stage=p<.155?['地球轨道','飞向喜马拉雅']:p<.212?['大气层 · 模拟','穿过高空云带']:
   p>=.85?['不丹 · 模拟观测站','抵达冰川湖畔']:
   clipVisible?['Nepal in Frame · Pexels 航拍','尼泊尔 · 洛布切雪山']:
   !survey[id].naturalWidth?['地形示意','飞越雪山']:
   ['NASA · 国际空间站摄影',['俯瞰喜马拉雅山脉','群峰与河谷','珠穆朗玛峰与冰川'][id]];
 flip.hidden=!clipVisible||p>=.85;
 const key=direction+' / '+stage[0]+stage[1];
 if(key!==lastLabel){
   el('arriving').querySelector('strong').textContent=direction<0?'返回地球轨道':stage[1];
   el('arriving').querySelector('span').textContent=stage[0];
   lastLabel=key
 }
 el('flightBar').value=Math.round(p*10000);
 el('flightBar').style.setProperty('--travel',100*p+'%');
 el('flightBar').setAttribute('aria-valuetext',stage[0]);
 el('holdFlight').setAttribute('aria-pressed',String(pausedFlight));
 el('flightClock').textContent=(p*duration).toFixed(1)+' / '+duration+' 秒';
 el('holdFlight').textContent=pausedFlight?'继续':'暂停'
}
function flightFrame(p,ts){
 g.globalAlpha=1;
 if(p<.231){
   const ease=s(0,.251,p),v=s(0,.188,p);
   const magnify=1+(Math.exp(2.35*ease)-1)*.85;
   const sw=w*W/innerWidth,sh=h*H/innerHeight;
   const x=mix((orbitX*W-origin.scrollX)/innerWidth,.5,v),y=mix((orbitY*H-origin.scrollY)/innerHeight,.5,v);
   g.drawImage(can,w*x-orbitX*sw*magnify,h*y-orbitY*sh*magnify,sw*magnify,sh*magnify)
 }
 if(p>.131&&p<.411)photoView(0,s(.136,.405,p),s(.131,.23,p));
 if(p>.307&&p<.56)photoView(1,s(.299,.56,p),s(.307,.398,p));
 if(p>.465&&p<.907)photoView(2,s(.473,.892,p),s(.465,.549,p));
 aerial(p,ts);
 if(p>.794){
   if(p<.907){
     if(blend.width!==w||blend.height!==h){blend.width=w;blend.height=h}
     blend.getContext('2d').drawImage(screen,0,0)
   }
   drawSky(ts,p);
   if(p<.907){
     g.globalAlpha=1-s(.794,.906,p);g.drawImage(blend,0,0);g.globalAlpha=1
   }
 }
 if(p<.29)overcast(p,.18,.097,.72);
 if(p>.256&&p<.455)overcast(p,.361,.093,.49);
 wisps(p,.482,.137,.61,.16);
 if(!clipVisible)wisps(p,.627,.074,.585,.16);
 overcast(p,.841,.064,.56);
 if(p<1||direction<0)flightLabel(p)
}
function setHold(value){
 pausedFlight=value;if(value)clip.pause();last=0;flightLabel(flight);
 el('holdFlight').setAttribute('aria-pressed',String(value))
}
function seekFlight(x){
 flight=clamp(x,.0001,.9999);setHold(true)
}
el('holdFlight').onclick=()=>setHold(!pausedFlight);
el('flightBar').oninput=e=>seekFlight(+e.target.value/10000);
el('flightBar').onpointerdown=()=>setHold(true);
for(const b of el('legs').children)b.onclick=()=>seekFlight(+b.dataset.pos);
el('repeatFlight').onclick=()=>{
 running=false;scale=goal=1;panX=panY=0;el('lens').setAttribute('aria-pressed','false');
 panel.className='transit';direction=-1;atReturn=night;roundTrip=true;panX=panY=0;
 el('jump').textContent='跳过返航';setHold(false)
};
let roundTrip=false;

 let both=true,advanceIn=0,firstScene=true,lastInfo='',lastClock=-1,everHeld=false;
 function tell(id,value){
   const e=el(id);if(e.textContent!==value)e.textContent=value
 }
 function showGuide(){
   const n=sample(progress);
   tell('eventName',lunar?'月全食':'日全食');
   tell('eventDate',n.day+'  ·  廷布当地时间  UTC+6'+(aspect<.79?'  ·  模拟':''));
   tell('localSkyTime',clock(n.time));
   for(let j=0;j<5;j++){
    const btn=el('stages').children[j],hour=clock(events[+lunar].times[j]);
    btn.title=stages[j]+' '+hour;
    btn.setAttribute('aria-label',btn.title);
    btn.querySelector('small').textContent=hour.slice(0,5)
   }
 }
 function diagram(){
   if(el('diagram').hidden)return;
   const b=el('scheme').getContext('2d'), q=sample(progress);
   b.clearRect(0,0,720,246);
   const cx=66,cy=112,ex=lunar?329:584,mx=lunar?584:315,er=44,mr=16;
   const y=lunar?cy+q.offset*18:cy+q.offset*32;
   const sx=lunar?ex:mx,sy=lunar?cy:y,sz=lunar?er:mr;
   b.save();b.translate(cx,cy);b.rotate(Math.atan2(sy-cy,sx-cx));
   const d=Math.hypot(sx-cx,sy-cy);
   function cone(out,shade){
    b.fillStyle=shade;b.beginPath();b.moveTo(d,-sz);b.lineTo(655,-out);b.lineTo(655,out);b.lineTo(d,sz);b.closePath();b.fill()
   }
   cone(lunar?96:72,'#95c5ff29');cone(lunar?42:5,lunar?'#ff965e55':'#bcd1f050');
   b.restore();
   glow(b,cx,cy,65,[[0,'#ffebaa'],[.55,'#ffb548'],[1,'#ff8c2000']]);
   disk(b,cx,cy,38,'#ffe4a0');
   b.save();b.translate(ex,cy);world(b,3,getMap(3).pic,er,-.23,-.48,0,false,true);
   b.beginPath();b.arc(0,0,er,0,tau);b.clip();
   const half=b.createLinearGradient(-40,0,40,0);
   half.addColorStop(0,'#00000000');half.addColorStop(.54,'#00040e55');half.addColorStop(.82,'#020819eb');half.addColorStop(1,'#020819f0');
   b.fillStyle=half;b.fillRect(-44,-44,88,88);
   if(!lunar)glow(b,-26,(y-cy)*(ex-26-cx)/(mx-cx),22,[[0,'#030617fa'],[.36,'#0306179e'],[1,'#08111a00']]);
   b.restore();
   b.save();b.beginPath();b.arc(mx,y,mr,0,tau);b.clip();
   b.drawImage(disc,mx-mr,y-mr,mr*2,mr*2);
   if(lunar){b.fillStyle='rgba(132,41,15,'+q.covered*.79+')';b.fillRect(mx-mr,y-mr,2*mr,2*mr)}
   else disk(b,mx+7,y,mr,'#081225ee');
   b.restore();
   b.fillStyle='#e2eeff';b.font='24px sans-serif';b.textAlign='center';
   for(let [x,n] of [[cx,'太阳'],[mx,'月球'],[ex,'地球']])b.fillText(n,x,232);
   const pct=q.covered===1?'100':Math.min(99.9,q.covered*100).toFixed(1);
   tell('factline',(lunar?'月面进入本影约 ':'太阳被遮住约 ')+pct+'%　·　全食持续 '+(lunar?'82 分 06 秒':'2 分 54 秒'))
 }
 function update(){
   const n=sample(progress),pos=progress*4,nearest=Math.round(pos);
   const precise=Math.abs(pos-nearest)<.001;
   const stage=precise?stages[nearest]:pos<1?'偏食渐深':pos>3?'逐渐复圆':lunar?'月全食':'日全食';
   const tips=events[+lunar].tips;
   let message=precise?tips[nearest]:pos<1?(lunar?'弧形地影掠过月面':'月亮逐渐遮住太阳'):pos>3?(lunar?'月亮逐渐离开本影':'阳光重新洒向雪山'):tips[2];
   if(!lunar&&Math.min(Math.abs(pos-1),Math.abs(pos-3))<.055)message='月缘闪现钻石环';
   if(lastClock!==n.time){
     tell('localSkyTime',clock(n.time));
     tell('eventDate',n.day+'  ·  廷布当地时间  UTC+6'+(innerWidth<761?'  ·  模拟':''));
     lastClock=n.time
   }
   const info=stage+message;
   if(info!==lastInfo){
     lastInfo=info;tell('phaseName',stage);tell('phaseInfo',message);
     [...el('stages').children].forEach((btn,j)=>btn.classList.toggle('current',precise&&j===nearest))
   }
   el('rail').value=Math.round(progress*10000);
   el('rail').style.setProperty('--p',100*progress+'%');
   el('rail').setAttribute('aria-valuetext',stage+' '+clock(n.time));
   tell('roll',running?'暂停':progress>=1?'重播':'播放');
   if(el('roll').dataset.running!==String(running))el('roll').dataset.running=String(running);
   const end=progress>=1;
   el('coming').hidden=!end;
   if(end)tell('coming',advanceIn>0?'下一场 · 月全食　'+Math.ceil(advanceIn/1000)+' 秒后开始':lunar?'回看日全食　→':'观看月全食　→');
   if(!el('diagram').hidden)diagram()
 }
 function timeline(t){
  progress=clamp(t);running=false;wait=advanceIn=0;autoHold=progress<.5;update()
 }
 function toggleRun(){
  advanceIn=0;
  if(progress>=1){progress=0;autoHold=true;running=false}
  running=!running;wait=0;update()
 }
 // The four chapters deliberately stretch totality. Contact labels and clock
 // always use the same piecewise mapping, including across midnight.
 function playScene(dt){
   if(advanceIn>0){
    advanceIn=Math.max(0,advanceIn-dt);
    if(!advanceIn){selectMode(true);return}
    update();return
   }
   if(!running)return;
   if(wait>0){wait-=dt*speed;return}
   const next=progress+dt*speed/36000;
   const contact=(lunar?[.25,.5,.75]:[.5]).find(k=>progress<k&&next>=k);
   if(contact){
    progress=contact;
    wait=contact===.5?3000:500
   }else progress=clamp(next);
   if(progress===1){
    running=false;
    if(!lunar&&both)advanceIn=4400
   }
   update()
 }

 function animate(now){
  if(!active)return;
  try{drawFlight(now)}catch(err){console.error(err);abortLanding('画面未能绘制，请重试。')}
 }
 function drawFlight(now){
  const elapsed=last?Math.max(0,now-last):0;
  const dt=Math.min(70,elapsed);last=now;
  resize();
  if(pausedFlight&&direction&&flight>.236&&dt>0&&lastPause===flight&&pausedSize===prevSize){frameHandle=requestAnimationFrame(animate);return}
  lastPause=pausedFlight?flight:-1;pausedSize=prevSize;
  if(!ready){frameHandle=requestAnimationFrame(animate);return}
  const rate=1-Math.exp(-dt/170);
  scale=mix(scale,goal,rate);
  if(Math.abs(goal-scale)<.001)scale=goal;
  if(direction<0){
   night=atReturn*s(.771,.916,flight);
   if(flight<=0){
    if(roundTrip){roundTrip=false;direction=1;el('jump').textContent='跳过降落';progress=night=0;selectMode(false,true);running=true;autoHold=true;wait=0}
    else{finish();return}
   }
  }else{
   night=mix(night,+lunar,1-Math.exp(-dt/215));if(Math.abs(night-(+lunar))<.003)night=+lunar
  }
  if(direction!==0){
   if(!pausedFlight)flight=clamp(flight+direction*elapsed/(reduced?600:direction>0?duration*1000:9900));
   const v=s(0,.173,flight);
   phase=origin.phase+origin.delta*v;
   tilt=origin.tilt+origin.turn*v;
   if(flight>=1&&direction===1){
    direction=0;panel.classList.remove('transit');el('roll').focus({preventScroll:true});wait=650;update()
   }
  }else playScene(dt);
  flightFrame(flight,now*.001);
  frameHandle=requestAnimationFrame(animate)
 }
 const wrap=(d,p)=>d-p*Math.round(d/p);
 function abortLanding(message=''){
  ++attempt;
  if(active)finish();
  progressBox.hidden=!message;retryBtn.hidden=!message;
  el('loadStatus').textContent=message;
  const key=el('landingKey');
  if(key){key.disabled=false;key.querySelector('span').textContent='降落喜马拉雅'}
 }
 el('cancelMountain').onclick=()=>abortLanding();
 retryBtn.onclick=()=>{progressBox.hidden=true;window.journey.enter()};
 window.journey={get active(){return active},get freeze(){return active&&flight>.233},
  async enter(){
   if(active||fly||i!==3||isMoon())return;
   const id=++attempt;
   let timer;
   try{
   auto=false;el('auto').textContent='自动航行';drag=null;
   origin={phase,tilt,scrollY:window.scrollY||0,scrollX:window.scrollX||0,delta:wrap(-89.65/360-phase,1),turn:wrap(-27.47*PI/180-tilt,tau)};
   roundTrip=pausedFlight=false;lastLabel="";flight=0;last=0;direction=1;active=true;progress=0;lunar=false;night=0;speed=1;running=true;wait=0;autoHold=true;
   scale=goal=1;panX=panY=0;el('rate').textContent='1×';el('diagram').hidden=true;
   el('diagramKey').setAttribute('aria-pressed','false');
   el('jump').textContent='跳过降落';panel.className='transit';
   selectMode(false,true);update();
   const key=el('landingKey');if(key){key.disabled=true;key.querySelector('span').textContent='准备降落…'}
   main.inert=true;
   progressBox.hidden=false;retryBtn.hidden=true;
   const report=count=>{
     if(id===attempt)el('loadStatus').textContent='正在准备喜马拉雅观测站 · '+count+' / '+scenery.length
   };
   prepareViews();report(0);
   const deadline=new Promise(resolve=>{timer=setTimeout(()=>resolve(false),25000)});
   const ok=await Promise.race([loadScenery(true,report),deadline]);
   if(id!==attempt)return;
   if(!ok){
     abortLanding(location.protocol==='file:'&&!land.src.startsWith('data:')
       ?'未找到雪山图片。请打开含图片的完整版，或把 scenery 文件夹放在网页旁。'
       :'雪山影像加载未完成，请检查连接后重试。');
     return
   }
   prepare();ready=true;progressBox.hidden=true;
   resize();flightFrame(0,performance.now()/1000);
   panel.hidden=false;main.inert=true;
   if(!reduced&&panel.animate)panel.animate([{opacity:0},{opacity:1}],{duration:360,easing:'ease-out'});document.body.style.overflow='hidden';el('jump').focus({preventScroll:true});
   if(key){key.disabled=false;key.querySelector('span').textContent='降落喜马拉雅'}
   frameHandle=requestAnimationFrame(animate)
   }catch(err){
     console.error(err);
     if(id===attempt)abortLanding('无法启动降落，请重试。')
   }finally{clearTimeout(timer)}
  }
 };
 function finish(){
  clip.pause();active=false;cancelAnimationFrame(frameHandle);main.inert=false;phase=origin.phase;tilt=origin.tilt;
  document.body.style.overflow='';time=performance.now();panel.hidden=true;panel.className='';
  if(!reduced&&main.animate)main.animate([{opacity:.72},{opacity:1}],{duration:300,easing:'ease-out'});
  fingers.clear();el('landingKey')?.focus({preventScroll:true})
 }
 function exit(){
  if(direction<0){finish();return}
  roundTrip=pausedFlight=false;atReturn=night;direction=-1;running=false;setZoom(1);advanceIn=0;panel.className='transit';el('jump').textContent='跳过返航';el('jump').focus({preventScroll:true})
 }
 function selectMode(m,init=false){
  if(m===lunar&&!init)return;
  lunar=m;lastClock=-1;lastInfo='';advanceIn=0;showGuide();el('solar').setAttribute('aria-pressed',!m);el('lunar').setAttribute('aria-pressed',m);
  el('explain').textContent=m?'月球进入地球本影。阳光穿过地球大气层，部分红光折向月面，月亮逐渐呈现铜红色。':'月球从太阳前方经过。月球的本影扫过地面，站在本影里，就能看到平时被阳光淹没的日冕。';
  if(!init){
   progress=0;running=true;advanceIn=0;wait=1200;autoHold=true;lastClock=-1;lastInfo='';showGuide();update()
  }
  setZoom(1)
 }
 function setZoom(z){goal=clamp(z,1,9);panX=panY=0;el('lens').setAttribute('aria-pressed',goal>=4);tell('lens',goal>=4?'全景':'特写')}
 el('jump').onclick=()=>{pausedFlight=false;if(direction<0){if(roundTrip)flight=0;else finish()}else flight=1};
 el('exit').onclick=exit;
 el('coming').onclick=()=>selectMode(!lunar);
 el('sequence').onclick=()=>{both=!both;el('sequence').setAttribute('aria-pressed',String(both));advanceIn=(!lunar&&progress>=1&&both)?4400:0;update()};
 el('closeFigure').onclick=()=>{el('diagram').hidden=true;el('diagramKey').setAttribute('aria-pressed','false')};
 el('solar').onclick=()=>selectMode(false);el('lunar').onclick=()=>selectMode(true);
 el('roll').onclick=toggleRun;
 el('rail').oninput=e=>timeline(+e.target.value/10000);
 el('rate').onclick=()=>{speed=speed===4?.5:speed*2;el('rate').textContent=speed+'×'};
 el('plus').onclick=()=>setZoom(goal*1.55);el('minus').onclick=()=>setZoom(goal/1.55);
 el('reset').onclick=()=>setZoom(1);
 el('lens').onclick=()=>setZoom(goal>=4?1:6);
 el('diagramKey').onclick=()=>{el('diagram').hidden=!el('diagram').hidden;el('diagramKey').setAttribute('aria-pressed',!el('diagram').hidden);diagram()};
 el('clean').onclick=()=>{panel.classList.add('bare');el('clean').blur()};
 stages.forEach((n,j)=>{let btn=document.createElement('button');btn.textContent=n;btn.append(document.createElement('small'));btn.onclick=()=>timeline(j/4);el('stages').append(btn)});
 const fingers=new Map();let dragged=false,span=0;
 const distance=()=>{let [a,b]=[...fingers.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 screen.onpointerdown=e=>{
  if(direction!==0)return;
  screen.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});dragged=fingers.size>1;
  if(fingers.size===2)span=distance()
 };
 screen.onpointermove=e=>{
  if(!fingers.has(e.pointerId)||direction!==0)return;
  const prev=fingers.get(e.pointerId),dx=e.clientX-prev.x,dy=e.clientY-prev.y;
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size===2){let d=distance();if(span>1)setZoom(goal*d/span);span=d;return}
  dragged=dragged||Math.abs(dx)+Math.abs(dy)>1;
  panX=clamp(panX+dx*w/innerWidth,-w*scale*.42,w*scale*.42);
  panY=clamp(panY+dy*h/innerHeight,-h*scale*.46,h*scale*.46)
 };
 screen.onpointerup=e=>{fingers.delete(e.pointerId);if(!dragged)panel.classList.remove('bare')};
 screen.onpointercancel=screen.onlostpointercapture=e=>fingers.delete(e.pointerId);
 screen.onwheel=e=>{e.preventDefault();if(!direction)setZoom(goal*Math.exp(-e.deltaY*.0014))};
 screen.ondblclick=()=>{if(!direction)setZoom(goal>2?1:5)};
 window.addEventListener('keydown',e=>{
  if(!progressBox.hidden&&e.key==='Escape'){abortLanding();return}
  if(!active||panel.hidden)return;
  if(e.key==='Escape'){if(panel.classList.contains('bare'))panel.classList.remove('bare');else if(!direction&&!el('diagram').hidden)el('closeFigure').click();else exit();return}
  if(direction){
   if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();setHold(!pausedFlight)}
   return
  }
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)toggleRun()}
  if(e.target!==el('rail')&&e.key==='ArrowLeft')timeline(progress-.025);
  if(e.target!==el('rail')&&e.key==='ArrowRight')timeline(progress+.025)
 });
 document.addEventListener('visibilitychange',()=>{last=0});
 if(location.hash==='#himalaya'){
   openStop(3);phase=-.15;tilt=-.23;zoom=1;
   requestAnimationFrame(()=>requestAnimationFrame(()=>window.journey.enter()))
 }
 const preload=()=>{if(!plasma)plasma=solarWind();if(!skyStars)skyStars=galaxy()};
 if(window.requestIdleCallback)window.requestIdleCallback(preload,{timeout:3500});else setTimeout(preload,750);
})();
    
