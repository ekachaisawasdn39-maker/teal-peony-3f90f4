// Olympus Mons. Local tangent plane, +X east, +Z south, heights in km.
// Relief is estimated from the MOLA colour key. Summit detail follows the
// south-up HRSC orbital frame. The profile tool only samples the former.
async function openOlympus(){
 if(i!==4||fly||window.airActive||vallesFrame)return;
 const root=document.createElement('div');
 root.id='olympus';root.setAttribute('role','dialog');root.setAttribute('aria-label','奥林匹斯山探测');root.setAttribute('aria-modal','true');
 root.innerHTML=`
 <canvas class="terrain"></canvas><canvas class="survey"></canvas>
 <div class="oHead"><button data-act="exit">←　返回火星</button><div><small>MARS　 /　 18° N　227° E</small><b>奥林匹斯山</b></div>
 <div class="telemetry"><small>距地面约</small><strong>—</strong></div></div>
 <div class="finder"><button data-act="locate" aria-label="查看全山定位"><canvas width="252" height="252"></canvas><span>全山定位　↗</span></button></div>
 <div class="oPanel">
 <div class="question" aria-live="polite">正在接收轨道影像…</div>
 <div class="oActions"></div>
 <div class="oRail"><span>山腰</span><input type="range" min="0" max="1000" value="0" aria-label="升空高度"><span>俯视</span></div>
 <div class="oFoot"><span>地形复原 · 纵向 1∶1</span><button data-act="sources">影像与数据 ↗</button></div>
 </div>
 <div class="oSources" hidden><div><b>这座山是怎样复原的？</b>
 <p>日出与日落采用火星春分、北纬 18.3° 的当地真太阳时，按太阳方向估算地形投影。日出在西缘，日落在东北缘。镜头悬于坑缘上方约 3.6 千米，俯看时升至约 8.6 千米。以火星平均日距估计太阳视直径约 0.35°。</p>
 <p>山顶坑形依据轨道影像的轮廓近似重建，未实测每处起伏。晨昏加入火星曲率近似。原始照片包含拍摄时的明暗。阴影边界及接触时刻仅用于教学。</p>
 <p>高空尘埃、蓝色晨昏辉光为近似模拟，非山顶实拍。三档浮尘用于比较能见度。分屏左侧假设换成地球大气，保持火星地形、太阳轨迹及大小不变，只对比散射与光照。<a target="_blank" rel="noopener" href="https://science.nasa.gov/solar-system/planets/mars/what-does-a-sunrise-sunset-look-like-on-mars/">NASA 火星晨昏观测</a></p><p>全山照片来自 <a target="_blank" rel="noopener" href="https://science.nasa.gov/resource/viking-1-orbiter-image-olympus-mons/">NASA 维京 1 号</a>。山顶由 <a target="_blank" rel="noopener" href="https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Olympus_Mons_-_the_caldera_in_close-up">ESA 火星快车号 HRSC</a> 于 2004 年拍摄，原图南朝上。这里旋转为北朝上，图宽约 102 千米。© ESA / DLR / FU Berlin (G. Neukum)</p>
 <p>剖面根据 <a href="https://commons.wikimedia.org/wiki/File:Olympus_Mons_Topography.png" target="_blank" rel="noopener">MOLA 地形图</a>色标近似读数。制图 Stephanie Albornoz / UdeCgmt，地形图和派生网格采用 <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>。阴影和读图误差会影响结果，不能用来精确测量坑深。</p>
 <p>近景纹理取自 <a target="_blank" rel="noopener" href="https://science.nasa.gov/photojournal/olympus-mons-lava-flows/">NASA / JPL / MSSS 山坡熔岩流照片</a>。山顶细节、近景纹理位置、光照和飞行均为教学模拟。岩浆撤走后，顶部岩石向下塌陷，多次塌陷留下交叠的坑缘。</p>
 <button data-act="dismiss">返回探测</button></div></div>`;
 const q=s=>root.querySelector(s),cv=q('.survey'),c=cv.getContext('2d'),bar=q('input'),map=q('.finder canvas'),mc=map.getContext('2d');
 const full=new Image(),summit=new Image(),lava=new Image();lava.src='air/lava.jpeg';
 full.src='air/olympus.jpeg';summit.src='air/caldera.jpeg';
 let w,h,d,raf,renderer,mesh,scene,camera,ready=false,mode='flight',mark=false,alt=0,goal=0,yaw=0,orbit=0,drag=null,oldTime=0,dirty=true,plane,measuring,answer='',reveal=false;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let pointA=[244,32],pointB=[0,0],samples=[],capture=0;
 const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.min(1,Math.max(0,x)),smooth=t=>clamp(t)**2*(3-2*clamp(t));
 const field=Uint8Array.from(atob(olympusGrid),a=>a.charCodeAt(0));
 function grid(x,z){
  const a=x/2.22+120,b=z/2.22+120,u=Math.floor(a),v=Math.floor(b),p=u+v*241;
  if(u<0||v<0||u>239||v>239)return 0;
  return mix(mix(field[p],field[p+1],a-u),mix(field[p+241],field[p+242],a-u),b-v)*.1-2
 }
 function estimate(x,z){
  return (.4*grid(x,z)+.15*(grid(x-3,z)+grid(x+3,z)+grid(x,z+3)+grid(x,z-3)))
 }
 function elevation(x,z,rimDetail=false){
  const r=Math.hypot(x,z);
  let base=mix(estimate(x,z),Math.max(.3,4.8-(r-232)*.065),smooth((r-216)/45));
  if(r>82)return base;
  const u=288-x*576/102,v=288-z*576/102;
  // Individual overlapping collapse basins, digitized in the HRSC frame.
  const basin=(a,b,rx,ry)=>{
   const r=Math.hypot((u-a)/rx,(v-b)/ry);
   if(!rimDetail)return smooth((1-r)*12);
   const t=Math.atan2(v-b,u-a);
   const delta=.009*Math.sin(9*t)+.005*Math.sin(17*t+1.1)+.003*Math.sin(33*t);
   const f=clamp((1+delta-r)*Math.min(rx,ry)/17);
   return .68*smooth(f)+.19*smooth(f*4)+.13*smooth(f*4-2)
  };
  const depth=Math.max(2.1*basin(283,293,203,197),2.55*basin(397,242,130,163),2.8*basin(169,432,69,63),2.75*basin(425,143,74,73),2.35*basin(345,145,83,70));
  return mix(21.64-r*.019-depth,base,smooth((r-43)/39))
 }
 const arcs=[[[110,405],[93,372],[85,332],[88,278],[103,219],[128,180],[160,151],[203,122],[250,108],[269,110]],[[110,405],[127,388],[151,379],[176,378],[202,390],[221,408],[230,434],[224,461],[207,482]]]
 .map(path=>path.map(([x,y])=>[(288-x)*102/576,(288-y)*102/576]));
 const lit=arcs.map(a=>a.map(()=>false));
 const complete=()=>lit.filter(a=>a.every(Boolean)).length;
 const position=[0,135];
 // Spring equinox. True local solar minutes, +X east, +Z south.
 const stations={rise:[-42.9,6.1],set:[34,-22]};
 const rad=Math.PI/180,lat=18.3*rad,lighting={value:new THREE.Vector3(-1,.34,-.45).normalize()};
 let sunMode='',sunPlaying=false,solarRestore,dome,basinMesh,progress=0,speed=1,tilt=0,
     lift=3.6,targetLift=3.6,projected=null,minute=0,sweep,recenter,shadowMinute=-1,dragSun=false;
 const dustU={value:1},splitU={value:-1},widthU={value:1},airU={dustLevel:dustU,split:splitU,widthPx:widthU};
 const icons={
 rise:'M2 18h20M5 21h14M6 16a6 6 0 0 1 12 0M12 9V2m-3 3 3-3 3 3M3 10l2 2m16-2-2 2',
 set:'M2 18h20M5 21h14M6 16a6 6 0 0 1 12 0M12 2v7m-3-3 3 3 3-3M3 10l2 2m16-2-2 2',
 reset:'M12 2v5m0 10v5M2 12h5m10 0h5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M11 12h2',
 lift:'M2 18 9 7l4 6 3-3 6 8H2Zm12-13h7m-3-3 3 3-3 3',
 dust:'M3 8h11a3 3 0 1 0-3-3M2 12h17a2 2 0 1 0-2-2M5 16h9a3 3 0 1 1-3 3',
 compare:'M12 2v20M9 4a8.5 8.5 0 0 0 0 16M15 4a8.5 8.5 0 0 1 0 16M4 12h5m6 0h5',
 eye:'M2 12Q12-2 22 12 12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 play:'M6 4v16l13-8Z',pause:'M8 5v14m8-14v14',back:'M20 12H4m7-7-7 7 7 7'
 };
 const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
 const tool=(key,name,k=key)=>'<button type="button" data-act="'+key+'">'+icon(k)+'<span>'+name+'</span></button>';
 const panel=document.createElement('div');panel.className='solarUI';panel.hidden=true;
 panel.innerHTML=`
 <div class="sTop"><button data-act="sunExit">${icon('back')}山体</button>
 <div class="sTitle"><small>OLYMPUS MONS　 /　 18.3° N</small><strong></strong></div>
 ${tool('resetView','回正','reset')}${tool('hide','隐藏','eye')}</div>
 <div class="sTools">${tool('lift','俯看坑底')}${tool('dust','浮尘')}${tool('compare','地球对比')}</div>
 <div class="splitMark" hidden><span>地球大气</span><span>火星大气</span><button aria-label="拖动分界线" data-act="divider">‹　›</button></div>
 <div class="sDock">
 <div class="sStatus"><b></b><span></span><button data-act="sources">春分模拟　ⓘ</button></div>
 <div class="sBar">${tool('sunPlay','暂停','pause')}
 <div class="sTrack"><div class="sScale"></div><input type="range" min="0" max="10000" step="1" value="0" aria-label="火星当地真太阳时"></div>
 <button data-act="speed" aria-label="切换播放倍速">1×</button></div>
 <div class="sAuto">${tool('rise','自动日出')}${tool('set','自动日落')}</div></div>
 <div class="sGuide">上下拖动太阳改变时间　·　拖动画面环顾</div>
 <button data-act="showUI" hidden>${icon('eye')}显示控制</button>`;
 root.insertBefore(panel,q('.oSources'));
 const sb=k=>panel.querySelector('[data-act="'+k+'"]'),sunbar=q('.sTrack input'),divider=q('.splitMark');
 const fmt=m=>[Math.floor(Math.round(m)/60),Math.round(m)%60].map(n=>String(n).padStart(2,'0')).join(':');
 const startMin=()=>sunMode==='rise'?332:1016;
 const dirAt=m=>{const a=(m-360)*Math.PI/720;
  return new THREE.Vector3(Math.cos(a),Math.sin(a)*Math.cos(lat),Math.sin(a)*Math.sin(lat))};
 function setSolar(u){
  progress=clamp(u);minute=startMin()+92*progress;
  sunbar.value=Math.round(progress*10000);lighting.value.copy(dirAt(minute));
  const degrees=Math.asin(lighting.value.y)/rad;
  q('.sStatus b').textContent=fmt(minute);
  q('.sStatus span').textContent='太阳高度 '+(degrees>0?'+':'')+degrees.toFixed(1)+'°';
  sunbar.setAttribute('aria-valuetext',fmt(minute));
  panel.style.setProperty('--elapsed',(100*progress)+'%');dirty=true
 }
 function play(on){
  sunPlaying=on;sb('sunPlay').innerHTML=icon(on?'pause':'play')+'<span>'+(on?'暂停':progress>=1?'重播':'继续')+'</span>';
  dirty=true
 }
 function resetView(){
  yaw=(sunMode==='rise'?-1:1)*Math.PI/2;tilt=0;targetLift=3.6;drag=null;dragSun=false;
  sb('lift').querySelector('span').textContent='俯看坑底';dirty=true
 }
 function observeSun(key){
  if(!sunMode)solarRestore={alt,goal,yaw,mark,orbit};
  if(!basinMesh)buildRim();
  if(sunMode!==key)recenter(...stations[key]);
  sunMode=key;orbit=0;alt=goal=0;lift=3.6;resetView();setSolar(0);play(true);
  q('.sTitle strong').textContent=key==='rise'?'晨曦站　·　西缘望东':'暮光站　·　东北缘望西';
  for(const k of ['rise','set'])sb(k).setAttribute('aria-pressed',key===k);
  q('.sScale').innerHTML=[0,23,46,69,92].map(v=>'<span>'+fmt(startMin()+v)+'</span>').join('');
  panel.classList.add('guide');clearTimeout(guideTimer);guideTimer=setTimeout(()=>panel.classList.remove('guide'),3800);
  controls()
 }
 let guideTimer;
 function resetSolar(){
  if(!sunMode)return;
  sunMode='';play(false);drag=null;dragSun=false;projected=null;
  ({alt,goal,yaw,mark,orbit}=solarRestore);bar.value=alt*1000;
  lighting.value.set(-1,.34,-.45).normalize();hideUI(false);compare(-1)
 }
 function hideUI(hide){panel.classList.toggle('quiet',hide);sb('showUI').hidden=!hide;panel.classList.remove('guide')}
 function compare(v){
  splitU.value=v;divider.hidden=v<0;sb('compare').setAttribute('aria-pressed',v>=0);
  divider.style.left=100*v+'%';dirty=true
 }
 sb('divider').onpointerdown=e=>{sb('divider').setPointerCapture(e.pointerId)};
 sb('divider').onpointermove=e=>{if(sb('divider').hasPointerCapture(e.pointerId))compare(Math.min(.83,Math.max(.17,e.clientX/w)))};
 sb('divider').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){compare(Math.min(.83,Math.max(.17,splitU.value+(e.key==='ArrowRight'?.025:-.025))));e.preventDefault()}};
 sunbar.oninput=()=>{setSolar(+sunbar.value/10000);play(false)};
 // Scattering approximation. Angular distances are chords on the unit sphere.
 const airShader=`
 uniform float dustLevel,split,widthPx;
 bool earthSide(){return gl_FragCoord.x<split*widthPx;}
 vec3 atmosphere(vec3 view,vec3 sun,bool earth,bool visibleSky){
  float alt=sun.y,d=length(view-sun),el=max(0.,view.y),dust=dustLevel;
  float noon=smoothstep(-.135,.23,alt),tw=smoothstep(-.15,.025,alt);
  float glow=tw*(1.-smoothstep(.02,.32,alt));
  vec3 night=vec3(.018,.027,.065);
  vec3 high=mix(night,vec3(.14,.192,.251)+dust*vec3(.20,.091,.025),noon);
  vec3 low=mix(vec3(.065,.056,.107),vec3(.80,.529,.353),tw);
  low=mix(low,vec3(.89,.711,.523),noon*.72);
  if(earth){high=mix(night,vec3(.19,.46,.77),noon);
   low=mix(vec3(.155,.115,.23),vec3(1.,.405,.148),tw);
   low=mix(low,vec3(.84,.89,.95),smoothstep(.02,.36,alt));}
  vec3 col=mix(high,low,exp(-el*(earth?6.2:6.7/(.58+dust*.48))));
  float radius=length((view-sun)*vec3(.84,1.08,.84));
  float local=exp(-pow(radius*5.4,1.35));
  if(!earth){
   float scatter=clamp((.44+1.05*dust)*exp(-.48*dust),0.,1.);
   col=mix(col,vec3(.38,.575,.755),local*scatter*glow);
   if(visibleSky)col+=vec3(.24,.32,.41)*exp(-16.*radius)*tw*exp(-dust*.28);
   col=mix(col,vec3(.76,.489,.31)*(.17+.83*tw),smoothstep(1.,3.,dust)*.72);
  }else col+=vec3(.45,.275,.03)*exp(-5.*radius)*tw;
  if(!visibleSky)return col;
  float ray=.48*exp(-d*77.)+.16*exp(-d*220.);
  float strength=earth?1.:exp(-.27*dust*dust);
  col+=ray*strength*tw*(earth?vec3(1.,.67,.1):vec3(.85,.92,1.));
  float aa=max(.00016,fwidth(d)*.58);
  float disc=1.-smoothstep(.00305-aa,.00305+aa,d);
  col=mix(col,vec3(1.,.992,.91),disc*min(1.,strength*1.8));
  return col;
 }`;
 // Teaching relief from the existing HRSC basin outlines. No measured fine DEM.
 // Bend the local tangent plane to include Mars's curvature over the far rim.
 function buildRim(){
  const n=384,stride=n+1,geo=new THREE.PlaneGeometry(2,2,n,n),pos=geo.attributes.position;
  const axis=new Float32Array(stride);
  for(let i=0;i<=n;i++){
   let t=(i-n/2)/160;axis[i]=t*53+Math.sign(t)*Math.max(0,Math.abs(t)-1)**2*3250
  }
  const heightMap=new Float32Array(pos.count);
  for(let j=0;j<pos.count;j++){
   const x=axis[j%stride],z=axis[Math.floor(j/stride)];
   pos.setXYZ(j,x,0,z);heightMap[j]=elevation(x,z,true)
  }
  // Local vertical at the current station is the solar altitude reference.
  recenter=(sx,sz)=>{
   for(let j=0;j<pos.count;j++){
    const dx=pos.getX(j)-sx,dz=pos.getZ(j)-sz;
    pos.setY(j,heightMap[j]-(dx*dx+dz*dz)/6780)
   }
   pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();shadowMinute=-1
  };
  // Sweep the maximum upstream height along the current azimuth.
  // Resample adjacent rows at each step to avoid axis-locked shadows.
  const occlusion=new THREE.BufferAttribute(new Float32Array(pos.count),1).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('shadeHeight',occlusion);
  let prev=new Float32Array(stride),next=new Float32Array(stride);
  sweep=()=>{
   const dir=lighting.value,step=dir.x>0?-1:1;
   const dy=dir.y/Math.abs(dir.x),dz=dir.z/Math.abs(dir.x);
   const sign=Math.sign(dz);prev.fill(-1000);
   for(let x=step===1?0:n;x>=0&&x<=n;x+=step){
    const dx=Math.abs(axis[x]-(axis[x-step]??axis[x]));
    for(let z=0,p=x;z<=n;z++,p+=stride){
     const adj=Math.max(0,Math.min(n,z+sign));
     const f=Math.min(1,Math.abs(dx*dz)/(Math.abs(axis[adj]-axis[z])||1));
     const ceiling=prev[z]*(1-f)+prev[adj]*f-dx*dy;
     const y=pos.array[p*3+1];
     occlusion.array[p]=Math.max(-.04,Math.min(.24,ceiling-y));
     next[z]=Math.max(y,ceiling)
    }
    const swap=prev;prev=next;next=swap;
   }
   occlusion.needsUpdate=true;shadowMinute=minute
  };
  const mat=new THREE.ShaderMaterial({extensions:{derivatives:true},uniforms:{...airU,...mesh.material.uniforms},
   vertexShader:`attribute float shadeHeight;varying float shade;varying vec3 P,N;
    void main(){shade=shadeHeight;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,
   fragmentShader:`varying float shade;varying vec3 P,N;uniform vec3 lightDir;uniform sampler2D rim,lava;
   ${airShader}
   float stone(vec2 uv){return texture2D(lava,.055+.89*abs(fract(uv*.5)*2.-1.)).r-.66;}
   void main(){
    vec3 V=P-cameraPosition;float km=length(V),alt=lightDir.y;
    vec2 a=P.xz*vec2(-1.,1.);
    vec2 uv=.5+a/102.;
    vec3 photo=texture2D(rim,uv).rgb;
    float l=dot(photo,vec3(.45,.46,.09));
    float detail=1.-smoothstep(47.,51.,max(abs(a.x),abs(a.y)));
    float g=stone(a/vec2(6.,8.))+.42*stone(mat2(.77,.64,-.64,.77)*a*.85)+.48*stone(a/19.);
    float value=clamp(.84+detail*(l-.53)*1.63+g*.61,.32,1.4);
    vec3 normalL=normalize(N);
    
    float sunlit=1.-smoothstep(.001,.051,shade);
    float incidence=max(0.,dot(normalL,lightDir));
    float day=smoothstep(-.135,.21,alt),tw=smoothstep(-.14,.02,alt);
    float dust=earthSide()?.65:dustLevel;
    float beam=exp(-dust*.035/max(.036,alt+.054))*sunlit;
    vec3 rock=mix(vec3(.72,.40,.262),vec3(.88,.604,.38),clamp(.5+g*2.+(l-.5)*detail,0.,1.));
    vec3 diffuse=mix(vec3(.038,.047,.083),vec3(.216,.124,.099),day)*(.68+normalL.y*.32);
    diffuse+=vec3(.062,.048,.044)*tw*(.4+.6*dust);
    vec3 direct=rock*beam*(.065+1.63*sqrt(incidence))*smoothstep(-.02,.026,alt);
    direct*=mix(vec3(1.28,.91,.69),vec3(1.,.99,.96),smoothstep(.0,.19,alt));
    vec3 col=(diffuse+direct)*value;
    float haze=1.-exp(-km*(.0011+dust*dust*.0019));
    vec3 sky=atmosphere(normalize(V),lightDir,earthSide(),false);
    col=mix(col,sky*.91,clamp(haze,0.,1.));
    gl_FragColor=vec4(col,1.);
   }`});
  basinMesh=new THREE.Mesh(geo,mat);scene.add(basinMesh)
 }
 function build(){
  renderer=new THREE.WebGLRenderer({canvas:q('.terrain'),antialias:true,alpha:true});
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(48,1,.12,2400);
  const n=260,geo=new THREE.PlaneGeometry(2,2,n,n),pos=geo.attributes.position;
  function spacing(t){
   const a=Math.abs(t);
   return Math.sign(t)*(a<.60?a*90:a<.94?54+Math.pow((a-.60)/.34,1.5)*278:332+Math.pow((a-.94)/.06,1.6)*1100)
  }
  for(let j=0;j<pos.count;j++){
   const x=spacing(pos.getX(j)),z=spacing(-pos.getY(j));pos.setXYZ(j,x,elevation(x,z),z)
  }
  geo.computeVertexNormals();
  // Each row samples the skyline for low-angle sunlight from east and west.
  const horizons=new Float32Array(pos.count*2);
  for(let j=0;j<pos.count;j++){
   const col=j%(n+1);
   for(const dir of [-1,1]){
    let slope=-.24;
    for(let k=1;col+k*dir>=0&&col+k*dir<=n;k+=1+Math.floor(k/20)){
     const ix=j+k*dir,distance=Math.abs(pos.getX(ix)-pos.getX(j));
     slope=Math.max(slope,(pos.getY(ix)-pos.getY(j))/distance)
    }
    horizons[j*2+(dir>0?0:1)]=slope
   }
  }
  geo.setAttribute('horizons',new THREE.BufferAttribute(horizons,2));
  function tex(img){const t=new THREE.Texture(img);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t}
  const mat=new THREE.ShaderMaterial({uniforms:{lightDir:lighting,area:{value:tex(full)},rim:{value:tex(summit)},lava:{value:tex(lava)}},
  vertexShader:`attribute vec2 horizons;varying vec2 skyline;varying vec3 P,N;
   void main(){skyline=horizons;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 skyline;uniform vec3 lightDir;varying vec3 P,N;uniform sampler2D area,rim,lava;
   float grit(vec2 p){
    vec2 uv=abs(fract(p*.5)*2.-1.);
    return texture2D(lava,vec2(.06,.1)+uv*vec2(.88,.81)).r-.73;
   }
   void main(){
    vec2 a=P.xz*vec2(1.,-1.);
    vec2 atlas=(vec2(538.,432.)+a*.97)/vec2(1024.,946.);
    vec3 broad=texture2D(area,atlas).rgb;
    vec3 peak=texture2D(rim,.5-a/102.).rgb;
    vec3 dust=vec3(.82,.46,.30);
    // Fade around the calderas. Attenuate the coarser duplicate crater shadow.
    float radius=length(a);
    float warped=radius+2.4*grit(a/18.)+1.8*grit(a.yx/11.);
    // The south-up HRSC frame places the small basin at pixel (425,143).
    float boundary=min(warped,length(a-vec2(-24.,-26.))+21.);
    float detail=1.-smoothstep(36.,50.5,boundary);
    vec3 soft=texture2D(area,atlas,3.4).rgb;
    float fineL=dot(peak,vec3(.42,.54,.23))*1.48;
    float lowL=dot(soft,vec3(.60,.59,.36))*1.47;
    float localL=dot(broad,vec3(.60,.59,.36))*1.47;
    float regional=mix(.81,lowL,smoothstep(41.,93.,warped))+(localL-lowL)*mix(.16,1.,smoothstep(52.,81.,warped));
    vec3 paint=dust*mix(regional,fineL,detail);
    float ridge=lightDir.x>0.?skyline.x:skyline.y;
    float penumbra=mix(.006,.12,smoothstep(41.,65.,radius)*smoothstep(.08,.3,lightDir.y));
    float beam=smoothstep(ridge-penumbra,ridge+penumbra,lightDir.y/max(.01,abs(lightDir.x)));
    float day=smoothstep(-.19,.19,lightDir.y);
    float light=max(0.,dot(normalize(N),lightDir))*beam;
    float distanceKm=length(cameraPosition-P);
    float grain=grit(a/vec2(9.,13.))+.8*grit(mat2(.83,.55,-.55,.83)*a/vec2(27.,39.))+.48*grit(a/vec2(2.,3.));
    float amount=(1.-detail)*max(.36*(1.-smoothstep(66.,96.,radius)),1.-smoothstep(45.,140.,distanceKm));
    vec3 rock=paint*(.14+day*.5+light*(2.55-1.74*smoothstep(.09,.35,lightDir.y)))+.016;
    rock*=mix(vec3(.62,.72,1.),vec3(1.,.99,.94),day);
    rock+=paint*vec3(.67,.23,.08)*beam*(1.-smoothstep(.02,.19,lightDir.y))*smoothstep(-.055,.034,lightDir.y);
    rock=rock*(1.+amount*1.65*grain)+dust*amount*.06;
    float haze=smoothstep(24.,260.,distanceKm)*exp(-max(0.,cameraPosition.y-12.)*.054);
    rock=mix(rock,mix(vec3(.09,.07,.115),vec3(.88,.57,.39),day),haze);
    float fade=1.-smoothstep(360.,540.,length(a));
    gl_FragColor=vec4(rock,fade);
   }`,transparent:true});
  mesh=new THREE.Mesh(geo,mat);scene.add(mesh);
  const sky=new THREE.ShaderMaterial({extensions:{derivatives:true},uniforms:{...airU,lightDir:lighting},side:THREE.BackSide,depthWrite:false,
   vertexShader:`varying vec3 look;void main(){look=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 look;uniform vec3 lightDir;
   ${airShader}
   void main(){
    vec3 col=atmosphere(normalize(look),lightDir,earthSide(),true);
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    gl_FragColor=vec4(col+noise/255.,1.);
   }`});
  dome=new THREE.Mesh(new THREE.SphereGeometry(1900,48,32),sky);dome.renderOrder=-5;scene.add(dome)
 }
 function size(){
  w=root.clientWidth;h=root.clientHeight;d=Math.min(devicePixelRatio,2);
  cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
  if(renderer){renderer.setPixelRatio(Math.min(1.7,d));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  dirty=true
 }
 function circle(ctx,x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
 function caption(ctx,x,y,txt,color='#fff4dc',align='center',fs=14){
  ctx.save();ctx.shadowColor='#120a0a';ctx.shadowBlur=5;ctx.fillStyle=color;ctx.font='600 '+fs+'px "Microsoft YaHei",sans-serif';ctx.textAlign=align;ctx.fillText(txt,x,y);ctx.restore()
 }
 function locate(){
  mc.drawImage(full,188,164,700,700,0,0,252,252);
  const x=126+camera.position.x*.349,y=126+camera.position.z*.349;
  circle(mc,126,126,4,'#fff');if(mark)circle(mc,126,174,6,'#ffca72');
  mc.beginPath();mc.moveTo(x,y);mc.lineTo(126,126);mc.strokeStyle='#ffdc9d';mc.lineWidth=3;mc.stroke();
  circle(mc,x,y,6,'#a6f3ff')
 }
 function renderFlight(){
  const a=alt,wide=w/h,stage=smooth(a/.52),top=smooth((a-.52)/.48);
  const anchor=135*(1-stage);
  const horizontal=anchor+stage*(1-top)*84+76*Math.sin(stage*Math.PI);
  const ground=elevation(Math.sin(yaw)*horizontal,Math.cos(yaw)*horizontal);
  const Y=mix(ground+1.35,65+Math.max(0,1/wide-1)*47,stage)+top*(105+Math.max(0,1/wide-1)*65)+Math.sin(stage*Math.PI)*72;
  camera.position.set(Math.sin(yaw)*horizontal,Y,Math.cos(yaw)*horizontal);
  camera.up.set(-Math.sin(yaw)*top,1-top,-Math.cos(yaw)*top);
  const center=anchor*.73+Math.sin(stage*Math.PI)*40;
  camera.lookAt(Math.sin(yaw)*center,mix(ground+2.2,15,stage)-top*3,Math.cos(yaw)*center);
  mesh.visible=!sunMode;if(basinMesh)basinMesh.visible=!!sunMode;
  camera.fov=sunMode?(w<=760&&h>540?55:47):48;
  if(sunMode){
   if(minute!==shadowMinute)sweep();
   const [sx,sz]=stations[sunMode];
   const pitch=(w<=760&&h>540?1.6:3.3)*rad+tilt+Math.max(0,lift-3.6)*.003;
   camera.position.set(sx,elevation(sx,sz,true)+lift,sz);
   camera.up.set(0,1,0);
   camera.lookAt(sx-Math.sin(yaw),camera.position.y-Math.tan(pitch),sz-Math.cos(yaw));
   widthU.value=renderer.domElement.width;
  }
  dome.position.copy(camera.position);dome.visible=!!sunMode;
  camera.setViewOffset(w,h,0,sunMode?0:h*.045,w,h);renderer.render(scene,camera);
  if(sunMode){
   const project=dir=>{const v=dir.clone().multiplyScalar(1500).add(camera.position).project(camera);
    return {x:(1+v.x)*w*.5,y:(1-v.y)*h*.5,z:v.z}};
   const p=project(lighting.value),p2=project(dirAt(minute+1));
   projected=p.z<1&&p.z>0?{...p,dx:p2.x-p.x,dy:p2.y-p.y}:null;
   return
  }
  root.style.setProperty('--night',Math.min(1,stage*2));
  q('.telemetry small').textContent=sunMode?'山顶坑缘 · 估算高程':'距地面约';
  q('.telemetry strong').textContent=(Y-ground).toFixed(a<.12?1:0)+' km';
  if(mark&&a>.08){
   const p=new THREE.Vector3(0,elevation(...position)+.8,135).project(camera);
   const x=(p.x+1)*w/2,y=(1-p.y)*h/2;
   if(p.z<1&&p.z>0&&y<h-q('.oPanel').offsetHeight){
    circle(c,x,y,12,'#ffce6f55');circle(c,x,y,4,'#ffe2a0');caption(c,x,y-17,'山腰起点')
   }
  }
  locate()
 }
 function controls(){
  const choose=mode==='flight'&&!mark;
  const btn=(key,title,active=false)=>'<button data-act="'+key+'" class="'+(active?'active':'')+'">'+title+'</button>';
  q('.oRail').hidden=mode!=='flight';q('.finder').hidden=mode!=='flight';
  q('.terrain').hidden=mode!=='flight';q('.telemetry').hidden=mode!=='flight';
  root.dataset.state=mode;
  q('.oFoot span').textContent=mode==='flight'?'地形复原 · 纵向 1∶1　左右拖动环绕':mode==='trace'?'火星快车号 · 轨道实拍 · 北朝上':'维京 1 号 · 剖面按 MOLA 色标估算';
  let hint,actions;
  if(choose){
   hint=answer||'脚下看着很平。猜猜看，你站在什么地方？';
   actions=(answer?'':btn('plain','平原')+btn('slope','山腰')+btn('peak','山顶'))+btn('ascend','标记我的位置 ↑',true)
  }else if(mode==='flight'){
   hint='这是座宽约 600 千米的火山。转一圈，找找山顶相互重叠的坑缘。';
   actions=btn('down','回山腰')+btn('side','山顶斜视')+btn('orbit',orbit?'暂停环绕':'自动环绕')+btn('top','高空俯视')+btn('trace','描坑缘',true)+btn('locate','测剖面')
  }else if(mode==='trace'){
   hint=complete()===2?'两段坑缘接上了！小坑截断了大坑的边缘，说明这里发生过多次塌陷。':'沿两组亮点描出坑缘，或逐点轻触。已完成 '+complete()+' / 2';
   actions=btn('flight','回到山顶')+btn('show',reveal?'收起对照':'核对轮廓')+btn('reset','重描')+btn('locate','全山剖面')+btn('save','保存地图',true)
  }else{
   hint='在山上拖一条测线，或依次点两处。试试从山脚量到山顶。';
   actions=(renderer?btn('flight','返回环绕'):'')+btn('trace','描坑缘')+btn('sample','山脚到山顶')+btn('save','保存地图',true)
  }
  root.classList.toggle('observing',!!sunMode);panel.hidden=!sunMode;
  if(mode==='flight'&&!sunMode)actions+=btn('rise',icon('rise')+'自动日出')+btn('set',icon('set')+'自动日落')
  q('.question').textContent=hint;q('.oActions').innerHTML=actions;dirty=true
 }
 const screen=(x,z)=>[plane.cx+x*plane.scale,plane.cy+z*plane.scale];
 function profile(){
  samples=Array.from({length:121},(_,i)=>estimate(mix(pointA[0],pointB[0],i/120),mix(pointA[1],pointB[1],i/120)));
  const x=plane.cx-plane.size*.5,y=plane.cy+plane.size/2+10,width=plane.size,ht=Math.min(89,h*.1);
  c.fillStyle='#110d13df';c.fillRect(x,y,width,ht);
  const distance=Math.hypot(pointA[0]-pointB[0],pointA[1]-pointB[1]);
  const diff=Math.abs(samples[0]-samples.at(-1));
  caption(c,x+9,y+18,'水平约 '+Math.round(distance)+' km　两端高差约 '+Math.round(diff)+' km','#ffdc9d','left',13);
  c.beginPath();c.moveTo(x,y+ht);
  for(let j=0;j<samples.length;j++)c.lineTo(x+j/120*width,y+ht-3-(samples[j]+2)/25*(ht-28));
  c.lineTo(x+width,y+ht);c.closePath();c.fillStyle='#e1875366';c.fill();c.lineWidth=1.5;c.strokeStyle='#ffc995';c.stroke();
  const start=screen(...pointA),end=screen(...pointB);
  c.beginPath();c.moveTo(...start);c.lineTo(...end);c.lineWidth=2.2;c.strokeStyle='#fff0a7';c.stroke();
  for(let [j,[X,Y]] of [start,end].entries()){circle(c,X,Y,5,'#ffe695');caption(c,X,Y-12,j?'B':'A')}
 }
 function drawMap(){
  const tracing=mode==='trace',top=w<600?69:86;
  const bottom=h-q('.oPanel').offsetHeight-6-(tracing?0:Math.min(89,h*.1)+12);
  const size=Math.max(88,Math.min(w-22,bottom-top)),cx=w/2,cy=(bottom+top)/2;
  plane={size,cx,cy,scale:size/(tracing?102:680)};
  c.save();c.translate(cx,cy);
  if(tracing){c.rotate(Math.PI);c.drawImage(summit,-size/2,-size/2,size,size)}
  else c.drawImage(full,208,184,660,660,-size/2,-size/2,size,size);
  c.restore();
  caption(c,cx-size/2+18,cy-size/2+25,'↑ N');
  const km=tracing?10:100;
  c.fillStyle='#fff';c.fillRect(cx+size/2-12-km*plane.scale,cy+size/2-14,km*plane.scale,2);
  caption(c,cx+size/2-12,cy+size/2-21,km+' km','#fff','right',12);
  if(!tracing){
   circle(c,...screen(...position),5,'#b4f6ff');caption(c,cx,screen(...position)[1]+20,'山腰起点');profile();return
  }
  arcs.forEach((path,n)=>{
   const color=n?'#9df7ff':'#ffdb7d';
   path.forEach((v,j)=>{
    const [x,y]=screen(...v),done=lit[n][j];
    if(j&&(reveal||(done&&lit[n][j-1]))){
     c.beginPath();c.moveTo(...screen(...path[j-1]));c.lineTo(x,y);
     c.setLineDash(done&&lit[n][j-1]?[]:[4,5]);c.lineWidth=3;c.strokeStyle=color;c.stroke();c.setLineDash([])
    }
    circle(c,x,y,done?4:5,'#331b21bb');circle(c,x,y,done?3:2.5,color)
   })
  })
 }
 function render(){c.clearRect(0,0,w,h);if(mode==='flight')renderFlight();else drawMap();dirty=false}
 function tick(t){
  const dt=Math.min(.24,(t-oldTime)/1000);oldTime=t;
  if(mode==='flight'){
   if(sunMode&&sunPlaying){
    const u=progress+Math.max(0,dt)*speed/32;
    setSolar(Math.min(u,1));if(u>=1)play(false)
   }
   if(sunMode&&lift!==targetLift){
    lift=reduced?targetLift:mix(lift,targetLift,1-Math.exp(-dt*5));
    if(Math.abs(lift-targetLift)<.003)lift=targetLift;dirty=true
   }
   if(orbit&&!drag){yaw+=orbit*dt*.23;dirty=true}
   if(Math.abs(goal-alt)>.0001){
    alt=reduced?goal:alt+Math.sign(goal-alt)*Math.min(Math.abs(goal-alt),dt*.31);
    bar.value=alt*1000;dirty=true
   }
  }
  if(dirty)render();raf=requestAnimationFrame(tick)
 }
 function modeTo(next){
  resetSolar();mode=next;drag=null;measuring=false;orbit=0;
  if(next==='flight'&&!renderer)mode='map';
  if(mode==='flight'){mark=true;alt=goal=.52;bar.value=520}
  controls()
 }
 function drawAt(e){
  if(!plane)return;
  const x=(e.clientX-plane.cx)/plane.scale,z=(e.clientY-plane.cy)/plane.scale;
  if(mode==='trace'){
   const before=complete();
   arcs.forEach((path,n)=>path.forEach(([a,b],j)=>{
    const dx=e.clientX-drag[0],dy=e.clientY-drag[1],X=screen(a,b)[0]-drag[0],Y=screen(a,b)[1]-drag[1];
    const t=clamp((X*dx+Y*dy)/(dx*dx+dy*dy||1));
    if(Math.hypot(X-t*dx,Y-t*dy)<Math.max(16,plane.size*.039))lit[n][j]=true
   }));
   drag[0]=e.clientX;drag[1]=e.clientY;if(complete()!==before)controls()
  }else if(mode==='map'&&Math.hypot(x,z)<250){
   if(!measuring){pointA=[x,z];pointB=pointA;measuring=true}
   else pointB=[x,z]
  }
  dirty=true
 }
 cv.onpointerdown=e=>{
  if(!ready)return;
  if(e.isTrusted)cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,measuring];orbit=0;
  if(sunMode){
   panel.classList.remove('guide');drag[4]=tilt;
   dragSun=projected&&Math.hypot(e.clientX-projected.x,e.clientY-projected.y)<44;
   if(dragSun){play(false);drag[5]=progress;drag[6]=projected}
  }else if(mode!=='flight')drawAt(e);
  else if(mark)controls()
 };
 cv.onpointermove=e=>{
  if(!drag){if(sunMode)cv.style.cursor=projected&&Math.hypot(e.clientX-projected.x,e.clientY-projected.y)<44?'ns-resize':'grab';return}
  if(sunMode&&dragSun){
   const {dx,dy}=drag[6];
   setSolar(drag[5]+((e.clientX-drag[0])*dx+(e.clientY-drag[1])*dy)/(92*(dx*dx+dy*dy)||1));return
  }
  if(sunMode)tilt=Math.max(-.25,Math.min(.55,drag[4]-(e.clientY-drag[1])*.75/h));
  if(mode==='flight'){if(mark||sunMode)yaw=drag[2]-(e.clientX-drag[0])*5/w;dirty=true}
  else drawAt(e)
 };
 cv.onpointerup=e=>{
  if(!drag)return;
  if(mode!=='flight')drawAt(e);
  if(mode==='map'&&(drag[3]||Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>6))measuring=false;
  drag=null
 };
 cv.onpointercancel=()=>{drag=null;measuring=false};
 bar.oninput=()=>{if(!ready)return;mark=true;alt=goal=+bar.value/1000;controls()};
 function save(){
  // Export only the annotated survey, not the rest of the web page.
  render();
  const out=document.createElement('canvas'),b=out.getContext('2d'),mapMode=mode==='map';
  out.width=1200;out.height=mapMode?Math.max(1690,Math.ceil(1390+1080*(Math.min(89,h*.1)+10)/plane.size)):1410;
  b.fillStyle='#14131b';b.fillRect(0,0,out.width,out.height);
  caption(b,60,75,'奥林匹斯山   /   '+(mapMode?'全山地形剖面':'我的破火山口地图'),'#ffdfaf','left',38);
  const {cx,cy,size}=plane,high=size+(mapMode?Math.min(89,h*.1)+10:0);
  b.drawImage(cv,(cx-size/2)*d,(cy-size/2)*d,size*d,high*d,60,112,1080,1080*high/size);
  caption(b,60,out.height-112,mapMode?'NASA / Viking 1   ·   MOLA 色标估算，非直接测量':'ESA / DLR / FU Berlin (G. Neukum)   ·   HRSC   ·   2004.01.21','#e0e6f0','left',23);
  caption(b,60,out.height-60,mapMode?'Stephanie Albornoz / UdeCgmt · CC BY-SA 3.0 · 地形图读数与剖面':'北朝上   ·   实线为已标注的坑缘，虚线为参考轮廓','#d4c6bd','left',21);
  const link=document.createElement('a');link.href=out.toDataURL('image/png');link.download='Olympus-'+(mapMode?'Profile':'Caldera')+'.png';link.click()
 }
 function close(){
  cancelAnimationFrame(raf);window.removeEventListener('resize',size);window.removeEventListener('keydown',keys,true);
  clearTimeout(guideTimer);if(basinMesh){basinMesh.geometry.dispose();basinMesh.material.dispose()}
  if(mesh){mesh.geometry.dispose();for(const t of Object.values(mesh.material.uniforms))t.value.dispose?.();mesh.material.dispose();dome.geometry.dispose();dome.material.dispose()}
  renderer?.dispose();renderer?.forceContextLoss();root.remove();main.inert=false;window.airActive=false;time=performance.now();qMain();
 }
 function qMain(){document.getElementById('olympusKey')?.focus({preventScroll:true})}
 function keys(e){
  if(sunMode&&e.code==='Space'&&e.target.tagName!=='BUTTON'&&q('.oSources').hidden){
   e.stopImmediatePropagation();e.preventDefault();sb('sunPlay').click();return
  }
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();
   if(!q('.oSources').hidden)q('.oSources').hidden=true;
   else if(sunMode){resetSolar();controls()}
   else if(mode!=='flight'&&renderer)modeTo('flight');else close()
  }
 }
 root.onclick=e=>{
  const key=e.target.closest('[data-act]')?.dataset.act;if(!key)return;
  if(key==='exit'){close();return}
  if(key==='sources'||key==='dismiss'){if(sunMode)play(false);q('.oSources').hidden=key==='dismiss';return}
  if(!ready)return;
  switch(key){
   case 'rise':case 'set':observeSun(key);return;
   case 'sunExit':resetSolar();break;
   case 'sunPlay':if(progress>=1)setSolar(0);play(!sunPlaying);return;
   case 'speed':speed=({1:2,2:4,4:.5,.5:1})[speed];sb(key).textContent=speed+'×';return;
   case 'resetView':resetView();dirty=true;return;
   case 'lift':targetLift=targetLift===3.6?8.6:3.6;sb(key).querySelector('span').textContent=targetLift===3.6?'俯看坑底':'回到坑缘';return;
   case 'hide':case 'showUI':hideUI(key==='hide');return;
   case 'dust':dustU.value=dustU.value===1?2.7:dustU.value===2.7?.25:1;
    sb(key).querySelector('span').textContent=dustU.value===1?'浮尘':dustU.value>1?'沙尘':'清朗';dirty=true;return;
   case 'compare':compare(splitU.value<0?.5:-1);return;
   case 'divider':return;
   case 'plain':case 'slope':case 'peak':
    answer=(key==='slope'?'猜对了！':'原来在山腰！')+'山坡很缓，远看像平地。升高看看整座火山。';break;
   case 'ascend':case 'side':mark=true;goal=.52;break;
   case 'down':goal=0;orbit=0;yaw=0;dirty=true;break;
   case 'orbit':orbit=orbit?0:1;if(alt<.22||alt>.9)goal=.52;break;
   case 'top':goal=1;orbit=0;break;
   case 'reset':lit.forEach(a=>a.fill(false));reveal=false;break;
   case 'show':reveal=!reveal;break;
   case 'locate':modeTo('map');return;
   case 'sample':pointA=[244,32];pointB=[0,0];measuring=false;break;
   case 'trace':case 'flight':modeTo(key);return;
   case 'save':save();return;
  }
  controls()
 };
 main.inert=true;window.airActive=true;document.body.append(root);q('[data-act="exit"]').focus();
 window.addEventListener('keydown',keys,true);window.addEventListener('resize',size);
 try{await Promise.all([full.decode(),summit.decode(),lava.decode()])}catch{q('.question').textContent='轨道照片没有加载成功，请返回火星后重试。';return}
 if(!root.isConnected)return;
 try{build()}catch(err){console.warn('Olympus terrain',err);renderer?.dispose();renderer=null;mode='map'}
 ready=true;controls();size();raf=requestAnimationFrame(tick)
}
