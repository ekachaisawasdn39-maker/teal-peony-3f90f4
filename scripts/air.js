function moonStory(planet,n){
 const entries={
 '3m0':['月球','3,475','月球是地球唯一的天然卫星，直径大约是地球的四分之一。你看到的暗色斑块叫月海，那里没有海水，铺着很久以前凝固的熔岩。月球自转一圈和绕地球一圈用时差不多，所以我们总是看到它的同一面。'],
 '4m0':['火卫一 · 福波斯','22','它是火星两颗小卫星中较大、离火星较近的那颗，外形像一块坑坑洼洼的土豆。找找它脸上最大的圆坑，直径大约有九千米。火卫一绕火星一圈还用不到八小时，一天就能绕上三圈。'],
 '4m1':['火卫二 · 戴摩斯','12','火卫二比火卫一小，离火星却更远，绕火星一圈大约要三十小时。它也挨过许多撞击，表面覆盖着细碎的岩屑，填平了不少小坑。转动模型看看，它是不是比火卫一显得平滑一些？'],
 '5m0':['木卫一 · 伊奥','3,643','木卫一稍大于月球，表面有黄、白、红、黑等多种颜色，其中不少来自硫和含硫物质。木星和其他卫星的引力让它不断受到挤压和拉伸，内部因此发热。它是太阳系里火山活动最活跃的天体。'],
 '5m1':['木卫二 · 欧罗巴','3,122','木卫二比月球小一点。它表面那些弯弯曲曲的深色线条，有些是冰壳开裂和移动留下的痕迹。科学家根据磁场等线索推测，厚冰下面可能藏着一整片咸水海洋。有没有生命，至今仍是个谜。'],
 '5m2':['木卫三 · 盖尼米德','5,262','木卫三是太阳系最大的卫星，直径甚至超过水星。它有自己的磁场，就像里面藏着一块大磁铁。转动它，你会看到布满撞击坑的深色老地形，以及较年轻、刻着许多沟槽的浅色地带。'],
 '5m3':['木卫四 · 卡利斯托','4,821','木卫四的大小和水星很接近。它身上的亮点大多与撞击有关，有些大撞击还留下了一圈又一圈的环纹，像石子落入水中激起的波纹。这里的地表变化很慢，许多古老的撞击痕迹一直保存到今天。'],
 '6m0':['土卫一 · 米玛斯','396','这颗土星的冰卫星上，有个名叫赫歇尔的大坑，宽度接近整颗卫星直径的三分之一。撞击没有撞散它，却留下了陡峭的坑壁和中央突起的山峰。转一转，寻找这个大圆坑。卡西尼号的增强色拼图把冰面细微的色差放大了。'],
 "6m1":["土卫二 · 恩克拉多斯","504","在土星的冰卫星里，土卫二格外亮。卡西尼号发现，它的南极有几道像老虎条纹的裂缝，水汽和冰粒从里面喷向太空。科学家根据它的摇摆和引力判断，厚冰下藏着一片全球海洋。喷出的冰粒还补充着土星的 E 环。"],
 "6m5":["土卫六 · 泰坦","5,150","这是土星最大的卫星，比水星还大。橙色雾霾挡住了地面。卡西尼号用雷达发现了湖泊和海洋，里面装着液态甲烷和乙烷。惠更斯号穿过云雾落到地面，拍到了圆圆的冰石。切换视角，看看云下的明暗斑块。"],
 "6m7":["土卫八 · 伊阿珀托斯","1,469","转动土卫八，你会看到它一面像沾了煤灰，另一面却白得像雪。它绕土星前进时，迎面接住了暗色尘埃。深色地面吸热更多，冰更容易变成水汽。卡西尼号还拍到一道沿赤道延伸的高山脊，像核桃壳上的接缝。"],
 "7m4":["天卫五 · 米兰达","472","这是天王星五颗大卫星中最小的一颗。旅行者二号拍到的地面像把几块不同的拼图放在了一起。有些地方布满圆坑，旁边却是一排排弯曲的山脊。找找像大写字母 V 的亮纹，看看它与周围的地形有什么不同。"],
 "7m0":["天卫一 · 阿里尔","1,158","天卫一绕着天王星转。旅行者二号拍到它的冰面被许多长峡谷切开，有些谷底很平滑。科学家推测，地面曾被拉开，后来又有物质填进低洼处。拿它和天卫二比一比，哪一颗表面留下的大撞击坑更多？"],
 "7m1":["天卫二 · 乌姆柏里厄尔","1,169","天卫二和天卫一大小很接近，却是天王星五颗大卫星里最暗的一颗。旅行者二号在它的赤道附近拍到了一圈醒目的亮斑，位于一个叫温达的撞击坑里。那圈亮东西可能是冰，为什么集中在那里还有待研究。"],
 "8m0":["海卫一 · 特里同","2,705","海王星最大的卫星海卫一，绕行方向与海王星的自转方向相反。科学家猜它原本独自在太空中旅行，后来被海王星的引力留住。旅行者二号曾拍到暗色喷流冲出冰面，细小颗粒随风飘走，在地上留下长长的暗纹。"],
 "9m0":["冥卫一 · 卡戎","1,212","冥卫一的直径有冥王星的一半左右。它们绕着两者之间的一个点转，就像两个手拉手转圈的小朋友。它们还总是拿同一面对着彼此。新视野号飞过时，拍到了北极的红褐色斑块和横穿地表的大峡谷。"],
 "9m1":["冥卫二 · 尼克斯","36","哈勃望远镜发现它时，照片里只有一个小光点。新视野号飞近后，大家才看清这颗冥王星的卫星像一颗拉长的豆子，浅色表面上还有一块偏红的区域。转动模型比较长边和短边，就知道为什么要用平均直径来介绍它了。"],
 "9m2":["冥卫三 · 海德拉","37","它是冥王星五颗已知卫星中绕得最远的。新视野号拍到一个形状不规则的明亮小世界，光谱里还有水冰的痕迹。它转得特别快，绕冥王星系统一圈的工夫，自己已经翻转了几十圈。试着和冥卫二比较轮廓。"],
 "9m3":["冥卫四 · 刻耳柏洛斯","12","新视野号的照片显示，这颗绕着冥王星运行的小卫星有一大一小两个相连的部分。科学家推测，可能是两块更小的天体轻轻碰到了一起。它反射的阳光比预想的多，表面可能铺着冰。现有照片还看不清细小的地貌。"],
 "9m4":["冥卫五 · 斯提克斯","10","它在冥王星的四颗小卫星中绕得最靠里。哈勃望远镜在寻找可能威胁新视野号飞行的天体时发现了它。它很小，远看几乎淹没在冥王星的亮光里。飞掠照片让人看出它的外形细长，表面细节仍然很难辨认。"]
 };
 const e=entries[planet+'m'+n];return e?'<div class="moonStory"><b>'+e[0]+'</b>　平均直径约 '+e[1]+' 千米<p>'+e[2]+'</p></div>':orbitStory(planet,n)
}
function openAir(){
 if(window.airActive||fly||isMoon()||![1,2,3,4,5].includes(i))return;
 const earth=i===3,planet=i,ob=getMap(i),startAngle=phase,startTilt=tilt;
 const earthRows=[
 ['对流层','0 – 12','最靠近地面的一层，空气常常上下流动。大部分云和雨都在这里。','追踪风眼'],
 ['平流层','12 – 50','这一层空气比较稳定，越往上越暖。保护地球的臭氧层就在这里。','观察臭氧层'],
 ['中间层','50 – 80','夹在平流层和热层之间。越往上越冷，顶部是大气中最冷的地方之一。','等待流星'],
 ['热层','80 – 700','这里空气极稀薄。气体吸收太阳的高能辐射，温度能升得很高。','观测极光','观察空间站'],
 ['外逸层','700 – 10,000','地球大气的最外层，主要有氢和氦。粒子相隔很远，渐渐过渡到太空。','跟随氢原子']
 ];
 const jRows=[
 ['云带','哈勃','木星云顶的深浅条纹沿东西方向延伸，相邻的风带常向相反方向吹。','展开云带'],
 ['大红斑','哈勃 · 8 次观测','木星南半球的一场巨大风暴，外形像红色椭圆，边缘的云转得特别快。','飞向大红斑'],
 ['大气深处','伽利略号','云顶下方主要是氢和氦。越往下，气体越密，压力也越大。','跟探针一起下降']
 ];
 const guides={
  1:[['地表释放','岩石','水星几乎没有空气。岩石表面是它稀薄外逸层中许多原子的来源。','太阳风里的粒子和微小的太空尘粒撞击岩石，能把一些原子撞出去。'],
     ['外逸层','稀薄气体','这层气体里有氧、钠和氦等原子。它们相隔很远，很少碰面。','原子离开地表后，水星的引力让许多原子沿弧线落回地面。跑得够快的就能逃走。'],
     ['钠尾','背向太阳','水星背向太阳的一侧有一条很淡的长尾，里面有许多钠原子。','钠原子吸收阳光时会受到轻轻一推。无数次小小的推动，让它们排成一条长尾。']],
  2:[['近地大气','地表','金星地面附近是厚厚的二氧化碳，气压约为地球海平面的 90 倍。','阳光加热地面，地面向外散发热量。厚厚的二氧化碳让热量很难逃出去，地面就变得非常热。'],
     ['硫酸云层','约 45 – 70 km','浓密的云包住了金星，里面有许多微小的硫酸液滴。','这些小液滴把大量阳光反射回太空，所以从地球看，金星格外明亮。'],
     ['云顶强风','约 70 km','云顶的空气沿着星球飞快流动，绕一圈只需要几个地球日。','太阳加热大气，激起的波动能把转动的力量传到别处，帮助维持强风。科学家还在研究这个过程。'],
     ['高层大气','云顶上方','越过云顶，空气越来越稀薄。更高处还有许多带电粒子。','太阳的高能紫外线能把电子从气体粒子里打出来，剩下的粒子就带上了正电。']],
  4:[['近地大气','地表','火星的空气以二氧化碳为主，地面气压通常不到地球海平面的百分之一。','火星引力较弱，又缺少全球磁场的保护。经过很长时间，太阳风等作用带走了许多气体。'],
     ['风和沙尘','近地至高空','空气里飘着细小的尘粒。大沙尘暴有时会遮住几乎整个火星。','阳光把不同地方晒得冷热不一，空气流动形成风。风吹起细尘，尘粒吸热又会改变气流。'],
     ['冰晶云','高度不一','火星的薄云里有水冰晶体。有些更冷的云由二氧化碳冰晶组成。','空气上升时会膨胀、变冷。温度足够低，水汽就能在微小的尘粒上结成冰晶，聚成云。'],
     ['高层大气','通向太空','这里的空气格外稀薄，有些粒子带着电。少量气体会从这里逃向太空。','太阳的紫外线能把电子从气体粒子里打出来。太阳风经过火星时，能带走一些带电的粒子。']]
 };
 const simple=!!guides[i],layered=i!==5,name=['','水星','金星','地球','火星','木星'][i];
 const rows=guides[i]||(earth?earthRows:jRows);
 const observations=earth?[
 ['air/storm1.jpeg','飓风伊莎贝尔','找找云墙围成的风眼。风眼里往往很平静，周围的云墙却藏着强风和大雨。','NASA / JSC · Mike Trenchard · 空间站实拍','https://commons.wikimedia.org/wiki/File:Hurricane_Isabel_from_ISS.jpg'],
 ['air/limb.png','地球边缘的色带','从地平线往上看，橙色上方较亮的白带对应平流层。颜色随光照而变，肉眼看不到臭氧吸收紫外线的过程。','NASA · 奋进号接近空间站 · 2010','https://science.nasa.gov/image-article/apod-2022-april-17-shuttle-over-earth/'],
 ['air/meteor1.png','英仙座流星雨','沿着几条亮线往回找，它们好像从同一处飞来。照片汇集了不同时刻的流星，肉眼不会同时看到这么多。','NASA / JPL · 2009 · 多时刻合成','https://commons.wikimedia.org/wiki/File:Perseid2009LongExposureNASAJPL.jpg'],
 ['air/aur.jpeg','南极光','这条发光的绿丝带在云层上方。来自太空的带电粒子把能量传给高空中的气体，使它们发出彩色的光。','NASA · 空间站第 23 次远征队 · 2010','https://commons.wikimedia.org/wiki/File:Aurora_Australis_From_ISS.JPG'],
 ['air/exoPic.jpeg','地球的氢气外衣','从月球看地球，紫外相机拍到了地球周围淡淡的光晕。它来自稀薄的氢原子，我们的眼睛看不见这种光。','NASA · 阿波罗 16 号 · 1972 · 紫外影像','https://commons.wikimedia.org/wiki/File:Earth%E2%80%99s_geocorona_from_the_Moon.jpg'],
 ['air/p4.jpeg','国际空间站','找找两侧像折扇一样展开的太阳能电池板。空间站在约 400 千米高的轨道上飞行，大约每 90 分钟就绕地球一圈。','NASA · ISS056-E-201225 · 轨道实拍','https://www.nasa.gov/wp-content/uploads/2023/03/iss056e201225.jpg']
 ]:[
 ['air/map.png','木星的云带','把球面摊开，沿着一条深色云带从左看到右。赤道下方偏右的橙红色椭圆就是大红斑。','NASA / ESA · 哈勃 OPAL · 2015 · 全球拼图','https://science.nasa.gov/photojournal/spinning-jupiter-and-global-map/'],
 ['air/spot.jpeg','风暴边缘的漩涡','观察红斑边缘被拉长的细丝和旁边卷曲的小涡旋。朱诺号从云顶上方约七万千米处拍下了这组照片。','NASA / JPL-Caltech / SwRI / MSSS · Kevin M. Gill · 2019 · 增强色拼图','https://science.nasa.gov/photojournal/the-great-red-spot/']
 ];
 const root=document.createElement('div');root.id='airLab';root.className=earth?'blue':'amber';root.dataset.world=planet;
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','大气观测');
 root.innerHTML=`
 <canvas class="sky"></canvas><canvas class="scene"></canvas><canvas class="ink"></canvas>
 <div class="airHead"><button class="leave">←　返回${name}</button><span>ATMOSPHERE　 /　 ${['','MERCURY','VENUS','EARTH','MARS','JUPITER'][planet]}</span></div>
 <div class="airMenu"><div class="airTitle">${name}${planet===1?'的稀薄大气':'大气'}</div><div class="layers"></div><div class="acts"></div></div>
 <div class="airHint">${simple?'拖动星球旋转 · 点选主题阅读 · 光晕与位置为示意':earth?'拖动地球旋转 · 轻触光晕选层 · 高度与厚度为示意':'拖动木星旋转 · 点选左侧目标飞近观察'}</div>
 <div class="readout" hidden><span></span><strong></strong></div>
 <div class="deck" hidden>
 <div class="notes"><b></b><span></span></div>
 <div class="flightControls"><button class="play">暂停</button><input aria-label="观测进度" type="range" min="0" max="1000" value="0"><button class="again">重播</button><button class="compare"></button><button class="extra"></button></div>
 <div class="byline"><span></span><a target="_blank" rel="noopener"></a></div></div>
 <div class="proof" hidden><img alt=""><div></div><a target="_blank" rel="noopener"></a><button>返回现场</button></div>`;
 const q=s=>root.querySelector(s),field=q('.ink'),ctx=field.getContext('2d'),sky=q('.sky'),scene=q('.scene');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let selected=0,angle=startAngle,latitude=startTilt,pointer,geo,raf,prevTick=0,w,h,d,smallScreen,clock=0,mode=-1,run=0,playing=true,fadeIn=0,returning=false,returnAt=0,lockSpin=false;
 let homeAngle=angle,homeLat=latitude,compareYear=false,holdAfterPhoto=false,focus=0,loaded=false;
 const images={},dates=['2023.12.10','2023.12.28','2024.01.06','2024.01.12','2024.01.31','2024.02.12','2024.02.24','2024.03.08'];
 const gl=scene.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false});
 const mix=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.max(0,Math.min(1,t)),smooth=(a,b,t)=>ease(clamp((t-a)/(b-a)));
 const lift=earth?[.022,.083,.151,.233,.334]:planet===1?[.012,.104,.23]:[.02,.092,.17,.263,.32];
 
 const continuous=()=>earth&&(mode===1||mode===3||mode===4);
 const duration=()=>earth?[16,13,10,16,13,15][mode]:[16,19,21][mode];
 const viewTime=()=>earth&&mode===3?(reduced?1:clamp((run-1.25)/1.65)):clamp((run-(earth?1.7:3.7))/(duration()-(earth?1.7:3.7)));
 const fade=()=>returning?1-ease(returnAt):1;
 function img(path){
  if(!images[path]){const image=new Image();image.src=path;images[path]=image}
  return images[path]
 }
 const plates=[img(localMaps[planet]),...(earth?['air/clouds.jpeg','air/night.png']:simple?[]:['air/map19.jpeg','air/storm-series.jpeg','air/map.png']).map(img)];
 // Keep network pictures out of WebGL unless they have CORS clearance.
 if(ob.pic instanceof Image && ob.loaded && ob.pic.crossOrigin==='anonymous')plates[0]=ob.pic;
 const storm=document.createElement('video');
 storm.muted=true;storm.playsInline=true;storm.preload='none';
 const stormURL='https://star.nesdis.noaa.gov/data/GOESImagery/2024/Milton/Milton_Floater_GeoColor.mp4';
 function stopStorm(){storm.pause();storm.removeAttribute('src');storm.load()}
 function stormFrame(g){
  const live=storm.readyState>=2&&isFinite(storm.duration)&&storm.videoWidth>0;
  const still=img('air/milton.jpeg');
  const src=live?storm:still,sw=live?storm.videoWidth:still.naturalWidth,sh=live?storm.videoHeight:still.naturalHeight;
  if(!sw)return;
  if(live){
   const target=g.t*Math.max(0,storm.duration-.05);
   const speed=storm.duration/(duration()-1.7);
   if(!storm.seeking&&Math.abs(storm.currentTime-target)>(playing?.35:.045))storm.currentTime=target;
   if(playing&&!returning&&g.flyTime>=.99&&g.t<1){
    storm.playbackRate=Math.max(.25,Math.min(4,speed));
    if(storm.paused)storm.play().catch(()=>{});
   }else storm.pause()
  }
  const scale=Math.min(w/sw,(g.stageH+60)/sh)*(live?1:1+smooth(0,1,g.t)*.23);
  const cy=75+g.stageH*.5;
  ctx.fillStyle='#030812';ctx.fillRect(0,0,w,h);
  ctx.drawImage(src,(w-sw*scale)/2,cy-sh*scale/2,sw*scale,sh*scale)
 }
 function initGPU(){
  if(!gl)return null;
  const prog=gl.createProgram();
  function compile(type,code){
   const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(prog,sh)
  }
  compile(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 uv;void main(){gl_Position=vec4(a,0.,1.);uv=vec2(a.x*.5+.5,.5-a.y*.5);}');
  compile(gl.FRAGMENT_SHADER,`
  precision highp float;
  varying vec2 uv;
  uniform vec4 camera,pose,state,box;
  uniform vec2 size;
  uniform sampler2D surface,cover,other,atlas;
  const float PI=3.141592654;
  void main(){
   vec2 pixel=uv*size;
   vec2 p=(pixel-camera.xy)/camera.z;
   float rad=length(p),spin=pose.x,tilt=pose.y;
   float t=state.x;
   bool earth=camera.w>0.5;
   float unfold=state.y;
   float radius=1.+unfold*(sqrt(2.)-1.);
   vec2 rect=p/vec2(1.+unfold,1.);
   float edge=mix(rad,max(abs(rect.x),abs(rect.y)),unfold);
   float z=sqrt(max(.000001,1.-min(dot(p,p),1.)));
   float b=p.y*cos(tilt)+z*sin(tilt);
   vec2 st=vec2(.5+atan(p.x,z*cos(tilt)-p.y*sin(tilt))/(2.*PI)-spin,.5+asin(clamp(b,-1.,1.))/PI);
   if(unfold>0.){
    // Unroll around the same central meridian. No second map appears over the limb.
    float v=mix(asin(clamp(p.y,-1.,1.))/PI,.5*rect.y,unfold);
    float u=atan(p.x,max(.0001,z))/(2.*PI);
    st=mix(st,vec2(.5+mix(u,.5*rect.x,unfold),.5+v),unfold);
   }
   st.x=fract(st.x);
   vec3 base=texture2D(surface,st).rgb;
   float light=clamp(.5+.56*dot(vec3(p,z),normalize(vec3(-.68,-.48,.5))),0.,1.);
   vec3 rgb=base;
   float alpha=1.-smoothstep(1.-1.2/camera.z,1.,edge);
   if(earth){
    float day=pose.z;
    float cloud=texture2D(cover,vec2(fract(st.x-t*.001),st.y)).r;
    vec3 night=texture2D(other,st).rgb;
    rgb=mix(night*.95+base*.07,mix(base,vec3(.97,.99,1.),cloud*.84),day)*(.24+.83*light);
    rgb+=vec3(.13,.43,.74)*pow(1.-z,3.)*(.4+.6*light)*(1.-.66*state.z);
    float alt=max(0.,rad-1.);
    float a=atan(p.y,p.x);
    float haze=(.84+.16*sin(4.*a+t*.12))*(.55+.43*light);
    float focus=pose.w;
    float broad=.024+focus*.082;
    float halo=exp(-alt*8.);
    float peak=exp(-pow(abs(alt-focus)/(broad*1.14),2.));
    vec3 scatter=vec3(.12,.39,.83)*halo+vec3(.3,.69,1.)*exp(-alt*100.)+vec3(.68,.77,.84)*exp(-alt*350.);
    scatter+=vec3(.18,.44,.64)*peak*.66;
    float gauze=.91+.06*sin(17.*a+t*.27+alt*34.)+.03*sin(47.*a-alt*90.-t*.5);
    scatter+=vec3(.13,.38,.72)*.46*exp(-alt*3.)*gauze;
    scatter+=vec3(.19,.32,.66)*exp(-alt*10.)*.21;
    float rimBlend=smoothstep(.987,1.001,rad);
    rgb=mix(rgb,scatter*haze*.78*(1.-.72*state.z),rimBlend);
    alpha=1.-smoothstep(.03,.46,alt);
   }else{
    if(camera.w<-.5){
      float alt=max(0.,rad-1.);
      float a=atan(p.y,p.x);
      float veil=exp(-alt*11.)+.54*exp(-pow(abs(alt-pose.w)/.044,2.));
      vec3 hue=camera.w< -3.?vec3(.86,.38,.21):camera.w< -1.5?vec3(.99,.68,.29):vec3(.52,.75,.91);
      float falloff=(1.-smoothstep(.04,.39,alt))*(.82+.1*sin(a*9.+t*.26+alt*28.));
      float gas=veil*falloff;
      if(camera.w> -1.5)gas*=.16;
      rgb=mix(base*(.42+.62*light),hue*gas,smoothstep(.995,1.002,rad));
      alpha=1.-smoothstep(.05,.39,alt);
      gl_FragColor=vec4(rgb,alpha);return;
    }
    vec2 chart=(pixel-box.xy)/box.zw+.5;
    rgb=mix(rgb,texture2D(atlas,vec2(fract(st.x+.282),st.y)).rgb,smoothstep(0.,.31,state.w));
    if(unfold>0.)rgb=mix(base,texture2D(atlas,st).rgb,smoothstep(.05,.55,unfold));
    if(state.w>0.){
      vec2 photo=vec2(.648,.642)+(chart-.5)*vec2(.165,.286);
      rgb=mix(rgb,texture2D(atlas,photo).rgb,smoothstep(.0,.7,state.w));
    }
    rgb*=mix(.52+.54*light,1.,max(unfold,state.w));
    if(pose.z>0.)rgb=mix(rgb,texture2D(cover,vec2(st.x,.06+.88*st.y)).rgb,pose.z);
   }
   gl_FragColor=vec4(rgb,alpha);
  }`);
  gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const loc=k=>gl.getUniformLocation(prog,k);
  plates.forEach((im,n)=>{
   const unit=['surface','cover','other','atlas'][n];gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   for(const name of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,name,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   const limit=gl.getParameter(gl.MAX_TEXTURE_SIZE);
   if(im.width>limit){
    const mini=document.createElement('canvas');mini.width=limit;mini.height=Math.round(im.height*limit/im.width);
    mini.getContext('2d').drawImage(im,0,0,mini.width,mini.height);im=mini
   }
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.uniform1i(loc(unit),n)
  });
  const uniforms=['camera','pose','state','box','size'].map(loc);
  return (g)=>{
   gl.viewport(0,0,scene.width,scene.height);gl.uniform2f(uniforms[4],w,h);
   gl.uniform4f(uniforms[0],g.x,g.y,g.r,earth?1:simple?-planet:0);
   gl.uniform4f(uniforms[1],g.spin,g.lat,earth?g.day:g.year,lift[0]+focus);
   gl.uniform4f(uniforms[2],clock,g.unfold,g.aur,g.near);gl.uniform4f(uniforms[3],g.x,g.y,g.fw,g.fh);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
  }
 }
 let gpu=null;
 function resize(){
  w=root.clientWidth;h=root.clientHeight;d=Math.min(devicePixelRatio,2);smallScreen=w<760||w/h<.98;
  for(const c of [scene,field,sky]){c.width=Math.round(w*d);c.height=Math.round(h*d)}
  const s=sky.getContext('2d');s.scale(d,d);let seed=831;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let n=0;n<w*h/950;n++){s.fillStyle='rgba(192,218,255,'+(.1+.62*rand())+')';s.beginPath();s.arc(w*rand(),h*rand(),.24+Math.pow(rand(),5)*.95,0,T);s.fill()}
  ctx.setTransform(d,0,0,d,0,0)
 }
 function camera(){
  const mobile=smallScreen,opening=ease(fadeIn),active=mode>=0;
  const flyTime=active?(reduced?1:smooth(0,earth?(mode===3?.85:1.7):3.7,run))*fade():0;
  const t=active?viewTime():0;
  const stageH=Math.max(170,h-q('.deck').offsetHeight-105);
  const gx=mobile?(layered?.86:.5):layered?1.106:.712,gy=mobile?.232:.506;
  let x=mix(orbitX,gx,opening)*w,y=mix(orbitY,gy,opening)*h;
  let r=mix(Math.min(radius(planet)*zoom,limitRadius(planet)),layered?(mobile?Math.min(w*.454,h*.222):Math.min(w*.446,h*.97)):Math.min(w*(mobile?.317:.259),h*(mobile?.16:.389)),opening);
  let spin=angle,lat=latitude,unfold=0,year=0,near=0,day=1,aur=0;
  const fw=Math.min(w*.927,stageH*1.8,1180),fh=fw*.55;
  if(active){
   const f=flyTime;
   const destY=75+stageH*.5;
   if(earth){
    const R=mobile?w*.86:w*.74;
    r=mix(r,R,f);x=mix(x,w*.53,f);y=mix(y,destY+r-stageH*.09,f);
    const drift=mode===3?0:run*.005;
    spin+=(drift-Math.round(drift))*f;const night=[2,3,4].includes(mode);day=1-(night?.955:.18)*f;
    lat=mix(latitude,mode===3?1.53:.25,f);aur=mode===3?smooth(.56,1,f):0;
    if(mode===3){
      const side=smooth(0,1,t);
      lat=mix(latitude,mix(1.53,Math.PI+.095,side),f);
      r=mix(r,mix(Math.min(stageH*.84,w*.72),Math.min(stageH*2.35,w*1.27),side),f);
      x=mix(x,w*.5,f);y=mix(y,destY+stageH*.045-r*.94*Math.cos(lat),f);
      day=mix(day,.29-.19*side,f)
    }
   }else{
    x=mix(x,w*.5,f);y=mix(y,destY,f);
    const target=mode===1?.134:0;
    const delta=target-homeAngle-Math.round(target-homeAngle);
    spin=homeAngle+delta*smooth(0,mode===0?.34:.65,f);if(mode===0&&f>.34)spin=0;
    lat=mix(homeLat,mode===1?.446:mode===2?-.12:0,smooth(0,.7,f));
    if(mode===0){
     unfold=smooth(.34,1,f);
     r=mix(r,fw*.25,f)+Math.sin(f*PI)*Math.min(stageH,w)*.142;
     year=yearMix*unfold
    }else{
     near=mode===1?smooth(.69,1,f):0;
     r=mix(r,mode===1?fw*.99:fw*1.34,f*f);
    }
   }
  }
  if(fromMap&&active){
   const f=flyTime;unfold=1;spin=0;lat=0;year=yearMix;near=0;
   r=fw*.25*Math.pow(6,f);x=w*.5-(mix(.648,.202,year)-.5)*4*r*f;
   y=75+stageH*.5-.142*2*r*f
  }
  return {x,y,r,spin,lat,unfold,year,near,day,aur,t,flyTime,stageH,fw,fh}
 }
 function fallback(g){
  ctx.save();ctx.translate(g.x,g.y);
  if(g.unfold>.5)ctx.drawImage(g.year>.5?plates[1]:plates[3],-2*g.r,-g.r,4*g.r,2*g.r);
  else{
   world(ctx,planet,plates[0],g.r,g.spin,g.lat,0,false,false,true);
   if(layered){
    const light=ctx.createRadialGradient(0,0,g.r*.995,0,0,g.r*1.23);
    light.addColorStop(0,'#7dd9ffbd');light.addColorStop(.15,'#297aff44');light.addColorStop(1,'#1640b000');
    ctx.beginPath();ctx.arc(0,0,g.r*1.23,0,T);ctx.arc(0,0,g.r*.998,0,T,true);ctx.fillStyle=light;ctx.fill()
   }
  }
  ctx.restore()
 }

 function line(x,y,X,Y,color,width=1){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
 }
 function dot(x,y,r,color){
  ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.fillStyle=color;ctx.fill()
 }
 function label(x,y,txt,col='#eaf5ff'){
  ctx.save();ctx.font=(smallScreen?'12':'14')+'px "Microsoft YaHei",sans-serif';ctx.fillStyle=col;ctx.textAlign='center';ctx.shadowColor='#001123';ctx.shadowBlur=6;ctx.fillText(txt,x,y);ctx.restore()
 }
 function arcMark(g){
  if(!layered||mode>=0)return;
  const stride=Math.min(.155,(smallScreen?.22:.57)*h/(g.r*rows.length));
  geo.labels=[];
  for(let n=0;n<rows.length;n++){
   const theta=PI+stride*((rows.length-1)/2-n),R=g.r*(1+lift[n]);
   const x=g.x+R*Math.cos(theta),y=g.y+R*Math.sin(theta);
   const on=selected===n;
   if(on){
    const halo=ctx.createRadialGradient(x,y,0,x,y,24);
    halo.addColorStop(0,'#bbebffab');halo.addColorStop(1,'#86bcff00');dot(x,y,24,halo)
   }
   dot(x,y,on?3.5:2.1,on?'#fff7cd':'#cde4ffaa');
   if(smallScreen||w>930||on){
    const fs=smallScreen?13:Math.max(16,Math.min(23,w*.0148)),len=fs*rows[n][0].length;
    const left=smallScreen?14:w*.407;
    const tx=Math.max(left+len,x-(smallScreen?30:Math.min(144,w*.079)+n*3));
    line(x-5,y,tx+9,y,on?'#ddf2ffdc':'#a5d2ff85',on?1.5:1);
    ctx.save();ctx.font=(on?'600 ':'')+fs+'px "Microsoft YaHei",sans-serif';ctx.textAlign='right';
    ctx.fillStyle=on?'#fff1c5':'#cde6ff';ctx.shadowColor='#000b21';ctx.shadowBlur=6;
    ctx.fillText(rows[n][0],tx,y+fs*.34);ctx.restore();
    geo.labels.push({n,x:tx-len-8,X:x+6,y})
   }
  }
 }
 // Camera stops after the tilt. Emission and folds use the running observation clock.
 let auroraBrush;
 function makeCurtainBrush(){
  const strip=document.createElement('canvas');
  strip.width=32;strip.height=160;
  const b=strip.getContext('2d'),gradient=b.createLinearGradient(0,0,0,160);
  for(const [level,colour] of [[0,'#39d98c00'],[.04,'#41ff96a8'],[.095,'#82ffb7'],[.19,'#4cef96c4'],[.36,'#3fb48261'],[.53,'#8c887735'],[.73,'#eb516038'],[1,'#ec5c7100']])gradient.addColorStop(level,colour);
  b.fillStyle=gradient;b.fillRect(0,0,32,160);
  b.globalCompositeOperation='destination-in';
  const edge=b.createLinearGradient(0,0,32,0);
  for(const [level,alpha] of [[0,0],[.25,.35],[.5,1],[.75,.35],[1,0]])edge.addColorStop(level,'rgba(0,0,0,'+alpha+')');
  b.fillStyle=edge;b.fillRect(0,0,32,160);return strip
 }
 function polarCurtain(g){
  const {x,y,r,t,lat}=g,seconds=run,side=smooth(0,1,t);
  if(!g.aur)return;
  if(!auroraBrush)auroraBrush=makeCurtainBrush();
  const {sin,cos}=Math,s=sin(lat),c=cos(lat);
  const count=Math.min(1830,Math.ceil(r*2.3)),step=r/count;
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let arc=0;arc<2;arc++){
   const phase=seconds*.34+arc*1.36;
   let lastX,lastV;
   for(let j=0;j<count;j++){
    const a=T*j/count,wave=a+.04*sin(5*a-phase)+.012*sin(13*a+.76*phase);
    const radius=.343-.052*arc+.022*sin(3*a+phase*.47)+.011*sin(9*wave-phase)+.004*sin(27*wave+phase);
    const X=.045+radius*cos(a),Z=.022+radius*sin(a),Y=Math.sqrt(1-X*X-Z*Z);
    const v=Y*c-Z*s,depth=Y*s+Z*c;
    // Suppress bright spikes where folded rays overlap in projection.
    const separation=j?Math.abs((X-lastX)*v-(v-lastV)*X)*count:1;
    lastX=X;lastV=v;
    if(depth<=0)continue;
    const pulse=.5+.5*sin(4*wave+phase*1.2+.74*cos(9*wave-phase));
    const threads=.8+.17*sin(77*wave+phase*3)+.12*cos(171*wave-phase*2);
    const h=.084+.019*cos(6*wave-phase)+.012*sin(18*wave+phase)+.022*pulse;
    const opacity=g.aur*(arc?.32:1)*smooth(0,.136,depth)*(.22+.75*pulse)*mix(1,(.19+.81*Math.abs(sin(a)))*Math.min(1,.1+separation*.74),side);
    const u=x+X*r*1.014,b=y+v*r*1.014;
    // A diffuse sheet and fine rays share the magnetic footprint. Their
    // height is exaggerated so the structure stays visible on small displays.
    const dx=X*r*h,dy=v*r*h,span=Math.hypot(dx,dy)||1;
    ctx.save();
    ctx.transform(dy/span,-dx/span,dx/160,dy/160,u,b);
    ctx.globalAlpha=clamp(opacity*threads*.74);
    ctx.drawImage(auroraBrush,-step*2.25,0,step*4.5,160);
    ctx.globalAlpha=clamp(opacity*.059);
    ctx.drawImage(auroraBrush,-step*14,-6,step*28,182);
    ctx.restore()
   }
  }
  ctx.restore()
 }


 function weather(g){
  const {x,y,r,t,stageH}=g,now=t*duration(),rim=y-r;
  const width=Math.min(w*.84,stageH*1.85);
  const height=X=>y-Math.sqrt(Math.max(0,r*r-(X-x)**2));
  ctx.save();ctx.globalAlpha=smooth(.54,1,g.flyTime);
  if(mode===0){
   stormFrame(g)
  }else if(mode===1){
   const count=smallScreen?6:10;
   for(let n=0;n<count;n++){
    const u=(n/(count-1)-.5)*width*.9,X=x+u;
    const base=height(X)-r*.083,top=Math.min(rim-stageH*.33,base-85);
    const v=(run*.365+n*.618)%1,front=mix(top,base+122,v);
    const amp=Math.min(width/count*.12,6.8);
    ctx.save();ctx.beginPath();ctx.rect(0,top,w,base-top);ctx.clip();
    const ray=ctx.createLinearGradient(0,front-100,0,front);
    ray.addColorStop(0,'#ae74ff00');ray.addColorStop(.56,'#b98bff9c');ray.addColorStop(.82,'#f5dbffdf');ray.addColorStop(1,'#edd3ff00');
    ctx.beginPath();
    for(let j=0;j<=100;j++){
     const Y=front-100+j;
     ctx.lineTo(X+(Y-base)*.22+amp*Math.sin((Y-front)*.24+run*4+n),Y)
    }
    ctx.lineCap='round';ctx.strokeStyle=ray;ctx.shadowBlur=12;ctx.shadowColor='#996aff';
    ctx.lineWidth=5;ctx.globalAlpha*=.42;ctx.stroke();ctx.globalAlpha*=2.2;ctx.lineWidth=1.6;ctx.stroke();ctx.restore();
    const hit=clamp((front-base)/122),flash=Math.sin(PI*Math.pow(hit,.62))**2;
    ctx.save();ctx.translate(X,base);ctx.rotate(Math.asin(Math.max(-1,Math.min(1,u/r))));
    ctx.globalCompositeOperation='lighter';
    for(let echo of [0,.24]){
     let phase=clamp((hit-echo)/(1-echo));if(phase<=0||phase>=1)continue;
     ctx.globalAlpha=.8*Math.sin(PI*Math.sqrt(phase))**2*g.flyTime;
     ctx.strokeStyle=echo?'#aaa6fd':'#bca6ff';ctx.lineWidth=1.6*(1-phase)+.35;
     ctx.beginPath();ctx.ellipse(0,0,3+phase*width/count*.48,1+phase*8,0,0,T);ctx.stroke()
    }
    ctx.restore();
    const glow=ctx.createRadialGradient(X,base,0,X,base,23);
    glow.addColorStop(0,'rgba(221,194,255,'+.68*flash+')');glow.addColorStop(1,'#9565ff00');dot(X,base,23,glow)
   }
   label(w*.5,rim-stageH*.36,'紫外线 · 波形示意','#ead9ff')
  }else if(mode===2){
   for(let n=0;n<4;n++){
    const u=(t-.016-n*.235)/.23;if(u<=0||u>=1)continue;
    const direction=n===2?-1:1;
    const path=v=>{
     const X=x+width*((.28-.108*n)+direction*(v-1)*(.54+.024*n));
     return [X,height(X)-stageH*(.48-.365*v)]
    };
    const [X,Y]=path(u);
    const heat=smooth(.31,.58,u)*(1-smooth(.79,1,u));
    if(u<.43){
     ctx.save();ctx.globalAlpha*=smooth(0,.12,u)*(1-smooth(.32,.43,u));
     dot(X,Y,2.2,'#8e8277');dot(X-.65,Y-.76,1,'#d6c6ad');ctx.restore()
    }
    if(heat<.002)continue;
    ctx.save();ctx.globalCompositeOperation='lighter';
    const tail=Math.max(.31,u-(.21+.05*(n%2))*smooth(.33,.7,u));
    const [sx,sy]=path(tail);
    const trail=ctx.createLinearGradient(sx,sy,X,Y);
    trail.addColorStop(0,'#b0928700');trail.addColorStop(.45,'#ffb56946');trail.addColorStop(.94,'#ffecbbfb');trail.addColorStop(1,'#f4fcff');
    ctx.beginPath();for(let j=0;j<=24;j++)ctx.lineTo(...path(mix(tail,u,j/24)));
    ctx.strokeStyle=trail;ctx.lineCap='round';
    for(const [size,opacity] of [[9,.08],[4,.24],[1.3,.96]]){
     ctx.globalAlpha=heat*opacity*g.flyTime;ctx.lineWidth=size;ctx.stroke()
    }
    for(let j=0;j<12;j++){
     let v=(u*6+j*.618)%1;
     const [px,py]=path(Math.max(.31,u-v*(u-tail)*.7));
     ctx.globalAlpha=.85*heat*(1-v)*smooth(.52,.69,u);dot(px,py+Math.sin(26*j)*v*10,.6+v*.3,'#ffad58')
    }
    const size=5+heat*(14+8*Math.sin(23*u+n)**6);
    const glow=ctx.createRadialGradient(X,Y,0,X,Y,size);glow.addColorStop(0,'#ffffff');glow.addColorStop(.14,'#ffdda7ca');glow.addColorStop(.42,'#ec743646');glow.addColorStop(1,'#d9782800');
    ctx.globalAlpha=g.flyTime*heat;dot(X,Y,size,glow);dot(X,Y,1.2+heat*1.5,'#fff');ctx.restore()
   }
  }else if(mode===3){
   polarCurtain(g)
  }else if(mode===4){
   const rng=n=>{const v=Math.sin(n*253.73+4.5)*1447.512;return v-Math.floor(v)};
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(let n=0;n<(smallScreen?265:520);n++){
    const u=(run*(.048+.106*rng(n+802))+rng(n+204))%1;
    const escaped=rng(n+700)<.16,seed=rng(n+67);
    const X=x+width*((rng(n)-.5)*1.18+u*(rng(n+37)-.5)*.36);
    const Y=height(X)-stageH*(.095+(escaped?u*(.39+.17*seed):4*u*(1-u)*(.044+seed*.295)));
    const intensity=Math.sin(PI*u)**.61*(.21+.64*rng(n+1300))*smooth(.54,1,g.flyTime);
    const radius=.48+1.23*rng(n+425);
    ctx.globalAlpha=intensity*.16;dot(X,Y,radius*2.5,escaped?'#f7c391':'#98d4ff');
    ctx.globalAlpha=intensity;dot(X,Y,radius,escaped?'#ffdbae':'#aaddff')
   }
   ctx.restore();label(w*.5,rim-stageH*.31,'金色粒子飞离地球 · 数量与大小已放大','#ffdc93')
  }else if(mode===5){
   const X=x+(t-.54)*width*.92,Y=height(X)-stageH*.15;
   ctx.save();ctx.translate(X,Y);ctx.rotate(-.19);ctx.scale(.65+.47*Math.sin(PI*t),.65+.47*Math.sin(PI*t));
   line(-76,0,76,0,'#e5e6de',3);
   for(const a of [-65,-43,43,65]){
    ctx.fillStyle='#735637';ctx.fillRect(a-9,-31,18,62);ctx.fillStyle='#325078';ctx.fillRect(a-8,-30,16,60);
    for(let z=-26;z<31;z+=6)line(a-8,z,a+8,z,'#cfb579aa',.8)
   }
   for(let a=-2;a<=2;a++){ctx.fillStyle=a%2?'#bccbd3':'#f1e1cd';ctx.fillRect(-8,a*8,16,7)}
   ctx.restore()
  }
  ctx.restore()
 }
 const closeUp=document.createElement('canvas'),cc=closeUp.getContext('2d');
 closeUp.width=732;closeUp.height=552;
 let plume;
 function vapour(t,layer){
  if(!plume){
   plume=document.createElement('canvas');plume.width=384;plume.height=205;
   const buf=plume.getContext('2d');
   for(let j=1;j<=165;j++){
    const a=j*2.4,k=Math.sqrt(j/165),x=192+Math.cos(a)*136*k,y=106+Math.sin(a)*51*k,rad=18+36*(j*.613%1);
    const g=buf.createRadialGradient(x,y,0,x,y,rad);
    const v=Math.round(228-y*.51+Math.sin(a)*18);
    g.addColorStop(0,'rgba('+v+','+(v-23)+','+(v-47)+',.55)');g.addColorStop(1,'#ffedd000');
    buf.fillStyle=g;buf.fillRect(x-rad,y-rad,rad*2,rad*2)
   }
  }
  ctx.save();const alpha=ctx.globalAlpha;
  for(let i=1;i<=(layer===2?6:17);i++){
    const n=i+layer*19,side=n%2?-1:1;
    const u=(n*.6127+t*(.63+.81*layer)+.15*t*t)%1;
    const W=Math.max(w,h)*(.215+.12*layer+.42*u),H=W*(.34+.21*(n*.431%1));
    const x=w*(.5+side*(.04+.52*(n*.345%1)+u*.17))+w*.085*Math.sin(t*5+n*3);
    const y=h*(1.35-1.72*u);
    ctx.globalAlpha=alpha*Math.sin(PI*u)**.67*(layer===2?.33:.81)*(1-t*.54)*smooth(0,.14,t);
    ctx.drawImage(plume,x-W/2,y-H/2,W,H)
  }
  ctx.restore()
 }
 function jovian(g){
  const {r,t,fw,fh,stageH}=g,x=fromMap?w*.5:g.x,y=fromMap?75+stageH*.5:g.y;
  ctx.save();ctx.globalAlpha=smooth(.74,1,g.flyTime);
  if(mode===0){
   const mu=mix(.648,.202,yearMix),mx=x+(mu-.5)*r*4,my=y+mix(.142,.14,yearMix)*r*2;
   if(yearMix<.02||yearMix>.98){
    ctx.beginPath();ctx.ellipse(mx,my,r*.143,r*.109,0,0,T);ctx.strokeStyle='#ffedb7';ctx.lineWidth=1.6;ctx.stroke();label(mx,my+r*.11+20,'大红斑')
   }
   geo.hot={x:mx,y:my,r:Math.max(27,r*.18)}
  }else if(mode===1){
   const a=t*7,n=Math.floor(a),v=smooth(.42,1,a-n);
   const img=plates[2];
   // Soft edges hide the join between the Hubble map and later observations.
   const frame=(idx,alpha)=>{
    cc.globalAlpha=alpha;cc.drawImage(img,(idx%4)*250+3,Math.floor(idx/4)*250+55,244,184,0,0,732,552)
   };
   cc.clearRect(0,0,732,552);frame(n,1);if(n<7)frame(n+1,v);
   cc.globalAlpha=1;cc.globalCompositeOperation='destination-in';
   const mask=cc.createRadialGradient(366,276,128,366,276,358);
   mask.addColorStop(0,'#fff');mask.addColorStop(1,'#fff0');cc.fillStyle=mask;
   cc.save();cc.translate(366,276);cc.scale(1,.76);cc.translate(-366,-276);cc.fillRect(0,-100,732,755);cc.restore();
   cc.globalCompositeOperation='source-over';ctx.drawImage(closeUp,x-fw*.5,y-fh*.68,fw,fh*1.36);
  }else{
   // The camera follows the descending probe. Clouds cross above the lens at several depths.
   const phase=clamp(t),py=y+stageH*(phase-.5)*.29,px=w*(.51+.086*phase)+Math.sin(t*13)*7;
   const alpha=ctx.globalAlpha;
   const sky=ctx.createLinearGradient(0,0,0,h);
   sky.addColorStop(0,'#f7deac');sky.addColorStop(.52,'#ad7752');sky.addColorStop(1,'#472b25');
   ctx.globalAlpha=alpha*smooth(.02,.2,t);ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
   ctx.globalAlpha=alpha;
   vapour(t,0);vapour(t,1);
   ctx.fillStyle='rgba(24,12,10,'+(.13+.70*phase)+')';ctx.fillRect(0,0,w,h);
   for(let j=0;j<195;j++){
    const z=.2+.8*((j*.357)%1),Y=h*(1-((j*.618+t*(.72+z*2.4))%1)),X=w*((j*.785+t*z*.21)%1);
    dot(X,Y,.48+z*.73,'#ffe9c474')
   }
   const scaleX=w*.155;
   for(const [f,tag] of [[0,'云层上方'],[.18,'地球海边的气压'],[.56,'约 5 倍'],[.95,'约 22 倍']]){
    const ay=y+stageH*(f-.5)*.68;
    dot(scaleX,ay,3,phase>=f?'#ffcf81':'#8899aa');
    if(f===0||stageH>330||phase>=f)label(scaleX,ay-11,tag,phase>=f?'#ffde9d':'#c5d4eb')
   }
   ctx.save();ctx.translate(px,py);ctx.rotate(.033*Math.sin(t*32));
   ctx.scale(smallScreen?.92:1.28,smallScreen?.92:1.28);
   const silk=ctx.createRadialGradient(-11,-37,2,0,-20,36);
   for(const [pos,col] of [[0,'#fffdef'],[.51,'#efdaaa'],[.8,'#c59d72'],[1,'#765145']])silk.addColorStop(pos,col);
   for(let n=-4;n<4;n++){
    const x=8*n;
    ctx.beginPath();ctx.moveTo(0,-43);ctx.bezierCurveTo(x*.62,-42,x,-26,x,-11);
    ctx.quadraticCurveTo(x+4,-8,x+8,-11);ctx.bezierCurveTo(x+8,-26,(x+8)*.62,-42,0,-43);
    ctx.fillStyle=silk;ctx.fill();ctx.strokeStyle='#4c261b55';ctx.lineWidth=.65;ctx.stroke();
    if(n%2){ctx.fillStyle='#774d2329';ctx.fill()}
    line(x,-11,x*.14,14,'#fff8debb',.65)
   }
   line(32,-11,4.5,14,'#fff8debb',.65);
   const metal=ctx.createLinearGradient(-10,0,10,0);
   for(const [v,c] of [[0,'#5d341b'],[.3,'#ffd889'],[.45,'#fac164'],[.77,'#ae652e'],[1,'#43291f']])metal.addColorStop(v,c);
   ctx.fillStyle=metal;ctx.beginPath();ctx.roundRect(-9,13,18,14,4);ctx.fill();
   ctx.fillStyle='#322e34';ctx.fillRect(-9,19,18,4);
   ctx.fillStyle=metal;ctx.beginPath();ctx.ellipse(0,26,8,4,0,0,T);ctx.fill();
   line(-10,14,10,14,'#fff9de',1.5);line(-9,24,9,24,'#ead7aa',1);
   dot(-5,21,1,'#cdedff');dot(1,21,1,'#ae9676');
   ctx.restore();vapour(t,2)
  }
  ctx.restore()
 }
 const tips=[
 ['风眼里为什么少云？','暖海面上的湿空气上升，遇冷形成一圈厚云。中心的空气却向下沉、变暖，云滴蒸发，就露出了风眼。'],
 ['臭氧怎样保护我们？','紫色波纹代表看不见的紫外线。臭氧分子吸收紫外线的能量后会分开，让到达地面的有害紫外线变少。'],
 ['流星为什么会发光？','太空里的小碎屑高速冲进大气，猛烈撞上空气粒子。周围的气体和碎屑蒸发出的物质发光，划出一道亮线。'],
 ['南极上空的光帘','从南极上空俯看，带电粒子沿磁场进入高纬大气，让气体发光。亮弧围绕磁极，位置随时变化。'],
 ['哪些氢原子能飞走？','氢原子很轻，跑得快。这里很少有别的粒子挡路，少数速度够快的氢原子能挣脱地球引力。'],
 ['空间站为什么掉不下来？','地球引力一直把它往下拉。它向前飞得太快，脚下的地球又是弯的，于是它一边下落，一边绕着地球飞。']
 ];
 let yearMix=0,lastInfo='';
 function report(g){
  const t=g.t,stamp=mode===1&&!earth?Math.round(t*7):0,stage=t<.18?0:t<.56?1:t<.95?2:3;
  const key=[storm.readyState>=2,!!storm.error,mode,stamp,stage,compareYear,g.flyTime>.94].join('/');
  q('input').hidden=continuous();q('.again').hidden=continuous();
  if(!continuous())q('input').value=1000*run/duration();
  if(key===lastInfo)return;lastInfo=key;
  const deep=[
   ['云是怎么来的？','气体向上升时会变冷。冷到一定程度，里面的氨就能结成小冰晶，聚成云。','约 0.5 巴'],
   ['为什么压力越来越大？','越往下，头顶压着的气体就越多。像潜入水中一样，探针受到的压力越来越大。','经过 1 巴'],
   ['风把探针推向一旁','木星内部的热量使气体上下翻动，快速自转又让气流转弯。这里的风一秒能吹过约 180 米。','约 5 巴起'],
   ['越往下越暗','上方的云把许多阳光反射或散射掉了。伽利略号探针传回约 58 分钟的数据后失去了联系。','约 22 巴']
  ][stage];
  const info=earth&&mode===3&&t>=.56?['侧看南极光','带电粒子沿地球磁场来到两极附近，撞上高空气体。氧原子得到能量后会发出绿光或红光。光帘高度已放大。']:earth?tips[mode]:mode===2?deep:mode===0?['云带为什么有条纹？','木星转得很快，气流转弯形成一条条强风带，带着不同颜色的云向东或向西跑。点红斑看风暴。']:['大红斑为什么会转？','大红斑中心的气压比较高，木星自转使流动的气体转弯，围着中心打转。拖动时间，看风暴的轮廓怎样变。'];
  q('.notes b').textContent=info[0];q('.notes span').textContent=info[1];
  q('.readout span').textContent=earth?rows[selected][0]:mode===2?'伽利略号 · 1995':mode===1?'哈勃 · 第 '+(stamp+1)+' / 8 次观测':'哈勃 · 全球云图';
  q('.readout strong').textContent=g.flyTime<.94?'正在靠近':earth?'约 '+rows[selected][1]+' km':mode===2?deep[2]:mode===1?dates[stamp]:compareYear?'2019':'2015';
  q('.byline span').textContent=earth?(mode===0?(storm.readyState>=2?'米尔顿飓风 · 卫星延时影像':storm.error?'米尔顿飓风 · 卫星实拍照片推近':'加载卫星延时影像 · 当前为实拍照片'):'大气现象教学示意 · 非实拍'):mode===2?'按探测阶段演示 · 速度与距离不按比例':(mode===1?'真实照片按日期淡入切换':'实测影像拼图');
  const a=q('.byline a');
  const source=earth&&mode===0?(storm.readyState>=2?['NOAA · GOES · 2024','https://star.nesdis.noaa.gov/data/GOESImagery/2024/Milton/']:['NOAA / CIRA · GOES-19 · 2024', 'https://satlib.cira.colostate.edu/weather_media/jaw-dropping-high-resolution-view-of-hurricane-miltons-eye/']):earth?observations[mode].slice(3):mode===2?['NASA · 探针测量','https://ntrs.nasa.gov/citations/20030053065']:mode===1?['NASA / ESA · 哈勃','https://science.nasa.gov/asset/hubble/close-up-of-jupiters-great-red-spot-8-panel/']:compareYear?['NASA / ESA · 2019','https://science.nasa.gov/asset/hubble/jupiter-global-map-2019/']:observations[0].slice(3);
  a.textContent=source[0]+' ↗';a.href=source[1];
  const polar=earth&&mode===3;
  q('.compare').textContent=polar?'太空照片':earth?'实拍对照':mode===0?(compareYear?'看 2015 年':'看 2019 年'):'朱诺号实拍';
  q('.compare').hidden=!earth&&mode===2;
  q('.extra').hidden=polar?stage<3&&!reduced:earth||mode!==0;
  q('.extra').classList.toggle('polarKey',polar);
  q('.extra').textContent=polar?'近看极光':'云带延时 · HD'
 }

 function setPlay(value){
  playing=value;if(!value)storm.pause();q('.play').textContent=value?'暂停':!continuous()&&run>=duration()?'重播':'继续'
 }
 function end(){
  if(mode<0||returning)return;
  returning=true;returnAt=0;setPlay(false);q('.proof').hidden=true;pointer=null
 }
 function select(n){
  selected=n;q('.layers').querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',j===n));
  q('.acts').replaceChildren();
  if(simple)return;
  rows[n].slice(3).forEach((text,j)=>{
   const b=document.createElement('button');b.textContent=text+'　↗';b.onclick=()=>launch(j?5:n);q('.acts').append(b)
  })
 }
 function launch(n){
  if(!loaded)return;
  pointer=null;
  if(mode===0&&!earth&&n===1){
   fromMap=true;select(1);mode=1;run=0;lastInfo='';setPlay(true);return
  }
  fromMap=false;mode=n;homeAngle=angle;homeLat=latitude;run=0;returning=false;returnAt=0;yearMix=0;compareYear=false;lastInfo='';
  if(earth)img(observations[n][0]);
  if(earth&&n===0){img('air/milton.jpeg');storm.preload='auto';storm.src=stormURL;storm.load()}
  q('.deck').hidden=q('.readout').hidden=false;
  q('.leave').textContent='←　观测总览';q('.leave').focus({preventScroll:true});root.classList.add('flyingAir');
  setPlay(true)
 }
 let fromMap=false;
 function closeProof(){q('.proof').hidden=true;setPlay(holdAfterPhoto)}
 q('.proof button').onclick=closeProof;
 q('.compare').onclick=()=>{
  if(!earth&&mode===0){compareYear=!compareYear;return}
  const [path,title,summary,credit,url]=observations[mode];
  holdAfterPhoto=playing;setPlay(false);q('.proof').hidden=false;
  q('.proof img').src=path;q('.proof img').alt=title;q('.proof div').textContent=summary;
  const a=q('.proof a');a.href=url;a.textContent=credit+' ↗';
  q('.proof .filmLink')?.remove();
  if(earth&&mode===3){
   const link=document.createElement('a');link.className='filmLink';link.href='https://svs.gsfc.nasa.gov/31375/';link.target='_blank';link.rel='noopener';
   link.textContent='NASA 极光延时摄影 ↗';q('.proof button').before(link)
  }
  q('.proof button').focus({preventScroll:true})
 };
 q('.extra').onclick=()=>earth&&mode===3?openPolar():cinema(false);
 q('.play').onclick=()=>{if(!continuous()&&run>=duration())run=0;setPlay(!playing)};
 q('.again').onclick=()=>{run=0;setPlay(true)};
 q('input').oninput=e=>{run=+e.target.value*duration()/1000;setPlay(false)};
 rows.forEach(([title,height,desc],n)=>{
  const b=document.createElement('button');
  b.innerHTML='<b>0'+(n+1)+'　'+title+'</b><span>'+height+(earth?' km':simple?'':'　↗')+'</span><small>'+desc+'</small>';
  if(simple){
   const why=document.createElement('small');why.className='cause';why.textContent=rows[n][3];b.append(why)
  }
  b.onclick=()=>{select(n);if(!layered)launch(n)};q('.layers').append(b)
 });
 function tick(now){
  raf=requestAnimationFrame(tick);
  const elapsed=(now-prevTick)/1000||0,dt=Math.min(.12,elapsed);prevTick=now;
  if(!loaded||q('.jFilm,.polarView'))return;
  fadeIn=Math.min(1,fadeIn+(reduced?1:dt/1.2));
  if(mode<0){
   if(!pointer&&!lockSpin)angle+=dt*.012;
   clock+=dt
  }else if(returning){
   returnAt=clamp(returnAt+(reduced?1:dt/1.18));
   if(returnAt>=1){
    if(earth&&mode===0)stopStorm();
    mode=-1;returning=false;q('.deck').hidden=q('.readout').hidden=true;
    root.classList.remove('flyingAir');q('.leave').textContent='←　返回'+(earth?'地球':'木星');
    if(fromMap){fromMap=false;select(0);mode=0;run=duration();q('.deck').hidden=q('.readout').hidden=false;q('.leave').textContent='←　观测总览';root.classList.add('flyingAir');setPlay(false)}
   }
  }else if(playing){
   const advance=earth&&mode===3?Math.min(.5,elapsed):dt;
   run=continuous()?run+advance:Math.min(duration(),run+advance);clock+=dt;
   if(!continuous()&&run>=duration())setPlay(false)
  }
  focus=mix(focus,lift[selected]-lift[0],1-Math.exp(-dt*6));
  yearMix=mix(yearMix,compareYear?1:0,1-Math.exp(-dt*6));
  geo=camera();
  ctx.clearRect(0,0,w,h);
  if(gpu)gpu(geo);else fallback(geo);
  if(mode<0)arcMark(geo);
  else{
   if(earth)weather(geo);else jovian(geo);
   report(geo)
  }
 }
 function backAir(){
  if(q('.polarView')){q('.polarView').close();return}
  if(q('.jFilm')){dismissFilm();return}
  if(!q('.proof').hidden){closeProof();return}
  if(mode>=0){end();return}
  cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('keydown',keys,true);
  if(storm.hasAttribute('src'))stopStorm();
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  main.inert=false;root.remove();time=performance.now();window.airActive=false;$('#airKey')?.focus({preventScroll:true})
 }
 function keys(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();backAir()}}
 field.onpointerdown=e=>{
  if(!geo)return;
  if(mode>=0){
   const spot=geo.hot;
   if(spot&&Math.hypot(e.clientX-spot.x,e.clientY-spot.y)<spot.r)launch(1);
   return
  }
  const tag=geo.labels?.find(p=>e.clientX>=p.x&&e.clientX<=p.X&&Math.abs(e.clientY-p.y)<13);
  if(tag){select(tag.n);return}
  field.setPointerCapture(e.pointerId);
  const distance=Math.hypot(e.clientX-geo.x,e.clientY-geo.y);
  pointer=[e.clientX,e.clientY,angle,latitude,layered&&distance>=geo.r&&distance<geo.r*1.4]
 };
 function pickBand(e){
  const gap=Math.hypot(e.clientX-geo.x,e.clientY-geo.y)/geo.r-1;
  const n=lift.slice(0,rows.length).reduce((best,l,j)=>Math.abs(gap-l)<Math.abs(gap-lift[best])?j:best,0);
  if(n!==selected)select(n)
 }
 field.onpointermove=e=>{
  if(!pointer)return;
  const dx=e.clientX-pointer[0],dy=e.clientY-pointer[1];
  if(pointer[4]){pickBand(e);return}
  angle=pointer[2]+dx/(geo.r*5);latitude=Math.max(-1.35,Math.min(1.35,pointer[3]-dy/(geo.r*1.5)))
 };
 field.onpointerup=e=>{if(pointer?.[4])pickBand(e);pointer=null};
 field.onpointercancel=()=>pointer=null;
 q('.leave').onclick=backAir;
 window.airActive=true;main.inert=true;document.body.append(root);window.addEventListener('resize',resize);window.addEventListener('keydown',keys,true);
 let resumeFilm=false,filmOrigin;
 function openPolar(){
  if(returning||q('.polarView'))return;
  const clips=[
   ['air/aurora-iss.mp4','国际空间站 · 2022.08.17','绿色光帘上方，能看到一层淡红色吗？','NASA / SVS · Marit Jentoft-Nilsen','https://science.nasa.gov/svs/aurora-australis-as-seen-from-iss/','1080p 延时节选'],
   ['air/aurora-ground.mp4','南极协和站 · 2012.07.18','找一找雪地上的灯光，再抬头看看绿光怎样掠过星空。','©ESA/IPEV/ENEAA/A. Kumar & E. Bondoux','https://www.esa.int/media/aurora-over-concordia','720p 延时节选 · 以原片 1/5 速度播放']
  ];
  const resume=playing,view=document.createElement('dialog');
  view.className='polarView';view.setAttribute('aria-label','南极光实拍近景');
  view.innerHTML=`<div class="polarSky"><output aria-live="polite"></output></div>
   <div class="polarTop"><button class="polarBack">←　返回侧视</button><span>南极光　·　实拍</span></div>
   <div class="polarBar"><div class="polarStory"><b></b><span></span></div>
   <div class="polarActions"><div role="group" aria-label="实拍视角"><button>空间站俯瞰</button><button>南极仰望</button></div>
   <button class="polarPlay">暂停</button><button class="polarFrame">看全幅</button></div>
   <div class="polarCredit"><span></span>　<a target="_blank" rel="noopener"></a></div></div>`;
  const find=s=>view.querySelector(s),stage=find('.polarSky'),status=find('output'),toggle=find('.polarPlay'),frame=find('.polarFrame');
  const choices=view.querySelectorAll('[role=group] button');
  let movie,shot=-1,wide=false,pan=null,focusX=.43;
  const observer=new ResizeObserver(fit);
  function fit(){
   if(!movie)return;
   const width=stage.clientWidth,height=stage.clientHeight;
   const scale=wide?Math.min(width/16,height/9):Math.max(width/16,height/9)*(shot?1.04:1.19);
   const spill=Math.max(0,16*scale-width);
   movie.style.width=16*scale+'px';movie.style.height=9*scale+'px';
   movie.style.left=(wide?(width-16*scale)/2:-spill*focusX)+'px';
   movie.style.top=(height-9*scale)*(wide?.5:shot?1:.36)+'px';
   stage.classList.toggle('panSky',spill>4);
   frame.textContent=wide?'看近景':'看全幅';
  }
  function release(){
   if(!movie)return;
   const old=movie;movie=null;old.pause();old.removeAttribute('src');old.load();old.remove()
  }
  function switchTo(index){
   if(shot===index)return;
   const [file,site,tip,credit,url,format]=clips[index];
   release();shot=index;pan=null;focusX=index?.45:.42;
   choices.forEach((button,j)=>button.setAttribute('aria-pressed',j===index));
   find('.polarStory b').textContent=site;find('.polarStory span').textContent=tip;
   find('.polarCredit span').textContent=format;
   find('.polarCredit a').href=url;find('.polarCredit a').textContent=credit+' ↗';
   status.textContent='正在载入实拍…';
   const v=document.createElement('video');movie=v;
   v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';
   v.setAttribute('aria-label',site+' 南极光延时摄影');
   v.onloadeddata=()=>{if(movie===v)status.textContent=''};
   v.onerror=()=>{if(movie===v){status.textContent='影片无法播放，请点下方署名查看原片。';toggle.disabled=true}};
   v.onplay=v.onpause=()=>{if(movie===v)toggle.textContent=v.paused?'继续':'暂停'};
   toggle.disabled=false;toggle.textContent='继续';
   stage.prepend(v);fit();v.src=file;
   if(!reduced)v.play().catch(()=>{if(movie===v&&!v.error)toggle.textContent='继续'})
  }
  choices.forEach((button,index)=>button.onclick=()=>switchTo(index));
  toggle.onclick=()=>{
   if(!movie.paused)movie.pause();
   else movie.play().catch(()=>{status.textContent='无法播放，请点下方署名查看原片。'})
  };
  frame.onclick=()=>{wide=!wide;fit()};
  stage.onpointerdown=e=>{
   if(wide||!stage.classList.contains('panSky'))return;
   stage.setPointerCapture(e.pointerId);pan={x:e.clientX,start:focusX}
  };
  stage.onpointermove=e=>{
   if(!pan||!stage.hasPointerCapture(e.pointerId))return;
   focusX=clamp(pan.start+(pan.x-e.clientX)/Math.max(1,movie.clientWidth-stage.clientWidth));fit()
  };
  stage.onpointerup=stage.onpointercancel=()=>{pan=null};
  const back=find('.polarBack');
  back.onclick=()=>view.close();
  view.onclose=()=>{
   observer.disconnect();release();view.remove();setPlay(resume);q('.extra').focus({preventScroll:true})
  };
  setPlay(false);root.append(view);view.showModal();back.focus({preventScroll:true});
  observer.observe(stage);switchTo(0)
 }
 function dismissFilm(){
  const panel=q('.jFilm');if(!panel)return;
  panel.querySelector('video')?.pause();panel.remove();
  if(mode>=0)setPlay(resumeFilm);
  filmOrigin?.focus({preventScroll:true})
 }
 function cinema(juno){
  if(q('.jFilm'))return;
  filmOrigin=document.activeElement;resumeFilm=playing;if(mode>=0)setPlay(false);
  const panel=document.createElement('div');panel.className='jFilm';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
  const title=juno?'朱诺号掠过木星云顶 · 第 41 次近木飞行':'云带怎样移动 · 哈勃两期观测';
  panel.setAttribute('aria-label',title);
  const frame=juno?'<video playsinline muted controls loop autoplay preload="auto" src="air/juno.mp4" aria-label="朱诺号第 41 次飞越木星"></video>':
   '<video playsinline controls autoplay muted preload="auto" aria-label="哈勃木星云带观测"><source src="https://cdn.esahubble.org/archives/videos/hd_1080p25_screen/heic1522b.mp4" type="video/mp4"><source src="https://cdn.esahubble.org/archives/videos/hd_1080p25_screen/heic1522a.mp4" type="video/mp4"></video>';
  const meta=juno?'<a href="https://science.nasa.gov/photojournal/juno-skims-the-cloud-tops-of-jupiter/">NASA · PIA25016 · 2022.04.09</a>　影像数据 NASA / JPL-Caltech / SwRI / MSSS<br>Andrea Luck · CC BY · JunoCam 连续影像转为无声 MP4　<a href="https://www.youtube.com/watch?v=9UHP28JiPeE">另看原片 Orbiting Jupiter · Seán Doran ↗</a>':
   '<a href="https://esahubble.org/videos/heic1522b/">ESA/Hubble · OPAL 2015</a> · 观测图投影动画　<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>NASA, ESA, A. Simon (GSFC), M. Wong (UC Berkeley), G. Orton (JPL-Caltech), and G. Bacon (STScI)';
  panel.innerHTML='<div><b>'+title+'</b><button>返回观测　×</button></div>'+frame+'<small>'+meta+'</small><span>'+(juno?'8.6 秒循环 · 可暂停或拖动进度条':'')+'</span>';
  panel.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});
  panel.querySelector('button').onclick=dismissFilm;
  if(juno)panel.querySelector('video').onerror=()=>panel.querySelector('span').innerHTML='此浏览器无法解码视频。<a target="_blank" rel="noopener" href="https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia25/pia25016/PIA25016.gif">查看 NASA 原始动图 ↗</a>';
  if(!juno)panel.querySelector('video').onerror=()=>panel.querySelector('span').textContent='当前无法连接影片源。返回观测可直接比较两张云图。';
  root.append(panel);panel.querySelector('button').focus({preventScroll:true})
 }
 if(!layered){
  const play=document.createElement('button');play.className='doran';play.type='button';
  play.textContent='▶　朱诺号飞越木星';play.onclick=()=>cinema(true);q('.airMenu').append(play)
 }
 select(0);resize();q('.leave').focus({preventScroll:true});raf=requestAnimationFrame(tick);
 const loading=q('.airHint').textContent;q('.airHint').textContent='正在准备观测影像…';
 Promise.all(plates.map(p=>p.decode())).then(()=>{
  if(!root.isConnected)return;
  try{gpu=initGPU()}catch(e){console.warn('Air renderer',e)}
  loaded=true;q('.airHint').textContent=loading
 }).catch(()=>{q('.airHint').textContent='影像未加载，请检查文件是否完整。'})
}


