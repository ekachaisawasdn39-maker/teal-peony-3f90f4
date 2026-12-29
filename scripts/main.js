
      let vallesFrame=null,approach=null,earthLabFrame=null;
      function openGravity(){openEarthLab('gravity','重力实验室','earth/gravity.html')}
      function openMeteors(){openEarthLab('meteor','青海冷湖 · 英仙座流星雨','earth/meteors.html')}
      function openEarthLab(key,title,path){
        if(earthLabFrame||i!==3||fly||window.airActive||window.journey?.freeze)return;
        const f=document.createElement('iframe');
        f.title=title;f.id=key+'View';f.allowFullscreen=true;
        const data=document.getElementById(key+'Data');
        if(data)f.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(data.textContent),c=>c.charCodeAt(0)));
        else f.src=path;
        const overflow=document.body.style.overflow;
        document.body.style.overflow='hidden';main.inert=true;drag=null;
        earthLabFrame=f;
        const fallback=document.createElement('button');
        fallback.className='labFallback';fallback.textContent='← 返回地球';
        const fallbackTimer=setTimeout(()=>document.body.append(fallback),6000);
        function ready(){clearTimeout(fallbackTimer);fallback.remove()}
        function leave(){
          ready();window.removeEventListener('message',receive);
          f.remove();earthLabFrame=null;main.inert=false;document.body.style.overflow=overflow;
          time=performance.now();$('#'+key+'Key')?.focus({preventScroll:true})
        }
        function receive(e){
          if(e.source!==f.contentWindow)return;
          if(e.data===key+':exit')leave();
          else if(e.data===key+':ready')ready()
        }
        fallback.onclick=leave;
        if(key==='gravity')f.onload=ready;
        window.addEventListener('message',receive);
        document.body.append(f);f.focus()
      }
      function marsApproach(){
        const box=document.createElement('div'),rect=can.getBoundingClientRect();
        box.id='marsApproach';box.role='status';
        box.style.cssText='position:fixed;inset:0;overflow:hidden;background:#040916;color:#ffead1;z-index:2147483647;isolation:isolate;text-align:center;pointer-events:auto';
        const globe=document.createElement('canvas');
        globe.width=can.width;globe.height=can.height;
        globe.getContext('2d').drawImage(can,0,0);
        globe.style.cssText='position:absolute;inset:auto;left:'+rect.left+'px;top:'+rect.top+'px;width:'+rect.width+'px;height:'+rect.height+'px;transform-origin:'+orbitX*100+'% '+orbitY*100+'%';
        const caption=document.createElement('div');
        caption.style.cssText='position:absolute;inset:0;display:grid;place-content:center;background:linear-gradient(180deg,#080e1b18,#1b1015b8 55%,#4a20169c);text-shadow:0 2px 14px #150900';
        caption.innerHTML='<div style="color:#ffd09d;font:14px Georgia;letter-spacing:4px">MARS　/　04</div><div style="margin:12px 0;font:clamp(30px,4vw,50px) SimSun,serif;letter-spacing:.18em">飞抵水手谷</div><div style="font:13px Georgia;letter-spacing:3px">VALLES MARINERIS</div><div style="height:1px;background:#ffcf91;margin:24px auto;width:100%"></div>';
        box.append(globe,caption);
        document.body.append(box);
        const dx=innerWidth/2-rect.left-rect.width*orbitX,dy=innerHeight/2-rect.top-rect.height*orbitY;
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
          globe.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale(5)'}],{duration:2050,easing:'cubic-bezier(.38,.06,.55,1)',fill:'forwards'});
        }
        caption.animate([{opacity:0},{opacity:1}],{duration:430,fill:'both'});
        caption.lastElementChild.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:1600,fill:'both'});
        return box;
      }
      function enterValles(){
        if(vallesFrame||i!==4||fly)return;
        auto=false;document.getElementById('auto').textContent='自动航行';
        drag=null;
        const f=document.createElement('iframe');
        f.id='vallesView';f.title='水手谷探测';f.allowFullscreen=true;
        f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:none;background:#201713;z-index:2147483647';
        f.inert=true;
        vallesFrame=f;
        for(const el of document.body.children)if(!el.inert){el.inert=true;el.dataset.vallesPaused='1'}
        const cover=approach=marsApproach();
        const start=performance.now();
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          if(f!==vallesFrame)return;
          f.onload=async()=>{
            await new Promise(resolve=>setTimeout(resolve,Math.max(0,start+1580-performance.now())));
            if(f!==vallesFrame)return;
            await cover.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'}).finished;
            if(f!==vallesFrame)return;
            cover.remove();approach=null;f.inert=false;f.contentWindow.focus();
          };
          f.src='mars/index.html';
          document.body.insertBefore(f,cover);
        }))
      }
      window.addEventListener('message',event=>{if(vallesFrame && event.source===vallesFrame.contentWindow && event.data==='valles:exit')leaveValles()});
      function leaveValles(){
        if(!vallesFrame)return;
        vallesFrame.remove();vallesFrame=null;approach?.remove();approach=null;
        for(const el of document.querySelectorAll('[data-valles-paused]')){el.inert=false;delete el.dataset.vallesPaused}
        time=performance.now();fit();document.getElementById('vallesKey')?.focus({preventScroll:true})
      }
      const originalHTML =
        '<!doctype html>' + document.documentElement.outerHTML;
      const $ = s => document.querySelector(s),
        main = $('main'),
        can = $('canvas'),
        c = can.getContext('2d'),
        PI = Math.PI,
        T = 2 * PI,
        data = [
          [
            '太阳',
            'SUN',
            '恒星',
            'ff9c35',
            '照亮八颗行星的恒星',
            '太阳是由炽热的等离子体组成的恒星。阳光从太阳到地球，平均要走约 8 分 20 秒。',
            '黑子与日珥',
            '太阳黑子比周围凉，看起来更暗。日珥像拱桥。边缘像火焰的光丝是炽热等离子体的动画示意，日冕的明暗变化经过夸张处理。',
            '日冕|先穿过稀薄的外层大气。这里竟比下方明亮的表面更热。/色球层|太阳的光球和日冕之间有一层发红的气体。/光球|这是我们平常看到的亮面。它没有坚硬的地面。/对流层|热物质上升，冷却后下沉，像锅里翻滚的热汤。/辐射层|光不断被吸收又重新发出，能量要走很久才能出去。/核心|这里约有 1500 万摄氏度。氢核聚变成氦，释放出光和热的能量。',
          ],
          [
            '水星',
            'MERCURY',
            '岩石行星',
            'b9aaa1',
            '最靠近太阳的小不点',
            '灰色的水星是八颗行星里最小的一颗。它绕太阳一圈只要约 88 个地球日。',
            '密密麻麻的撞击坑',
            '太空岩石撞出了许多圆坑。这里几乎没有空气，也没有雨水来慢慢抹平这些痕迹。',
            '外逸层|这里的粒子相隔很远，很少相撞。/岩壳|飞过稀薄的外逸层，我们碰到了坚硬的岩石。/地幔|岩壳下还有一层岩石。比起巨大的金属核，这一层很薄。/液态外核|金属核的总半径约为水星半径的 83%。外部是流动的铁合金。/固态内核|水星自转和引力的测量结果提示，最中心的铁合金可能已经凝固。',
          ],
          [
            '金星',
            'VENUS',
            '岩石行星',
            'efba6b',
            '云被子里的高温世界',
            '金星的直径接近地球。浓厚的二氧化碳大气留住热量，让金星成为太阳系最热的行星。',
            '云下藏着火山',
            '淡黄的硫酸云遮住了地面。雷达穿过云层，发现了大片熔岩平原和许多火山。',
            '大气|往下降，空气越来越沉重。地面的气压约是地球海平面的 90 倍。/岩壳|地表热到能让铅熔化。冷却的熔岩铺成了坚硬的平原。/地幔|炽热的岩石在漫长岁月里缓慢移动。/核心|科学家推测，中心有一个富含铁的金属核。',
          ],
          [
            '地球',
            'EARTH',
            '岩石行星',
            '418df4',
            '蓝色的家园',
            '从太空望去，白云在蓝色海洋上飘动。海水覆盖了地球表面约七成的地方。',
            '会移动的大陆',
            '山脉和深海沟是地球表面的高低起伏。许多板块每年能移动几厘米，差不多是指甲一年长出的长度。',
            '大气层|氮气和氧气包围地球，越往高处空气越稀薄。/地壳|穿过空气，来到薄薄的岩石外壳。海洋下的地壳通常更薄。/地幔|大部分岩石是固体，却能在很长时间里缓慢流动。/外核|液态的铁合金在这里流动，帮助地球产生磁场。/内核|中心非常热，但巨大的压力让铁保持固态。',
          ],
          [
            '火星',
            'MARS',
            '岩石行星',
            'd36b45',
            '生了锈的红色星球',
            '尘土里的铁氧化了，像生锈的铁钉一样发红。看看两极，那里还有白色的冰冠。',
            '巨大的山与峡谷',
            '奥林匹斯山是一座高约 22 千米的火山。水手号峡谷像一道长约 4,000 千米的裂口。',
            '大气|稀薄的空气里大多是二氧化碳，风能扬起大片沙尘。/地壳|红尘下面是坚硬的岩石，有些地方的地下还藏着水冰。/地幔|这一层主要是含有硅和氧的岩石，过去曾为火山提供岩浆。/核心|火星地震传来的波告诉我们，金属核至少有一部分是液体。',
          ],
          [
            '木星',
            'JUPITER',
            '气态巨行星',
            'edb586',
            '条纹里的巨人',
            '木星是太阳系最大的行星。强风沿东西方向吹动云层，形成深浅相间的条纹。',
            '大红斑风暴',
            '红色椭圆是一场已被连续观测一百多年的巨大风暴。云下没有能让飞船着陆的硬地面。',
            '高层大气|从最外层飞入，身边主要是氢和氦。越往下，气体越密。/云带|穿过氨冰晶形成的云，下面可能还有含水的云。/分子氢层|压力不断增加，氢逐渐变得像液体一样稠密，没有清楚的海面。/金属氢层|压力大得让氢能像金属一样导电。它的流动帮助产生强大的磁场。/弥散核心|探测数据暗示，较重的物质可能和氢混在一起，核心没有清楚的边界。',
          ],
          [
            '土星',
            'SATURN',
            '气态巨行星',
            'e6cc93',
            '戴着冰环的行星',
            '土星环主要由大小不一的水冰颗粒组成，混有少量尘埃和岩石。每个颗粒都绕着土星运行。',
            '环缝与六边形',
            '光环中有一道显眼的暗缝，叫卡西尼缝。土星北极还藏着一股绕成六边形的高速气流。',
            '高层大气|从极稀薄的氢和氦中降落，飞船越来越能感到空气的阻力。/冰晶云|上层有氨冰晶，强风把云拉成淡金色的长带。/分子氢层|越往深处，氢越稠密。氦可能聚成液滴，像下雨一样往下落。/金属氢层|这里压力极高，氢变成能够导电的流体。/核心区|冰、岩石等较重的物质可能与周围流体混合，形成宽广的核心区。',
          ],
          [
            '天王星',
            'URANUS',
            '冰巨行星',
            '91e3ed',
            '躺着转的星球',
            '天王星几乎横躺着自转。它绕太阳一圈要约 84 个地球年，每个季节平均长达 21 个地球年。',
            '青色薄雾与暗环',
            '甲烷吸收了部分红光，让天王星显出蓝绿色。沿着斜斜的云带找一找，能看到哈勃望远镜拍到的几团亮云吗？',
            '大气层|先飞过稀薄的氢和氦，向寒冷的云顶靠近。/甲烷云|温度低到甲烷能形成冰晶，漂浮在大气里。/高压冰幔|水、氨和甲烷在高压下可能形成炽热的流体。冰巨星里面并非一整块冰。/核心|一种模型认为，中央以岩石为主，可能混合冰类物质。',
          ],
          [
            '海王星',
            'NEPTUNE',
            '冰巨行星',
            '589cec',
            '八大行星中最远的一颗',
            '海王星是离太阳最远的行星。阳光到达这里要四个多小时，它绕太阳一圈约需 165 个地球年。',
            '飞驰的云朵',
            '高空的白云像被风扯开的丝带。这里的风速能超过每小时 2000 千米，暗色风暴会出现又消失。',
            '大气层|从最外层进入，氢和氦之间混着少量甲烷。/云层|飞过明亮的甲烷冰晶云，下面的云层更厚、更暗。/高压冰幔|越往下越热，水、氨和甲烷可能在巨大压力下混合成稠密的流体。/核心|旅程终点可能是一个混有冰类物质的炽热岩石核。确切的组成仍是个谜。',
          ],
          [
            '冥王星','PLUTO','矮行星','e2bc99','柯伊伯带里的冰世界',
            '冥王星绕太阳一圈要约 248 个地球年。它近似球形，轨道附近还住着许多同类天体。它属于矮行星，八大行星中离太阳最远的仍是海王星。',
            '谁在冰面上画了一颗心？',
            '2015 年，新视野号拍到了这片心形的汤博区。它的左半边是斯普特尼克平原，氮冰在这里缓缓流动。试着转动冥王星，找找冰原旁深色的山地。',
            '薄雾|阳光照暖冰面，一些氮冰会直接变成气体。/冰原与冰山|平原上有会缓慢流动的氮冰，周围的山却由坚硬的水冰撑起。/水冰层|科学家推测，地下有一层厚厚的水冰。/岩石核心|从冥王星的质量和大小推算，岩石可能集中在中央。'
          ],
        ],
        moons = [
          [],
          [],
          [],
          ['月球'],
          ['火卫一 Phobos', '火卫二 Deimos'],
          [
            'Io',
            'Europa',
            'Ganymede',
            'Callisto',
            'Amalthea',
            'Himalia',
            'Elara',
            'Pasiphae',
            'Sinope',
            'Lysithea',
            'Carme',
            'Ananke',
            'Leda',
            'Thebe',
            'Adrastea',
            'Metis',
            'Callirrhoe',
            'Themisto',
            'Megaclite',
            'Taygete',
            'Chaldene',
            'Harpalyke',
            'Kalyke',
            'Iocaste',
            'Erinome',
            'Isonoe',
            'Praxidike',
            'Autonoe',
            'Thyone',
            'Hermippe',
            'Aitne',
            'Eurydome',
            'Euanthe',
            'Euporie',
            'Orthosie',
            'Sponde',
            'Kale',
            'Pasithee',
            'Hegemone',
            'Mneme',
            'Aoede',
            'Thelxinoe',
            'Arche',
            'Kallichore',
            'Helike',
            'Carpo',
            'Eukelade',
            'Cyllene',
            'Kore',
            'Herse',
            'S/2010 J1',
            'S/2010 J2',
            'Dia',
            'S/2016 J1',
            'S/2003 J18',
            'S/2011 J2',
            'Eirene',
            'Philophrosyne',
            'S/2017 J1',
            'Eupheme',
            'S/2003 J19',
            'Valetudo',
            'S/2017 J2',
            'S/2017 J3',
            'Pandia',
            'S/2017 J5',
            'S/2017 J6',
            'S/2017 J7',
            'S/2017 J8',
            'S/2017 J9',
            'Ersa',
            'S/2011 J1',
            'S/2003 J2',
            'S/2003 J4',
            'S/2003 J9',
            'S/2003 J10',
            'S/2003 J12',
            'S/2003 J16',
            'S/2003 J23',
            'S/2003 J24',
            'S/2010 J3',
            'S/2010 J4',
            'S/2010 J5',
            'S/2010 J6',
            'S/2011 J3',
            'S/2011 J4',
            'S/2011 J5',
            'S/2011 J6',
            'S/2016 J3',
            'S/2016 J4',
            'S/2017 J10',
            'S/2017 J11',
            'S/2017 J12',
            'S/2017 J13',
            'S/2017 J14',
            'S/2017 J15',
            'S/2017 J16',
            'S/2017 J17',
            'S/2017 J18',
            'S/2018 J2',
            'S/2018 J3',
            'S/2018 J4',
            'S/2018 J5',
            'S/2021 J1',
            'S/2021 J2',
            'S/2021 J3',
            'S/2021 J4',
            'S/2021 J5',
            'S/2021 J6',
            'S/2021 J7',
            'S/2021 J8',
            'S/2022 J1',
            'S/2022 J2',
            'S/2022 J3',
            'S/2024 J1',
          ],
          [
            'Mimas',
            'Enceladus',
            'Tethys',
            'Dione',
            'Rhea',
            'Titan',
            'Hyperion',
            'Iapetus',
            'Phoebe',
            'Janus',
            'Epimetheus',
            'Helene',
            'Telesto',
            'Calypso',
            'Atlas',
            'Prometheus',
            'Pandora',
            'Pan',
            'Ymir',
            'Paaliaq',
            'Tarvos',
            'Ijiraq',
            'Suttungr',
            'Kiviuq',
            'Mundilfari',
            'Albiorix',
            'Skathi',
            'Erriapus',
            'Siarnaq',
            'Thrymr',
            'Narvi',
            'Methone',
            'Pallene',
            'Polydeuces',
            'Daphnis',
            'Aegir',
            'Bebhionn',
            'Bergelmir',
            'Bestla',
            'Farbauti',
            'Fenrir',
            'Fornjot',
            'Hati',
            'Hyrrokkin',
            'Kari',
            'Loge',
            'Skoll',
            'Surtur',
            'Anthe',
            'Jarnsaxa',
            'Greip',
            'Tarqeq',
            'Aegaeon',
            'Gridr',
            'Angrboda',
            'Skrymir',
            'Gerd',
            'S/2004 S26',
            'Eggther',
            'S/2004 S29',
            'Beli',
            'Gunnlod',
            'Thiazzi',
            'S/2004 S34',
            'Alvaldi',
            'Geirrod',
            'S/2004 S7',
            'S/2004 S12',
            'S/2004 S13',
            'S/2004 S17',
            'S/2004 S21',
            'S/2004 S24',
            'S/2004 S28',
            'S/2004 S31',
            'S/2004 S36',
            'S/2004 S37',
            'S/2004 S39',
            'S/2004 S40',
            'S/2004 S41',
            'S/2004 S42',
            'S/2004 S43',
            'S/2004 S44',
            'S/2004 S45',
            'S/2004 S46',
            'S/2004 S47',
            'S/2004 S48',
            'S/2004 S49',
            'S/2004 S50',
            'S/2004 S51',
            'S/2004 S52',
            'S/2004 S53',
            'S/2004 S54',
            'S/2004 S55',
            'S/2004 S56',
            'S/2004 S57',
            'S/2004 S58',
            'S/2004 S59',
            'S/2004 S60',
            'S/2004 S61',
            'S/2005 S4',
            'S/2005 S5',
            'S/2005 S6',
            'S/2005 S7',
            'S/2006 S1',
            'S/2006 S3',
            'S/2006 S9',
            'S/2006 S10',
            'S/2006 S11',
            'S/2006 S12',
            'S/2006 S13',
            'S/2006 S14',
            'S/2006 S15',
            'S/2006 S16',
            'S/2006 S17',
            'S/2006 S18',
            'S/2006 S19',
            'S/2006 S20',
            'S/2006 S21',
            'S/2006 S22',
            'S/2006 S23',
            'S/2006 S24',
            'S/2006 S25',
            'S/2006 S26',
            'S/2006 S27',
            'S/2006 S28',
            'S/2006 S29',
            'S/2007 S2',
            'S/2007 S3',
            'S/2007 S5',
            'S/2007 S6',
            'S/2007 S7',
            'S/2007 S8',
            'S/2007 S9',
            'S/2007 S10',
            'S/2007 S11',
            'S/2009 S1',
            'S/2009 S2',
            'S/2019 S1',
            'S/2019 S2',
            'S/2019 S3',
            'S/2019 S4',
            'S/2019 S5',
            'S/2019 S6',
            'S/2019 S7',
            'S/2019 S8',
            'S/2019 S9',
            'S/2019 S10',
            'S/2019 S11',
            'S/2019 S12',
            'S/2019 S13',
            'S/2019 S14',
            'S/2019 S15',
            'S/2019 S16',
            'S/2019 S17',
            'S/2019 S18',
            'S/2019 S19',
            'S/2019 S20',
            'S/2019 S21',
            'S/2019 S22',
            'S/2019 S23',
            'S/2019 S24',
            'S/2019 S25',
            'S/2019 S26',
            'S/2019 S27',
            'S/2019 S28',
            'S/2019 S29',
            'S/2019 S30',
            'S/2019 S31',
            'S/2019 S32',
            'S/2019 S33',
            'S/2019 S34',
            'S/2019 S35',
            'S/2019 S36',
            'S/2019 S37',
            'S/2019 S38',
            'S/2019 S39',
            'S/2019 S40',
            'S/2019 S41',
            'S/2019 S42',
            'S/2019 S43',
            'S/2019 S44',
            'S/2020 S1',
            'S/2020 S2',
            'S/2020 S3',
            'S/2020 S4',
            'S/2020 S5',
            'S/2020 S6',
            'S/2020 S7',
            'S/2020 S8',
            'S/2020 S9',
            'S/2020 S10',
            'S/2020 S11',
            'S/2020 S12',
            'S/2020 S13',
            'S/2020 S14',
            'S/2020 S15',
            'S/2020 S16',
            'S/2020 S17',
            'S/2020 S18',
            'S/2020 S19',
            'S/2020 S20',
            'S/2020 S21',
            'S/2020 S22',
            'S/2020 S23',
            'S/2020 S24',
            'S/2020 S25',
            'S/2020 S26',
            'S/2020 S27',
            'S/2020 S28',
            'S/2020 S29',
            'S/2020 S30',
            'S/2020 S31',
            'S/2020 S32',
            'S/2020 S33',
            'S/2020 S34',
            'S/2020 S35',
            'S/2020 S36',
            'S/2020 S37',
            'S/2020 S38',
            'S/2020 S39',
            'S/2020 S40',
            'S/2020 S41',
            'S/2020 S42',
            'S/2020 S43',
            'S/2020 S44',
            'S/2020 S45',
            'S/2020 S46',
            'S/2020 S47',
            'S/2020 S48',
            'S/2020 S49',
            'S/2023 S1',
            'S/2023 S2',
            'S/2023 S3',
            'S/2023 S4',
            'S/2023 S5',
            'S/2023 S6',
            'S/2023 S7',
            'S/2023 S8',
            'S/2023 S9',
            'S/2023 S10',
            'S/2023 S11',
            'S/2023 S12',
            'S/2023 S13',
            'S/2023 S14',
            'S/2023 S15',
            'S/2023 S16',
            'S/2023 S17',
            'S/2023 S18',
            'S/2023 S19',
            'S/2023 S20',
            'S/2023 S21',
            'S/2023 S22',
            'S/2023 S23',
            'S/2023 S24',
            'S/2023 S25',
            'S/2023 S26',
            'S/2023 S27',
            'S/2023 S28',
            'S/2023 S29',
            'S/2023 S30',
            'S/2023 S31',
            'S/2023 S32',
            'S/2023 S33',
            'S/2023 S34',
            'S/2023 S35',
            'S/2023 S36',
            'S/2023 S37',
            'S/2023 S38',
            'S/2023 S39',
            'S/2023 S40',
            'S/2023 S41',
            'S/2023 S42',
            'S/2023 S43',
            'S/2023 S44',
            'S/2023 S45',
            'S/2023 S46',
            'S/2023 S47',
            'S/2023 S48',
            'S/2023 S49',
            'S/2023 S50',
            'S/2023 S51',
            'S/2023 S52',
            'S/2023 S53',
            'S/2023 S54',
            'S/2023 S55',
            'S/2023 S56',
            'S/2023 S57',
            'S/2023 S58',
            'S/2023 S59',
            'S/2023 S60',
            'S/2023 S61',
            'S/2023 S62',
            'S/2023 S63',
          ],
          [
            'Ariel',
            'Umbriel',
            'Titania',
            'Oberon',
            'Miranda',
            'Cordelia',
            'Ophelia',
            'Bianca',
            'Cressida',
            'Desdemona',
            'Juliet',
            'Portia',
            'Rosalind',
            'Belinda',
            'Puck',
            'Caliban',
            'Sycorax',
            'Prospero',
            'Setebos',
            'Stephano',
            'Trinculo',
            'Francisco',
            'Margaret',
            'Ferdinand',
            'Perdita',
            'Mab',
            'Cupid',
            'S/2025 U1',
            'S/2023 U1',
          ],
          [
            'Triton',
            'Nereid',
            'Naiad',
            'Thalassa',
            'Despina',
            'Galatea',
            'Larissa',
            'Proteus',
            'Halimede',
            'Psamathe',
            'Sao',
            'Laomedeia',
            'Neso',
            'Hippocamp',
            'S/2002 N5',
            'S/2021 N1',
          ],
          ['Charon','Nix','Hydra','Kerberos','Styx'],
        ];
      let descent = 0,
        i = 0,
        k = 0,
        m = 0,
        phase = 0,
        fly = 0,
        target = 0,
        zoom = 1,
        depth = 0,
        auto = false,
        time = 0,
        drag = null,
        W,
        H,
        small,
        tex,
        seed,
        prev = 0;
      // Equal-volume radii, km. Titan and Ganymede both outrank Mercury.
      const radii=[695700,2439.4,6051.8,6371.0084,3389.5,69911,58232,25362,24622,1188.3];
      // Different bodies have different reference levels. Do not conflate
      // model profiles, global means, surface temperatures and station records.
      const thermal = [
        [['光球底部','约 6,300'],['光球顶部','约 4,100'],['有效温度','约 5,500'],
          '光球是发出可见光的薄层。有效温度由太阳的亮度和大小推算。'],
        [['白天最高约','430'],['夜间可降至','−180'],['地表平均约','167'],
          '水星几乎没有空气。极地常年照不到阳光的坑底甚至低于 −223 °C。'],
        [['着陆点高温','约 470'],['高山低温','约 390'],['地表平均约','464'],
          '山顶比低地凉。这里列的是着陆点和高山的例子，昼夜温差很小。'],
        [['最高气温','56.7'],['最低气温','−89.2'],['平均气温约','15'],
          '最高纪录来自美国死亡谷，最低纪录来自南极东方站。两者都是气温。'],
        [['最高约','20'],['最低约','−153'],['地表平均约','−65'],
          '火星的空气很稀薄。阳光能晒热地面，热量也很容易散失。'],
        [['深处约10巴','约 60'],['高空0.1巴','约 −161'],['1巴平均约','−110'],
          '木星没有坚硬的地表。往云层深处走，气压变大，温度也升高。'],
        [['深处8–10巴','−18 至 2'],['高空0.1巴','约 −189'],['1巴平均约','−140'],
          '深处的数值来自雷暴可能形成的区域，那里比上方的冰晶云温暖。'],
        [['深处约10巴','约 −123'],['高空0.1巴','约 −220'],['1巴平均约','−195'],
          '气温随高度而变。有些地方可冷到约 −224 °C，比这里列的高空气温还低。'],
        [['深处约10巴','约 −123'],['高空0.1巴','约 −218'],['1巴平均约','−200'],
          '海王星是离太阳最远的行星。大气深处有来自星球内部的热量，比高空暖。'],
        [['较暖时约','−226'],['寒冷时约','−240'],['典型温度约','−230'],'在这么冷的地方，水冰像石头一样坚硬，氮气也会冻成冰。']
      ];
      function temperatures(j){
        const row=thermal[j];
        const heading=j===9?'地表温度示例':['光球温度','地表昼夜温度','地表温度示例','近地面气温','地表温度'][j]||'大气温度示例 · 1 巴接近地球海平面气压';
        return '<div class="weather"><div class="metatitle">'+heading+'（°C）</div>'+
          '<div class="readings">'+row.slice(0,3).map(([title,value])=>
            '<div><span>'+title+'</span><b>'+value+'</b></div>').join('')+
          '</div><div class="why">'+row[3]+'</div></div>';
      }
      function facts(j){
        const radius=radii[j], planets=radii.slice(1,9);
        const sizeRank=1+[...radii,2631.2,2574.76].filter(x=>x>radius).length;
        const planetRank=1+planets.filter(x=>x>radius).length;
        const ratio=j===3?'地球本身':('约为地球的 '+(radius/radii[3]).toFixed(j?2:1)+' 倍');
        const diameter=Math.round(radius*2).toLocaleString('zh-CN');

        if(j===9)return '<dl class="facts"><dt>平均直径</dt><dd>'+diameter+' 千米 · '+ratio+'</dd><dt>平均距日</dt><dd>约 59 亿千米 · 地球的 39.5 倍</dd><dt>天体分类</dt><dd>矮行星 · 比月球小</dd></dl>'+temperatures(j);
        return '<dl class="facts">'+
          '<dt>平均直径</dt><dd>'+diameter+' 千米 · '+ratio+'</dd>'+
          '<dt>距日顺序</dt><dd>'+(j?'从近到远第 '+j+' 颗':'太阳系中心的恒星')+'</dd>'+
          '<dt>直径排名</dt><dd>太阳系第 '+sizeRank+(j?' 大 · 行星第 '+planetRank+' 大':' 大')+'</dd>'+
          '</dl>'+temperatures(j);
      }
      // Each entry gives a compact label and, where measured, the basis for its abundances.
      const ingredients=[
        [
          ['氢、氦离子','稀薄的等离子体。元素比例因太阳活动和位置而异。'],
          ['氢、氦','气体在不同高度的电离程度不同。'],
          ['氢 91% · 氦 9%','按原子数，氢约 91%，氦约 9%，其他元素合计不足 1%。'],
          ['氢和氦为主','这里混合着氢、氦和少量较重元素，主要靠物质运动传热。'],
          ['氢、氦等离子体','氢和氦的比例随深度变化。'],
          ['氢核、氦核','中心的氢不断聚变成氦，越靠近中心，氢所占的质量比例通常越小。']
        ],
        [
          ['氧、钠、氢等','还有氦、钾等，粒子数量随时间和位置而变。'],
          ['硅酸盐岩石','岩石含硅、氧、镁等元素，各地成分不同。'],
          ['富镁的硅酸盐','根据表面岩石和内部模型推测，整层的配比仍不确定。'],
          ['液态铁合金','还可能混有硫、硅等较轻元素。'],
          ['固态铁合金','内核的大小由观测推算，尚不能直接测量。']
        ],
        [
          ['二氧化碳约96.5%','大气体积占比约为二氧化碳 96.5%、氮气 3.5%，还有微量其他气体。'],
          ['玄武岩类岩石','着陆点的岩石成分接近玄武岩，不能代表整层。'],
          ['硅酸盐为主','可能富含镁和铁，含量依赖内部模型。'],
          ['可能富含铁','金属核的具体成分还没有确定。']
        ],
        [
          ['氮气78% · 氧气21%','近地面干空气按体积约含氮气 78.08%、氧气 20.95%、氩气 0.93%。水汽另计。'],
          ['氧46.6% · 硅27.7%','按地壳元素质量估计，氧约 46.6%，硅约 27.7%。这里的氧大多结合在矿物里。'],
          ['氧44% · 镁22%','按元素质量估计，氧约 44%，镁约 22%，还有硅、铁等。'],
          ['液态铁镍合金','铁为主，还有镍和较轻元素。地核整体的比例不能直接套用在外核。'],
          ['固态铁镍合金','以铁为主，含镍及少量其他元素，比例仍在研究。']
        ],
        [
          ['二氧化碳约95%','大气体积占比约为二氧化碳 95.1%、氮气 2.6%、氩气 1.9%。'],
          ['玄武岩、铁氧化物','红色主要来自地表尘土中的铁氧化物，岩石成分因地而异。'],
          ['镁铁硅酸盐','以含镁、铁的硅酸盐矿物为主。'],
          ['铁、镍、硫等','除铁和镍外，还含硫等较轻元素，比例依赖地震模型。']
        ],
        [
          ['氢约90% · 氦约10%','可观测大气按体积约含氢气 90%、氦气 10%，另有少量甲烷等。'],
          ['氨冰、水等','云中凝结物随高度改变，周围气体仍以氢和氦为主。'],
          ['高压氢、氦','以氢为主，深层比例不能用云顶测量值代替。'],
          ['金属态氢、氦','氢在巨大压力下导电，并未变成铁。'],
          ['氢、氦与重元素','重元素的浓度可能向中心逐渐升高。']
        ],
        [
          ['氢约96% · 氦约3%','大气体积占比估计为氢气约 96%、氦气约 3%，氦含量的不确定性较大。'],
          ['氨冰晶等','不同高度可能有不同的凝结物，氨冰不是全部大气。'],
          ['高压氢、氦','氦可能从氢中分离、下沉，使浓度随深度改变。'],
          ['金属态氢、氦','主要是高压下能导电的氢，同时混有氦。'],
          ['岩石、冰类与氢氦','可能是重元素与氢、氦混合的区域。']
        ],
        [
          ['氢82.5% · 氦15.2%','大气按体积估计，氢气约 82.5%、氦气约 15.2%、甲烷约 2.3%。甲烷随高度和纬度变化。'],
          ['甲烷冰晶','甲烷只是大气的一小部分，云里的冰晶含量与气体占比不同。'],
          ['水、氨、甲烷等','这是内部模型的一种解释，也可能混有大量岩石成分。'],
          ['岩石与冰类物质','这是一种可能的组合，核心大小和材料比例仍在研究。']
        ],
        [
          ['氢约80% · 氦约19%','大气按体积估计，氢气约 80%、氦气约 19%、甲烷约 1.5%。各项为独立近似值。'],
          ['甲烷冰晶等','云中的凝结物随气压和温度变化。'],
          ['水、氨、甲烷等','深层可能混有岩石物质，配比取决于所用模型。这里的冰类物质可能处于超临界状态。'],
          ['岩石与冰类物质','还可能含金属，探测器没有直接取样。']
        ]
      ];
      function composition(j,n){
        const [,detail]=ingredients[j][n];
        return '<div class="mix"><b>组成与含量</b>　'+detail+'</div>';
      }
      $('#factlinks').innerHTML='NASA 数据表 · '+['sun','mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'].map((slug,n)=>
        '<a target="_blank" rel="noopener" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/'+slug+'fact.html">'+data[n][0]+'</a>').join(' · ');
      if(typeof document.querySelectorAll==='function') document.querySelectorAll('dialog a').forEach(a=>{a.target='_blank';a.rel='noopener'});
      const layers = () => data[i][8].split('/'),
        last = () => layers().length + 1,
        isMoon = () => k > last(),
        names = ['', '', '', '', '', '木卫', '土卫', '天卫', '海卫', '冥卫'],
        cn = '一二三四五六七八九十',
        mn = j =>
          (i > 4 && j < 10 ? names[i] + cn[j] + ' · ' : '') + moons[i][j];
      $('footer').innerHTML = data
        .map(
          (a, j) =>
            '<button onclick="travel(' +
            j +
            ')" style="--c:#' +
            a[3] +
            ';--s:' +
            [23, 11, 15, 16, 13, 23, 20, 17, 17, 10][j] +
            'px">' + (hasRings(j)
              ? '<i class="ring-icon"><canvas id="ring-icon-'+j+'" width="110" height="110"></canvas></i>'
              : '<i></i>') +
            art(j) +
            '</button>'
        )
        .join('');
      const summaries = [
  [
    "太阳外面有一圈很淡的光。日全食时，月亮遮住太阳的亮面，我们就能看清它。",
    "这里有一层薄薄的热气，有些地方会向上喷出细长的气柱。",
    "我们看到的阳光大多从这里发出。比周围凉一点的地方，看起来像黑点。",
    "热的物质往上升，凉下来又往下沉，像锅里翻滚的热汤。",
    "光走一小段就被吸收，再从别处发出来。热量就这样慢慢往外传。",
    "小小的氢原子核在这里合成氦原子核，放出让太阳发光发热的能量。"
  ],
  [
    "这里的空气稀薄极了，里面的小颗粒要飞很远才可能碰到另一个。",
    "水星冷下来时会缩小。外壳被挤出了大陡坡，像苹果皮起了皱。",
    "这里的岩石曾经热得化成岩浆，流到地面上，冷却后铺成了平原。",
    "热得化成液体的金属在这里流动，让水星像一块小磁铁。",
    "水星慢慢变凉，最中间的一部分铁可能已经凝成了坚硬的球。"
  ],
  [
    "厚厚的空气像一床大棉被，把热量留在金星上，连夜里也很热。",
    "火山喷出的熔岩向四周流，凉下来就变成了大片平坦的岩石。",
    "这里有些岩石会热得化成岩浆，顺着裂缝往上走。",
    "金星小时候，重的金属慢慢往下沉。科学家猜，它们聚到了星球中心。"
  ],
  [
    "这层空气包着地球。我们呼吸的空气、天上的云和吹来的风都在这里。",
    "脚下的土地和大海的底部，都在这层薄薄的岩石外壳上。",
    "这里的岩石大多是硬的。过上几百万年，也能像很稠的糖浆那样慢慢移动。",
    "这里有滚烫的铁水在流动。它让地球像一块大磁铁，指南针才能指方向。",
    "地球中心非常热，可四面八方的压力太大，铁被紧紧挤在一起，仍然是固体。"
  ],
  [
    "这里的空气很稀薄。刮大风时，扬起的沙尘能盖住大半个火星。",
    "地面上有弯弯曲曲的古老河道，告诉我们这里很久以前有水流过。",
    "火星上巨大的火山，曾经从这层岩石里得到滚烫的岩浆。",
    "火星也会地震。科学家听了震动传来的信号，发现中心至少有一部分像铁水。"
  ],
  [
    "有些带电的小颗粒撞到高空的气体，就会点亮南北两端的极光。",
    "一股风往东吹，另一股往西吹，把云拉成一条条深浅不同的彩带。",
    "越往下，氢就挤得越紧，慢慢变得像液体。这里找不到一条清楚的海岸线。",
    "这里的压力大得惊人，把氢挤到能像金属电线一样让电流通过。",
    "较重的物质可能散在中心周围，像墨水在水里慢慢散开，边界很难找到。"
  ],
  [
    "越往下，头顶的气体就越多，压在身上的力量也越来越大。",
    "云里藏着小小的冰晶。大风把云拉成长带，绕着土星一圈又一圈。",
    "这里可能会下奇怪的雨。雨滴是氦变成的小液滴，和地球上的水滴不同。",
    "这里的氢被挤得能导电。它不停地流动，让土星也像一块大磁铁。",
    "土星里面轻轻一颤，外面的光环也会出现波纹。科学家靠这些波纹研究深处。"
  ],
  [
    "空气里的甲烷吸收了一些红光。剩下的光让天王星看起来蓝中带绿。",
    "这里冷得连甲烷也能冻成小冰晶，聚在一起就成了云。",
    "名字里有个“冰”字，里面却很烫。水和氨等物质被紧紧挤着，还能流动。",
    "这里可能藏着岩石。科学家通过它拉动飞船的力量，猜测里面有什么。"
  ],
  [
    "这里的风快得惊人，能把高空的云吹得飞快。",
    "看看一朵亮云过一会儿跑到了哪里，就能猜出高空的风有多快。",
    "这里又热又挤。热量从深处往外跑，给上方的风暴提供能量。",
    "科学家猜，最里面可能有很热的岩石。究竟还藏着什么，大家还在研究。"
  ]
];
      const profiles = [
  [
    "日冕一直包围着太阳。日全食时，月亮遮住亮面，我们就能看见它的银白色光芒。",
    "细长的热气会从这里向上喷起，像一片跳动的草丛。",
    "太阳黑子就在这里。它们比周围温度低，所以看起来更暗。",
    "从上方看，翻滚的物质会在亮面留下许多小颗粒。",
    "光在这里走走停停，穿过这一带比从太阳飞到地球慢得多。",
    "我们感到的阳光和温暖，最初的能量就来自这里。"
  ],
  [
    "太阳风和小陨石碰到地面，会把一些原子撞到太空中。",
    "水星冷却收缩时，外壳被挤出了长长的陡崖。",
    "早期部分岩石曾经熔化，岩浆喷到地面形成平原。",
    "液态金属的运动帮助水星产生了微弱的磁场。",
    "这里用约 1,000 千米的半径展示一种研究模型。"
  ],
  [
    "浓密的淡黄色云层含有硫酸小液滴。",
    "雷达能穿过云层，帮助科学家画出火山和高原。",
    "局部岩石熔化时，岩浆可能沿裂缝升到地表。",
    "这个推测来自金星的大小、质量以及它与地球的相似之处。"
  ],
  [
    "云、雨和风大多出现在最靠近地面的那一层空气里。",
    "地壳和最上部的坚硬地幔连在一起，组成移动的板块。",
    "它从地壳下方一直延伸到地下约 2900 千米，是地球最厚的一层。",
    "这个磁场让许多来自太阳的带电粒子绕开地球。",
    "地震波穿过它时会改变速度，让科学家能探测到它。"
  ],
  [
    "沙尘被卷到高空，有时能让整颗星球变得雾蒙蒙的。",
    "古老的河谷像刻在岩石上的线，记录着流水的足迹。",
    "内部热量向外传递时，这里的岩石也会缓慢移动。",
    "地震波遇到不同材料会改变路线，帮助我们推测核心的大小。"
  ],
  [
    "带电粒子撞上高空的气体，会让木星两极亮起极光。",
    "不同方向的风把云拉成长条，巨大的风暴在云带间旋转。",
    "沿途不会碰到坚硬的地板，周围的压力却会越来越大。",
    "这里说的金属指的是导电性质，氢仍然可以流动。",
    "重元素向外逐渐减少，范围仍在研究。"
  ],
  [
    "飞船越往深处走，上方压着的气体就越多。",
    "不同高度的云反射阳光，让土星看起来有深浅不同的条纹。",
    "较重的氦滴向下沉时，还会释放一些能量。",
    "导电物质在行星内部流动，能帮助产生磁场。",
    "环震研究提示，混合区可能延伸到土星半径的约六成。"
  ],
  [
    "甲烷吸收部分红光，剩下的光让星球显出蓝绿色。",
    "这些云和地球的水云不同，形成它们需要非常低的温度。",
    "这里的“冰”指材料成分，高压下可能是含离子的热流体。",
    "科学家用飞船测到的引力来推测哪些物质聚在深处。"
  ],
  [
    "即使离太阳很远，这里的大气仍会出现猛烈的风暴。",
    "追踪亮云移动的距离，就能估算高空的风速。",
    "高温高压下可能出现能导电的离子流体。",
    "我们还没有直接看过它，只能借助质量和引力等线索推测。"
  ]
];
      // Radial coordinates use the same equal-volume radius as the fact card.
      // A null outer boundary means that the atmosphere has no fixed edge.
      const boundaries = [
        [null,1+2500/radii[0],1,1-500/radii[0],.713,.25],
        [null,1,1-35/radii[1],2020/radii[1],1000/radii[1]],
        [null,1,1-20/radii[2],3150/radii[2]],
        [null,1,1-35/radii[3],3480/radii[3],1220/radii[3]],
        [null,1,1-50/radii[4],1680/radii[4]],
        [null,1,1-60/radii[5],.75,.23],
        [null,1,1-125/radii[6],.54,.25],
        [1,1,.80,.20],
        [1,1,.78,.18]
      ];
      const materials = [
        ['corona','flare','sunlight','convection','radiance','fusion'],
        ['gas','crust','rock','molten','solid'],
        ['cloud','crust','rock','alloy'],
        ['gas','crust','rock','molten','solid'],
        ['gas','crust','rock','molten'],
        ['gas','cloud','hydrogen','metal','fuzzy'],
        ['gas','cloud','hydrogen','metal','fuzzy'],
        ['gas','cloud','ice','mixed'],
        ['gas','cloud','ice','mixed']
      ];
      const values = [
        ['向外延伸，无固定边缘','薄层示意','厚约 500 千米','半径的外侧约 29%','约占半径 46%','半径约占 25%'],
        ['极稀薄，无固定边缘','厚约 35 千米','厚约 384 千米','金属核总半径约 2,020 千米 · 83%','模型半径约 1,000 千米'],
        ['硫酸云约在地面上方 50–70 千米','模型厚度约 20 千米','厚约 2,882 千米 · 48%','半径约 3,150 千米 · 52%'],
        ['越往外越稀薄','大陆示例约 35 千米','厚约 2,856 千米 · 45%','厚约 2,260 千米','半径约 1,220 千米'],
        ['越往外越稀薄','模型厚度约 50 千米','厚约 1,660 千米','半径约 1,680 千米 · 50%'],
        ['没有固体表面','薄云带 · 高度随位置变化','模型厚度约占半径 25%','模型厚度约占半径 52%','中央富集区示意 · 无硬边界'],
        ['没有固体表面','多层云系 · 厚度随位置变化','模型厚度约占半径 46%','模型厚度约占半径 29%','中央约 25% 半径 · 外侧仍混合'],
        ['模型厚度约占半径 20%','大气中的薄云层','模型厚度约占半径 60%','模型半径约占 20%'],
        ['模型厚度约占半径 22%','大气中的薄云层','模型厚度约占半径 60%','模型半径约占 18%']
      ];
      // Pluto's interior is a teaching model. The ice/rock transition is illustrative.
      ingredients.push([['以氮气为主','还有少量甲烷和一氧化碳。'],['氮冰与水冰','不同地方还有甲烷冰和一氧化碳冰。'],['水冰为主','冰层底部是否有液态水仍在研究中。'],['可能以岩石为主','还没有探测器进入这里取样。']]);
      summaries.push(['稀薄的气体包围着冥王星。','山由水冰撑起，平原上的氮冰却能慢慢流动。','冰层之下会有一片海吗？科学家还在寻找证据。','较重的岩石可能藏在最里面。']);
      profiles.push(['逆光拍摄时，边缘能看见蓝色薄雾。','这里的氮冰像地球上的冰川一样移动。','地表裂缝或许记录了内部温度的变化。','图中的大小只是模型推测。']);
      boundaries.push([null,1,.99,.72]);
      materials.push(['gas','frost','waterIce','stone']);
      values.push(['很稀薄','表面局部放大','厚度未确定','内部模型示意']);
      const shells=profiles.map((group,j)=>{
        const parts=data[j][8].split('/');
        return group.map((note,n)=>{
          const [name,detail]=parts[n].split('|');
          const outer=boundaries[j][n],inner=boundaries[j][n+1]??0;
          // Methane clouds are embedded in the envelope, not a separate mantle.
          const embedded=(j===7||j===8) && n===1;
          return {name,detail:detail+note,summary:summaries[j][n],
            outer:outer??inner,inner:(j===7||j===8)&&n===0?boundaries[j][2]:embedded?1:inner,
            material:materials[j][n],measure:values[j][n],inset:n<(j===0?3:2)};
        });
      });
      function callout(n, count) {
        const spacing = Math.min(small ? 121 : 132, H*(small ? .312 : .54)/(count-1));
        return {
          x: W*(small ? .585 : .763),
          y: H*(small ? .246 : .425) + (n-(count-1)/2)*spacing
        };
      }
      function layoutLegend(){
        const panel = $('#legend');
        if (k < 2 || isMoon()) {
          panel.innerHTML = '';
          main.style.minHeight='';
          main.classList.remove('annotated');
          return;
        }
        const parts = shells[i];
        panel.innerHTML = parts.map((part,n) => {
          if(i && !n)return "";const pt = callout(n-(i?1:0),parts.length-(i?1:0));
          const style = 'left:'+pt.x+'px;top:'+pt.y+'px;width:'+(W-pt.x-W*.012)+'px';
          return '<button style="'+style+'" aria-pressed="'+(k===n+2)+
            '" onclick="step('+(n+2)+')"><strong>'+part.name+
            '</strong><em>'+part.summary+'</em><span>'+ingredients[i][n][0]+'</span></button>';
        }).join('');
        const rows=Array.from(panel.children||[]);
        if(rows.length){
          let gap=0;
          for(let j=1;j<rows.length;j++)gap=Math.max(gap,(rows[j].offsetHeight+rows[j-1].offsetHeight)/2+5);
          const need=Math.ceil(gap*(rows.length-1)/(small?.312:.54));
          const min=small?(W<=375?1240:1130):W<=1000?825:760;
          main.style.minHeight=Math.max(min,need)+'px';
        }
      }
      function show() {
        layoutLegend();
        prepare();
        $('section').scrollTop=0;
        $('section').classList.toggle('earthHome',i===3 && k===0);
        const celestia=(!isMoon()&&[6,7,9].includes(i))||(isMoon()&&i>3&&surfaceMaps[i+'m'+m]);
        $('#credits').textContent=celestia?'Celestia · 合成贴图及授权见数据来源':isMoon()&&i>3?'外观示意 · 无实测贴图':'贴图 · Solar System Scope / CC BY 4.0 · 球面投影';
        $('#credits').href=celestia?'https://github.com/CelestiaProject/CelestiaContent':isMoon()&&i>3?'https://ssd.jpl.nasa.gov/sats/':'https://www.solarsystemscope.com/textures/';
        let a = data[i],
          mood = isMoon(),
          deep = k >= 2 && !mood,
          part = deep ? layers()[k - 2].split('|') : [],
          satellites = moons[i].length,
          next = data[(i + 1) % data.length][0];
        $('section').innerHTML =
          '<label>' + String(i+1).padStart(2,'0') + ' / '+data.length+'　·　' +
          a[1] +
          '　' +
          (mood ? '卫星' : a[2]) +
          '</label><h1 style="' +
          (mood ? 'font-size:clamp(23px,3vw,36px)' : '') +
          '">' +
          (mood ? mn(m) : art(i)) +
          '</h1>' +
          (mood
            ? '<select aria-label="选择卫星" onchange="pick(+this.value)">' +
              moonOptions()+'</select>'+moonStory(i,m)+moonCaption()
            : '<h2>' +
              (deep ? part[0]+'<small class="measure">'+shells[i][k-2].measure+'</small>' : a[k ? 6 : 4]) +
              '</h2>' +
              (deep
                ? '<div id="steps">' +
                  layers()
                    .map(
                      (x, j) => i && !j ? '' :
                        '<button onclick="step(' +
                        (j + 2) +
                        ')" class="' +
                        (j === k - 2 ? 'on' : '') +
                        '">' +
                        x.split('|')[0] +
                        '</button>'
                    )
                    .join('') +
                  '</div>'
                : '') +
              '<p>' +
              (deep ? shells[i][k-2].detail : a[k ? 7 : 5]) +
              '</p>'+(deep?composition(i,k-2):facts(i))) +
          '<div class="route"><div class="row">' + (k || i
            ? '<button id="back" aria-label="后退" onclick="back()">←</button>'
            : '') +
          '<button id="go" onclick="advance()">' +
          (!k ? '拉近观察' : k===1 ? '查看内部结构' :
            deep && satellites ? '探索卫星' : '飞往' + next) +
          '　→</button></div><nav aria-label="观测层级">' +
          [
            '远观',
            '近看',
            '剖面',
            ...(moons[i].length ? ['卫星名录 ' + moons[i].length] : []),
          ]
            .map(
              (x, j) =>
                '<button class="' +
                ((mood ? 3 : Math.min(k, 2)) === j ? 'active' : '') +
                '" aria-current="'+((mood ? 3 : Math.min(k, 2)) === j ? 'step' : 'false')+'" onclick="step(' +
                (j === 3 ? last() + 1 : j) +
                ')">' +
                x +
                '</button>'
            )
            .join('') +
          '</nav>' + (mood ? '' : excursions(i)) + '</div>';
        $('footer').childNodes.forEach((b, j) =>
          b.classList.toggle('active', j === i)
        );
        $('#hint').textContent = deep
          ? (i===0?'内部模型 · 局部放大':'内部结构 · 局部放大')
          : mood
            ? (i===3||surfaceMaps[i+'m'+m]?'↔　拖动卫星旋转':'↔　拖动旋转 · 模拟外观')
            : '↔　拖动星球旋转';
        time = performance.now();
      }
      function excursions(planet){
        const links=[];
        if(planet>=1&&planet<=5)links.push(['airKey','大气观测','openAir()','M2 9a10 10 0 0 1 16 0M4 12a8 8 0 0 1 12 0M6 15a6 6 0 0 1 8 0']);
        if(planet===3)links.push(
          ['landingKey','降落喜马拉雅','window.journey.enter()','M1 16 8 4l4 7 2-4 5 9ZM5 9l3 1 2-2'],
          ['meteorKey','冷湖流星雨','openMeteors()','M1 14 7 11 10 5 11 11 17 12 11 14 9 19 7 15ZM13 7l5-5M15 9l4-4M6 7l4-5'],
          ['gravityKey','重力实验室','openGravity()','M7 2h6M8 2v5l-5 9q0 2 2 2h10q2 0 2-2l-5-9V2M6 12h8']);
        if(planet===4)links.push(
          ['vallesKey','探测水手谷','enterValles()','M1 5h5l3 10h2l3-10h5M1 9h3l2 7m13-7h-3l-2 7'],
          ['olympusKey','奥林匹斯山','openOlympus()','M1 16 7 6h6l6 10ZM7 9l3 2 3-2']);
        if(planet===9)links.push(['iceKey','寻找汤博区','showHeart()','M10 17 3 10C-2 4 6 0 10 6c4-6 12-2 7 4Z']);
        return links.length?'<div class="excursions" role="group" aria-label="更多探索">'+links.map(([id,label,action,icon])=>
          '<button id="'+id+'" onclick="'+action+'"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+icon+'"/></svg><span>'+label+'</span></button>'
        ).join('')+'</div>':'';
      }
      function pick(j) {
        m = j;
        titanSurface=false;
        phase = tilt = 0;
        show();
      }
      function step(n) {
        if (fly) return;
        let old = isMoon(),
          prior = k;
        if(i && n===2)n=3;
        k = n;
        if (old !== isMoon()) {
          if(isMoon()){m=featured[i]?.[0]??0;titanSurface=false}
          phase = tilt = 0;
          zoom = 0.4;
        }
        if (n >= 2 && !isMoon() && (prior < 2 || old)) {
          viewTilt=.43; viewTurn=0;
          descent=performance.now();
        }
        if (n < 2 || isMoon()) descent = 0;
        show();
      }
      function advance() {
        if (k < 2) step(k + 1);
        else if (!isMoon() && moons[i].length) step(last()+1);
        else travel((i + 1) % data.length);
      }
      function back() {
        if (k) step(isMoon() ? 2 : k>=2 ? 1 : 0);
        else travel(i - 1);
      }
      function travel(j) {
        if (fly) return;
        if (j === i) return step(0);
        getMap(j);
        target = j;
        fly = performance.now();
        main.classList.add('flying');
        $('#notice').textContent = '正在飞往　' + data[j][0];
        if(sound)theme(j);
        
      }
      $('#auto').onclick = () => {
        auto = !auto;
        $('#auto').textContent = auto ? '暂停航行' : '自动航行';
        time = performance.now();
      };
      let tilt = 0,
        extra = 1;
      can.onpointerdown = e => {
        if(voyage.mode)return pointerSpace(e,'down');
        drag = [e.clientX, e.clientY];
        can.setPointerCapture(e.pointerId);
      };
      can.onpointermove = e => {
        if(voyage.mode)return pointerSpace(e,'move');
        if (drag && !fly) {
          const dx=e.clientX-drag[0], dy=e.clientY-drag[1];
          if (k>=2 && !isMoon()) {
            viewTurn=Math.max(-.24,Math.min(.24,viewTurn+dx*.003));
            viewTilt=Math.max(.28,Math.min(.57,viewTilt+dy*.003));
          } else {
            phase += dx / Math.max(390,W*.72);
            tilt = (tilt - dy*.008) % T;
          }
          drag = [e.clientX, e.clientY];
          time = performance.now();
        }
      };
      can.onpointerup = can.onpointercancel = can.onlostpointercapture = e => {
          if(voyage.mode)return pointerSpace(e,e.type==='pointerup'?'up':'cancel');
          drag=null;
        };
      can.onwheel = e => {
        if(voyage.mode){e.preventDefault();if(voyage.mode==='orbit')zoomBy(Math.exp(-e.deltaY*.0015));return}
        if (k === 1 && !fly) {
          e.preventDefault();
          extra = Math.max(
            closeGlobe(i,isMoon())?Math.min(.8,limitRadius(i,false,tilt,true)/limitRadius(i,false,tilt)):.8,
            Math.min(1, extra * Math.exp(-e.deltaY * 0.001))
          );
          time = performance.now();
        }
      };
      const rnd = () =>
          (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
        noise = new Float32Array(65536);
      seed = 17;
      for (let j = 0; j < 65536; j++) noise[j] = rnd() - 0.5;
      function f(x, y) {
        let a = x | 0,
          b = y | 0,
          u = x - a,
          v = y - b,
          h = (a + b * 256) & 65535;
        u = u * u * (3 - 2 * u);
        v = v * v * (3 - 2 * v);
        return (
          (noise[h] * (1 - u) + noise[(h + 1) & 65535] * u) * (1 - v) +
          (noise[(h + 256) & 65535] * (1 - u) + noise[(h + 257) & 65535] * u) *
            v
        );
      }
      const continents = [
        [234, 103, 116, 56],
        [239, 154, 62, 37],
        [270, 198, 38, 24],
        [329, 265, 65, 55],
        [305, 337, 35, 66],
        [296, 386, 15, 28],
        [384, 55, 42, 44],
        [537, 218, 70, 60],
        [574, 263, 43, 86],
        [528, 133, 49, 39],
        [685, 101, 178, 57],
        [728, 157, 91, 42],
        [640, 172, 48, 34],
        [732, 195, 26, 39],
        [794, 322, 56, 40],
        [827, 228, 23, 30],
      ];
      function texture(i, m = 0, moon = false) {
        let p = moon ? 9 : i,
          buf = document.createElement('canvas');
        buf.width = 1024;
        buf.height = 512;
        let b = buf.getContext('2d'),
          im = b.createImageData(1024, 512),
          d = im.data;
        seed = 43 + i * 1000 + m;
        let base =
          p === 9
            ? !moon ? [207,174,148] : i === 5 && m === 0
              ? [241, 193, 77]
              : i === 6 && m === 5
                ? [233, 157, 54]
                : i === 5 && m === 1
                  ? [206, 181, 146]
                  : i === 6 && m === 1
                    ? [206, 224, 241]
                    : i === 4
                      ? [148, 119, 100]
                      : [152 + rnd() * 38, 150 + rnd() * 36, 145 + rnd() * 40]
            : [
                0,
                [169, 157, 144],
                [241, 187, 104],
                0,
                [215, 104, 59],
                [223, 189, 153],
                [236, 211, 161],
                [142, 219, 230],
                [75, 143, 222],
              ][p];
        for (let y = 0; y < 512; y++)
          for (let x = 0; x < 1024; x++) {
            let h = (x + y * 1024) * 4,
              u = x / 64,
              v = y / 64 + p * 9 + m * 0.31,
              a = f(u, v),
              q =
                a +
                0.56 * f(u * 2, v * 2) +
                0.29 * f(u * 4, v * 4) +
                0.18 * f(u * 8, v * 8) +
                0.1 * f(u * 16, v * 16),
              r = f(u * 31, v * 31),
              s = q * 93 + r * 30 + (rnd() - 0.5) * 16,
              col = base;
            if (p === 0) {
              let t =
                f(u * 7 + q * 3, v * 7 + a * 3) * 0.55 +
                f(u * 16 + q, v * 16 + q) * 0.35 +
                r * 0.26 +
                q * 0.42 +
                (rnd() - 0.5) * 0.3;
              col = [255 + t * 65, 135 + t * 166, 25 + t * 83];
              s = 0;
            }
            if (p === 3) {
              let X = x + q * 26,
                Y = y + r * 8 + q * 21;
              let land = continents.some(
                ([cx, cy, w, h]) =>
                  ((X - cx) / w) ** 2 + ((Y - cy) / h) ** 2 < 1
              );
              col = land ? [113 + q * 75, 136, 76] : [14, 73, 147];
              if (land && y > 176 && y < 228 && x > 438 && x < 640)
                col = [196, 165, 114];
              if (
                Math.abs(y - 256) > 200 + q * 44 ||
                f(u * 2 + q, v * 5 + a) + q * 0.6 > 0.32
              )
                col = [225, 237, 247];
              s *= 0.6;
            }
            if (p === 4 && Math.abs(y - 256) > 211 + q * 40)
              col = [233, 222, 211];
            if (p === 2 || (p >= 5 && p <= 8)) {
              let t = y + q * (p === 2 ? 57 : p === 5 ? 7 : 3),
                band =
                  Math.sin(t * 0.115) +
                  0.5 * Math.sin(t * 0.31) +
                  0.2 * Math.sin(t * 1.1) +
                  Math.sin(t * 0.049);
              s = band * [0, 0, 10, 0, 0, 24, 12, 3, 8][p] + s * 0.21;
              if (p === 5) {
                let e = Math.hypot((x - 550) / 39, (y - 318) / 16) + q * 0.23;
                if (e < 1.2) {
                  col = [215, 114, 70];
                  s = 25 * Math.sin(e * 18) + q * 48;
                }
              }
            }
            for (let j = 0; j < 3; j++) d[h + j] = col[j] + s;
            d[h + 3] = 255;
          }
        b.putImageData(im, 0, 0);
        if (p === 1 || (p === 9 && !(i === 6 && m === 5)) || p === 0 || p === 4)
          for (let j = 0; j < (p === 0 ? 15 : 1500); j++) {
            let x = rnd() * 1024,
              y = p === 0 ? 210 + rnd() * 95 : rnd() * 512,
              R = p === 0 ? 2 + rnd() * 7 : 1 + Math.pow(rnd(), 7) * 15;
            let grad = b.createRadialGradient(x, y, 0, x, y, R);
            grad.addColorStop(0, p === 0 ? '#411403' : '#10070730');
            grad.addColorStop(0.73, '#200d0933');
            grad.addColorStop(0.83, '#fff4db60');
            grad.addColorStop(1, '#0000');
            b.fillStyle = grad;
            b.fillRect(x - R, y - R, 2 * R, 2 * R);
          }
        return buf;
      }
      function fit() {
        W = main.clientWidth;
        H = main.clientHeight;
        small = W <= 720;
        let scale = Math.min(devicePixelRatio, 2.5);
        can.width = W * scale;
        can.height = H * scale;
        c.setTransform(can.width / W, 0, 0, can.height / H, 0, 0);
        layoutLegend();
      }
      new ResizeObserver(fit).observe(main);
      fit();
      function circle(x, y, r, color) {
        c.beginPath();
        c.arc(x, y, r, 0, T);
        c.fillStyle = color;
        c.fill();
      }
      function halo(r, color) {
        let a = c.createRadialGradient(0, 0, r * 0.38, 0, 0, r);
        a.addColorStop(0, color);
        a.addColorStop(1, '#0000');
        circle(0, 0, r, a);
      }
      const cache = new Map(),
        stars = Array.from({ length: 1120 }, () => [
          Math.random(),Math.random(),Math.random(),
          Math.random()<.30 ? 6500+Math.random()*7800 : 0, Math.random()*T
        ]),
        files = [
          'sun',
          'mercury',
          'venus_atmosphere',
          'earth_daymap',
          'mars',
          'jupiter',
          'saturn',
          'uranus',
          'neptune',
          'pluto',
          'moon',
        ],
        sizes = [8, 8, 4, 8, 8, 8, 8, 2, 2, 0, 8];
      // Stretch the darker tones in the New Horizons composite, keeping the ice near neutral.
      function showHeart(){
        const panel=$('#heart');
        panel.querySelector('img').src='moons/tombaugh.jpeg';
        panel.querySelector('input').checked=false;
        panel.showModal()
      }
      let plutoDisplay,uranusDisplay;
      // Independent local sources. Neither image depends on fetch or pixel readback.
      function loadUranus(ob){
        const base=new Image(),clouds=new Image();
        let pending=2;
        function refresh(){
          pending--;
          if(!base.naturalWidth&&!clouds.naturalWidth){ob.failed=!pending;return}
          const primary=base.naturalWidth?displayMap(7,base):clouds;
          ob.pic=primary;ob.res=primary.width;ob.loaded=true;
          ob.opal=!!clouds.naturalWidth;
          if(!pending&&base.naturalWidth&&clouds.naturalWidth&&primary!==base){
            // No extrapolated bands over the unobserved southern hemisphere.
            const layer=document.createElement('canvas');
            layer.width=clouds.width;layer.height=clouds.height;
            const m=layer.getContext('2d'),ctx=primary.getContext('2d');
            m.drawImage(clouds,0,0);
            const mask=m.createLinearGradient(0,0,0,layer.height);
            mask.addColorStop(0,'#0009');mask.addColorStop(.32,'#000d');
            mask.addColorStop(.57,'#000b');mask.addColorStop(.725,'#0000');
            m.globalCompositeOperation='destination-in';m.fillStyle=mask;
            m.fillRect(0,0,layer.width,layer.height);
            ctx.save();ctx.filter='none';ctx.imageSmoothingQuality='high';
            ctx.drawImage(layer,0,0,primary.width,primary.height);ctx.restore();
          }
          drawStop(7,ob.pic);updateRingIcon(7,ob);
          if(i===6)thumb();
        }
        base.onload=base.onerror=clouds.onload=clouds.onerror=refresh;
        base.src=localMaps[7];clouds.src='air/uranus-opal.png';
      }
      function displayMap(j,pic){
        if(j!==7&&j!==9)return pic;
        if(j===7&&uranusDisplay)return uranusDisplay;
        if(j===9&&plutoDisplay)return plutoDisplay;
        // Browsers can display file: images even when they forbid reading pixels.
        try {
          if(j===9&&!pic.src.startsWith('file:'))return enhancePluto(pic);
          const out=document.createElement('canvas');
          out.width=pic.naturalWidth;out.height=pic.naturalHeight;
          const ctx=out.getContext('2d');
          ctx.filter=j===7?'saturate(245%) contrast(124%) brightness(91%)':'contrast(118%) brightness(96%) saturate(155%)';
          ctx.drawImage(pic,0,0);
          if(j===7)uranusDisplay=out;else plutoDisplay=out;
          return out;
        } catch {return pic}
      }
      function enhancePluto(pic){
        if(plutoDisplay)return plutoDisplay;
        const out=document.createElement('canvas');out.width=pic.width;out.height=pic.height;
        const ctx=out.getContext('2d');ctx.drawImage(pic,0,0);
        const pixels=ctx.getImageData(0,0,out.width,out.height),a=pixels.data;
        for(let k=0;k<a.length;k+=4){
          const y=(a[k]*.2126+a[k+1]*.7152+a[k+2]*.0722),tone=(y-147)*1.18+141;
          const chroma=1.12+1.03*Math.max(0,1-y/230);
          // Draw out the reddish, dark equatorial terrain without tinting the ice.
          const rust=Math.min(1,Math.max(0,(162-y)/74))*Math.min(1,Math.max(0,(a[k]-a[k+2])/17));
          a[k]=tone+(a[k]-y)*chroma+21*rust;a[k+1]=tone+(a[k+1]-y)*chroma-12*rust;a[k+2]=tone+(a[k+2]-y)*chroma+2*rust;
        }
        ctx.putImageData(pixels,0,0);return plutoDisplay=out;
      }
      const localMaps={1:'air/mercury.jpeg',2:'air/venus.jpeg',3:'earth/earth.jpeg',4:'air/mars.jpeg',5:'air/jupiter.jpeg',6:'air/saturn.jpeg',7:'air/uranus.jpeg',8:'air/neptune.jpeg',9:'moons/pluto.jpeg',10:'moons/moonMap.jpeg'};
      const surfaceMaps={"6m0":["moons/mimas.jpeg",null],"4m0":["moons/phobos.jpeg","moons/phobos.cmod"],"4m1":["moons/deimos.jpeg","moons/deimos.cmod"],"5m0":["moons/io.jpeg",null],"5m1":["moons/europa.jpeg",null],"5m2":["moons/ganymede.jpeg",null],"5m3":["moons/callisto.jpeg",null],"6m1":["moons/enceladus.jpeg",null],"6m5":["moons/titan-clouds.jpeg",null],"6m5surface":["moons/titan.png",null],"6m7":["moons/iapetus.jpeg",null],"7m0":["moons/ariel.jpeg",null],"7m1":["moons/umbriel.jpeg",null],"7m4":["moons/miranda.jpeg",null],"8m0":["moons/triton.jpeg",null],"9m0":["moons/charon.jpeg",null],"9m1":["moons/nix.jpeg","moons/nix.cmod"],"9m2":["moons/hydra.jpeg","moons/hydra.cmod"]};
      let titanSurface=false;
      const featured={6:[1,5,7,0],7:[4,0,1],8:[0],9:[0,1,2]};
      function moonOptions(){
        const priority=featured[i]||[], all=moons[i].map((_,j)=>j);
        const options=ids=>ids.map(j=>'<option value="'+j+'" '+(j===m?'selected':'')+'>'+mn(j)+'</option>').join('');
        return priority.length?'<optgroup label="影像精选">'+options(priority)+'</optgroup><optgroup label="其他卫星">'+options(all.filter(j=>!priority.includes(j)))+'</optgroup>':options(all);
      }
      function showCrater(){
        const panel=$('#herschel');
        panel.querySelector('img').src='moons/herschel.jpeg';
        panel.showModal()
      }
      function moonCaption(){
        if(i===6&&m===0)return '<button class="titanToggle" onclick="showCrater()">卡西尼号 · 看坑内色差</button><p class="mapcredit">冰面增强色拼图 · 球面投影</p>';
        if(i===6&&m===5)return '<button class="titanToggle" onclick="titanSurface=!titanSurface;show()">'+(titanSurface?'返回云顶':'穿过云雾 · 看地表')+'</button><p class="mapcredit">'+(titanSurface?'卡西尼号红外等观测合成 · 湖岸据雷达图描绘':'高空云雾贴图 · 球面投影')+'</p>';
        const map=surfaceMaps[i+'m'+m];
        let credit=i===3?'月球影像拼图 · 球面投影':map?(map[1]?'影像拼图 · 三维形状模型':'观测合成图 · 球面投影')+'<br>色彩和光照经调整，缺测区域可能经过补绘。':'旋转外观示意 · 暂无实测贴图。';
        return '<p class="mapcredit">'+credit+'</p>';
      }
let moonStage;
function renderMoon(ctx,img,r,spin,pitch){
 if(moonStage===false)return false;
 if(!moonStage){
  try{
   const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
   const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);
   camera.position.z=4;
   const key=new THREE.DirectionalLight(0xfff8ee,3.35);
   key.position.set(-4,3,4);
   scene.add(key,new THREE.AmbientLight(0xe2edff,.29));
   moonStage={renderer,scene,camera};
  }catch(e){moonStage=false;return false}
 }
 const {renderer,scene,camera}=moonStage;
 if(moonStage.img!==img){
  if(moonStage.body){
   const old=moonStage.body;scene.remove(old);old.geometry.dispose();old.material.map.dispose();old.material.dispose();
  }
  const texture=new THREE.Texture(img);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.wrapS=THREE.RepeatWrapping;
  texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  let geometry;
  if(img.shape){
   const raw=img.shape;
   const view=new DataView(raw.buffer),count=view.getUint32(56,true),offset=60+32*count;
   const buf=new THREE.InterleavedBuffer(new Float32Array(raw.buffer,60,count*8),8);
   geometry=new THREE.BufferGeometry();
   for(const [attr,len,index] of [['position',3,0],['normal',3,3],['uv',2,6]])geometry.setAttribute(attr,new THREE.InterleavedBufferAttribute(buf,len,index));
   geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(raw.buffer.slice(offset+10,-2)),1));
   geometry.computeBoundingSphere();
   const scale=.995/geometry.boundingSphere.radius;
   geometry.center();geometry.scale(scale,scale,scale);
   texture.flipY=false;
  }else geometry=new THREE.SphereGeometry(.994,128,80);
  texture.needsUpdate=true;
  const body=new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({map:texture}));
  if(img.saturation>1)body.material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+
    'float grey=dot(diffuseColor.rgb,vec3(.213,.715,.072)); diffuseColor.rgb=max(vec3(0.),mix(vec3(grey),diffuseColor.rgb,'+img.saturation+'));')
  };
  if(img.shape)body.material.color.setScalar(img.shape.length>200000?4.6:1.1);
  scene.add(body);Object.assign(moonStage,{img,body});
 }
 const size=Math.min(1536,Math.max(384,Math.ceil(r*2*devicePixelRatio/128)*128));
 if(renderer.domElement.width!==size)renderer.setSize(size,size,false);
 moonStage.body.rotation.set(-pitch,spin*T+(img.shape?-.65:-PI/2),0);
 renderer.render(scene,camera);
 ctx.drawImage(renderer.domElement,-r,-r,2*r,2*r);
 return true;
}

function getMap(j, moon = false, id = 0) {
        let key = moon ? j + 'm' + id + (j===6&&id===5&&titanSurface?'surface':'') : j;
        if (cache.has(key)) return cache.get(key);
        let ob = { pic: texture(j, id, moon), loaded: false, failed: false };
        cache.set(key, ob);
        if (cache.size > 10) {
          let oldest = [...cache.keys()].find(
            x => !hasRings(x) && x !== key && x !== i && x !== (i + 1) % data.length && x !== target
          );
          if (oldest !== undefined) cache.delete(oldest);
        }
        if(moon && surfaceMaps[key]){
          const image=new Image();image.observed=true;image.saturation=key==='5m0'?1.68:key==='6m0'?1.56:1;
          image.onload=()=>{ob.pic=image;ob.loaded=true;ob.res=image.width};
          image.onerror=()=>ob.failed=true;
          const [url,shape]=surfaceMaps[key];
          if(!shape)image.src=url;
          else fetch(shape).then(r=>{if(!r.ok)throw Error(shape);return r.arrayBuffer()})
          .then(buf=>{image.shape=new Uint8Array(buf);image.src=url})
          .catch(()=>{image.observed=false;image.src=url});
          return ob;
        }
        if (moon && j !== 3) return ob;
        let idx = moon ? 10 : j;
        if(idx===7){loadUranus(ob);return ob}
        function load(size,anonymous=true) {
          let im = new Image();
          im.decoding = 'async';
          if(anonymous&&idx>=1&&idx<=5)im.crossOrigin='anonymous';
          im.onload = () => {
            if (im.naturalWidth < 1024) return im.onerror();
            if(ob.loaded&&ob.res>=im.naturalWidth)return;
            ob.pic = im;
            ob.loaded = true;
            ob.res = im.naturalWidth;
            if (!moon && hasRings(j)) updateRingIcon(j,ob);
            if (j === (i + 1) % data.length && !moon) thumb();
          };
          im.onerror = () => {
            if(im.crossOrigin==='anonymous')return load(size,false);
            if (size > 2) load(2);
            else ob.failed = !ob.loaded;
          };
          im.src =
            'https://www.solarsystemscope.com/textures/download/' +
            size +
            'k_' +
            files[idx] +
            '.jpg';
        }
        if(localMaps[idx]){
          const local=new Image();
          local.onload=()=>{
            if(!ob.loaded||local.naturalWidth>ob.res){
              ob.pic=displayMap(idx,local);ob.loaded=true;ob.res=local.naturalWidth;
              if(hasRings(idx))updateRingIcon(idx,ob);
              if(!moon&&j===(i+1)%data.length)thumb()
            }
          };
          local.onerror=()=>{
            ob.localError=true;
            if([3,8].includes(idx))load(sizes[idx]);
            else if(!sizes[idx])ob.failed=true;
          };
          local.src=localMaps[idx]
        }
        if(![3,8].includes(idx)&&sizes[idx])load(sizes[idx]);
        return ob;
      }
      function hasRings(j) {
        return j>=5 && j<=8;
      }
      // The two navigation previews use the same projected globe and rings as the flight.
      function paintPreview(el,j,map){
        const b = el.getContext('2d');
        b.clearRect(0,0,110,110);
        b.save();
        b.translate(55,55);
        world(b,j,map.pic,j===5?26:j===6?23:j===7?31:j===8?20:48,0,0,0,false,true);
        b.restore();
      }
      function updateRingIcon(j,map){
        const el = $('#ring-icon-'+j);
        if(el) paintPreview(el,j,map);
      }
      function prepare() {
        getMap(i, isMoon(), m);
        thumb();
        if (k !== 1) extra = 1;
      }
      function thumb() {
        let j = (i + 1) % data.length,
          el = $('#dest canvas'),
          ob = getMap(j);
        paintPreview(el,j,ob);
        $('#dest span').innerHTML = '下一站 · ' + art(j) + ' →';
        $('#dest').title = ob.loaded ? '下一站高清贴图预览' : '下一站外观示意';
      }
      function triangle(b, p, A, B, C, X, Y, Z) {
        let h = B[0] - A[0],
          l = B[1] - A[1],
          u = C[0] - A[0],
          v = C[1] - A[1];
        if (h * v - l * u < 0.001) return;
        let a = Y[0] - X[0],
          d = Y[1] - X[1],
          e = Z[0] - X[0],
          f = Z[1] - X[1],
          det = a * f - d * e;
        let xx = (h * f - u * d) / det,
          xy = (u * a - h * e) / det,
          yx = (l * f - v * d) / det,
          yy = (v * a - l * e) / det;
        let cx = (A[0] + B[0] + C[0]) / 3,
          cy = (A[1] + B[1] + C[1]) / 3;
        b.save();
        b.beginPath();
        for (let P of [A, B, C]) {
          let dx = P[0] - cx,
            dy = P[1] - cy,
            t = 0.85 / Math.max(1, Math.hypot(dx, dy));
          b.lineTo(P[0] + dx * t, P[1] + dy * t);
        }
        b.closePath();
        b.clip();
        b.transform(
          xx,
          yx,
          xy,
          yy,
          A[0] - xx * X[0] - xy * X[1],
          A[1] - yx * X[0] - yy * X[1]
        );
        let sx = Math.max(0, Math.min(X[0], Y[0], Z[0]) - 2),
          sy = Math.max(0, Math.min(X[1], Y[1], Z[1]) - 2),
          sw = Math.max(X[0], Y[0], Z[0]) - sx + 2,
          sh = Math.max(X[1], Y[1], Z[1]) - sy + 2;
        b.drawImage(p, sx, sy, sw, sh, sx, sy, sw, sh);
        // Continue triangles across the map's longitude seam.
        if(sx+sw>p.width)b.drawImage(p,0,sy,sw+sx-p.width,sh,p.width,sy,sw+sx-p.width,sh);
        if(sx===0)b.drawImage(p,p.width-2,sy,2,sh,-2,sy,2,sh);
        b.restore();
      }
      // Orthographic camera. Two radial directions share the same 3D hinge.
      let viewTilt = .43, viewTurn = 0;
      function sectionView(open) {
        const tiltAngle = viewTilt * open;
        const s = Math.sin(tiltAngle), c = Math.cos(tiltAngle);
        const d = Math.SQRT1_2;
        const axis = [-d*s, d*s, c];
        const radial = angle => {
          const a = Math.cos(angle), b = Math.sin(angle);
          return [d*(a*c+b), d*(-a*c+b), a*s];
        };
        const upper = radial(open*(viewTurn-PI/4));
        const lower = radial(open*(viewTurn+PI/4));
        function face(dir) {
          const tangent = -Math.atan2(dir[2],axis[2]);
          const point = angle => dir.map((v,n)=>v*Math.cos(angle)+axis[n]*Math.sin(angle));
          const rim = point(tangent);
          return {dir,tangent,point,azimuth:Math.atan2(rim[1],rim[0])};
        }
        return {upper:face(upper),lower:face(lower),axis};
      }

      // Trace only the front-facing section of each great circle on the shell.
      function outline(b,r,view) {
        b.beginPath();
        if (!view) {
          b.arc(0,0,r,0,T);
        } else {
          const {upper,lower} = view;
          b.arc(0,0,r,lower.azimuth,upper.azimuth+T);
          for (const side of [upper,lower]) {
            for(let q=0;q<=48;q++){
              const fraction = side===upper ? q/48 : 1-q/48;
              const p=side.point(side.tangent+(PI/2-side.tangent)*fraction);
              b.lineTo(p[0]*r,p[1]*r);
            }
          }
        }
        b.closePath();
      }

      const gases=['#ffad4c','#b9e6ff','#ffda98','#75ccff','#fdac82',
        '#ead7bb','#ffdfaa','#b2f7f7','#8dc8ff','#a5d9ff'];
      function limb(b,r,planet,view,open) {
        const tint=gases[planet];
        const extent=planet===1?1.025:1.09-open*.058;
        const glow=b.createRadialGradient(0,0,r*.86,0,0,r*extent);
        glow.addColorStop(0,tint+'00');
        glow.addColorStop(.14/(extent-.86),tint+(planet===1?'19':'68'));
        glow.addColorStop(1,tint+'00');
        b.save();
        outline(b,r*extent,view);
        b.clip();
        b.globalCompositeOperation='screen';
        b.fillStyle=glow;
        b.fillRect(-r*extent,-r*extent,2*r*extent,2*r*extent);
        b.restore();
      }

      // Bake mineral grain, crystal facets and continuous fluid fields once per body.
      // Only the moving flow highlights are redrawn in each animation frame.
      const sections = new Map();
      const pigments = {
        frost:[243,234,215],waterIce:[143,197,217],stone:[126,96,79],crust:[164,132,101],rock:[145,82,48],solid:[186,204,223],
        molten:[222,122,43],alloy:[162,151,137],metal:[53,52,128],
        fuzzy:[132,112,128],mixed:[126,145,160],ice:[15,152,167],
        gas:[104,193,231],hydrogen:[115,162,194],cloud:[238,217,173],
        sunlight:[255,222,131],convection:[248,135,37],radiance:[243,93,20],fusion:[255,229,152]
      };
      function materialMap(j,wall) {
        const key=2*j+Number(wall);
        if(sections.has(key))return sections.get(key);
        const size=400, img=document.createElement('canvas');
        img.width=size; img.height=size*2;
        const g=img.getContext('2d'), pixels=g.createImageData(size,size*2);
        const solids=shells[j].filter(l=>l.outer>l.inner && l.inner<1);
        const mix=(a,b,t)=>a+(b-a)*t;
        const ramp=(z)=>{ z=Math.max(0,Math.min(1,z)); return z*z*(3-2*z); };
        const inks=solids.map(l=>{
          if(l.material==='gas') return j===8?[37,86,177]:[140,215,230];
          if(l.material==='ice' && j===8)return [15,98,158];
          if(l.material==='hydrogen')return j===6?[195,170,131]:[159,169,180];
          if(l.material==='rock')return [[0],[152,99,60],[146,79,42],[150,82,44],[140,69,40]][j];
          return pigments[l.material];
        });
        for(let y=0;y<2*size;y++)for(let x=0;x<size;x++){
          const u=(x+.5)/size,v=(y+.5)/size-1,d=Math.hypot(u,v);
          if(d>1.003)continue;
          const ix=4*(y*size+x);
          const a=u+3+j,b=v+(wall?5:10);
          const coarse=f(13*a,15*b),fine=f(118*a,121*b),grain=f(517*a,481*b);
          const warp=f(35*a+coarse*1.8,b*36);
          const strata=f(a*55+warp*2,b*68+coarse*5);
          const swirl=f(38*a+coarse*3.5,32*b+2*warp)+fine*.29;
          let n=0;
          while(n<solids.length-1 && d<solids[n].inner)n++;
          const layer=solids[n],kind=layer.material;
          let [red,green,blue]=inks[n],light=0;
          if(hasRings(j) || !j){
            // Gas giants do not have abrupt interfaces. Blend both sides of each transition.
            for(let k=1;k<solids.length;k++){
              const boundary=solids[k].outer;
              const fuzzy=solids[k].material==='fuzzy';
              const width=fuzzy?(j===6?.21:.18):hasRings(j)?(boundary>.97?.004:.075):.025;
              if(Math.abs(d-boundary)>width)continue;
              const t=ramp((d-boundary+width)/(2*width));
              red=mix(inks[k][0],inks[k-1][0],t);
              green=mix(inks[k][1],inks[k-1][1],t);
              blue=mix(inks[k][2],inks[k-1][2],t);
            }
          }
          if(kind==='crust'||kind==='rock'){
            const vein=Math.abs(strata+.32*coarse);
            light=coarse*60+grain*86+fine*55+strata*58+(vein<.022?-29:0);
            if(fine<-.35&&grain<-.16) light-=39;
          }else if(kind==='solid'||kind==='alloy'){
            const facets=f(Math.floor(78*a),Math.floor(78*b));
            const shine=Math.pow(.5+.5*Math.cos(u*24-v*17+coarse*.7),5);
            light=shine*68+facets*38+grain*22-30;
            if(grain>.445 && facets>.24)light+=90;
          }else if(kind==='molten'){
            const current=Math.abs(swirl+.21*strata);
            const fire=Math.exp(-14*current);
            light=coarse*64+swirl*54+fire*61+fine*19;
            green+=fire*36;blue+=fire*12;
          }else if(hasRings(j)){
            const glint=Math.pow(.50+swirl*.55+warp*.35,3);
            light=12*swirl+14*coarse+6*fine+glint*(j<7?35:17);
            if(j>=7){blue+=18*swirl; green+=24*coarse-42*(1-d)}
            if(j<7)blue+=glint*24;
          }else light=32*coarse+15*fine+swirl*10;
          pixels.data[ix]=red+light;
          pixels.data[ix+1]=green+light;
          pixels.data[ix+2]=blue+light;
          pixels.data[ix+3]=255;
        }
        g.putImageData(pixels,0,0);
        if(sections.size>=6)sections.delete(sections.keys().next().value);
        sections.set(key,img);
        return img;
      }

      // Fine-grained relief is sampled once in sphere coordinates, not tiled.
      const coreCache=new Map();
      function kernelSurface(j){
        if(coreCache.has(j))return coreCache.get(j);
        const ball=document.createElement('canvas');
        const size=320;
        ball.width=ball.height=size;
        const g=ball.getContext('2d'),img=g.createImageData(size,size);
        const color=[[255,209,109],[161,150,141],[194,135,73],[185,190,199],[232,132,58],
          [117,120,139],[147,141,136],[125,153,164],[107,131,159],[158,125,99]][j];
        const liquid=j===4||j===0, diffuse=j===5||j===6;
        for(let py=0;py<size;py++)for(let px=0;px<size;px++){
          const x=(px+.5)*2/size-1,y=(py+.5)*2/size-1,d=Math.hypot(x,y);
          if(d>=1)continue;
          const z=Math.sqrt(1-d*d),p=13+j+x+z*.3,q=6+y-z*.25;
          const n=f(p*24,q*24)*.47+f(p*92,q*92)*.36+f(p*217,q*217)*.32;
          const grain=liquid?f(8*p+n,8*q+n):n;
          const lambert=Math.max(0,-.49*x-.55*y+.675*z+grain*.09);
          const spec=Math.pow(Math.max(0,-.325*x-.36*y+.874*z),liquid?9:22);
          const edge=Math.pow(1-z,3);
          const base=liquid?.73:.29;
          const off=4*(px+py*size);
          for(let k=0;k<3;k++){
            const backLight=j===1||j===3||j===4?[141,71,23][k]:[48,60,78][k];
            img.data[off+k]=color[k]*(base+.68*lambert)+grain*59+spec*96+edge*backLight;
          }
          img.data[off+3]=255*(diffuse?Math.min(1,(1-d)*3.8):Math.min(1,(1-d)*size));
        }
        g.putImageData(img,0,0);
        coreCache.set(j,ball);
        return ball;
      }
      function exposedCore(b,r,j,view){
        const radius=r*shells[j].at(-1).outer;
        // The remaining outer shell hides the far portion of the uncut sphere.
        b.save();
        outline(b,radius,view);
        b.rect(-radius-1,-radius-1,2*radius+2,2*radius+2);
        b.clip('evenodd');
        b.drawImage(kernelSurface(j),-radius,-radius,radius*2,radius*2);
        b.restore();
      }
      // Independent turbulent fields for the two planes. Phase drift changes
      // only the incandescent filaments; the radial boundaries never move.
      const fluxCache=new Map();
      function fluxSheet(j,wall){
        const key=2*j+Number(wall);
        if(fluxCache.has(key))return fluxCache.get(key);
        const sheet=document.createElement('canvas'),N=384;
        sheet.width=sheet.height=N*2;
        const g=sheet.getContext('2d'),img=g.createImageData(N*2,N*2);
        for(let y=0;y<2*N;y++)for(let x=0;x<2*N;x++){
          const a=x/N+4+j*.31,b=y/N+(wall?3:8);
          const p=a+.11*f(a*9,b*9)+.029*f(a*33,b*33);
          const q=b+.16*f(a*8+7,b*8)+.027*f(a*27+4,b*27);
          const v=Math.abs(f(12*p,12*q)+.26*f(31*p,31*q)+.09*f(74*a,74*b));
          const off=(y*N*2+x)*4;
          img.data[off]=j>=5?103:255;
          img.data[off+1]=j>=5?212:191;
          img.data[off+2]=j>=5?255:73;
          img.data[off+3]=Math.floor((j>=5?42:106)*Math.exp(-v*21));
        }
        g.putImageData(img,0,0);
        if(fluxCache.size>=4)fluxCache.delete(fluxCache.keys().next().value);
        fluxCache.set(key,sheet);
        return sheet;
      }
      function streamlines(b,r,layer,clock,planet,wall){
        if(!['molten','metal','ice','hydrogen','convection'].includes(layer.material))return;
        const outer=layer.outer*r,inner=layer.inner*r;
        b.save();
        b.beginPath();
        b.arc(0,0,outer,-PI/2,PI/2);
        if(inner)b.arc(0,0,inner,PI/2,-PI/2,true);
        else b.lineTo(0,0);
        b.closePath();
        b.clip();
        const t=quietStars?0:clock*.000095;
        b.globalCompositeOperation='screen';
        const flow=fluxSheet(planet,wall);
        b.rotate(t*(wall?1:-1));
        b.drawImage(flow,-r,-r,2*r,2*r);
        b.rotate(.84-1.52*t);
        b.globalAlpha*=.55;
        b.drawImage(flow,-r,-r,2*r,2*r);
        b.restore();
      }

      // Add an optically enlarged atmospheric strip outside the reference radius.
      // Keep the interior radii and the physical size labels independent of it.
      function airSection(b,r,j,view,open,selected){
        if(!j || open<.015)return;
        const width=Math.max(j===1?2:6,r*[0,.026,.109,.087,.061,.078,.083,.065,.067,.033][j])*open;
        const R=r+width;
        const hue=gases[j],edge=['','#abc9e4','#d88c3e','#236bd4','#bc5838','#b67d51','#ca9858','#3992bd','#1747bb','#5687bb'][j];
        const g=b.createRadialGradient(0,0,r-.4,0,0,R);
        g.addColorStop(0,hue+'ee');
        g.addColorStop(.12,'#fffdf5ef');
        g.addColorStop(.31,hue+'ee');
        g.addColorStop(.62,edge+'c6');
        g.addColorStop(.83,edge+'56');
        g.addColorStop(1,edge+'00');
        b.save();
        b.globalAlpha*=open*(j===1?.36:selected===0?1:.89);
        b.fillStyle=g;
        outline(b,R,view);
        b.save();
        b.clip();
        b.beginPath(); b.arc(0,0,R,0,T); b.arc(0,0,r-.35,0,T,true);
        b.fill('evenodd'); b.restore();
        for(const face of [view.lower,view.upper]){
          b.save();
          b.transform(face.dir[0],face.dir[1],view.axis[0],view.axis[1],0,0);
          b.beginPath();
          b.arc(0,0,R,-PI/2,PI/2);
          b.arc(0,0,r-.35,PI/2,-PI/2,true);
          b.closePath();b.fill();
          b.restore();
        }
        b.restore();
      }
      function paintInterior(b,r,planet,view,selected) {
        const group=shells[planet];
        const {upper,lower,axis}=view;
        for(const side of [lower,upper]){
          b.save();
          b.transform(side.dir[0],side.dir[1],axis[0],axis[1],0,0);
          b.beginPath();
          b.arc(0,0,r,-PI/2,PI/2);
          b.closePath();
          b.clip();
          const wall=side===upper;
          b.drawImage(materialMap(planet,wall),0,-r,r,2*r);
          for(const layer of group)streamlines(b,r,layer,prev,planet,wall);
          const shadow=b.createLinearGradient(0,0,r,0);
          shadow.addColorStop(0,'#060819b0');
          shadow.addColorStop(.16,side===upper?'#080b2233':'#18111c19');
          shadow.addColorStop(.65,side===upper?'#08091a57':'#fff2d413');
          shadow.addColorStop(1,'#12101c21');
          b.fillStyle=shadow;
          b.fillRect(0,-r,r,2*r);
          const current=group[selected];
          if(current && current.inner>0 && !current.inset && planet<5 && planet>0){
            b.beginPath();
            b.arc(0,0,r*current.outer,-PI/2,PI/2);
            if(current.inner)b.arc(0,0,r*current.inner,PI/2,-PI/2,true);
            else b.lineTo(0,0);
            b.closePath();
            b.fillStyle='#fff6da1f';b.fill();
          }
          b.restore();
        }
      }

      function detailStrip(b,r,j,view,group,selected){
        // The inset alone expands shallow layers. Its leaders originate on the sample.
        const count=j===0?3:1;
        const width=Math.min(small?W*.46:W*.265,207);
        const row=small?16:18, height=22+count*row;
        const right=width*.5;
        const top=H*(small?.091:.119)-H*orbitY;
        const start=view.upper.point(-.17);
        b.save();
        b.strokeStyle='#a6c6df88'; b.lineWidth=.7;
        b.setLineDash([3,3]);
        b.beginPath();
        b.moveTo(r*start[0],r*start[1]);
        b.lineTo(0,top+height);
        b.stroke(); b.setLineDash([]);
        b.fillStyle='#081425c9';
        b.fillRect(-right,top,width,height);
        b.strokeStyle='#94bfe838';b.strokeRect(-right,top,width,height);
        b.font='400 11px '+canvasType;b.textBaseline='middle';b.fillStyle='#c2d9ef';
        b.fillText(j===0?'局部放大 · 非等比':'局部放大 · 非等比',-right+6,top+10);
        const pins=[];
        for(let index=0;index<count;index++){const n=index+(j?1:0);
          const layer=group[n],y=top+20+index*row;
          const light=j===0?['#eeb579','#f47752','#ffd18a'][n]:
            j<5?(n===0?gases[j]:'#bf9874'):(n===0?gases[j]:j===6?'#ffe0ab':'#d6eefa');
          const g=b.createLinearGradient(0,y,0,y+row);
          g.addColorStop(0,light+'12');
          g.addColorStop(1,light+(n===0?'65':'b3'));
          b.fillStyle=g;b.fillRect(-right+3,y,width-6,row-1);
          if(j===2&&n===0 || hasRings(j)&&n===1){
            b.fillStyle=j===2?'#ffed99cf':'#fff9';
            for(let z=0;z<100;z++){
              const u=z/99;
              const a=f(11+u*12,5+j);
              b.fillStyle=j===2?'#fff1a434':'#e7f4ff30';
              b.beginPath();
              b.ellipse(-right+7+(width-14)*u,y+row*(.5+.38*a),3+2*f(12+u*24,4),1.8+a,0,0,T);
              b.fill();
            }
          }
          if(j>0&&!hasRings(j)&&n===1){
            for(let z=0;z<175;z++){
              const x=-right+4+(width-10)*(.5+f(71.23*z,23));
              const yy=y+row*(.5+.8*f(7,11.14*z));
              b.fillStyle=z%3?'#20110c57':'#fac78972';
              b.fillRect(x,yy,1.4,.8);
            }
          }
          b.fillStyle='#0008';b.fillRect(-right+3,y,width*.69,row-1);
          b.fillStyle=selected===n?'#ffdd89':'#eef6ff';
          const name=j===2&&n===0?'硫酸云与大气':layer.name;
          b.fillText(name,-right+7,y+(row-1)/2,width*.65);
          pins[n]=[right-9,y+(row-1)/2];
        }
        b.restore();
        return pins;
      }
      // Both navigation and flight use the same radial ring profile.
      const ringGeometry={
        5:{angle:-.068,flatten:.145,outer:1.99},
        6:{angle:-.25,flatten:.335,outer:2.335},
        7:{angle:-.888,flatten:.258,outer:2.04},8:{angle:.39,flatten:.35,outer:2.57}
      };
      function ringPose(j,pitch){
        const angle=pitch-Math.asin(ringGeometry[j].flatten);
        return {angle,opening:-Math.sin(angle)*Math.sign(Math.cos(angle)||1)};
      }
      // Draw each ring at screen resolution so narrow bands survive downsampling.
      const bandsByPlanet={
        5:[[1.08,'#b7986d00'],[1.27,'#f8cf900b'],[1.53,'#ead1aa18'],[1.71,'#f8d7af26'],[1.725,'#efd3ac48'],[1.765,'#ffe8c650'],[1.802,'#f8d3a012'],[1.99,'#f9ddaf00']],
        6:[[1.11,'#826d5200'],[1.23,'#93847840'],[1.32,'#b7aca067'],[1.47,'#af9e8c68'],[1.51,'#94857460'],[1.525,'#ecdbbed5'],[1.59,'#baa591d9'],[1.67,'#ecdbc2ef'],[1.72,'#cdbba5fa'],[1.86,'#f0e3cbfb'],[1.94,'#deceb9ed'],[1.951,'#73695823'],[2.024,'#89775e40'],[2.03,'#b9a690cb'],[2.11,'#ddcfb8db'],[2.2,'#c9baa3d2'],[2.207,'#786e5b3b'],[2.215,'#b9a994c0'],[2.268,'#e2d4c6a8'],[2.275,'#b8a79300']],
        7:[[1.42,'#81acc200'],[1.62,'#96c6de19'],[1.81,'#5489b00e'],[1.94,'#70b7d525'],[2.005,'#d0edff55'],[2.023,'#a7d6ef00']]
      };
      function ringHalf(b,j,r,back,cut,mini,opening){
        const config=ringGeometry[j],start=back?PI:0,end=start+PI;
        const k=Math.max(.002,Math.abs(opening));
        b.save();b.rotate(config.angle);
        if(opening<0)b.scale(1,-1);
        b.globalAlpha*=1-cut*(j===6?(back?.12:.3):1);
        const alpha=b.globalAlpha;
        if(j===6){b.save();b.scale(1,k);
        const grad=b.createRadialGradient(0,0,0,0,0,config.outer*r);
        for(const [rad,ink] of bandsByPlanet[j])grad.addColorStop(rad/config.outer,ink);
        b.fillStyle=grad;b.beginPath();b.arc(0,0,r*config.outer,start-.002,end+.002);
        b.closePath();b.fill();b.restore();}
        // Mask enlarged rings behind the caption, keeping far views and icons intact.
        function ringInk(color){
          if(mini || !closeGlobe(j) || r<=limitRadius(j,false,0,true))return color;
          if(j===7 && (small || Math.abs(opening)<.55)){
            const x=Math.sin(config.angle)*H,y=Math.cos(config.angle)*H*(opening<0?-1:1);
            const band=small?.184:.36;
            const fade=b.createLinearGradient(-x*band,-y*band,x*band,y*band);
            fade.addColorStop(0,color+'00');fade.addColorStop(.105,color);
            fade.addColorStop(.90,color);fade.addColorStop(1,color+'00');
            return fade;
          }
          const dir=(small?PI/2:0)-config.angle;
          const x=Math.cos(dir),y=Math.sin(dir)*(opening<0?-1:1);
          const from=small?.145*H:-.31*W,to=small?.21*H:-.22*W;
          const pen=b.createLinearGradient(from*x,from*y,to*x,to*y);
          pen.addColorStop(small?1:0,color+'00');
          pen.addColorStop(small?0:1,color);
          return pen;
        }
        function strand(rad,col,weight,strength){
          b.globalAlpha=alpha*strength*Math.min(1,k*28);
          b.strokeStyle=col;b.lineWidth=weight;
          b.beginPath();b.ellipse(0,0,r*rad,r*rad*k,0,start,end);b.stroke();
        }
        if(j===7){
          const brightInk=ringInk('#dae7f0'),dimInk=ringInk('#9ab8d0');
          for(const [n,rad] of [1.51,1.59,1.636,1.655,1.75,1.79,1.86,1.89,1.915,1.958,2.01].entries()){
            const bright=n===10||n===4||n===8;
            if(r<50&&!bright&&n%2===1)continue;
            const visibility=mini||r<45?.76:.57;
            strand(rad,bright?brightInk:dimInk,Math.max(.5,r*(n===10?.007:.003)),visibility*(n===10?.85:bright?.52:.32));
          }
        }else if(j===5){
          
          const dust=mini?.34:.22,dustInk=ringInk('#eddac3');
          for(let n=0;n<7;n++)strand(1.717+n*.013,dustInk,Math.max(.43,r*.007),dust*(.11+.14*n/6));
          strand(1.797,ringInk('#f0e5d5'),Math.max(.75,r*.004),dust*.55);
          let seed=back?3571:137;
          const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
          b.fillStyle=ringInk('#ffdbaf');
          for(let n=0;n<(mini?240:3600);n++){
            const a=start+PI*rnd(),halo=n%3===0;
            const d=r*(halo?1.3+.42*Math.sqrt(rnd()):1.716+.082*rnd());
            const dy=(rnd()+rnd()-1)*r*(halo?.147:.024);
            b.globalAlpha=alpha*dust*(halo?.125:.29)*Math.min(1,r/112);
            b.fillRect(d*Math.cos(a),d*k*Math.sin(a)+dy,.83,.83);
          }
        }else if(j===8){
          // Preserve the faint outer ring and brighter arcs at icon sizes.
          const opacity=mini?(r<13?[.26,.45,.10,.23,.64]:[.24,.38,.09,.20,.49]):[.115,.22,.055,.14,.32];
          const ink=ringInk(mini?'#bcdcff':'#c6d1df');
          for(const [idx,rad] of [1.70,2.15,2.23,2.31,2.55].entries()){
            if(mini && r<13 && (idx===2||idx===3))continue;
            const width=mini?Math.max(.94,r*(idx===2?.05:.036)):Math.max(.85,r*(idx===2?.022:.0045));
            strand(rad,ink,width,opacity[idx]);
          }
          if(!back){
            b.lineWidth=Math.max(mini?1.45:1.1,r*.008);b.strokeStyle=ringInk('#e6e3dc');b.globalAlpha=alpha*(mini?.48:.38)*Math.min(1,k*28);
            for(const [a,w] of [[.4,.17],[.606,.065],[.72,.045],[.83,.12]]){
              b.beginPath();b.ellipse(0,0,r*2.55,r*2.55*k,0,a,a+w);b.stroke();
            }
          }
        }else{
          for(let n=0;n<(r<65?18:73);n++){
            const rad=1.25+1.015*((n*.61803399)%1);
            if(rad>1.945&&rad<2.03)continue;
            strand(rad,n%3?'#534536':'#fff6dd',.45+.3*Math.cos(n*5)**2,r<65?.095:.11+.1*Math.sin(n*9)**2);
          }
          strand(2.322,'#ebddc6',Math.max(.58,r*.003),.65);
          strand(1.992,'#dbd0b9',.6,.24);strand(2.213,'#261e18',Math.max(.7,r*.006),.78);strand(2.222,'#fff4d7',.55,.54);strand(2.265,'#ffecca',.8,.45);
          if(back){
            b.save();b.scale(1,k);
            b.beginPath();b.arc(0,0,r*2.267,PI,T);b.arc(0,0,r*1.235,T,PI,true);b.closePath();b.clip();
            const shade=b.createLinearGradient(0,-r*2,0,0);
            shade.addColorStop(0,'#0d102000');shade.addColorStop(.41,'#120e1466');shade.addColorStop(.68,'#10121d88');shade.addColorStop(.91,'#14132100');
            b.globalAlpha=alpha;b.fillStyle=shade;b.fillRect(.2*r,-2*r,2.2*r,2*r);b.restore();
          }
        }
        b.restore();
      }
      // Composite on the sphere's UV map before projection so clouds follow
      // latitude, the day/night shading, the pole tilt and the cut edge.
      let skyMap,skyLayer,skyFrame=-1,skyDrift=0;
      function earthWeather(source,r) {
        if(!skyLayer){
          skyLayer=document.createElement('canvas');
          skyLayer.width=2560;skyLayer.height=1280;
          const backup=document.createElement('canvas');
          backup.width=1024;backup.height=512;
          const g=backup.getContext('2d'),img=g.createImageData(1024,512);
          for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
            const lon=x*T/1024,lat=y/512;
            const p=8+5*Math.cos(lon),q=5+lat*16+1.6*Math.sin(lon);
            const w=f(p,q)+.38*f(5*p,5*q);
            const cloud=f(p+w,2*q+w)+.45*f(4*p,9*q+w)+.18*f(21*p,29*q);
            const v=Math.max(0,Math.min(231,(cloud-.11)*630));
            const h=4*(x+y*1024);
            img.data[h]=img.data[h+1]=img.data[h+2]=v;img.data[h+3]=255;
          }
          g.putImageData(img,0,0);
          skyMap=backup;
          const layer=new Image();
          layer.onload=()=>{if(layer.naturalWidth>=1024)skyMap=layer};
          layer.src='air/clouds.jpeg';
        }
        const now=prev;
        const goal=r*devicePixelRatio>760?6144:r*devicePixelRatio>365?4096:2560;
        if(skyLayer.width!==goal){skyLayer.width=goal;skyLayer.height=goal/2;skyFrame=-1}
        if(skyFrame>=0 && now-skyFrame<(goal>4000?175:80)&&skyLayer.source===source)return skyLayer;
        skyLayer.source=source;
        skyDrift+=Math.max(0,Math.min(now-skyFrame,120))*.000006;
        skyFrame=now;
        const ctx=skyLayer.getContext('2d'),w=skyLayer.width,h=skyLayer.height;
        ctx.drawImage(source,0,0,w,h);
        ctx.save();
        ctx.globalCompositeOperation='screen';
        ctx.globalAlpha=.61;
        const x=(skyDrift%1)*w;
        ctx.drawImage(skyMap,x-w,0,w,h);
        ctx.drawImage(skyMap,x,0,w,h);
        ctx.globalAlpha=.085;
        const x2=w*((.347+1.38*skyDrift)%1);
        ctx.drawImage(skyMap,x2-w,0,w,h);
        ctx.drawImage(skyMap,x2,0,w,h);
        ctx.restore();
        return skyLayer;
      }
      // All offsets share a slope and a centre column. Ordered endpoints
      // stay ordered at every x, even when labels use wider row spacing.
      function routeLeaders(rows){
        const left=Math.max(...rows.map(p=>p.x)),right=rows[0].tx;
        const gap=right-left, pad=Math.min(gap*.12,12);
        const run=Math.max(1,gap-2*pad);
        const slope=Math.max(1,...rows.map(p=>Math.abs(p.ty-p.y)/run));
        const center=left+pad+run*.5;
        for(const p of rows){
          const half=Math.abs(p.ty-p.y)/(2*slope);
          p.a=center-half;p.z=center+half;
        }
      }

      // Synthetic active regions fixed in heliographic coordinates.
      const spotFields=[[.027,.29,1],[-.154,-.26,.82],[.22,-.34,.76],
        [.395,.22,.95],[.56,-.14,.85],[.69,.37,.72],[.88,-.47,.6]];
      function spotProjection(lon,lat,spin,pitch){
        const a=T*(lon+spin),u=Math.cos(lat)*Math.cos(a),v=Math.sin(lat);
        return [Math.sin(a)*Math.cos(lat),v*Math.cos(pitch)-u*Math.sin(pitch),
          u*Math.cos(pitch)+v*Math.sin(pitch)];
      }
      function activeRegions(b,r,spin,pitch,view){
        let best=null,score=-Infinity;
        b.save();outline(b,r,view);b.clip();
        const fields=view?[[-.105,.21,1.45],[-.156,-.24,.68],[.04,.57,.7]]:spotFields;
        for(const [lon,lat,size] of fields){
          const [x,y,z]=spotProjection(lon,lat,spin,pitch);
          if(z<=.035)continue;
          if(x>.47 || (view && lon!==-.105))continue;
          const rank=z+size*.35-.34*x+.08*y-(y<-.68?1:0);
          if(rank>score){score=rank;best=[x*r,y*r]}
          b.save();b.translate(x*r,y*r);b.rotate(Math.atan2(y,x));
          const radius=r*.031*size;
          b.scale(radius*z,radius);
          b.rotate(lon*15);
          const pen=b.createRadialGradient(0,0,0,0,0,1.38);
          pen.addColorStop(0,'#1d0b08');pen.addColorStop(.38,'#49200f');
          pen.addColorStop(.54,'#8b3918de');pen.addColorStop(.83,'#be561a93');
          pen.addColorStop(.95,'#ffe18c52');pen.addColorStop(1,'#ffe6ae00');
          for(const [dx,dy,w] of [[0,0,1],[1.38,.4,.55],[1.78,-.32,.22],[-.81,.83,.31]]){
            b.save();b.translate(dx,dy);b.scale(w,w*.83);
            b.fillStyle=pen;b.beginPath();
            for(let n=0;n<48;n++){
              const t=T*n/48,q=1.31+.16*Math.sin(5*t+lon*17)+.09*Math.cos(t*11);
              b.lineTo(q*Math.cos(t),q*Math.sin(t));
            }
            b.closePath();b.fill();b.restore();
          }
          b.restore();
        }
        b.restore();return best;
      }
      const canvasType='"Noto Sans SC","PingFang SC","Microsoft YaHei","Source Han Sans SC",sans-serif';
      let sunAge=0;
      // The corona remains present. Only its rendered visibility varies.
      function coronaLight(){
        if(quietStars)return .58;
        const phase=sunAge*.00041;
        return .39+.61*ease((.5+.37*Math.cos(phase-1.15)+.17*Math.sin(phase*2.41)-.19)/.65);
      }
      let plasma,lastPlume=-1;
      function solarRays(b,r,cut,amount){
        if(r<22||amount<.005)return;
        const now=quietStars?1800:prev;
        if(!plasma){
          const el=document.createElement('canvas');el.width=el.height=512;
          const ctx=el.getContext('2d'),im=ctx.createImageData(512,512),samples=[];
          for(let y=0;y<512;y++)for(let x=0;x<512;x++){
            const u=(x-255.5)/216,v=(y-255.5)/216,h=Math.hypot(u,v)-1;
            if(h<-.014||h>.175)continue;
            samples.push(4*(512*y+x),u,v,Math.max(0,h));
          }
          plasma={el,ctx,im,samples:new Float32Array(samples)};
        }
        const {el,ctx,im,samples:p}=plasma;
        if(lastPlume<0||now-lastPlume>66){
          const t=now*.00039,px=im.data;
          for(let n=0;n<p.length;n+=4){
            const k=p[n],u=p[n+1],v=p[n+2],h=p[n+3];
            const curl=f(85+u*6+t,85+v*6+Math.sin(t))*.27;
            const x=120+u*14-v*curl*h*75,y=120+v*14+u*curl*h*75;
            const w=f(x+t,y+Math.sin(t)-h*7);
            const grain=f(3*x+w*2,3*y+t*2-h*13)+.42*f(7*x+t,7*y+3*w);
            const burst=.5+.5*Math.sin(3.4*t+u*9+v*14+2.7*w);
            const a=Math.max(0,Math.min(1,1-h*(14-6.3*burst)+1.46*w+.7*grain));
            const hot=Math.min(1,a*a*.86+Math.exp(-90*h)*.56);
            px[k]=255;px[k+1]=48+162*hot;px[k+2]=18+103*hot*hot;
            px[k+3]=(176+77*burst)*a*a*Math.exp(-h*7)*Math.min(1,(.175-h)*23);
          }
          ctx.putImageData(im,0,0);lastPlume=now;
        }
        const R=r*256/216;
        b.save();b.globalCompositeOperation='lighter';b.globalAlpha*=amount;
        b.drawImage(el,-R,-R,2*R,2*R);b.restore();
      }
      const prominences=[];
      function prominence(b,r,index,cut){
        const age=quietStars?3200:sunAge;
        const wave=age/(12600+index*1870)*T+index*2.34;
        const t=.5+.5*Math.sin(wave);
        const gate=.5+.5*Math.cos(age*T/23900+index*T/5);
        const visible=ease((gate-.107-.057*Math.sin(2*age*T/23900))/.12);
        const alpha=index===0?visible+(1-visible)*cut:visible;
        if(alpha<=.01)return null;
        const a=[-2.46,2.88,1.06,-.58,2.14][index]+.035*Math.sin(wave*.54+index)
          +(index===3?1.25:0)*cut;
        const h=[.16,.106,.094,.148,.095][index]*(.56+.44*t)*(.63+.37*alpha);
        const width=[.127,.083,.108,.106,.076][index]*(.9+.14*Math.sin(wave+index));
        const lean=.24*Math.sin(wave*.7)+.24*(index%2?1:-1);
        // Integrate wisps in a local tangent frame. The two footpoints stay at the limb.
        const N=144,M=84;
        if(!prominences[index]){
          const el=document.createElement('canvas');el.width=N;el.height=M;
          const ctx=el.getContext('2d');
          prominences[index]={el,ctx,im:ctx.createImageData(N,M),stamp:-100};
        }
        const p=prominences[index];
        if(age-p.stamp>78||age<p.stamp){
          p.stamp=age;
          const buf=p.im.data,flow=age*.00046,aspect=width*width/(2*h);
          for(let y=0;y<M;y++)for(let x=0;x<N;x++){
            const X=3.95*((x+.5)/N-.5),Y=1.51-(y+.5)*1.81/M;
            const depth=Y+X*X*aspect;
            const i4=(x+N*y)*4;
            if(depth<-.025){buf[i4+3]=0;continue}
            const u=X-lean*depth,v=depth;
            const warp=f(17+u*2.6+index,12+v*2.9+1.55*Math.cos(flow));
            const eddy=f(26+u*6+warp+Math.cos(flow),14+v*7+Math.sin(flow*1.3));
            const D=Math.sqrt((u+.18*warp+.11*eddy)**2+(v*.99+.19*warp-.08*eddy)**2);
            const band=(D-.89)*9;
            const strands=f(20+D*36,24+u*3+flow+warp*2);
            const density=Math.max(0,.65+.7*warp+.82*eddy+.92*strands);
            const plume=(.43/(1+band*band*.2)+.8/(1+band*band*2.4)+.32/(1+((D-.69)*22)**2))*density;
            const foot=Math.exp(-v*6-((Math.abs(u)-.89)*3.4)**2);
            const heat=Math.min(1,plume*.82+.85*foot);
            const fade=ease((1.5-Y)/.42)*ease((1.93-Math.abs(X))/.5)*ease((depth+.025)/.08);
            buf[i4]=255;buf[i4+1]=40+143*heat;buf[i4+2]=12+72*heat*heat;
            buf[i4+3]=255*fade*Math.min(.97,plume+.65*foot);
          }
          p.ctx.putImageData(p.im,0,0);
        }
        b.save();b.rotate(a+PI/2);b.globalCompositeOperation='lighter';
        b.globalAlpha*=alpha;
        b.drawImage(p.el,-1.975*width*r,-r*(1+1.51*h),3.95*r*width,1.81*h*r);
        b.restore();
        const x=r*(1+.9*h),y=.9*lean*width*r;
        return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),alpha];
      }
      function sunLabel(b,r,point,name,upper){
        if(!point)return;
        const [x,y,alpha=1]=point,fs=small?12:Math.min(16,Math.max(13,W*.011));
        const right=upper?-.29*r:-.06*r;
        const tx=right-fs*name.length*.5,ty=upper?-.48*r:.72*r;
        const stop=ty+(upper?-1:1)*(fs*.55+3);
        b.save();b.globalAlpha*=alpha;b.shadowBlur=4;b.shadowColor='#210d04';
        b.beginPath();b.moveTo(x,y);
        const elbowY=upper?Math.min(y+5,stop):stop;
        b.lineTo(x,elbowY);b.lineTo(tx,elbowY);b.lineTo(tx,stop);
        b.lineWidth=.92;b.strokeStyle='#ffedc8';b.stroke();
        b.beginPath();b.arc(x,y,2.6,0,T);b.stroke();
        b.font='600 '+fs+'px '+canvasType;b.textAlign='right';b.textBaseline='middle';
        b.lineWidth=3;b.lineJoin='round';b.strokeStyle='#100b0d88';
        b.strokeText(name,right,ty);b.fillStyle='#fff4d6';b.fillText(name,right,ty);b.restore();
      }
      function world(b, j, p, r, spin, pitch, cut, moon, mini = false, airView=false, nightView=false) {
        if (r < 0.6) return;
        let ring = !moon && hasRings(j),
          sun = !moon && !j;
        b.save();
        if(moon && p.observed && renderMoon(b,p,r,spin,pitch)){b.restore();return}
        if (moon && (j === 4 || m > 9)) b.scale(1, 0.81);
        if(j===9&&!moon){spin+=.505;pitch-=.24}
        if(j===7&&!moon)spin-=.198;
        const pose=ring?ringPose(j,pitch):null;
        function rings(n) {
          if(ring&&!airView){
            b.save();if(mini&&j===5)b.globalAlpha*=.27;
            ringHalf(b,j,r,n===1,cut,mini,pose.opening);b.restore()
          }
        }
        if(j===3 && !moon && !mini && !nightView)p=earthWeather(p,r);
        rings(1);
        b.save();
        const view=cut>.001 && !moon ? sectionView(cut) : null;
        outline(b,r,view);
        b.clip();
        b.fillStyle=moon?"#746e68":"#"+data[j][3];b.fillRect(-r,-r,r*2,r*2);
        b.save();
        if(ring){
          b.rotate(ringGeometry[j].angle);
          pitch=pose.angle;
        }
        const cp=Math.cos(pitch), sp=Math.sin(pitch);
        let cols = mini ? 20 : r < 90 ? 24 : r < 210 ? 32 : 44,
          rows = cols / 2,
          old,
          prevY,
          w = p.width,
          h = p.height;
        let project = (a, l) => [
          r * Math.sin(a) * Math.cos(l),
          r * (Math.sin(l) * cp - Math.cos(a) * Math.cos(l) * sp),
        ];
        for (let y = 0; y <= rows; y++) {
          let line = [],
            ty = (h * y) / rows;
          for (let x = 0; x <= cols; x++) {
            let ang = T*x/cols;
            let pt = project(ang, PI * (y / rows - 0.5));
            line.push(pt);
            if (x && y) {
              let texX = ((((ang / T + 0.5 - spin) % 1) + 1) % 1) * w,
                tx = texX - w / cols;
              if (tx < 0 && texX < w * 0.5) {
                tx += w;
                texX += w;
              }
              let A = [tx, prevY],
                B = [texX, prevY],
                C = [tx, ty],
                D = [texX, ty];
              function draw() {
                triangle(b, p, old[x - 1], old[x], line[x - 1], A, B, C);
                triangle(b, p, old[x], pt, line[x - 1], B, D, C);
              }
              draw();
              if (texX > w) {
                for (let o of [A, B, C, D]) o[0] -= w;
                draw();
              }
            }
          }
          old = line;
          prevY = ty;
        }
        b.restore();
        {
          if(j===6 && !moon){
            b.save(); b.rotate(ringGeometry[6].angle);
            b.beginPath();
            if(pose.opening<0)b.scale(1,-1);
            b.ellipse(0,-.035*r,1.57*r,1.57*r*Math.abs(pose.opening),0,0,PI);
            b.lineWidth=r*.115;
            b.strokeStyle='rgba(31,20,12,'+(.28*(1-cut)*(1-Math.abs(pose.opening)))+')';
            b.stroke();b.restore();
          }
          let light = b.createRadialGradient(
            -0.41 * r,
            -0.34 * r,
            0.13 * r,
            0,
            0,
            r * 1.18
          );
          light.addColorStop(0, sun ? '#fff0bb12' : '#fff9ea19');
          light.addColorStop(.4, '#00000002');
          light.addColorStop(.64, sun ? '#ff6a0014' : '#040c2030');
          light.addColorStop(.83, sun ? '#ff5a003b' : '#010516b5');
          light.addColorStop(1, sun ? '#ff77006b' : '#00030df8');
          b.fillStyle = light;
          b.beginPath();
          b.arc(0, 0, r, 0, T);
          b.fill();
        }
        b.restore();
        if(!moon && !mini){
          b.save();
          if(sun)b.globalAlpha*=(1-cut)*(.07+.93*coronaLight());
          limb(b,r,j,view,cut);
          b.restore();
        }
        if(sun && !mini && r>24){
          const spot=activeRegions(b,r,view?0:spin,view?0:pitch,view);
          const arc=prominence(b,r,0,cut);
          for(let index=1;index<5;index++)prominence(b,r,index,cut);
          if(view && cut>.94 && !fly && k>=2){
            sunLabel(b,r,spot,'太阳黑子',false);
            sunLabel(b,r,arc,'日珥',true);
          }
        }
        if (view) {
          const selected=k-2;
          const group=shells[j];
          paintInterior(b,r,j,view,selected);
          airSection(b,r,j,view,cut,selected);
          exposedCore(b,r,j,view);
          if(j===6) rings(0);
          if (cut>.94 && !fly && !mini && k>=2) {
            const anchor=view.upper.point(-.17);
            const pins=detailStrip(b,r,j,view,group,selected);
            const skip=j?1:0;const routes=group.slice(skip).map((layer,index)=>{const n=index+skip;
              const mid=r*(layer.outer+layer.inner)/2;
              const [x,y]=layer.inset ? pins[n] : layer.inner===0 ?
                [mid*.51,-mid*.22] : [mid*anchor[0],mid*anchor[1]];
              const end=callout(index,group.length-skip);
              return {x,y,tx:end.x-W*orbitX,ty:end.y-H*orbitY};
            });
            routeLeaders(routes);
            for (const [n,{x,y,tx,ty,a,z}] of routes.entries()) {
              const active=selected===n+skip;
              const ink=active?'#ffda95':'#c4d9ed';
              b.save();
              b.lineCap='round';
              b.lineJoin='round';
              b.beginPath();
              b.moveTo(x,y);
              b.lineTo(a,y);
              b.lineTo(z,ty);
              b.lineTo(tx,ty);
              b.strokeStyle=active?'#ffda95ed':'#c4d9edbb';
              b.lineWidth=active?1.08:.72;
              b.shadowColor='#020811';
              b.shadowBlur=2.4;
              b.stroke();
              b.beginPath();
              b.arc(x,y,active?2.45:1.65,0,T);
              b.fillStyle=active?'#ffda95':'#fbfdff';
              b.fill();
              if(active){
                b.beginPath();
                b.arc(x,y,4.15,0,T);
                b.strokeStyle='#ffda9575';
                b.lineWidth=.6;
                b.stroke();
              }
              b.restore();
            }
          }
        }
        if(!view || j!==6) rings(0);
        b.restore();
      }
      const ease = x => {
        x = Math.max(0, Math.min(1, x));
        return x * x * (3 - 2 * x);
      };
      function closeGlobe(j,moon=false){return !moon && (j===5 || j===7 || j===8)}
      function ringFit(j,pitch,insetX,insetY){
        const {angle:a,outer}=ringGeometry[j];
        const flatten=Math.abs(ringPose(j,pitch).opening);
        const extent=t=>Math.max(1,(outer+.012)*Math.hypot(Math.cos(t),flatten*Math.sin(t)));
        return Math.min(insetX/extent(a),insetY/extent(a+PI/2));
      }
      function limitRadius(j, moon=false, pitch=0, far=false) {
        const insetX=W*(far?(small?.465:.252):(small?.478:.269));
        const insetY=H*(far?(small?.159:.311):(small?.166:.337));
        if(moon || !hasRings(j))return Math.min(insetX,insetY);
        // Same framing across the three close views. Cap it on wide screens
        // so the globe clears both the top bar and bottom navigation.
        if(!far && closeGlobe(j))return Math.min(1.7*ringFit(8,0,insetX,insetY),H*(small?.149:.305));
        return ringFit(j,pitch,insetX,insetY);
      }
      function radius(j,moon=false,pitch=0) {
        return limitRadius(j,moon,pitch,true)*(moon?.81:j===7?.87:j===6?.79:j===5?.84:.705);
      }
      const quietStars=typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      let orbitX = 0.69,
        orbitY = 0.45;
      function frame(t) {
        requestAnimationFrame(frame);
        if(window.airActive||vallesFrame||earthLabFrame||window.journey?.freeze){prev=t;return}
        let dt = Math.min(90, t - prev);
        if (dt < 30) return;
        prev = t;
        if(inCatalog||i===0&&!fly) sunAge+=dt;
        else sunAge=0;
        if (auto && !fly && !$('dialog[open]') && t - time > 15000) advance();
        let flight = fly ? Math.min(1, Math.max(0, (t - fly) / 3200)) : 0,
          thrust = Math.sin(PI * flight);
        let moon = isMoon(),
          inside = k >= 2 && !moon,
          cutGoal = inside ? ease((t - descent - 700) / 1400) : 0;
        depth += (cutGoal - depth) * (1 - Math.exp(-dt / 115));
        if (depth < 0.002) depth = 0;
        if (depth > 0.998) depth = 1;
        main.classList.toggle('annotated', inside && depth > .94 && !fly);
        let pitch = tilt*(1-depth) + (viewTilt-.43)*depth;
        // Keep the globe at a steady scale when the rings tilt during a drag.
        const frameGlobe=closeGlobe(i,moon);
        let base = radius(i, moon, frameGlobe?0:pitch),
          closeLimit=limitRadius(i,moon,pitch),
          R = inside
            ? Math.min(W * (i===6?(small?.114:.082):(small?.214:.143)), H * (small?.10:.213))
            : base;
        let goal = inside
          ? (closeLimit * (1 - cutGoal) + R * cutGoal) / base
          : k === 1
            ? closeLimit*extra/base
            : frameGlobe ? radius(i,moon,pitch)/base : 1;
        zoom += (goal - zoom) * (1 - Math.exp(-dt / 310));
        let destX = small ? 0.5 : 0.71,
          destY = small ? 0.246 : 0.444;
        orbitX = destX - depth * (small ? 0.23 : i===6?.137:.142);
        orbitY = destY + depth*(small?.041:.054);
        if (!drag && !inside && !window.journey?.active)
          phase += dt * 0.000012 * ((i === 2 || i === 9) && !moon ? -1 : 1);
        
        if(inCatalog){if(voyage.mode)orbitView(t,dt);else planetarium(t);return;}
        c.fillStyle = '#030711';
        c.fillRect(0, 0, W, H);
        c.save();
        c.translate(W * 0.58, H * 0.41);
        halo(Math.max(W, H) * 0.62, '#10254288');
        c.restore();
        for (const [u,v,s,period,offset] of stars) {
          let X = (u - 0.5) * W,
            Y = (v - 0.5) * H,
            d = 1 + thrust * s * 1.5,
            x = W * 0.5 + X * d - W * 0.17 * thrust * s,
            y = H * destY + Y * d;
          const a=period ? t*T/period+offset : 0;
          const shimmer = !quietStars && period
            ? .23*Math.sin(a)+.08*Math.sin(.57*a+offset) : 0;
          const brightness=Math.min(.97,(.12+s*.75)*(1+shimmer));
          if(period && s>.82 && !quietStars){
            c.fillStyle='rgba(164,205,255,'+(.055+shimmer*.12)+')';
            c.beginPath();
            c.arc(x+1,y+1,3.1+shimmer*2.2,0,T);
            c.fill();
          }
          c.fillStyle='rgba(210,230,255,'+brightness+')';
          c.fillRect(x, y, s ** 4 * 1.7 + 0.5, s ** 4 * 1.7 + 0.5);
          if (fly) {
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x + X * 0.17 * thrust * s, y + Y * 0.17 * thrust * s);
            c.strokeStyle = '#cceaff66';
            c.stroke();
          }
        }
        function draw(j, ob, x, y, r, angle, p, cut, satellite) {
          c.save();
          c.translate(x,y);
          if (!j && !satellite) {
            c.save();
            if(cut>.001){
              const rim=sectionView(cut);
              c.beginPath();c.moveTo(0,0);
              c.arc(0,0,2*r,rim.lower.azimuth,rim.upper.azimuth+T);
              c.closePath();c.clip();
            }
            const sunGlow=c.createRadialGradient(0,0,r*.96,0,0,r*1.72);
            sunGlow.addColorStop(0,'#ffb13e99');
            sunGlow.addColorStop(.15,'#ff761848');
            sunGlow.addColorStop(.5,'#ff5c0011');
            sunGlow.addColorStop(1,'#ff5c0000');
            const light=coronaLight();
            c.save();c.globalAlpha*=.035+.965*light;
            circle(0,0,r*1.72,sunGlow);c.restore();
            solarRays(c,r,cut,light);c.restore();
          } else halo(r*1.27,'#'+data[j][3]+'42');
          world(c, j, ob.pic, r, angle, p, cut, satellite);
          c.restore();
        }
        let current = getMap(i, moon, m),
          out = ease(flight / 0.76),
          arrive = ease((flight - 0.22) / 0.78);
        draw(
          i,
          current,
          W * (orbitX - 0.91 * out),
          H * (orbitY + 0.12 * out),
          Math.min(base * zoom, Math.max(closeLimit,R)) * (1 - out * 0.985),
          phase + depth*viewTurn/T,
          pitch,
          depth * (1 - ease(flight / 0.23)),
          moon
        );
        if (fly) {
          let j = target,
            next = getMap(j);
          draw(
            j,
            next,
            W * (destX + 0.36 * (1 - ease(flight / 0.87))),
            H * (destY - 0.14 * (1 - arrive)),
            radius(j) * (0.02 + 0.98 * arrive ** 2),
            (.0384 * (j===2?-1:1)) * (flight - 1),
            0,
            0,
            false
          );
          $('#notice').textContent =
            data[i][0] +
            '　⟶　' +
            data[j][0] +
            '　' +
            Math.floor(100 * flight) +
            '%';
          if (flight >= 1) {
            i = target;
            fly = phase = tilt = k = m = depth = descent = 0;
            zoom = 1;
            main.classList.remove('flying');
            $('#notice').textContent = '';
            show();
          }
        } else {
          $('#hint').textContent = inside
            ? (i===0?'90° 楔形剖面':'内部结构 · 局部放大')+' · 拖动旋转 · 点层名看尺寸'
            : (current.loaded
                ? current.res + ' px 贴图' + (current.opal?' · 哈勃近红外增强色':!moon&&[7,8].includes(i)?' · 增强色':'')
                : moon
                  ? '卫星模拟'
                  : current.failed
                    ? '示意图 · 点击导入高清贴图'
                    : '正在加载高清贴图') +
              '　·　' +
              (k === 1 ? '拖动旋转 / 滚轮缩放' : '拖动旋转');
        }
      }


      let ctx,
        sound = false,
        bus,
        timer;
      function fade() {
        clearInterval(timer);
        if (bus) {
          let old = bus;
          old.gain.setTargetAtTime(0, ctx.currentTime, 0.55);
          setTimeout(() => old.disconnect(), 4000);
        }
      }
      function theme(j) {
        fade();
        bus = ctx.createGain();
        bus.gain.value = 0;
        bus.connect(ctx.destination);
        bus.gain.setTargetAtTime(0.22, ctx.currentTime, 0.65);
        let beat = 0,
          root = [48, 45, 50, 53, 43, 38, 46, 49, 41, 43][j],
          pace = 850 + j * 52;
        function play(n, vol, len, delay = 0) {
          let t = ctx.currentTime + delay,
            o = ctx.createOscillator(),
            g = ctx.createGain();
          o.frequency.value = 440 * 2 ** ((root + n - 69) / 12);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(vol, t + (len > 7 ? 1.9 : 0.16));
          g.gain.exponentialRampToValueAtTime(0.0001, t + len);
          o.connect(g).connect(bus);
          o.start(t);
          o.stop(t + len);
        }
        function pulse() {
          let chord = [0, -5, -3, -7][Math.floor(beat / 8) % 4];
          if (!(beat % 8))
            [-12, 0, 7, 14, 15].forEach((n, h) =>
              play(chord + n, 0.16, 14, h * 0.21)
            );
          let n =
            [12, 19, 24, 26, 27, 31, 34, 36][
              (beat * ((j % 3) + 1) + j + Math.floor(beat / 3)) % 8
            ] + chord;
          if (beat % 5 !== 4) {
            play(n, 0.21, 4);
            play(n + 12, 0.042, 2);
            play(n, 0.055, 4, 0.48);
          }
          beat++;
        }
        pulse();
        timer = setInterval(pulse, pace);
      }
      $('#music').onclick = () => {
        try {
          ctx ??= new AudioContext();
          ctx.resume();
          sound = !sound;
          if (sound) theme(i);
          else fade();
          $('#music').textContent = sound ? '♫ 关闭音乐' : '♫ 音乐';
        } catch {
          $('#music').textContent = '音频不可用';
        }
      };
      $('#hint').onclick = () => {
        $('#local').click();
      };
      $('#local').onchange = e => {
        for (let file of e.target.files) {
          let idx = files.findIndex(x => file.name.toLowerCase().includes(x));
          let ob =
            idx < 0
              ? getMap(i, isMoon(), m)
              : idx === 10
                ? getMap(3, true)
                : getMap(idx);
          let im = new Image();
          im.onload = () => {
            ob.pic = im;
            ob.loaded = true;
            ob.res = im.naturalWidth;
            const planet=idx<0 && !isMoon()?i:idx;
            if(hasRings(planet)) updateRingIcon(planet,ob);
            thumb();
            URL.revokeObjectURL(im.src);
          };
          im.src = URL.createObjectURL(file);
        }
      };
      $('#save').onclick = async () => {
        const save=$('#save');
        let source;
        save.disabled=true; save.textContent='…';
        try {source=await standalonePage()}
        catch {alert('有图片未能下载，请检查网络后重试。');return}
        finally {save.disabled=false;save.textContent='↓'}
        let a = document.createElement('a');
        a.href = URL.createObjectURL(
          new Blob([source], { type: 'text/html;charset=utf-8' })
        );
        a.download = '遨游太空.html';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      };
      // Vector astronomical signs keep their strokes and colour across platforms.
      function art(j){
        const shapes=[
          'M12 2a10 10 0 1 0 .01 0 M12 11a1 1 0 1 0 .01 0',
          'M7 2c0 6 10 6 10 0 M12 6a5.5 5.5 0 1 0 .01 0 M12 17v6M8 20h8',
          'M12 2a7 7 0 1 0 .01 0M12 16v7M8 19.5h8',
          'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2v20',
          'M9 8a7 7 0 1 0 .01 0M14 10l8-8M15 2h7v7',
          'M4 7C4 1 13 1 12 7Q11 12 3 16h18M17 3v19',
          'M4 5h10M8 2v13c2-9 13-9 10-1-1 3-5 7 0 8',
          'M4 3v12M20 3v12M4 9h16M12 2v14M12 16a3.5 3.5 0 1 0 .01 0',
          'M3 4v4q0 7 9 7t9-7V4M1 6l2-3 2 3M19 6l2-3 2 3M12 2v21M9 5l3-3 3 3M7 19h10',
          'M6 21V3h7a5 5 0 0 1 0 10H6M6 21h13'
        ];
        return '<span class="art" style="--accent:#'+data[j][3]+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[j]+'"/></svg><span>'+data[j][0]+'</span></span>';
      }
      // Average periods (Earth days), semi-major axes (AU), eccentricities and inclinations.
      const axes=[0,.387099,.723336,1.000003,1.52371,5.20289,9.53668,19.18916,30.06992,39.48212],
        periods=[1,87.969,224.701,365.256,686.98,4332.59,10759.22,30688.5,60182,90560],
        eccentric=[0,.2056,.0068,.0167,.0934,.0484,.0539,.0473,.0086,.24883],
        incl=[0,7,3.395,0,1.85,1.305,2.486,.773,1.77,17.14],
        offset=[0,2.45,5.52,.74,3.44,1.98,5.9,4.17,.66,4.93],
        rates=[.25,1,5,30,100,365];
      const voyage={mode:'',yaw:0,pitch:.56,zoom:1,real:false,labels:true,run:!quietStars,days:0,first:true,blend:0,arrive:0,go:null,pair:[3,5],pins:[],fingers:new Map()};
      function initSpace(){
        const opts=data.map((a,j)=>'<option value="'+j+'">'+a[0]+(j===9?'（矮行星）':'')+'</option>').join('');
        $('#chooseWorld').innerHTML='<option value="">飞往…</option>'+opts;
        for(const id of ['pairA','pairB'])$('#'+id).innerHTML=opts;
        $('#pairA').value='3';$('#pairB').value='5';
        $('#skyNames').innerHTML=data.map((a,j)=>'<button class="tag" id="tag'+j+'" onclick="visitWorld('+j+')" aria-label="飞往'+a[0]+'">'+art(j)+'</button>').join('');
        updatePair();syncFlight();
      }
      function syncFlight(){
        const v=voyage;
        $('#playing').textContent=v.run?'暂停公转':'开始公转';
        $('#nameSwitch').textContent=v.labels?'隐藏名称':'显示名称';
        $('#scaleRead').textContent=Number(v.zoom.toFixed(1))+'×';
        for(const [id,on] of [['teach',!v.real],['actual',v.real],['above',v.pitch>1.54],['edge',Math.abs(v.pitch)<.025],['angle',Math.abs(v.pitch-.56)<.02]])
          $('#'+id).setAttribute('aria-pressed',String(on));
        $('#skyNote').textContent=Math.abs(v.pitch)<.11?'侧视时相遇的标记会分开，细线指向轨道位置。':v.real?'轨道按实际比例，星球为标记。放大看内行星。':'教学示意以太阳为圆心，轨道间距和星球大小已调整。';
        speedText();
      }
      function speedText(){$('#paceText').textContent='1 秒 = '+rates[+$('#pace').value]+' 天'}
      function toggleNames(){voyage.labels=!voyage.labels;syncFlight()}
      function toggleMotion(){voyage.run=!voyage.run;syncFlight()}
      function look(p){voyage.pitch=Math.min(PI/2,p);syncFlight()}
      function zoomBy(factor){voyage.zoom=factor?Math.max(.55,Math.min(voyage.real?96:6,voyage.zoom*factor)):1;syncFlight()}
      function setScale(real){if(voyage.real!==real){voyage.real=real;zoomBy(0)}}
      function pairChanged(n){
        const v=voyage,old=v.pair[n];v.pair[n]=+$(n?'#pairB':'#pairA').value;
        if(v.pair[1-n]===v.pair[n]){v.pair[1-n]=old;$(n?'#pairA':'#pairB').value=old}
        updatePair();
      }
      // Masses in 10^24 kg. Equal-density reference balls in mass mode.
      const masses=[1988400,.330103,4.86731,5.97217,.641691,1898.125,568.317,86.8099,102.4092,.0130246];
      function metricRadius(j){return voyage.mass?Math.cbrt(masses[j]):radii[j]}
      function toggleMass(){voyage.mass=!voyage.mass;updatePair()}
      function updatePair(){
        const mass=voyage.mass,values=mass?masses:radii;
        const [big,little]=voyage.pair.slice().sort((a,b)=>values[b]-values[a]);
        const ratio=values[big]/values[little],key=mass?'质量':'直径';
        const amount=j=>mass?Number((values[j]/values[3]).toPrecision(4)).toLocaleString('zh-CN',{maximumSignificantDigits:4})+' 个地球质量':'直径约 '+Math.round(2*radii[j]).toLocaleString('zh-CN')+' 千米';
        $('#metric').textContent=mass?'切换到直径':'切换到质量';
        $('#metric').setAttribute('aria-pressed',String(!!mass));
        if(voyage.mode==='size')$('#spaceTitle').textContent='星球'+key+'对比';
        $('.sizeFoot').innerHTML=(mass?'假设密度相同，球的体积代表质量比例，光环不计入':'球体按平均直径等比绘制，光环不计入直径')+'<br>点星球或名称，飞近看看';
        $('#ratio').innerHTML=data[big][0]+'的'+key+'约为'+data[little][0]+'的 <b>'+Number(ratio.toPrecision(4)).toLocaleString('zh-CN',{maximumSignificantDigits:4})+' 倍</b>';
        $('#duo').innerHTML=voyage.pair.map((j,n)=>'<button class="duoTag" style="left:'+(n?74:26)+'%;top:74%" onclick="visitWorld('+j+')">'+art(j)+'<small>'+amount(j)+'</small></button>').join('');
      }
      function exitSpace(){
        voyage.mode='';voyage.go=null;voyage.fingers.clear();voyage.pins=[];
        main.classList.remove('spaceOn','sizes');$('#space').classList.remove('departing');
      }
      function enterSpace(mode){
        const v=voyage;const fromHome=inCatalog&&!v.mode;
        if(!inCatalog)homePage();
        v.mode=mode;v.go=null;v.pins=[];v.fingers.clear();
        v.arrive=fromHome&&mode==='orbit'&&!quietStars?performance.now():0;
        main.classList.add('spaceOn');main.classList.toggle('sizes',mode==='size');
        $('#space').classList.remove('departing');
        $('#spaceTitle').textContent=mode==='orbit'?'太阳系全景':'星球大小对比';
        $('#switchSpace').textContent=mode==='orbit'?'大小与质量':'全景';
        if(mode==='size')updatePair();fit();syncFlight();
      }
      function visitWorld(j){
        if(!voyage.mode||voyage.go)return;
        const p=voyage.pins.find(x=>x.j===j);
        getMap(j);
        voyage.go={j,x:p?p.x:W/2,y:p?p.y:H*.45,r:p?p.r:4,start:performance.now()};
        $('#space').classList.add('departing');
      }
      function travelBall(j,x,y,r,t,opacity=1){
        const pic=portraits[j]||cache.get(j)?.pic;
        c.save();c.translate(x,y);c.globalAlpha*=opacity;
        if(!j)halo(r*1.95,'#ff902a8f');
        if(pic&&(r>=3.5||j===8&&r>=1.8))world(c,j,pic,r,t*.000016*(j===2||j===7?-1:1),0,0,false,true);
        else circle(0,0,r,'#'+data[j][3]);
        c.restore();
      }
      // Teaching circles share a centre at the Sun. The physical
      // model uses the JPL J2000 elements, with illustrative initial anomalies.
      const teachingAxes=[0,.196,.291,.398,.499,.59,.71,.81,.905,1];
      const nodes=[0,48.3308,76.6798,0,49.5595,100.4739,113.6624,74.0169,131.7842,110.3039];
      const perihelia=[0,77.4578,131.6025,102.9377,-23.9436,14.7285,92.5989,170.9543,44.9648,224.0689];
      function systemProjection(v){
        const vertical=small&&H>W*1.38, mix=v.blend;
        const top=small?Math.max(112,.15*H):Math.max(70,H*.098);
        const bottom=H-(small?Math.max(170,H*.20):W<1020?159:132);
        const cy=(top+bottom)/2,cx=W/2;
        const halfX=W*(small?.444:.448),halfY=(bottom-top)*.466;
        const s=Math.sin(v.pitch),c0=Math.cos(v.pitch);
        const bodies=axes.map((au,j)=>{
          const a=teachingAxes[j]*(1-mix)+au/axes.at(-1)*mix;
          const ecc=eccentric[j]*mix;
          const omega=nodes[j]*PI/180*mix+v.yaw;
          const arg=(perihelia[j]-nodes[j])*PI/180*mix;
          const inc=incl[j]*PI/180*mix;
          const co=Math.cos(omega),so=Math.sin(omega),ca=Math.cos(arg),sa=Math.sin(arg);
          function camera(x,y){
            const u=ca*x-sa*y,vv=sa*x+ca*y;
            const xx=co*u-so*vv*Math.cos(inc),q=so*u+co*vv*Math.cos(inc),zz=vv*Math.sin(inc);
            // Positive depth is closer. At an oblique view, the bottom arc is near.
            const down=-q*s-zz*c0,depth=-q*c0+zz*s;
            return vertical?[-down,xx,depth]:[xx,down,depth];
          }
          const U=camera(a,0),V=camera(0,a*Math.sqrt(1-ecc*ecc));
          const center=U.map(x=>-ecc*x);
          return {ecc,center,U,V};
        });
        const outer=bodies.at(-1);
        const extent=d=>Math.max(...bodies.map(o=>Math.hypot(o.U[d],o.V[d])+Math.abs(o.center[d]-outer.center[d]*(1-mix))));
        const spanX=extent(0),spanY=extent(1);
        const fit=Math.min(halfX/Math.max(.01,spanX),halfY/Math.max(.01,spanY));
        const scale=fit*v.zoom;
        const shift=Math.min(scale,fit)*(1-mix);
        const ox=cx-outer.center[0]*shift,oy=cy-outer.center[1]*shift;
        // A fixed display scale for each view prevents the globes from swelling
        // during ordinary conjunctions. True-distance markers shrink at low zoom.
        const unit=Math.min(462,fit)*Math.min(1.45,Math.sqrt(v.zoom));
        const shortAxis=Math.max(.46,Math.abs(s));
        const base=unit*Math.min(1,.59+.42*shortAxis);
        const marker=[.077,.015,.022,.023,.016,.035,.025,.020,.020,.012];
        for(const [j,o] of bodies.entries()){
          const lower=j?2.1:6;
          const teaching=Math.max(lower,marker[j]*base);
          const real=Math.max(j?2:5,teaching*(j===0?.20:.48));
          o.radius=teaching+(real-teaching)*mix;
          o.point=u=>{
            const C=Math.cos(u),S=Math.sin(u);
            const val=i=>scale*(o.center[i]+C*o.U[i]+S*o.V[i]);
            return [ox+val(0),oy+val(1),val(2)];
          };
        }
        return {bodies,scale};
      }
      function markerExtent(p,angle){
        const ring=ringGeometry[p.j];
        if(!ring||p.r<3.5)return p.r;
        const delta=angle-ring.angle;
        return p.r*Math.max(1,ring.outer*Math.hypot(Math.cos(delta),ring.flatten*Math.sin(delta)));
      }
      // Small projected separations get a leader. Keep the orbital point and time unchanged.
      const previousPins=new Map();
      function avoidContacts(pins){
        const ext=p=>p.r*(ringGeometry[p.j]?.outer??1);
        for(const p of pins){
          p.ax=p.x;p.ay=p.y;
          const old=previousPins.get(p.j);
          if(old&&Math.abs(p.x-old.ax)+Math.abs(p.y-old.ay)<60){p.x+=old.dx*.86;p.y+=old.dy*.86}
        }
        for(let pass=0;pass<26;pass++){
          let changed=false;
          for(let i=0;i<pins.length;i++)for(let j=i+1;j<pins.length;j++){
            const a=pins[i],b=pins[j],dx=b.x-a.x,dy=b.y-a.y;
            const dist=Math.hypot(dx,dy),min=ext(a)+ext(b)+2;
            if(dist>=min-.01)continue;
            const ux=dist<.001?0:dx/dist,uy=dist<.001?1:dy/dist;
            const w=i?.5:0,d=(min-dist)*1.001;
            a.x-=ux*w*d;a.y-=uy*w*d;b.x+=ux*(1-w)*d;b.y+=uy*(1-w)*d;changed=true
          }
          if(!changed)break;
        }
        for(const p of pins){
          const dx=p.x-p.ax,dy=p.y-p.ay;previousPins.set(p.j,{ax:p.ax,ay:p.ay,dx,dy});
          if(Math.hypot(dx,dy)>p.r+1){c.beginPath();c.moveTo(p.ax,p.ay);c.lineTo(p.x,p.y);c.strokeStyle='#9db0ca99';c.lineWidth=.75;c.stroke()}
        }
      }
      function orbitView(t,dt){
        if(atlasSize!==W+'x'+H)plotAtlas();
        skyLights(t);
        const v=voyage,go=v.go,z=go?ease((t-go.start)/(quietStars?120:1420)):0;
        v.pins=[];
        c.save();c.globalAlpha=1-z;
        if(v.mode==='size'){
          const max=Math.max(...v.pair.map(j=>metricRadius(j)*Math.max(1,(ringGeometry[j]?.outer||1)*.99)));
          const unit=Math.min(.215*W,.195*H)/max;
          v.pair.forEach((j,n)=>{
            const x=W*(n?.74:.26),y=H*.502,r=metricRadius(j)*unit;
            v.pins.push({j,x,y,r});
            c.save();c.strokeStyle='#cfe6fd8a';c.lineWidth=.8;
            c.beginPath();c.moveTo(x-r,y+r+9);c.lineTo(x+r,y+r+9);
            for(const sign of [-1,1]){c.moveTo(x+sign*r,y+r+5);c.lineTo(x+sign*r,y+r+13)}
            c.stroke();c.setLineDash([2,5]);c.beginPath();c.moveTo(x,y+r+14);c.lineTo(x,H*.72);c.stroke();
            if(r<10){c.beginPath();c.arc(x,y,14,0,T);c.stroke()}
            c.restore();
          });
        }else{
          const intro=v.arrive?ease((t-v.arrive)/3300):1;
          if(v.run&&!go&&intro===1)v.days+=dt*.001*rates[+$('#pace').value];
          v.blend+=((v.real?1:0)-v.blend)*(quietStars?1:1-Math.exp(-dt/180));
          if(Math.abs(v.blend-Number(v.real))<.0002)v.blend=Number(v.real);
          const projection=systemProjection(v);
          for(let j=0;j<data.length;j++){
            const tr=track[j],orbit=projection.bodies[j];
            if(j){
              c.beginPath();
              for(let n=0;n<=224;n++){
                const u=n*T/224,[x,y]=orbit.point(u);
                c.lineTo(x*intro+(1-intro)*(track[0].x+tr.a*Math.cos(u)),y*intro+(1-intro)*(track[0].y-tr.b*Math.sin(u)));
              }
              c.closePath();
              c.strokeStyle='rgba(171,204,239,'+(.26+.09*(j%2))+')';c.lineWidth=.9;c.stroke();
            }
            const mean=offset[j]+T*((v.days%periods[j])/periods[j]);
            let e=mean;
            for(let n=0;n<6;n++)e-=(e-orbit.ecc*Math.sin(e)-mean)/(1-orbit.ecc*Math.cos(e));
            const [x,y,d]=orbit.point(e);
            const startR=tr.d*(j===5?.4464:j===6?.215:j===7?.303:j===8?.19:.486);
            v.pins.push({j,x:tr.x+(x-tr.x)*intro,y:tr.y+(y-tr.y)*intro,r:orbit.radius*intro+startR*(1-intro),d});
          }
          // Projected radii stay fixed during conjunctions. Only depth determines occlusion.
          avoidContacts(v.pins);
          v.pins.sort((a,b)=>a.d-b.d);
          layoutSkyTags(intro,dt);
        }
        for(const p of v.pins)if(!go||p.j!==go.j)travelBall(p.j,p.x,p.y,p.r,t);
        c.restore();
        if(go){
          const x=W*(small?.5:.71),y=H*(small?.246:.444);
          travelBall(go.j,go.x+(x-go.x)*z,go.y+(y-go.y)*z,go.r+(radius(go.j)-go.r)*z,t);
          if(z>=1){openStop(go.j);zoom=1;phase=t*.000016*(i===2||i===7?-1:1)}
        }
      }
      const labelOffsets=new Map();
      function layoutSkyTags(intro,dt){
        const elapsed=Math.max(0,Math.min(48,dt));
        const follow=1-Math.exp(-elapsed/125);
        const v=voyage,boxes=[],pad=small?2:4;
        const top=small?Math.max(.15*H,106):H*.09;
        const bottom=H-(small?Math.max(167,H*.20):W<1020?156:128);
        const tight=v.real&&v.zoom<7;
        const screen = (small?'m':'d')+W+':'+H;
        const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
        for(const p of [...v.pins].sort((a,b)=>a.j-b.j)){
          const tag=$('#tag'+p.j);
          tag.hidden=!v.labels||intro<.86||p.x<-4||p.y<top-10||p.x>W+4||p.y>bottom+10;
          if(tag.hidden){labelOffsets.delete(p.j);continue}
          const w=tag.offsetWidth,h=tag.offsetHeight;
          const dh=markerExtent(p,PI/2);
          let dx=0,dy=(p.j===2||p.j===4||p.j===7?-1:1)*(dh+5+h/2);
          if(p.j>0&&p.j<=4&&!tight){
            const sun=v.pins.find(a=>a.j===0);
            const x=p.x-sun.x,y=p.y-sun.y,dist=Math.max(1,Math.hypot(x,y));
            dx=(w/2+6+p.r)*x/dist;
            dy=(h/2+6+dh)*y/dist;
          }
          if(tight&&p.j<=4){
            dx=[0,-1,1,-1,1][p.j]*(w*.76+7);
            dy=[1.55,-1,-1,1,1][p.j]*(h+11);
          }
          const memory=labelOffsets.get(p.j);
          const old=memory&&memory.screen===screen?memory:null;
          const a=old?old.x+(dx-old.x)*follow:dx,b=old?old.y+(dy-old.y)*follow:dy;
          boxes.push({p,tag,w,h,dx,dy,x:p.x+a,y:p.y+b,old});
        }
        // Resolve contacts locally, retaining the offset from the previous
        // frame. No grid search or swapping slots when planets exchange depth.
        const barriers=small?[[W-30,H*.19+53,58,116]]:[[W*.5,W<1020?H*.1+20:0,228,W<1020?50:2],[W-48,H*.42+62,66,136]];
        for(let pass=0;pass<15;pass++){
          for(const b of boxes){
            const w=b.w/2,h=b.h/2;
            for(const [x,y,bw,bh] of barriers){
              const dx=b.x-x,dy=b.y-y;
              const sx=w+bw/2-Math.abs(dx),sy=h+bh/2-Math.abs(dy);
              if(sx>0&&sy>0){
                if(sx<sy)b.x+=Math.sign(dx||1)*sx;
                else b.y+=Math.sign(dy||1)*sy;
              }
            }
            for(const p of v.pins){
              const dx=b.x-p.x,dy=b.y-p.y;
              const wide=w+markerExtent(p,0)+pad-Math.abs(dx);
              const tall=h+markerExtent(p,PI/2)+pad-Math.abs(dy);
              if(wide<=0||tall<=0)continue;
              if(wide<tall)b.x+=Math.sign(dx||b.dx||1)*wide;
              else b.y+=Math.sign(dy||b.dy||1)*tall;
            }
            b.x=clamp(b.x,w+3,W-w-3);b.y=clamp(b.y,top+h,bottom-h);
          }
          for(let j=0;j<boxes.length;j++)for(let k=j+1;k<boxes.length;k++){
            const a=boxes[j],b=boxes[k],dx=a.x-b.x,dy=a.y-b.y;
            const sx=(a.w+b.w)/2+pad-Math.abs(dx),sy=(a.h+b.h)/2+pad-Math.abs(dy);
            if(sx<=0||sy<=0)continue;
            if(sx<sy){const d=Math.sign(dx||1)*sx*.51;a.x+=d;b.x-=d}
            else{const d=Math.sign(dy||1)*sy*.51;a.y+=d;b.y-=d}
          }
        }
        const placed=[];
        for(const b of boxes){
          const {tag,p,w,h,old}=b;
          // Treat the solver as a target. Never snap to a free slot across an orbit.
          let ox=b.x-p.x,oy=b.y-p.y;
          if(old){
            const dx=ox-old.x,dy=oy-old.y;
            const gain=Math.min(1-Math.exp(-elapsed/44),.082*elapsed/Math.max(.01,Math.hypot(dx,dy)));
            ox=old.x+dx*gain;oy=old.y+dy*gain;
          }
          // A label can pass an object en route to its new position.
          // Check the interpolated rectangle as well as the target, allowing
          // small local corrections while keeping the label on the same side.
          function clearance(x,y){
            let gap=Math.min(x-w/2,W-x-w/2,y-h/2-top,bottom-y-h/2);
            function boxGap(u,v,bw,bh){
              return Math.max(Math.abs(u-x)-(w+bw)/2,Math.abs(v-y)-(h+bh)/2);
            }
            for(const rect of barriers)gap=Math.min(gap,boxGap(...rect));
            for(const q of placed)gap=Math.min(gap,boxGap(q.x,q.y,q.w,q.h));
            for(const q of v.pins){
              const ax=Math.max(0,Math.abs(q.x-x)-w/2),ay=Math.max(0,Math.abs(q.y-y)-h/2);
              gap=Math.min(gap,Math.hypot(ax,ay)-markerExtent(q,Math.atan2(y-q.y,x-q.x)));
            }
            return gap
          }
          const sx=p.x+ox,sy=p.y+oy;
          let x=sx,y=sy,gap=clearance(x,y);
          if(gap<1.5){
            const reach=old&&old.alpha>.05?Math.min(8,1+elapsed*.17):18;
            for(let d=1.6;d<=reach&&gap<1.5;d+=1.6){
              for(let j=0;j<12;j++){
                const tx=sx+d*Math.cos(j*PI/6),ty=sy+d*Math.sin(j*PI/6);
                const space=clearance(tx,ty);
                if(space>gap+.01){x=tx;y=ty;gap=space}
              }
            }
            ox=x-p.x;oy=y-p.y
          }
          const goal=ease((gap-.42)/1.08)*ease((intro-.86)/.14);
          const alpha=gap<.6?0:old?old.alpha+(goal-old.alpha)*(1-Math.exp(-elapsed/(goal<old.alpha?50:100))):goal;
          tag.style.opacity=alpha.toFixed(3);tag.style.pointerEvents=alpha>.52?'auto':'none';
          if(alpha>.01)placed.push({x,y,w,h});
          labelOffsets.set(p.j,{x:ox,y:oy,screen,alpha});
          tag.style.transform='translate3d('+(x-w/2).toFixed(2)+'px,'+(y-h/2).toFixed(2)+'px,0)';
          c.save();c.globalAlpha*=alpha;
          c.beginPath();c.moveTo(p.x,p.y);c.lineTo(x,y);
          c.lineWidth=.8;c.strokeStyle='#b6d3f48c';c.stroke();c.restore();
        }
      }
      function pointerSpace(e,state){
        const v=voyage,points=v.fingers;
        const rect=can.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
        const id=e.pointerId,prev=points.get(id);
        if(state==='down'){
          can.setPointerCapture(id);points.set(id,{x,y,sx:x,sy:y,moved:false});
          if(points.size>1)for(const p of points.values())p.moved=true;
        }else if(prev&&state==='move'){
          if(Math.hypot(x-prev.sx,y-prev.sy)>5)prev.moved=true;
          if(v.mode==='orbit'&&prev.moved){
            if(points.size===2){
              const q=[...points.values()].find(p=>p!==prev);
              zoomBy(Math.hypot(x-q.x,y-q.y)/Math.max(1,Math.hypot(prev.x-q.x,prev.y-q.y)));
            }else{
              v.yaw+=(x-prev.x)*.009;v.pitch=Math.max(-PI/2,Math.min(PI/2,v.pitch+(y-prev.y)*.008));syncFlight();
            }
          }
          prev.x=x;prev.y=y;
        }else if(prev){
          points.delete(id);
          if(!prev.moved&&state==='up'){
            const targets=v.pins.slice().reverse().map(a=>({...a,dist:Math.hypot(a.x-x,a.y-y)}));
            const p=targets.find(a=>a.dist<=a.r)||targets.sort((a,b)=>a.dist-b.dist)[0];
            if(p&&p.dist<Math.max(22,p.r+6))visitWorld(p.j);
          }
        }
      }
      let inCatalog=true;
      function homePage(){
        exitSpace();
        inCatalog=true;main.style.minHeight='';auto=false;fly=k=m=depth=descent=0;drag=null;
        main.classList.remove('flying','annotated');
        main.classList.add('catalog');
        $('#auto').textContent='自动航行';
        fit();window.scrollTo(0,0);
      }
      function openStop(j,automatic=false){
        exitSpace();
        inCatalog=false;main.classList.remove('catalog','flying','annotated');
        i=target=j;k=m=depth=descent=phase=tilt=fly=sunAge=0;
        zoom=.54;extra=1;drag=null;auto=automatic;
        $('#auto').textContent=auto?'暂停航行':'自动航行';
        fit();show();if(sound)theme(j);
        window.scrollTo(0,0);
      }
      const portraits=[],track=[];
      let atlasSize='',lastSpin=-500;
      function drawStop(j,pic){
        portraits[j]=pic;
        lastSpin=-500;
      }
      let skyPlate,glints=[];
      function bakeSky(){
        skyPlate=document.createElement('canvas');
        const w=skyPlate.width=Math.min(1440,Math.ceil(W*1.15)),h=skyPlate.height=Math.min(1240,Math.ceil(H*1.15));
        const ctx=skyPlate.getContext('2d'),field=document.createElement('canvas');
        field.width=480;field.height=320;
        const g=field.getContext('2d'),image=g.createImageData(480,320),pixels=image.data;
        for(let y=0;y<320;y++)for(let x=0;x<480;x++){
          const u=x/480,v=y/320,X=10+6*u,Y=10+4*v;
          const warp=f(X,Y)+.45*f(X*2,Y*2);
          const path=v-.96+.76*u+.18*warp;
          let gas=0;
          for(let i=1;i<100;i*=2)gas+=f(i*(X+warp*.29),i*(Y+warp*.58))/Math.pow(i,.65);
          const mist=Math.max(0,.6+gas)*Math.exp(-path*path*12)+.15*Math.max(0,.35+gas)*Math.exp(-((v-.72+.16*u)**2)*18);
          const cloud=mist*(.52+.48*Math.sin(2.9*u))+.16*Math.exp(-path*path*6);
          const violet=.5+.5*Math.cos(9*u+3*warp);
          const pos=4*(x+480*y);
          pixels[pos]=2+cloud*(10+18*violet);
          pixels[pos+1]=4+cloud*(23-10*violet);
          pixels[pos+2]=10+cloud*(38+7*violet);
          pixels[pos+3]=255;
        }
        g.putImageData(image,0,0);ctx.drawImage(field,0,0,w,h);
        glints=[];
        const rand=Math.random,N=Math.min(4600,Math.max(560,W*H/470));
        for(let n=0;n<N;n++){
          const x=rand(),y=rand(),p=rand(),r=.23+1.25*p**9;
          const col=['#e1edff','#fff1d4','#98cfff','#ffffff'][n%4];
          if(rand()<.19||p>.982){
            glints.push([x,y,r,col,rand()*T,6500+rand()*11700,rand()*T]);continue;
          }
          ctx.fillStyle=col;ctx.globalAlpha=.21+.56*rand();
          ctx.beginPath();ctx.arc(x*w,y*h,r*w/W,0,T);ctx.fill();
        }
      }
      function skyLights(t){
        c.drawImage(skyPlate,0,0,W,H);
        c.save();
        for(const [u,v,r,col,a,period,phase] of glints){
          const x=u*W,y=v*H,z=quietStars?0:T*t/period;
          const power=.52+.30*Math.sin(z+a)+.13*Math.sin(z*.59+phase);
          c.fillStyle=col;
          if(r>1.04){
            c.globalAlpha=.085*power;c.beginPath();c.arc(x,y,r*3.4,0,T);c.fill();
            c.globalAlpha=.16*power;c.beginPath();c.arc(x,y,r*1.8,0,T);c.fill();
          }
          c.globalAlpha=power;c.beginPath();c.arc(x,y,r*(.85+.22*power),0,T);c.fill();
        }
        c.restore();
      }
      let beltLayer;
      function makeBelts(){
        const layer=document.createElement('canvas'),ratio=Math.min(2,devicePixelRatio);
        const compact=W<=760&&H>W*.79;
        layer.width=W*ratio;layer.height=H*ratio;
        const brush=layer.getContext('2d');brush.scale(ratio,ratio);
        let seed=13259;
        function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
        for(const [lo,hi,tint,N] of [[4,5,'#d9cabc',6200],[8,9,'#9cbada',8200]]){
          const left=track[lo],right=track[hi];
          for(let n=0;n<N*(compact?.46:1);n++){
            const u=(rand()+rand()+rand())/3,frac=lo===4?.24+u*.39:.32+u*.79;
            const a=left.a+(right.a-left.a)*frac,b=left.b+(right.b-left.b)*frac;
            const t=(rand()-.5)*Math.PI*.98;
            const x=track[0].x+a*Math.cos(t)+(rand()-.5)*W*.006;
            const y=track[0].y+b*Math.sin(t)+(rand()-.5)*H*.01;
            if(track.slice(1).some((p,i)=>Math.hypot(x-p.x,y-p.y)<p.d*(i===5?.51:i===4?.49:.36)+3))continue;
            const size=.45+rand()**5*(lo===4?1.16:1.04);
            let opacity=Math.min(1,Math.max(0,Math.min((y/H-.13)*9,(.905-y/H)*13)));
            if(compact){
              opacity*=.65;
              for(const p of track.slice(1)){
                const dx=Math.abs(x-p.x),dy=Math.abs(y-p.y-p.level-10);
                opacity*=Math.max(.03,Math.min(1,Math.max((dx-32)/17,(dy-11)/15)))
              }
            }
            brush.fillStyle=tint;brush.globalAlpha=opacity*(.25+.65*rand())*(Math.sin(Math.PI*u)**2);
            brush.beginPath();brush.ellipse(x,y,size,size*.65,rand()*3,0,T);brush.fill()
          }
        }
        return layer
      }
      function plotAtlas(){
        bakeSky();
        const phone=W<=760&&H>W*.79,cy=H*(phone?.513:.505);
        const size=Math.min(W/1330,H/695);
        const sun=Math.min(W*(phone?.40:.245),H*.408);
        const origin=Math.min(-.012*W,W*(phone?.161:.095)-sun);
        const xs=phone?[0,.30,.414,.51,.615,.67,.763,.842,.913,.932]:
          [0,.155,.226,.302,.374,.504,.671,.792,.884,.963];
        const ys=phone?[0,-.064,.069,-.196,.197,-.069,.054,-.19,.197,-.059]:
          [0,.006,-.006,.005,-.003,.002,-.008,.005,-.004,.004];
        const diam=phone?[0,27,37,41,32,60,80,55,86,20]:[0,33,55,63,47,136,193,104,133,29];
        for(let j=0;j<data.length;j++){
          const a=xs[j]*W-origin,b=phone?H*(.285+.017*j):a*.85+H*.148;
          const dy=ys[j]*H,x=j?origin+a*Math.sqrt(1-(dy/b)**2):origin,y=cy+dy;
          const d=j===0?2*sun:phone?diam[j]*Math.min(1.26,W/370,H/770):diam[j]*size;
          const el=$('#stop-'+j),btn=el.parentElement;
          const level=phone?d*(j===6?.25:j===8?.29:.51)+6:Math.max(47,89*size)+(W<1060&&j%2?35:0)-dy;
          btn.style.cssText='left:'+x+'px;top:'+y+'px;--d:'+d+'px;--ink:#'+data[j][3]+';--label:'+(j===0?sun*.52:level)+'px';
          el.width=el.height=Math.min(1100,Math.ceil((j===5?1.8:1)*d*Math.min(2,devicePixelRatio)));
          track[j]={a,b,x,y,d,el,level};
        }
        beltLayer=makeBelts();
        atlasSize=W+'x'+H;lastSpin=-500;
      }
      function planetarium(t){
        if(atlasSize!==W+'x'+H)plotAtlas();
        const cy=track[0].y,ox=track[0].x;
        skyLights(t);c.save();c.drawImage(beltLayer,0,0,W,H);
        const fade=c.createLinearGradient(0,H*.065,0,H*.99);
        for(const [p,color] of [[0,'#a2bbe500'],[.23,'#a8bedd38'],[.5,'#d5e2ff56'],[.8,'#bcc9df3a'],[1,'#a4cbff00']])fade.addColorStop(p,color);
        c.strokeStyle=fade;c.lineWidth=.8;
        for(let j=1;j<data.length;j++){
          const {a,b}=track[j];c.beginPath();c.ellipse(ox,cy,a,b,0,-PI/2,PI/2);c.stroke();
        }
        c.translate(ox,cy);
        const sunR=track[0].d*.486;
        const aureole=c.createRadialGradient(0,0,sunR*.98,0,0,sunR*1.5);
        aureole.addColorStop(0,'#ffec86e0');aureole.addColorStop(.055,'#ff971680');
        aureole.addColorStop(.23,'#ff6c1228');aureole.addColorStop(1,'#ff5e0000');
        c.fillStyle=aureole;c.beginPath();c.arc(0,0,sunR*1.5,0,T);c.fill();
        solarRays(c,sunR,0,coronaLight());
        c.rotate(-.17);prominence(c,sunR,3,0);c.rotate(.17);prominence(c,sunR,2,0);
        c.rotate(2.52);prominence(c,sunR,0,0);c.restore();
        if(t-lastSpin<67||quietStars&&lastSpin>0)return;
        lastSpin=t;
        for(let j=0;j<data.length;j++){
          const {el}=track[j],pic=portraits[j];if(!pic)continue;el.style.opacity='1';
          const g=el.getContext('2d'),l=el.width;
          g.clearRect(0,0,l,l);g.save();g.translate(l/2,l/2);
          const spin=j===9?0:(quietStars?0:t*.000012)*(j===2||j===7?-1:1)*(1+j*.064);
          const radius=l*(j===5?.248:j===6?.215:j===7?.29:j===8?.19:.486);
          world(g,j,pic,radius,spin,0,0,false,true);
          g.restore();
        }
      }
      function makeCatalog(){
        $('#stops').innerHTML=data.map(([cn,en],j)=>
          '<button class="orb" onclick="openStop('+j+')" aria-label="'+cn+'"><canvas id="stop-'+j+
          '" width="300" height="300" aria-hidden="true"></canvas><strong>'+art(j)+'</strong><small>'+(j===9?'矮行星':en)+'</small></button>').join('');
        data.forEach((_,j)=>{
          if(j===7){drawStop(7,getMap(7).pic);return}
          const im=new Image();im.decoding='async';
          const cached=cache.get(j);
          setTimeout(()=>{if(!portraits[j])drawStop(j,cache.get(j)?.pic||texture(j))},900+j*100);
          if(cached)drawStop(j,cached.pic);
          im.onload=()=>drawStop(j,displayMap(j,im));
          im.onerror=()=>drawStop(j,cache.get(j)?.pic||texture(j));
          im.src=localMaps[j]||'https://www.solarsystemscope.com/textures/download/2k_'+files[j]+'.jpg';
        });
      }
      initSpace();makeCatalog();
      for(const j of [5,6,7,8]) updateRingIcon(j,getMap(j));
      requestAnimationFrame(frame);


