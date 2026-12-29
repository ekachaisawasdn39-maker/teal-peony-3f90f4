function craft(){
 const rig=new T.Group(), hull=new T.Group(), fans=[], beacons=[], jets=[];
 rig.add(hull);
 const armor=0x55584c, upper=0x767766, edge=0x999784, steel=0x444746, dark=0x23272a, recess=0x111619, glass=0x193241, ochre=0xca8936;
 const mats=new Map();
 function mat(c){
  if(c.isMaterial)return c;
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,metalness:c===steel?.55:.19,roughness:c===glass?.16:.64,side:T.DoubleSide}));
  return mats.get(c)
 }
 function put(g,c,x,y,z,p=hull){const m=new T.Mesh(g,mat(c));p.add(m);m.position.set(x,y,z);return m}
 function box(x,y,z,a,b,d,c,p){return put(new T.BoxGeometry(a,b,d),c,x,y,z,p)}
 function cyl(x,y,z,a,b,d,c,p,n=28){return put(new T.CylinderGeometry(a,b,d,n),c,x,y,z,p)}
 function rod(a,b,r,c,p){
  const v=new V(...a),w=new V(...b),d=w.clone().sub(v),m=cyl(...v.lerp(w,.5).toArray(),r,r,d.length(),c,p,8);
  m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())
 }
 // Loft chamfered cross sections along the flight axis.
 function loft(c,...sections){
  const v=[],f=[];
  for(const [z,x,y,w,h] of sections)for(const [i,j] of [[-.65,1],[.65,1],[1,.36],[1,-.53],[.63,-1],[-.63,-1],[-1,-.53],[-1,.36]])v.push(x+i*w,y+j*h,z);
  for(let k=8;k<v.length/3;k+=8)for(let j=0;j<8;j++){const a=k+j,b=k+(j+1)%8;f.push(a,a-8,b,b,a-8,b-8)}
  for(let j=1;j<7;j++){const e=v.length/3-8;f.push(0,j+1,j,e,e+j,e+j+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(f);
  const flat=g.toNonIndexed();flat.computeVertexNormals();return put(flat,c,0,0,0)
 }
 function lamp(x,y,z,c,blink=false){
  const m=put(new T.SphereGeometry(.042,8,6),new T.MeshBasicMaterial({color:c}),x,y,z);
  if(blink)beacons.push(m)
 }
 // Tandem pressure cabin, canopy frames, ventral survey gimbal.
 loft(dark,[-4.5,0,-.18,.27,.26],[-3.4,0,-.13,.72,.49],[-1.45,0,0,.93,.76],[.98,0,.02,.89,.72],[2.35,0,.1,.49,.43]);
 loft(armor,[-4.58,0,-.17,.22,.19],[-3.49,0,-.23,.73,.34],[-1.28,0,-.23,.96,.54],[.88,0,-.21,.92,.47],[2.23,0,-.02,.54,.27]);
 loft(glass,[-4.29,0,.04,.38,.12],[-3.22,0,.38,.69,.52],[-1.92,0,.49,.75,.68],[-1.12,0,.52,.74,.59]);
 for(const [z,w,y] of [[-3.22,.7,.91],[-2.02,.76,1.17],[-1.25,.76,1.14]]){
  loft(dark,[z-.05,0,y/2,w,y/2],[z+.05,0,y/2,w,y/2+.023])
 }
 rod([0,.16,-4.3],[0,.92,-3.22],.035,steel);rod([0,.92,-3.22],[0,1.2,-1.91],.035,steel);
 put(new T.SphereGeometry(.27,16,10),steel,0,-.54,-3.88);
 cyl(0,-.57,-4.11,.14,.16,.09,glass).rotation.x=-Math.PI/2;
 loft(upper,[-1.25,0,.69,.76,.47],[-.42,0,.74,.77,.4],[1.28,0,.53,.63,.3],[2.36,0,.29,.43,.16]);
 box(0,1.155,-.72,.62,.08,.67,steel);lamp(0,1.23,-.76,0xff3926,true);
 for(let i=0;i<9;i++)box(0,1.088-i*.025,-.1+i*.14,.69,.042,.088,dark).rotation.x=.24;
 for(const s of [-1,1]){
  // Sponsons, swept load paths and exposed hydraulic links.
  loft(armor,[-1.79,s*.83,.02,.23,.4],[-.8,s*1.53,.22,1.08,.34],[.32,s*1.57,.23,1.13,.25],[.86,s*1.15,.05,.55,.2]);
  for(const z of [-1.1,.09]){
   rod([s*1.22,.62,z],[s*2.58,.59,z+.29],.09,steel);
   rod([s*1.72,.62,z+.11],[s*2.46,.6,z+.28],.054,edge)
  }
  box(s*2.05,.35,-.35,.33,.63,.84,dark);
  const pod=new T.Group();pod.position.set(s*3.82,.47,-.42);pod.rotation.x=-.065;hull.add(pod);
  // Thin, stepped duct walls with wear strips and maintenance seams.
  function band(r,y,h,c,arc=2*Math.PI,start=0){
   put(new T.CylinderGeometry(r,r,h,64,1,true,start,arc),c,0,y,0,pod)
  }
  function rim(a,b,y,c,start=0,arc=Math.PI*2){
   put(new T.RingGeometry(a,b,64,1,start,arc),c,0,y,0,pod).rotation.x=-Math.PI/2
  }
  band(1.89,0,.45,dark);band(1.69,0,.45,recess);rim(1.68,1.9,-.228,steel);
  rim(1.68,1.9,.226,dark);rim(1.676,1.704,.239,edge);
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,c=i===3||i===11?ochre:i%3?armor:upper;
   band(1.9,.065,.29,c,.383,a);rim(1.712,1.905,.234,c,Math.PI/2-a-.383,.383)
  }
  const fan=new T.Group();pod.add(fan);fans.push(fan);
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5,m=box(.935*Math.cos(a),-.04,.935*Math.sin(a),1.427,.024,.174,steel,fan);
   m.rotation.order='YXZ';m.rotation.y=-a;m.rotation.x=s*.36
  }
  for(let i=0;i<3;i++){
   const a=i*2*Math.PI/3+.33;
   rod([0,.25,0],[1.74*Math.cos(a),.18,1.74*Math.sin(a)],.056,dark,pod)
  }
  cyl(0,.07,0,.28,.33,.47,dark,pod);cyl(0,.33,0,.17,.28,.12,upper,pod);cyl(0,.4,0,.075,.1,.06,steel,pod);
  box(s*1.9,.03,0,.18,.36,.66,steel,pod);
  lamp(s*5.81,.51,-.43,s<0?0xff3926:0x39ffbd);
  // Aft turbines with recessed hot cores and heat shields.
  const x=s*1.05;
  loft(steel,[-1.73,x,.19,.31,.3],[-.82,x,.26,.48,.57],[1.32,x,.3,.46,.51],[2.08,x,.31,.34,.35]);
  loft(armor,[-1.3,x,.46,.38,.28],[.27,x,.53,.47,.36],[1.47,x,.46,.41,.28]);
  for(let j=0;j<6;j++)box(x,.887-j*.018,.34+j*.14,.44,.045,.072,recess).rotation.x=.26;
  for(const [z,r,d,c] of [[1.54,.455,.18,dark],[1.74,.424,.19,steel],[1.9,.405,.11,edge],[2.04,.39,.19,dark],[2.15,.328,.04,recess],[2.18,.226,.02,new T.MeshBasicMaterial({color:0x7edaff})],[2.2,.17,.06,steel]])cyl(x,.3,z,r,r*1.06,d,c,hull,16).rotation.x=Math.PI/2;
  // Exhaust starts just beyond the nozzle. Depth testing keeps it behind the hull.
  for(const [radius,length,color,opacity] of [[.207,.99,0x287aff,.29],[.13,.66,0x65cfff,.53],[.069,.45,0xd3faff,.69]]){
   const plume=new T.Mesh(new T.CylinderGeometry(.004,radius,length,18,1,true),
    new T.MeshBasicMaterial({color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));
   plume.rotation.x=Math.PI/2;plume.position.set(x,.3,2.23);hull.add(plume);jets.push({plume,length,opacity})
  }
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;box(x+.39*Math.cos(a),.3+.39*Math.sin(a),1.99,.048,.11,.26,steel).rotation.z=a
  }
  loft(armor,[-.3,x,-.39,.42,.27],[1.49,s*1.38,-.32,.27,.29],[4.47,s*1.74,.13,.135,.16]);
  rod([s*1.45,-.1,1.28],[s*1.79,.24,4.28],.038,edge);
  // Swept, outward canted fins with tip markings.
  const fin=(h,k,c)=>{const a=y=>[s*(1.72+y*.29),y+.16,3.28+y*.68], b=y=>[s*(1.72+y*.29),y+.16,4.64+y*.23];
   for(const side of [-1,1]){
    const pts=[a(h),b(h),b(k),a(k)].map(([x,y,z])=>new V(x+side*(.092-.026*y),y,z));
    const g=new T.BufferGeometry().setFromPoints(pts);g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();put(g,c,0,0,0)
   }
   for(const fn of [a,b])rod(fn(h),fn(k),.084,c)
  };
  fin(-.12,1.21,armor);fin(1.21,1.39,ochre);fin(1.39,1.58,dark);
  lamp(s*2.18,1.77,4.94,s<0?0xff5035:0x69ffd9);
  box(s*1.13,.258,4.09,1.07,.024,.4,steel);
  for(let j=0;j<3;j++)box(s*(1.36+j*.093),.275,4.09,.039,.014,.37,edge).rotation.y=s*.24;
  box(s*.42,.257,4.09,.055,.019,.34,ochre);
  rod([s*.61,-.44,-2.3],[s*.94,-1.01,-1.75],.071,steel);
  rod([s*.79,-.44,.64],[s*.94,-1.01,.95],.078,steel);
  rod([s*.94,-1.01,-2.62],[s*.94,-1.01,1.45],.064,dark);
  rod([s*.94,-1.01,-2.62],[s*.94,-.82,-2.97],.06,dark);
  rod([s*.38,.92,-.34],[s*.47,1.62,.05],.022,dark)
 }
 loft(upper,[3.56,0,.16,1.85,.036],[4.05,0,.17,2.36,.09],[4.46,0,.18,2.49,.031]);
 box(0,.13,2.36,.72,.52,.08,dark);
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#292c28';ctx.fillRect(0,0,256,128);ctx.font='bold 114px monospace';ctx.textAlign='center';ctx.fillStyle='#dfd8bc';ctx.fillText('07',128,104);
 const decal=put(new T.PlaneGeometry(.67,.34),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas)}),0,.14,2.406);
 // Batch rigid pieces once. Only the two impellers and beacon move independently.
 // Worn paint in local coordinates so surface detail stays attached while banking.
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const brush=tile.getContext('2d');let seed=317;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 brush.fillStyle='#eee';brush.fillRect(0,0,256,256);
 for(let i=0;i<4200;i++){
  brush.fillStyle=rnd()<.5?'rgba(50,40,30,.18)':'rgba(255,255,255,.48)';
  brush.fillRect(256*rnd(),256*rnd(),1+rnd()*6,1+rnd()*2)
 }
 for(let y of [0,127]){
  brush.fillStyle='#777';brush.fillRect(0,y,256,2);
  brush.fillStyle='#fff';brush.fillRect(0,y+2,256,2);
  for(let x=6;x<256;x+=22){brush.fillStyle='#666';brush.fillRect(x,y+7,3,3)}
 }
 for(let j=0;j<58;j++){
  brush.fillStyle=j%3?'rgba(83,58,41,.26)':'rgba(255,254,230,.76)';
  brush.fillRect(rnd()*256,(j%2)*127+4+rnd()*10,2+12*rnd(),1+2*rnd())
 }
 // Weathered seams and fasteners on removable panels.
 for(let z of [77,189]){
  const sh=brush.createLinearGradient(z-18,0,z+18,0);
  sh.addColorStop(0,'#0000');sh.addColorStop(.5,'#472f2226');sh.addColorStop(1,'#fff0');
  brush.fillStyle=sh;brush.fillRect(z-18,0,36,256);brush.fillStyle='#25292899';brush.fillRect(z,0,1,256);
  for(let y=18;y<256;y+=28){brush.fillRect(z+4,y,2,2);brush.fillRect(z-5,y,2,2)}
 }
 for(const side of [-1,1]){
  for(let i=0;i<5;i++){
   let z=2+i*.38,x=side*(1.44+i*.052),y=-.16+i*.073;
   box(x,y,z,.43-i*.047,.022,.055,dark).rotation.x=-.21;
   rod([x+.04*side,y+.13,z-.19],[x+.07*side,y+.2,z+.17],.023,steel)
  }
  rod([side*.64,.62,-.21],[side*.71,.49,1.33],.043,ochre)
 }
 const paint=new T.CanvasTexture(tile);paint.wrapS=paint.wrapT=T.RepeatWrapping;
 const groups=new Map();hull.updateMatrixWorld(true);
 hull.traverse(m=>{
  if(!m.isMesh||m===decal||beacons.includes(m)||jets.some(j=>j.plume===m))return;
  const parent=fans.includes(m.parent)?m.parent:hull;
  const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
  g.applyMatrix4(parent===hull?m.matrixWorld:m.matrix);
  if(!groups.has(parent))groups.set(parent,new Map());
  const batch=groups.get(parent),a=batch.get(m.material)||[[],[]];
  a[0].push(...g.attributes.position.array);a[1].push(...g.attributes.normal.array);batch.set(m.material,a);m.visible=false
 });
 for(const [p,batch] of groups)for(const [material,[v,n]] of batch){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  if([armor,upper,steel,edge].some(c=>mats.get(c)===material)){
   const uv=[];
   for(let i=0;i<v.length;i+=3){
    const [x,y,z]=[v[i],v[i+1],v[i+2]],u=Math.abs(n[i]),w=Math.abs(n[i+1]);
    uv.push((u>.7?z:x)*.88,(w>.7?z:y)*.88)
   }
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));material.map=paint;material.bumpMap=paint;material.bumpScale=.016;material.roughnessMap=paint;material.roughness=.53
  }
  p.add(new T.Mesh(g,material))
 }
 rig.scale.setScalar(.735);
 let thrust=.12;
 rig.tick=(t,v,bank)=>{
  thrust+=(clamp(v,0,1.5)-thrust)*.14;
  hull.position.y=.023*Math.sin(t*1.77);hull.rotation.z=bank+.005*Math.cos(t*1.32);hull.rotation.x=-.051*clamp(v,-1,1.5)+.003*Math.sin(t*1.61);hull.rotation.y=.004*Math.sin(t*.83);
  for(const {plume,length,opacity} of jets){const scale=.23+.76*thrust+.024*Math.sin(t*23+length*5);plume.scale.y=scale;plume.position.z=2.225+length*scale/2;plume.material.opacity=opacity*(.51+.35*thrust)}
  fans.forEach((f,i)=>f.rotation.y=t*(i?1:-1)*16);beacons[0].visible=t%1.64<.095
 };
 return rig
}

const $=id=>document.getElementById(id),T=THREE,V=T.Vector3,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,rad=Math.PI/180;
const W=360,H=212,X0=320,Z0=178,km=.463,dem=new Int16Array(Uint8Array.from(atob(DEM),c=>c.charCodeAt(0)).buffer);
let vert=1.65,land;
function at(x,z){return dem[clamp(Math.round(x-X0),0,W-1)+W*clamp(Math.round(z-Z0),0,H-1)]}
function ht(x,z){const i=Math.floor(x),j=Math.floor(z);return mix(mix(at(i,j),at(i+1,j),x-i),mix(at(i,j+1),at(i+1,j+1),x-i),z-j)}
const canvas=$('world'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false})||canvas.getContext('webgl',{antialias:true,alpha:false})
if(!gl){$('info').innerHTML='<h2>需要 WebGL</h2>请在支持硬件加速的 Chrome 或 Edge 中打开此文件。';$('info').showModal();throw Error('WebGL unavailable')}
const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.004,230),bay=new T.Scene(),chase=new T.PerspectiveCamera(44,1,.1,100);
renderer.autoClear=false;
let sun=new V(.90,.167,-.41).normalize();
let seed=8882;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function grain(){
 const n=512,d=new Uint8Array(n*n*4);
 for(let i=0;i<d.length;i+=4){d[i]=rand()*256;d[i+1]=rand()*256;d[i+2]=rand()*256;d[i+3]=255}
 let tx=new T.DataTexture(d,n,n);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.magFilter=T.LinearFilter;tx.minFilter=T.LinearMipMapLinearFilter;tx.generateMipmaps=true;tx.needsUpdate=true;return tx
}
const noise=grain();
const dayBytes=Uint8Array.from(atob(DAYS),c=>c.charCodeAt(0));
const dayAtlas=new T.DataTexture(dayBytes,W,H*2,T.RGBAFormat);
dayAtlas.minFilter=dayAtlas.magFilter=T.LinearFilter;dayAtlas.needsUpdate=true;
const uniforms={sun:{value:sun},tex:{value:noise},dayAtlas:{value:dayAtlas},localHour:{value:14.5},rowShift:{value:.5},beam:{value:new V()},power:{value:0}};
const air=`
uniform vec3 sun,beam;
uniform float localHour,rowShift,power;
uniform sampler2D dayAtlas;
float daylight(){return smoothstep(-.175,.21,sun.y);}
float dusk(){return (1.-smoothstep(.04,.32,abs(sun.y)))*smoothstep(-.23,-.04,sun.y);}
vec3 atmosphere(vec3 rd){
 float d=length(rd-sun);
 float a=pow(smoothstep(-.055,.8,rd.y),.54);
 vec3 day=mix(vec3(1.,.762,.537),vec3(.535,.341,.252),a);
 vec3 evening=mix(vec3(.97,.516,.282),vec3(.214,.207,.323),a);
 vec3 night=mix(vec3(.124,.154,.223),vec3(.014,.023,.065),a);
 float light=daylight();
 vec3 c=mix(night,mix(evening,day,smoothstep(.015,.38,sun.y)),pow(light,.6));
 float twilight=dusk();
 c+=vec3(.31,.14,.07)*exp(-abs(rd.y)*6.)*twilight;
 c+=vec3(.26,.22,.16)*exp(-d*4.)*light;
 float blue=exp(-pow(d*4.25,1.47))*twilight;
 c=mix(c,vec3(.25,.515,.809)+vec3(.58,.48,.29)*exp(-d*16.),blue);
 c+=vec3(.23,.24,.25)*exp(-d*28.)*smoothstep(-.115,.04,sun.y);
 return c;
}
float sunlight(vec3 p){
 vec2 uv=(p.xz/.463+vec2(180.5,92.5))/vec2(360.,424.);
 vec4 packedTime=texture2D(dayAtlas,uv+vec2(0.,rowShift));
 vec2 interval=(packedTime.rb*256.+packedTime.ga)*(255./1920.);
 float edge=min(localHour-interval.x,interval.y-localHour);
 return smoothstep(-.044,.044,edge);
}
vec3 lightAt(vec3 p,vec3 n,float ao){
 float dl=daylight();
 float ndl=max(0.,dot(n,sun));
 vec3 shade=mix(vec3(.103,.148,.26),vec3(.51,.465,.477),dl);
 vec3 fill=shade*(.72+.28*max(n.y,0.))*ao;
 vec3 key=mix(vec3(1.43,.78,.48),vec3(.93,.946,.92),smoothstep(.04,.65,sun.y));
 float lit=sunlight(p)*pow(ndl,.66)*smoothstep(-.005,.115,sun.y);
 vec3 rel=p-cameraPosition;
 float dist=max(.001,length(rel));
 vec3 ray=rel/dist;
 float spot=smoothstep(.847,.986,dot(beam,ray));
 float headlight=power*spot*(.55+.81*max(0.,dot(n,-ray)))/(1.+dist*dist*2.7);
 return fill+key*lit+headlight*vec3(1.06,1.14,1.23);
}
`;
let sky=new T.Mesh(new T.SphereGeometry(165,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:air+`
 varying vec3 v;
 void main(){
 vec3 rd=normalize(v);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.536,78.233)))*43758.54);
 vec3 c=atmosphere(rd);
 float disk=1.-smoothstep(.0078,.009,length(rd-sun));
 c=mix(c,vec3(1.,.998,.928),disk*smoothstep(-.013,.0,sun.y));
 gl_FragColor=vec4(c+.009*(grain-.5),1.);
}`}));
sky.renderOrder=-3;scene.add(sky);
function ground(){
 const g=new T.PlaneGeometry((W-1)*km,(H-1)*km,W-1,H-1);g.rotateX(-Math.PI/2);
 const p=g.attributes.position,shade=new Float32Array(W*H)
 for(let i=0;i<p.count;i++){
 let x=i%W+X0,z=Math.floor(i/W)+Z0,h=at(x,z);
 p.setXYZ(i,(x-500)*km,h*.001*vert,(z-270)*km)
 // Local concavity, independent of solar direction.
 let concave=0;
 for(let r of [1,3,7])concave+=Math.max(0,(at(x+r,z)+at(x-r,z)+at(x,z+r)+at(x,z-r)-4*h)*vert/(4*463*r));
 shade[i]=clamp(1.-.43*concave,.66,1);
 }
 g.computeVertexNormals();g.setAttribute('shade',new T.BufferAttribute(shade,1));cutSites(g)
 let m=new T.ShaderMaterial({uniforms,vertexShader:`
 attribute vec2 siteData;varying vec2 site;attribute float shade;varying float sh;varying vec3 pos,n;
 void main(){site=siteData;pos=position;n=normal;sh=shade;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:air+`
 varying vec3 pos,n;varying float sh;uniform sampler2D tex,ao;varying vec2 site;
 vec3 rough(vec2 uv){return texture2D(tex,uv/512.).rgb-.5;}
 `+surfaceCode+`
 void main(){
 vec3 rd=pos-cameraPosition;float d=length(rd);rd/=d;if(d>26.)discard;
 vec2 uv=pos.xz+vec2(.24,.52)*pos.y;
 vec3 a=rough(uv*2.33),b=rough(uv*5.6),c=rough(uv*21.),e=rough(uv*71.),f=rough(uv*238.),h=rough(uv*825.);
 vec3 grit=a*.32+b*.24+c*.24+e*.28+f*.26+h*.22;
 float slope=1.-normalize(n).y;
 float rock=smoothstep(.015,.25,slope+grit.r*.15);
 float beds=pos.y*12.+a.r*.4+b.g*.19+grit.b*.25;
 float stripe=.31*sin(beds*3.)+.17*sin(beds*7.)+.11*sin(beds*16.);
 vec3 normal=normalize(n+grit.xzy*(.17+rock*.74));
 float albedo=1.+grit.b*.41+rock*stripe*.21-grit.g*.18+.012*sin(32.*pos.y+a.b);
 vec3 base=mix(vec3(.88,.496,.284),vec3(.612,.328,.216),rock*.83+grit.r*.31);
 if(abs(site.x)>.00001)base=mix(base,localSurface(base,pos,site,normal),abs(site.x));
 vec3 col=base*albedo*lightAt(pos,normal,sh);
 if(d<3.)col=mix(detail(col,pos,d,clamp(.27+rock+grit.g,0.,1.)),col,smoothstep(1.3,3.,d));
 if(abs(site.x)>.001){vec2 ctr=site.x>0.?vec2(-25.,-25.):vec2(49.,12.);vec2 uvAO=(pos.xz-ctr*.463)/.926+.5;uvAO.x=.5*uvAO.x+(site.x>0.?0.:.5);col*=1.-.24*texture2D(ao,uvAO).r;}
 float fog=1.-exp(-d*(.008+.006*max(0.,dot(rd,sun))+.005*dusk()));
 fog=mix(fog,1.,smoothstep(17.5,25.,d));
 col=mix(col,atmosphere(rd),fog);
 gl_FragColor=vec4(col,1.);
 }`});
 if(land){scene.remove(land);land.geometry.dispose();land.material.dispose()}land=new T.Mesh(g,m);scene.add(land)
}
const model=craft(),cabin=new T.HemisphereLight(0xfff7ea,0xffac88,1.8),keyLight=new T.DirectionalLight(0xffebc8,3.2),rim=new T.DirectionalLight(0xc1ddff,1);
rim.position.set(3,6,4);bay.add(model,cabin,keyLight,rim);

// Barycentric height on the rendered MOLA triangles. Local detail is illustrative.
function floorM(x,z){
 const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j;
 return a+b<1?at(i,j)*(1-a-b)+at(i+1,j)*a+at(i,j+1)*b:
 at(i+1,j+1)*(a+b-1)+at(i+1,j)*(1-b)+at(i,j+1)*(1-a)
}
const fade=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const terrainDetails=new T.Group();scene.add(terrainDetails);
// The two sites replace the coarse triangles inside their footprints.
const sites=[[475,245],[549,282]],N=224,M=N+1;
// Denser near the instruments, coarser at the stitched rim.
const gridCoord=i=>{const q=2*i/N-1;return q*(.36+.64*q*q)};
function gridIndex(x){let a=0,b=N;while(b-a>1){let m=(a+b)>>1;if(gridCoord(m)>x)b=m;else a=m}return a+(x-gridCoord(a))/(gridCoord(b)-gridCoord(a))}
function grain2(x,z){
 function h(i,j){let k=Math.imul(i,374761393)+Math.imul(j,668265263);k=Math.imul(k^(k>>>13),1274126177);return ((k^(k>>>16))>>>0)/4294967296-.5}
 const i=Math.floor(x),j=Math.floor(z),a=fade(x-i),b=fade(z-j);
 return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)
}
function relief(x,z,north){
 const r=Math.hypot(x,z),edge=fade((410-r)/215);
 if(!edge)return 0;
 const fine=grain2(x*.123,z*.123),medium=grain2(x*.04,z*.04),wide=grain2(x*.013,z*.013);
 if(north){
  const u=x+23*wide+8*medium+2*fine;
  let ridge=1.06-Math.abs(u+106)/67-((z+20)/154)**2+.19*medium+.045*fine;
  let outlier=.59-Math.hypot((u+39)/48,(z-75)/64);
  let w=Math.max(0,ridge,outlier)*25;
  let ledge=0;
  for(const [level,thick] of [[1,1.3],[4,3.7],[8.8,1.2],[11.4,3.1],[15,2.2],[19,4.6],[24.8,2.2]])ledge+=thick*fade((w-level)/(thick*.6+.7));
  return edge*(w*.25+ledge*.99+1.15*medium+.58*fine+.48*wide);
 }
 let drift=z+.22*x+22*Math.sin(x*.009+z*.003)+8*wide+1.15*medium;
 let dune=0;
 for(let k=-6;k<=6;k++){
  let offset=drift-73*k+18*Math.sin(1.61*k+.014*x)+4*Math.cos(k*9+x*.023);
  let scale=.84+.27*Math.sin(k*54+.012*x)+.18*grain2(k*3,x*.02);
  let peak=Math.max(0,1-Math.abs(offset)/((offset<0?29:47)*scale));
  dune=Math.max(dune,peak*peak*12.2*scale*fade(1.14+.68*Math.cos(.018*x-4.3*k)))
 }
 const ripple=Math.sin(x*.49+z*.167+5*wide+1.1*medium+.74*Math.sin(.073*z));
 return edge*(dune+(.36+.27*medium)*ripple*(1-.83*fade(dune/3))+.15*fine+.35*wide)
}
// Same world-space material, lighting and fog for valley and survey meshes.
const surfaceCode=`
vec3 detail(vec3 color,vec3 p,float d,float bed){
 vec2 v=p.xz*1000.;vec3 gr=rough(v*.37)+rough(v*2.3)*.68+rough(v*8.5)*.46;
 vec3 drift=rough(v*.026);
 float t=v.x*.55+v.y*.18+drift.g*5.+1.4*sin(v.y*.15+v.x*.068)+gr.x*.25;
 float wind=sin(t)+.34*sin(t*2.);
 return color*(1.+gr.r*.16+(.052*wind+.016*sin(t*9.+gr.y))*(1.-bed)*(.65+drift.r));
}
vec3 localSurface(vec3 base,vec3 p,vec2 site,vec3 n){
 vec2 v=p.xz*1000.;
 vec3 drift=rough(v*.026),rock=rough(v*.094),gr=rough(v*.52)+rough(v*2.6)*.45;
 float h=site.y;
 if(site.x>0.){
  float bed=smoothstep(.08,4.8,h+rock.r+drift.g*3.);
  float level=p.y*1230.+drift.r*3.6+rock.g*.65+gr.g*.17;
  float lamina=rough(vec2(level*.32,2.4)).r*.69+rough(vec2(level*1.21,3.8)).g*.36+rough(vec2(level*3.04,6.1)).b*.19;
  vec3 layers=mix(vec3(.59,.365,.254),vec3(.98,.777,.558),clamp(.55+lamina*1.54+rock.b*.16,0.,1.));
  base=mix(base,layers,bed*(.78+.2*drift.b+.14*gr.r));
  // Discontinuous weathering marks on exposed beds only. No polygon grid.
  float fiss=abs(rough(v*vec2(.65,.29)+rock.xy*.64+gr.xy*.17).r);
  float mark=(1.-smoothstep(.007,.043,fiss))*smoothstep(.05,.31,rock.g+drift.r*.51)*bed;
  float streak=rough(vec2(level*.63+gr.r*.8,11.34)).r+rough(vec2(level*2.85+gr.b,12.34)).b*.53;
  base*=1.+bed*(.24*streak-.07)-.105*mark;
 }else{
  float sand=smoothstep(.16,3.75,h+drift.b*.88+rock.b*.26+gr.g*.16);
  vec3 lightSand=mix(base,vec3(.89,.59,.369),.49+.21*drift.g);
  vec3 darkSand=mix(vec3(.35,.27,.224),vec3(.592,.396,.284),.46+drift.r+.19*rock.b);
  base=mix(lightSand,darkSand,sand);
  base*=1.+.066*sin(v.x*.82+v.y*.25+drift.g*5.+rock.r*1.9+gr.g*.34);
 }
 return base*(1.+.15*rock.r+.17*drift.b+.20*gr.g+.085*rough(v*4.1).r);
}`;
function cutSites(g){
 const src=g.index.array,ids=[];
 for(let i=0;i<src.length;i+=6){
 const x=src[i]%W+X0,z=Math.floor(src[i]/W)+Z0;
 if(!sites.some(([cx,cz])=>x>=cx-1&&x<cx+1&&z>=cz-1&&z<cz+1))ids.push(...src.subarray(i,i+6))
 }
 g.setIndex(ids);g.setAttribute('siteData',new T.BufferAttribute(new Float32Array(W*H*2),2))
}
function surfacePatch(cx,cz,north){
 const g=new T.PlaneGeometry(2*km,2*km,N,N),p=g.attributes.position;
 const siteData=new Float32Array(p.count*2),shade=new Float32Array(p.count),original=land.geometry.attributes;
 const coarsen=new Float32Array(p.count*3);
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  const id=j*M+i,dx=gridCoord(i),dz=gridCoord(j),x=cx+dx,z=cz+dz;
  const a=x-Math.floor(x),b=z-Math.floor(z),k=(Math.floor(z)-Z0)*W+Math.floor(x)-X0;
  const interp=(arr,n,t)=>a+b<1?arr[k*n+t]*(1-a-b)+arr[(k+1)*n+t]*a+arr[(k+W)*n+t]*b:arr[(k+W+1)*n+t]*(a+b-1)+arr[(k+1)*n+t]*(1-b)+arr[(k+W)*n+t]*(1-a);
  const r=relief(dx*463,dz*463,north),w=fade((410-Math.hypot(dx,dz)*463)/215);
  shade[id]=interp(original.shade.array,1,0);
  for(let c=0;c<3;c++)coarsen[id*3+c]=interp(original.normal.array,3,c);
  siteData[id*2]=north?w:-w;siteData[id*2+1]=r;
  p.setXYZ(id,(x-500)*km,(floorM(x,z)*vert+r)*.001,(z-270)*km);
 }
 // One outer ring sewn to the original grid at its exact eight boundary vertices.
 const tri=[];
 for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){let k=j*M+i;tri.push(k,k+M,k+1,k+M,k+M+1,k+1)}
 for(let edge=0;edge<4;edge++){
  let ix=(i,j)=>[i+j*M,N-j+i*M,N-i+(N-j)*M,j+(N-i)*M][edge];
  for(let i=1;i<N-1;i++){let outer=i<N/2?0:N/2;tri.push(ix(outer,0),ix(i,1),ix(i+1,1))}
  tri.push(ix(0,0),ix(N/2,1),ix(N/2,0),ix(N/2,0),ix(N-1,1),ix(N,0))
 }
 g.setIndex(tri);g.computeVertexNormals();
 for(let i=0;i<p.count*3;i++)g.attributes.normal.array[i]=mix(coarsen[i],g.attributes.normal.array[i],Math.abs(siteData[2*Math.floor(i/3)]));
 g.setAttribute('shade',new T.BufferAttribute(shade,1));g.setAttribute('siteData',new T.BufferAttribute(siteData,2));
 g.computeBoundingSphere();terrainDetails.add(new T.Mesh(g,land.material))
}
function patchSample(mesh,x,z,component){
 const X=gridIndex(x),Z=gridIndex(z),ix=Math.floor(X),iz=Math.floor(Z),a=X-ix,b=Z-iz,i=ix+iz*M;
 const get=j=>component?mesh.geometry.attributes.siteData.getY(j):mesh.geometry.attributes.position.getY(j);
 return a+b<1?get(i)*(1-a-b)+a*get(i+1)+b*get(i+M):get(i+M+1)*(a+b-1)+(1-a)*get(i+M)+(1-b)*get(i+1)
}
function rebuildSurface(){
 for(let obj of [...terrainDetails.children]){obj.geometry.dispose();if(!obj.isMesh||obj.isInstancedMesh)obj.material.dispose();obj.dispose?.();terrainDetails.remove(obj)}
 seed=49702;surfacePatch(475,245,true);surfacePatch(549,282,false);
 const dim=1024,mask=new Uint8Array(dim*dim*2);
 const stones=[],shadows=[],tr=new T.Object3D();
 function stone(x,z,size,patch=0){
 const cx=patch===1?475:549,cz=patch===1?245:282;
 let detail=0,dy=floorM(x,z)*vert*.001;
 if(patch){
 const mesh=terrainDetails.children[patch-1];
 detail=patchSample(mesh,x-cx,z-cz,true);dy=patchSample(mesh,x-cx,z-cz,false);
 if(patch===2&&detail>1.2)return;
 if(detail>1.9)size*=.42;
 }
 let dx=(x-500)*km,dz=(z-270)*km,r=size*.001;
 tr.scale.set(r,r*(.37+.48*rand()),r*(.53+.64*rand()));tr.position.set(dx,dy-r*.19,dz);
 tr.rotation.set(rand()*.52,rand()*6.28,rand()*.5);tr.updateMatrix();
 stones.push([tr.matrix.clone(),rand()]);
 if(patch){
  let u=(patch-1+(x-cx+1)*.5)*dim,v=(z-cz+1)*.5*dim,rad=Math.max(.16,size*dim/926);
  for(let j=Math.floor(-2*rad);j<=2*rad;j++)for(let i=Math.floor(-4*rad);i<=2*rad;i++){
    const k=Math.floor(v+j)*2*dim+Math.floor(u+i);
    const t=Math.hypot((i-.41*j+rad)/(2.7*rad),(j+.41*i)/rad);
    mask[k]=Math.max(mask[k],Math.round(255*fade((1-t)*1.35)));
  }
  return
 }
 let a=.96*r;
 tr.position.set(dx-a,dy+.04*r+.00013,dz+.41*a);
 const slopeX=(floorM(x+.001,z)-floorM(x-.001,z))*vert/.926,slopeZ=(floorM(x,z+.001)-floorM(x,z-.001))*vert/.926;
 tr.position.y+=a*(-slopeX+.41*slopeZ);
 tr.quaternion.setFromUnitVectors(new V(0,1,0),new V(-slopeX,1,-slopeZ).normalize());
 tr.rotateY(.41);tr.scale.set(r*2.13,1,r*.94);tr.updateMatrix();shadows.push(tr.matrix.clone())
 }
 for(let b=0;b<=2;b++)for(let j=0;j<115;j++){
 let c=point(b,rand()*len[b]),x=c.x+rand()*6-3,z=c.z+rand()*6-3;
 for(let i=0;i<13;i++){
 let px=x+(rand()-.5)*.65,pz=z+(rand()-.5)*.65;
 if(Math.hypot(px-475,pz-245)<.6||Math.hypot(px-549,pz-282)<.6)continue;
 stone(px,pz,1.1+Math.pow(rand(),3)*12)
 }}
 for(let b of [1,2])for(let i=0;i<(b===1?2200:410);i++){
 let x=(rand()-.5)*400,z=(rand()-.5)*400;
 stone((b===1?475:549)+x/463,(b===1?245:282)+z/463,.18+rand()**4*(b===1?3.7:2.1),b)
 }
  uniforms.ao?.value.dispose();
 const tex=new T.DataTexture(mask,2*dim,dim,renderer.capabilities.isWebGL2?T.RedFormat:T.LuminanceFormat);
 tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true;
 uniforms.ao={value:tex};
 let geo=new T.DodecahedronGeometry(1,0),verts=geo.attributes.position;
 for(let i=0;i<verts.count;i++){
 let x=verts.getX(i),y=verts.getY(i),z=verts.getZ(i),r=1+.2*Math.sin(x*18+z*41+y*9);
 verts.setXYZ(i,x*r,Math.min(.62,y*r),z*r)
 }
 geo.computeVertexNormals();
 let m=new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec3 v,n;varying float shade;
 void main(){v=(instanceMatrix*vec4(position,1.)).xyz;n=mat3(instanceMatrix)*normal;shade=instanceColor.r;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:air+`
 uniform sampler2D tex;varying vec3 v,n;varying float shade;
 void main(){vec3 r=v-cameraPosition;float d=length(r);if(d>6.)discard;
 vec3 c=mix(vec3(.365,.245,.208),vec3(.786,.512,.344),shade);
 float grain=texture2D(tex,(v.xz+v.y*.5)*5.).r+.31*texture2D(tex,(v.xz+v.y*.25)*27.).g;
 c*=lightAt(v,normalize(n),.94)*(.78+.41*grain);
 gl_FragColor=vec4(mix(c,atmosphere(r/d),smoothstep(1.,6.,d)),1.);}`});
 let rocks=new T.InstancedMesh(geo,m,stones.length);
 stones.forEach(([matrix,color],i)=>{rocks.setMatrixAt(i,matrix);rocks.setColorAt(i,new T.Color(color,0,0))});terrainDetails.add(rocks);
 let sg=new T.CircleGeometry(1,8);sg.rotateX(-Math.PI/2);
 let shadow=new T.InstancedMesh(sg,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,
 vertexShader:`varying float d;varying vec2 p;void main(){vec4 pt=instanceMatrix*vec4(position,1.);p=position.xz;d=distance(pt.xyz,cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*pt;}`,
 fragmentShader:`varying float d;varying vec2 p;void main(){gl_FragColor=vec4(.17,.08,.06,.6*(1.-smoothstep(.53,1.,length(p)))*(1.-smoothstep(1.,4.,d)));}`}),shadows.length);
 shadows.forEach((matrix,i)=>shadow.setMatrixAt(i,matrix));terrainDetails.add(shadow)
}

// Time is local solar time in 24 equal parts of a sol, not Earth civil time.
let hour=14.5,cycling=false,rate=1,mode='',filmPos=0,playing=false,savedView,lightMode=0,nightRoute=false,downLook=0;
const latitude=-6.82*rad,labels=['自动','开','关'];
const fmtHour=t=>{let min=Math.floor(t*60+1e-6)%1440;return String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')};
const nightWeight=()=>1-fade((sun.y+.17)/.22);
function makeStars(){
 const positions=[],size=[],count=3700;
 for(let i=0;i<count;i++){
  let a=rand()*Math.PI*2,b=rand()*2-1,r=Math.sqrt(1-b*b);
  positions.push(120*r*Math.cos(a),120*b,120*r*Math.sin(a));size.push(1.03+rand()**4*1.65)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('size',new T.Float32BufferAttribute(size,1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{gain:{value:0},scale:{value:1}},
 vertexShader:`attribute float size;uniform float scale,gain;varying float alpha;
 void main(){vec4 q=modelMatrix*vec4(position,1.);float rise=(q.y-cameraPosition.y)/120.;
 alpha=gain*smoothstep(.002,.17,rise)*min(1.,size*.61);
 gl_PointSize=max(1.,size*scale);gl_Position=projectionMatrix*viewMatrix*q;}`,
 fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.9,.93,1.,alpha*(1.-smoothstep(.11,.5,length(gl_PointCoord-.5))));}`});
 const field=new T.Points(g,m);scene.add(field);return field
}
const stars=makeStars();
function solarPosition(){
 let a=(hour-12)*Math.PI/12;
 sun.set(-Math.sin(a),Math.cos(latitude)*Math.cos(a),Math.sin(latitude)*Math.cos(a));
 uniforms.localHour.value=hour;uniforms.rowShift.value=vert===1?0:.5;
 const dark=nightWeight();
 $('readTime').textContent=fmtHour(hour);$('symbol').textContent=dark>.5?'☾':sun.y<.21?'◒':'☀';
 $('hourLine').value=Math.min(1439,Math.floor(hour*60));
 $('hourLine').setAttribute('aria-valuetext',fmtHour(hour));
 $('cycle').textContent=cycling?'Ⅱ 暂停循环':'▶ 自动循环';$('cycle').classList.toggle('on',cycling);
 $('timeKey').style.color=dark>.5?'#bde3ff':'#fff2d9';
 $('beamKey').textContent='前灯 · '+labels[lightMode];$('beamKey').classList.toggle('on',lightMode===1||(!lightMode&&dark>.5))
}
function applyLight(body,near){
 const dark=nightWeight(),dl=fade((sun.y+.17)/.38);
 const tilt=.40+near*.23;
 uniforms.beam.value.set(Math.sin(body)*Math.cos(tilt),-Math.sin(tilt),-Math.cos(body)*Math.cos(tilt));
 uniforms.power.value=mode?0:lightMode===1?(1.16-.42*near):lightMode===2?0:dark*(1.16-.42*near);
 const i=clamp(Math.round(cam.position.x/km+180),0,W-1),j=clamp(Math.round(cam.position.z/km+92),0,H-1);
 let ofs=(i+j*W+(vert===1?0:W*H))*4;
 const rise=(dayBytes[ofs]*256+dayBytes[ofs+1])/1920,drop=(dayBytes[ofs+2]*256+dayBytes[ofs+3])/1920;
 const lit=fade((Math.min(hour-rise,drop-hour)+.08)/.16);
 cabin.intensity=mix(.23,1.65,dl);cabin.color.setHex(0x93b6ef).lerp(new T.Color(0xfff7ea),dl);
 rim.intensity=mix(.34,1.12,dl);
 keyLight.position.copy(sun).applyAxisAngle(new V(0,1,0),body);
 keyLight.intensity=lit*3.15;keyLight.color.setHex(sun.y<.24?0xffbe8c:0xffefd3);
 stars.visible=dark>.005;stars.position.copy(cam.position);stars.setRotationFromAxisAngle(new V(0,Math.sin(latitude),-Math.cos(latitude)),-hour*Math.PI/12);
 stars.material.uniforms.gain.value=dark;stars.material.uniforms.scale.value=renderer.getPixelRatio()
}
function timePanel(open){
 $('dayPanel').hidden=!open;$('timeKey').setAttribute('aria-expanded',String(open))
}
function setHour(value){cycling=false;hour=value;solarPosition()}
$('timeKey').onclick=()=>timePanel($('dayPanel').hidden);
$('hideTime').onclick=()=>timePanel(false);
document.addEventListener('pointerdown',e=>{if(!$('timeDock').contains(e.target))timePanel(false)});
$('hourLine').oninput=e=>setHour(+e.target.value/60);
$('periods').querySelectorAll('button').forEach(b=>b.onclick=()=>setHour(+b.dataset.hr));
$('cycle').onclick=()=>{cycling=!cycling;solarPosition()};
$('rate').onclick=()=>{rate=rate===4?.5:rate*2;$('rate').textContent=rate+'× · '+4/rate+' 分钟/日'};
$('beamKey').onclick=()=>{lightMode=(lightMode+1)%3;solarPosition()};
function selectMission(b,night=false){
 if(turn||branch||s<fork)return;
 if(night){startMovie(true);return}
 if(b===1){setHour(14.5);lightMode=0}
 nightRoute=false;choose(b)
}
function forkMenu(){
 eventBox.classList.add('junction');
 eventBox.innerHTML='<h2>选择航线</h2><button id="homeFlight">↶ 回起点</button><div class="line">'+
 '<button id="northDay"><strong>北壁 · 日间</strong><small>'+(done.has(1)?'已测量':'18.6 km')+'</small></button>'+
 '<button id="northNight" class="night"><strong>北壁 · 夜航</strong><small>低空探测</small></button>'+
 '<button id="southTrip"><strong>南脊 · 沙丘</strong><small>'+(done.has(2)?'已测量':'31.1 km')+'</small></button>'+
 '<button id="forkWatch" class="solar"><strong>落日观测</strong><small>50 秒</small></button></div>';
 $('northDay').onclick=()=>selectMission(1);$('northNight').onclick=()=>selectMission(1,true);
 $('southTrip').onclick=()=>selectMission(2);$('forkWatch').onclick=()=>startMovie(false)
}
function startMovie(quick){
 if(mode||turn){if(turn)note('请等待转向完成');return}
 savedView={hour,cycling,yaw,pitch,zoom,first};
 stop();timePanel(false);center();drag=null;mode=quick?'quick':'watch';filmPos=0;playing=true;cycling=false;
 document.body.classList.add('cinema');$('filmBar').hidden=quick;$('flashTitle').hidden=!quick;
 movieUpdate(0)
}
function endMovie(commit=false){
 if(!mode)return;
 mode='';playing=false;document.body.classList.remove('cinema','clean');
 $('filmBar').hidden=$('flashTitle').hidden=true;
 ({hour,cycling,yaw,pitch,zoom,first}=savedView);
 if(commit){hour=21;cycling=false;lightMode=0;nightRoute=true;choose(1);note('北壁夜航 · 前灯已开启 · 按住前进或点击巡航')}
 solarPosition();lastScene=''
}
function movieUpdate(dt){
 const quick=mode==='quick';
 if(playing)filmPos=clamp(filmPos+dt/(quick?3:50),0,1);
 const u=filmPos;
 // Slow down near the ridge, then accelerate through twilight.
 hour=u<.64?mix(17.03,18.05,u/.64):mix(18.05,quick?21:19.45,((u-.64)/.36)**1.6);
 if(u>=1){if(quick){endMovie(true);return}playing=false}
 $('sunTime').textContent=fmtHour(hour)+'　'+String(Math.round(50*u)).padStart(2,'0')+' / 50 s';
 $('sunLine').value=Math.round(u*500);$('playSun').textContent=playing?'暂停':u===1?'重播':'继续'
}
function observe(){
 const p=point(0,fork);p.y=floorM(p.x,p.z)+1120/vert;
 cam.position.copy(wpos(p));cam.rotation.order='YXZ';
 // Aim west from the junction; keep the horizon visible throughout playback.
 cam.rotation.set(clamp(.070+pitch,-1.48,1.45),Math.PI/2-.012-yaw,0);
 cam.fov=(cam.aspect<.8?42:30)/zoom;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 sky.position.copy(cam.position);applyLight(-Math.PI/2,0);renderer.clear();renderer.render(scene,cam)
}
function tickSky(dt){
 if(mode)movieUpdate(dt);
 else if(cycling)hour=(hour+dt*.1*rate)%24;
 solarPosition()
}
function toggleMovie(){if(filmPos>=1){filmPos=0;center()}playing=!playing}
$('watch').onclick=()=>startMovie(false);
$('sunLine').oninput=e=>{playing=false;filmPos=+e.target.value/500;movieUpdate(0)};
$('playSun').onclick=toggleMovie;
$('againSun').onclick=()=>{filmPos=0;playing=true;center()};
$('fixSun').onclick=()=>center();
$('exitSun').onclick=()=>endMovie();
$('hideSun').onclick=()=>document.body.classList.add('clean');
let tapStart;
canvas.addEventListener('pointerdown',e=>tapStart=[e.clientX,e.clientY]);
canvas.addEventListener('pointerup',e=>{if(mode==='watch'&&tapStart&&Math.hypot(e.clientX-tapStart[0],e.clientY-tapStart[1])<6)document.body.classList.remove('clean')});
document.addEventListener('visibilitychange',()=>{then=performance.now()});
solarPosition()


const routes=[
 [[450,280],[461,278],[468,271],[477,267],[486,265]],
 [[486,265],[492,263],[496,257],[490,250],[484,245],[475,245]],
 [[486,265],[495,264],[506,270],[520,276],[531,280],[542,283],[549,282]]
].map(points=>new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z))));
const fork=routes[0].getLength(),len=routes.map(c=>c.getLength()),names=['航线分岔点','北壁观测点','南脊观测点'];
ground();rebuildSurface();
const stations=[null,[490,200,265],[540,316,270]];
const coords=p=>((p.z+608.5)/128).toFixed(3)+'°S · '+(270+(p.x+.5)/128).toFixed(3)+'°E';
function point(b,s){return routes[b].getPointAt(clamp(s/len[b],0,1))}
function pose(b,s){
 let p=point(b,s),avg=0,lo=-Infinity;
 for(let k=-8;k<=8;k++){let q=point(b,s+k*.48),v=ht(q.x,q.z);avg+=v/17;lo=Math.max(lo,v-60*Math.abs(k))}
 p.y=Math.max(avg+570,lo+380);let edge=b?s:fork-s;if(edge<4)p.y=mix(ht(486,265)+615,p.y,edge/4);if(b===1&&nightRoute){
 const safe=floorM(p.x,p.z)+Math.max(152/vert,lo-floorM(p.x,p.z)+95/vert);
 p.y=mix(p.y,Math.min(p.y,safe),fade(s/4.8)*nightWeight())
 }
 if(b)p.y=mix(p.y,floorM(p.x,p.z)+(b===1?54:66)/vert,approach(b,s));return p
}
const wpos=p=>new V((p.x-500)*km,p.y*.001*vert,(p.z-270)*km);
function approach(b,u){return b?fade(1-(len[b]-u)/6.6):0}
let branch=0,s=0,speed=0,hold=0,auto=false,first=false,yaw=0,pitch=0,zoom=1,heading=0,headSet=false,bank=0,drag=null,notice,done=new Set(),lastKey='',clock=0;
const dialog=$('info'),eventBox=$('event');
$('refs').innerHTML='<p><b>地形依据</b>　水手谷西部伊乌斯峡谷（Ius Chasma）一带。NASA / MGS <a href="https://pds-geosciences.wustl.edu/mgs/mgs-m-mola-5-megdr-l3-v1/mgsl_300x/meg128/megt00n270hb.lbl" target="_blank" rel="noopener">MOLA MEGDR</a>，MEGT00N270HB，第 787–998 行、第 321–680 列，每度 128 格，约 463 米一格，含原数据插值。区域参照 <a href="https://www.esa.int/ESA_Multimedia/Images/2022/07/Ius_and_Tithonium_Chasmata_on_Mars" target="_blank" rel="noopener">ESA 火星快车 HRSC 影像</a>。</p><p><b>模拟范围</b>　局部平面投影，点右上角比例按钮，在地形原比例与垂直放大 1.65 倍之间切换。高差用未放大的网格计算，离地高度和航程为模拟估算。北壁与南脊近景参考 HiRISE 在伊乌斯峡谷的观测。岩块、节理、沙丘与沙纹的位置和大小是示意，未用于测高。岩面纹理、天空、光照与飞行时间为艺术模拟。逐峡 07 是原创概念载具，航线及站名为体验设计，未模拟真实飞行性能。</p>';
function note(t){clearTimeout(notice);$('toast').hidden=false;$('toast').textContent=t;notice=setTimeout(()=>$('toast').hidden=true,1900)}
function stop(){hold=0;speed=0;auto=false}
function center(){yaw=pitch=0;zoom=1}
function choose(i){if(turn||branch||s<fork)return;stop();branch=i;s=0;center();if(facing<0)turn={t:0};note(names[i]+' · 按住前进或点击巡航')}
function goHome(){stop();nightRoute=false;lightMode=0;rate=1;$('rate').textContent='1× · 4 分钟/日';setHour(14.5);timePanel(false);branch=0;s=0;headSet=false;turn=null;facing=1;center();done.clear();dialog.close()}
const guide=$('guide'),record=$('record');
function readGuide(){
 stop();$('rocksInfo').hidden=branch!==1;$('sandInfo').hidden=branch!==2;
 $('guideTitle').textContent=branch===1?'北壁 · 岩层的年代':'南脊 · 沙丘与风';
 guide.showModal();guide.scrollTop=0
}
$('guideClose').onclick=()=>guide.close();
$('seePhoto').onclick=()=>{guide.close();compare()};
$('exitPhoto').onclick=()=>record.close();
function compare(){
 stop();$('northPhoto').hidden=branch!==1;$('southPhoto').hidden=branch!==2;
 $('photoTitle').textContent=branch===1?'北壁对照 · 岩层':'南脊对照 · 沙丘';
 $('photoText').textContent=branch===1?'沿着浅色岩带找一找，哪里露出了层层叠置的边缘？再看看坡脚的碎屑。':'暗色长丘盖住了浅色细脊。两种纹理交错的地方，能看出哪一种形成得更晚吗？';
 record.showModal()
}
function showEvent(){
 let k=turn||(hold*facing<0&&!atStation())||auto===-1?'':branch===0&&s>=fork?'fork':atStation()&&facing>0?'station'+branch:'';
 if(lastKey===k)return;lastKey=k;eventBox.hidden=!k;eventBox.classList.remove('junction');eventBox.classList.toggle('field',k.startsWith('station'));
 if(!k)return;clearTimeout(notice);$('toast').hidden=true;
 if(k==='fork'){
 forkMenu();$('homeFlight').onclick=startReturn;return
 }
 eventBox.innerHTML='<small>局部地貌模拟　/　HiRISE 参照</small><h2>'+(branch===1?'北壁 · 层状露头':'南脊 · 风成沙丘')+'</h2><p>'+(branch===1?'顺着浅色岩层往下看，坡脚散落着碎岩。':'找一找，深色长丘下的沙纹朝哪个方向？')+'</p><div id="results"></div><button id="intro" class="primary">地貌介绍</button><button id="photo">对照实拍</button><button id="probe">测量高差</button><button id="return">掉头返航</button>';
 $('intro').onclick=readGuide;$('photo').onclick=compare;
 $('return').onclick=startReturn;
 $('probe').onclick=()=>{
 let [x,a,b]=stations[branch],top=at(x,a),bottom=at(x,b);done.add(branch);
 $('results').innerHTML='<p>坡上 '+top.toLocaleString()+' m　谷底 '+bottom.toLocaleString()+' m<br>两点高差 <b style="color:#ffc26e">'+(top-bottom).toLocaleString()+' 米</b>　已测 '+done.size+' / 2</p><canvas id="profile" width="500" height="104" style="width:245px;height:52px;display:block;margin:0 auto 12px"></canvas>';
 $('probe').hidden=true;
 const g=$('profile').getContext('2d');g.beginPath();for(let i=0;i<=Math.abs(a-b);i++){let y=at(x,a+i*Math.sign(b-a));g.lineTo(i*498/Math.abs(a-b),12+75*(top-y)/(top-bottom))}
 g.lineWidth=3;g.strokeStyle='#ffd294';g.stroke();g.lineTo(500,104);g.lineTo(0,104);g.fillStyle='#e998604f';g.fill()
 }
}
// Route distance always increases outbound. Heading changes only while stopped.
let facing=1,turn=null,travelSpeed=1;
function fastFlight(){
 travelSpeed=travelSpeed===1?1.5:1;
 $('fast').textContent=travelSpeed===1?'快速 1.5×':'1.5× 已开';
 $('fast').classList.toggle('on',travelSpeed>1);
 $('fast').setAttribute('aria-pressed',String(travelSpeed>1))
}
$('fast').onclick=fastFlight;
function atStation(){return branch!==0 && s>=len[branch]-.00001}
function startReturn(){
 if(turn)return;
 stop();center();auto=-1;
 if(facing>0)turn={t:0};
 showEvent()
}
function rotations(){
 const base=facing<0?Math.PI:0;
 if(!turn)return [base,base,facing<0?1:0];
 const t=turn.t;
 return [base+Math.PI*fade((t-.16)/.58),base+Math.PI*fade((t-.38)/.62),facing<0?1:fade(t/.24)]
}
function drive(dt){
 const dir=hold?hold*facing:Number(auto),end=len[branch],rest=dir>0?end-s:s;
 if(turn){
  speed=0;turn.t=Math.min(1,turn.t+dt/2.65);
  if(turn.t>=1){facing*=-1;turn=null}
  return
 }
 if(dir&&rest<=.00001){if(dir<0&&branch){branch=0;s=fork;center()}stop();return}
 if(auto&&dir!==facing){speed=0;center();turn={t:0};return}
 if(dir&&dir*speed<0)speed=0;
 let want=(nightRoute&&branch===1?1-.46*nightWeight():1)*travelSpeed*dir*Math.min(branch&&dir>0?Math.min(3.55,.205+(len[branch]-s)*.55):3.55,Math.sqrt(Math.max(0,rest)*13));
 speed=mix(speed,want,1-Math.exp(-dt*(dir?6:19)));
 if(!dir&&Math.abs(speed)<.05)speed=0;
 s+=speed*dt;
 if(s>=end){s=end;stop();if(branch&&facing<0)note('已退至观测点 · 按前进离站')}
 if(s<=0&&speed<0){stop();s=0;if(branch){branch=0;s=fork;center()}}
}
function manual(i){
 // Never leave a survey site tail first. A held forward key resumes after the turn.
 if(atStation() && facing>0 && !turn){
  if(i<0){note('已到达观测点 · 按前进掉头，或选择返航');return}
  stop();center();turn={t:0};showEvent()
 }
 if(turn && i<0)return;
 auto=false;hold=i;
 if(!turn&&!branch&&s===0&&i*facing<0){if(facing<0&&i>0){center();turn={t:0}}else note('已在起点 · 向前探索')}
}
function cruise(){
 if(turn)return;
 if(auto){stop();return}
 if(atStation()){startReturn();return}
 if(!branch&&s>=fork&&facing>0){note('请选择支线，或点击返航');return}
 hold=0;auto=s>=len[branch]||(facing<0&&s>0)?-1:1
}
for(let [id,i] of [['go',1],['back',-1]]){
 let el=$(id);
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);manual(i)};
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>{if(hold===i)hold=0};
 el.oncontextmenu=e=>e.preventDefault()
}
$('ratio').onclick=()=>{vert=vert===1?1.65:1;ground();rebuildSurface();$('ratio').textContent=vert.toFixed(2)+'×';note(vert===1?'原比例地形 · 1∶1':'起伏增强 · 垂直放大 1.65 倍')};
$('cruise').onclick=cruise;$('home').onclick=center;$('cam').onclick=()=>{first=!first;center();note(approach(branch,s)>.98?'离开近地镜头后切换为'+(first?'机载视角':'跟随视角'):first?'机载视角':'跟随视角')};
$('help').onclick=()=>{stop();dialog.showModal()};$('reset').onclick=goHome;$('close').onclick=()=>dialog.close();
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note('此设备不支持网页全屏')}};
onkeydown=e=>{
 if(dialog.open||record.open||guide.open||e.altKey||e.metaKey||e.ctrlKey)return;
 let k=e.code;if(mode){if(k==='Escape')endMovie();else if(k==='KeyR')center();else if(k==='Space'&&mode==='watch'&&!e.repeat){e.preventDefault();toggleMovie()}return}
 if(k==='Escape')timePanel(false);if(e.target.type==='range'&&k.startsWith('Arrow'))return;
 if(k==='Space'||k.startsWith('Arrow'))e.preventDefault();if(e.repeat)return;
 if(k==='KeyW'||k==='ArrowUp')manual(1);
 if(k==='KeyS'||k==='ArrowDown')manual(-1);
 if(k==='KeyA'||k==='ArrowLeft')selectMission(1);
 if(k==='KeyD'||k==='ArrowRight')selectMission(2);
 if(k==='KeyF')fastFlight();if(k==='Space')cruise();if(k==='KeyC')$('cam').click();if(k==='KeyR')center();
};
onkeyup=e=>{if((hold===1&&['KeyW','ArrowUp'].includes(e.code))||(hold===-1&&['KeyS','ArrowDown'].includes(e.code)))hold=0};
onblur=()=>{stop();drag=null};
canvas.onpointerdown=e=>{if(mode==='quick')return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.005;pitch=clamp(drag[3]+(e.clientY-drag[1])*.004,-.97,1.05)};
canvas.onpointerup=canvas.onlostpointercapture=()=>drag=null;
canvas.onwheel=e=>{e.preventDefault();if(mode==='quick')return;zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.76,2.6)};
const tape=$('tape').getContext('2d'),g=$('map').getContext('2d');
const terrainMap=document.createElement('canvas');terrainMap.width=terrainMap.height=384;
let m=terrainMap.getContext('2d'),im=m.createImageData(384,384);
for(let i=0;i<384*384;i++){
 let x=500+(i%384-192)/2.62,z=263+(Math.floor(i/384)-192)/2.62,h=ht(x,z),l=clamp(61+.011*h+.096*(ht(x+1,z+1)-ht(x-1,z-1)),23,191);
 im.data.set([l*1.2,l*.87,l*.65,255],i*4)
}
m.putImageData(im,0,0);
function hud(p,bearing,bodyBearing){
 const deg=(bearing/rad%360+360)%360;
 $('bearing').textContent=String(Math.round(deg)%360).padStart(3,'0')+'°';
 let c=tape;c.clearRect(0,0,660,64);c.textAlign='center';c.font='bold 22px Consolas';
 for(let j=Math.floor(deg/5)*5-55;j<deg+55;j+=5){
 let x=330+(j-deg)*6.2;c.globalAlpha=clamp((330-Math.abs(x-330))/95,0,1);c.fillStyle='#fff5de';c.fillRect(x,12,2,j%15===0?18:9);
 if(j%15===0)c.fillText(j%45===0?['N','NE','E','SE','S','SW','W','NW'][((j+360)%360)/45]:(j+360)%360,x,56)
 }
 c.globalAlpha=1;c.fillStyle='#ffbc6d';c.beginPath();c.moveTo(320,0);c.lineTo(340,0);c.lineTo(330,14);c.fill();
 g.drawImage(terrainMap,0,0);g.fillStyle='#17161555';g.fillRect(0,0,384,384);
 g.save();g.translate(192,192);g.scale(2.62,2.62);g.translate(-500,-263);
 for(let i=0;i<=2;i++){
 g.strokeStyle=i===branch?'#ffbc67':'#ffe9d1b5';g.lineWidth=i===branch?2:1.1;g.setLineDash(i===branch?[]:[2,1.5]);
 g.beginPath();for(let v of routes[i].getPoints(56))g.lineTo(v.x,v.z);g.stroke();
 let a=point(i,len[i]);g.beginPath();g.arc(a.x,a.z,2.5,0,7);g.fillStyle=done.has(i)?'#77ffdb':'#ffe7b2';g.fill();
 if(i){g.font='bold 9px Consolas';g.fillText(i===1?'A':'B',a.x-2.5,a.z+(i===1?-4:11))}
 }
 if(branch&&s>=len[branch]&&done.has(branch)){
 let [x,a,b]=stations[branch];g.setLineDash([]);g.strokeStyle="#85f6f3";g.lineWidth=.92;g.beginPath();g.moveTo(x,a);g.lineTo(x,b);g.stroke();
 for(let z of [a,b]){g.beginPath();g.arc(x,z,2,0,7);g.fillStyle="#85f6f3";g.fill()}
 }
 g.translate(p.x,p.z);g.rotate(bodyBearing);g.fillStyle='#8df6ee';g.shadowColor='#03130f';g.shadowBlur=7;g.beginPath();g.moveTo(0,-6);g.lineTo(4.5,5);g.lineTo(0,3);g.lineTo(-4.5,5);g.fill();g.restore();
 g.fillStyle='#fff8de';g.font='bold 27px Consolas';g.fillText('N',184,34);
 $('scale').textContent=coords(p);
 $('alt').textContent=Math.round((p.y-floorM(p.x,p.z))*mix(1,vert,approach(branch,s)));$('dist').textContent=((s+(branch?fork:0))*km).toFixed(1);
 $('state').textContent=(uniforms.power.value>.1?'前灯 · ':'')+(turn?'掉头中':auto===1?'巡航中':auto===-1?'返航中':Math.abs(speed)<.05?'悬停':speed*facing>0?'前进':'后退');
 $('auto').textContent=auto?'悬停':'巡航';
 for(let [id,on] of [['go',hold===1],['back',hold===-1],['cruise',!!auto],['cam',first]])$(id).classList.toggle('on',on)
 const inbound=turn?facing>0:facing<0;
 const remain=inbound?s:len[branch]-s,goal=inbound?(branch?'航线分岔点':'航线起点'):names[branch];
 let dest=pose(branch,inbound?0:len[branch]);dest.y-=100;let q=wpos(dest).project(cam);
 let left=(q.x+1)*innerWidth/2,top=(1-q.y)*innerHeight/2;
 const show=!turn&&!lastKey&&q.z<1&&q.z>0&&left>63&&left<innerWidth-63&&top>120&&top<innerHeight*.65&&remain>2;
 $('target').hidden=!show;
 if(show){$('target').style.left=left+'px';$('target').style.top=(top-27)+'px';$('goal').textContent=goal;$('range').textContent=(remain*km).toFixed(1)+' km'}
 $('hint').textContent=turn?'原地掉头 · '+Math.round(fade((turn.t-.16)/.58)*180)+'°':lastKey==='fork'?'选择支线 · 返航回起点':lastKey?'前进掉头 · 返航自动飞回':Math.abs(yaw)+Math.abs(pitch)>.1?'点右上角准星回正视角':s<1&&!branch?'按住前进 · 松开悬停 · 拖动画面环顾':goal+'　'+(remain*km).toFixed(1)+' km　·　'+(auto?'点击悬停':'拖动环顾')
}
let lastScene='';
function resize(){
 lastScene='';
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2400000/innerWidth/innerHeight)));renderer.setSize(innerWidth,innerHeight,false);
 cam.aspect=chase.aspect=innerWidth/innerHeight;
}
onresize=resize;resize();let then=performance.now();
function frame(now){
 requestAnimationFrame(frame);let elapsed=Math.max(0,(now-then)*.001),dt=Math.min(elapsed,.1);then=now;if(dialog.open||record.open||guide.open||document.hidden)return;clock+=dt;
 tickSky(elapsed);if(mode){observe();return}
 drive(dt);showEvent();
 let p=pose(branch,s),dir=routes[branch].getTangentAt(s/len[branch]),target=Math.atan2(dir.x,-dir.z);
 let delta=Math.atan2(Math.sin(target-heading),Math.cos(target-heading));
 if(!headSet){heading=target;headSet=true}else heading+=delta*(1-Math.exp(-dt*4.7));
 bank=mix(bank,clamp(-delta*.62,-.27,.27),1-Math.exp(-dt*3.8));
 const [bodyTurn,cameraTurn,depart]=rotations(),orbit=yaw+cameraTurn-bodyTurn;
 let angle=heading+yaw+cameraTurn,near=approach(branch,s)*(1-depart);
 applyLight(heading+bodyTurn,near);
 cam.position.copy(wpos(p));cam.rotation.order='YXZ';cam.rotation.set(clamp(pitch-.118-near*(branch===1?.385:.54)-nightWeight()*.105*(1-near),-1.51,1.3),-angle,bank*.125);
 cam.fov=clamp(62/cam.aspect,50,73)/zoom;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 const staticView=first||near>=.985;
 const stamp=staticView?[branch,s,angle.toFixed(5),pitch,zoom,near,vert,bank.toFixed(4),hour,lightMode,facing,bodyTurn].join('|'):'';
 if(stamp&&stamp===lastScene){hud(p,angle,heading+bodyTurn);return}
 lastScene=stamp;
 sky.position.copy(cam.position);renderer.clear();renderer.render(scene,cam);
 if(!staticView){
 let elevation=clamp(.565-pitch+near*.34,-.86,1.34),d=Math.max(21,35/cam.aspect);
 chase.position.set(-Math.sin(orbit)*Math.cos(elevation)*d,Math.sin(elevation)*d,Math.cos(orbit)*Math.cos(elevation)*d);
 chase.lookAt(0,0,0);chase.setViewOffset(innerWidth,innerHeight,0,-innerHeight*(cam.aspect<.85?.068:.146)-innerHeight*.65*fade((near-.65)/.33),innerWidth,innerHeight);
 model.tick(clock,speed*facing/3.55,bank);renderer.clearDepth();renderer.render(bay,chase)
 }
 hud(p,angle,heading+bodyTurn)
}
requestAnimationFrame(frame)


