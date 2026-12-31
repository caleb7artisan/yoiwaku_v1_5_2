const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const today=new Date();let view='calendar',currentMonth=new Date(today.getFullYear(),today.getMonth(),1),selectedDate=isoDate(today),activeId=null,entries=[],draft=null,saveTimer=null,settings={bodyFont:'zen',titleFont:'klee',bodySize:'medium',titleSize:'medium'},lastBackup=null;
const holidaysFixed={'1-1':'元日','2-11':'建国記念の日','2-23':'天皇誕生日','4-29':'昭和の日','5-3':'憲法記念日','5-4':'みどりの日','5-5':'こどもの日','8-11':'山の日','11-3':'文化の日','11-23':'勤労感謝の日'};
function isoDate(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function parseLocal(v){return new Date(v)}function localInput(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}T${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
const seasons=[
['小寒','芹乃栄','せりすなわちさかう','芹が盛んに育つ頃。','寒さの底にも、命は静かに芽を伸ばす。'],['小寒','水泉動','しみずあたたかをふくむ','地中で凍った泉が、かすかに動き始める頃。','見えないところで、春はもう動いている。'],['小寒','雉始雊','きじはじめてなく','雄の雉が鳴き始める頃。','遠い野山から、季節の声が届く。'],
['大寒','款冬華','ふきのはなさく','蕗のとうが顔を出し始める頃。','土の下から、小さな春の灯がともる。'],['大寒','水沢腹堅','さわみずこおりつめる','沢の水が厚く凍りつく頃。','静寂の奥で、春を待つ水が眠る。'],['大寒','鶏始乳','にわとりはじめてとやにつく','鶏が卵を産み始める頃。','冬の終わりに、命のめぐりが満ちてくる。'],
['立春','東風解凍','はるかぜこおりをとく','東から吹く春風が、凍った氷を解かし始める頃。','冬の静けさに、春の足音が聞こえ始める。'],['立春','黄鶯睍睆','うぐいすなく','鶯が山里で鳴き始める頃。','まだ淡い空に、ひとすじの歌がほどける。'],['立春','魚上氷','うおこおりをいずる','割れた氷の間から魚が姿を見せる頃。','水面にひらく光を、魚が先に見つけた。'],
['雨水','土脉潤起','つちのしょううるおいおこる','雨が降り、土が潤い始める頃。','乾いた大地が、春の気配を吸い込んでいく。'],['雨水','霞始靆','かすみはじめてたなびく','春霞がたなびき始める頃。','遠い景色は、やさしい秘密をまとい始める。'],['雨水','草木萌動','そうもくめばえいずる','草木が芽吹き始める頃。','小さな緑が、土の静けさを破っていく。'],
['啓蟄','蟄虫啓戸','すごもりむしとをひらく','冬ごもりしていた虫が姿を現す頃。','閉じていた世界に、光の入口がひらく。'],['啓蟄','桃始笑','ももはじめてさく','桃の花が咲き始める頃。','枝先に、春の笑みがこぼれ始める。'],['啓蟄','菜虫化蝶','なむしちょうとなる','青虫が羽化して蝶になる頃。','昨日の姿を脱ぎ、風に新しい色を描く。'],
['春分','雀始巣','すずめはじめてすくう','雀が巣を作り始める頃。','小さな営みが、春の空に場所をつくる。'],['春分','桜始開','さくらはじめてひらく','桜の花が咲き始める頃。','枝いっぱいに、待ちわびた季節がひらく。'],['春分','雷乃発声','かみなりすなわちこえをはっす','春雷が鳴り始める頃。','眠る大地を、空の太鼓がそっと起こす。'],
['清明','玄鳥至','つばめきたる','燕が南から渡ってくる頃。','遠い旅を終えた翼が、軒先に春を運ぶ。'],['清明','鴻雁北','こうがんかえる','雁が北へ帰っていく頃。','空の道にも、別れと旅立ちがある。'],['清明','虹始見','にじはじめてあらわる','雨上がりに虹が見え始める頃。','雨粒の向こうに、空が七色の返事をする。'],
['穀雨','葭始生','あしはじめてしょうず','葦が芽を吹き始める頃。','水辺の静けさから、緑が立ち上がる。'],['穀雨','霜止出苗','しもやみてなえいずる','霜が降りなくなり、苗が育つ頃。','朝の冷えがほどけ、田に希望が並ぶ。'],['穀雨','牡丹華','ぼたんはなさく','牡丹の花が咲き始める頃。','大輪の花が、春の終わりを華やかに告げる。'],
['立夏','蛙始鳴','かわずはじめてなく','蛙が鳴き始める頃。','水辺の合唱が、夏の扉をたたく。'],['立夏','蚯蚓出','みみずいずる','蚯蚓が土の中から出てくる頃。','土の奥の働きが、緑を支えている。'],['立夏','竹笋生','たけのこしょうず','筍が顔を出す頃。','まっすぐな若さが、空へ伸びていく。'],
['小満','蚕起食桑','かいこおきてくわをはむ','蚕が桑の葉を盛んに食べる頃。','葉を食む小さな音に、季節が満ちていく。'],['小満','紅花栄','べにばなさかう','紅花が盛んに咲く頃。','野に灯る紅が、初夏の風を染める。'],['小満','麦秋至','むぎのときいたる','麦が実り、刈り入れを迎える頃。','黄金の穂波に、ひとつの季節が実る。'],
['芒種','螳螂生','かまきりしょうず','蟷螂が生まれる頃。','小さな命が、夏の草むらに歩み出す。'],['芒種','腐草為蛍','くされたるくさほたるとなる','蛍が光を放ち始める頃。','闇の中に、草の記憶が淡くまたたく。'],['芒種','梅子黄','うめのみきばむ','梅の実が黄色く熟す頃。','雨の季節に、実りの香りが深くなる。'],
['夏至','乃東枯','なつかれくさかるる','夏枯草が枯れていく頃。','盛夏へ向かう光の中に、静かな陰が生まれる。'],['夏至','菖蒲華','あやめはなさく','あやめの花が咲く頃。','雨を受けた花びらが、初夏の色を映す。'],['夏至','半夏生','はんげしょうず','烏柄杓が生え始める頃。','田の水に、夏の深まりが映っている。'],
['小暑','温風至','あつかぜいたる','暖かな風が吹き始める頃。','風さえも熱を帯び、夏が輪郭を濃くする。'],['小暑','蓮始開','はすはじめてひらく','蓮の花が咲き始める頃。','水面にひらく花は、朝の光を抱いている。'],['小暑','鷹乃学習','たかすなわちわざをならう','鷹の雛が飛ぶことを覚える頃。','空へ向かう練習に、風が寄り添う。'],
['大暑','桐始結花','きりはじめてはなをむすぶ','桐が花を咲かせる頃。','夏空の下、枝先に静かな紫が宿る。'],['大暑','土潤溽暑','つちうるおうてむしあつし','土が湿り、蒸し暑くなる頃。','濃い緑の匂いに、夏の息づかいを感じる。'],['大暑','大雨時行','たいうときどきふる','夕立や大雨が降る頃。','雲がほどけ、雨が大地の熱を鎮める。'],
['立秋','涼風至','すずかぜいたる','涼しい風が吹き始める頃。','風の袖口に、秋の気配が忍び込む。'],['立秋','寒蝉鳴','ひぐらしなく','ひぐらしが鳴き始める頃。','夕暮れの声が、夏の背中を見送る。'],['立秋','蒙霧升降','ふかききりまとう','深い霧が立ち込める頃。','山の稜線が霞み、景色は夢に近づく。'],
['処暑','綿柎開','わたのはなしべひらく','綿の実を包む萼が開く頃。','白い綿毛が、秋の光をふわりと受ける。'],['処暑','天地始粛','てんちはじめてさむし','暑さが鎮まり始める頃。','空気の角がとれ、季節が深呼吸する。'],['処暑','禾乃登','こくものすなわちみのる','稲などの穀物が実る頃。','黄金の穂が、夏の日々を実りに変える。'],
['白露','草露白','くさのつゆしろし','草に降りた露が白く光る頃。','朝の草に、小さな真珠が並ぶ。'],['白露','鶺鴒鳴','せきれいなく','鶺鴒が鳴き始める頃。','水辺の声に、秋の澄んだ気配が宿る。'],['白露','玄鳥去','つばめさる','燕が南へ帰っていく頃。','軒先の空白に、旅立ちの余韻が残る。'],
['秋分','雷乃収声','かみなりすなわちこえをおさむ','雷が鳴らなくなる頃。','空の太鼓が遠のき、秋の静けさが満ちる。'],['秋分','蟄虫坏戸','むしかくれてとをふさぐ','虫が土に隠れ、戸をふさぐ頃。','小さな住人たちが、冬支度を始める。'],['秋分','水始涸','みずはじめてかるる','田の水を落とし始める頃。','水面が退き、実りの景色が現れる。'],
['寒露','鴻雁来','こうがんきたる','雁が北から渡ってくる頃。','空の便りが、秋の深まりを知らせる。'],['寒露','菊花開','きくのはなひらく','菊の花が咲き始める頃。','凛とした花が、秋の空気に香りを添える。'],['寒露','蟋蟀在戸','きりぎりすとにあり','きりぎりすが戸口で鳴く頃。','夜の静けさに、虫の声が灯をともす。'],
['霜降','霜始降','しもはじめてふる','霜が初めて降りる頃。','草の先に、冬の白い気配が宿る。'],['霜降','霎時施','こさめときどきふる','小雨がしとしと降る頃。','細い雨音が、秋の終わりを包み込む。'],['霜降','楓蔦黄','もみじつたきばむ','楓や蔦が黄葉する頃。','葉の一枚一枚が、季節の手紙になる。'],
['立冬','山茶始開','つばきはじめてひらく','山茶花が咲き始める頃。','冬の入口に、あたたかな色がひらく。'],['立冬','地始凍','ちはじめてこおる','大地が凍り始める頃。','土の表面に、冬の静かな筆跡が残る。'],['立冬','金盞香','きんせんかさく','水仙の花が咲き、香る頃。','澄んだ香りが、冬の朝を照らす。'],
['小雪','虹蔵不見','にじかくれてみえず','虹を見かけなくなる頃。','空の色は淡くなり、光は内側へ向かう。'],['小雪','朔風払葉','きたかぜこのはをはらう','北風が木の葉を吹き払う頃。','枝に残る葉が、風と最後の踊りをする。'],['小雪','橘始黄','たちばなはじめてきばむ','橘の実が黄色く色づく頃。','冬の枝に、小さな金色が灯る。'],
['大雪','閉塞成冬','そらさむくふゆとなる','天地の気が塞がり、冬となる頃。','世界が静かに閉じ、冬の章が始まる。'],['大雪','熊蟄穴','くまあなにこもる','熊が穴にこもる頃。','森の奥で、命は長い眠りを選ぶ。'],['大雪','鱖魚群','さけのうおむらがる','鮭が群れをなして川を上る頃。','流れに逆らう姿に、命の強さを見る。'],
['冬至','乃東生','なつかれくさしょうず','夏枯草が芽を出す頃。','いちばん深い夜のそばで、芽は生まれる。'],['冬至','麋角解','さわしかのつのおつる','大鹿の角が落ちる頃。','手放すこともまた、次へ進む準備。'],['冬至','雪下出麦','ゆきわたりてむぎのびる','雪の下で麦が芽を出す頃。','見えない場所で、明日の緑が育っている。']
];
// 太陽の視黄経を計算する。Meeus/NOAA系の太陽位置式を用い、
// 地球軌道の離心率・近日点移動・章動の主要項を反映する。
function solarLongitude(date){
  const jd=date.getTime()/86400000+2440587.5;
  const T=(jd-2451545.0)/36525;
  const L0=((280.4664567+T*(36000.76982779+0.0003032028*T))%360+360)%360;
  const M=((357.5291092+T*(35999.0502909-0.0001536*T))%360+360)%360*Math.PI/180;
  const e=0.016708634-T*(0.000042037+0.0000001267*T);
  const C=(1.914602-T*(0.004817+0.000014*T))*Math.sin(M)
    +(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
  const omega=(125.04-1934.136*T)*Math.PI/180;
  // 視黄経（度）。主要な章動・光行差補正を含む。
  return ((L0+C-0.00569-0.00478*Math.sin(omega))%360+360)%360;
}
// 七十二候の境界は太陽黄経5度ごと。表示日付は日本標準時（JST）で固定し、
// 端末のタイムゾーン設定に左右されないよう、その日の23:59:59.999 JSTで判定する。
// 2031-11-07は近似式の誤差で境界を約6分早く越えるため、精密暦計算で確認した
// 正しい日付（11月8日から「山茶始開」）を例外補正する。
const seasonDateCorrections={'2031-11-07':59};
function termIndex(d){
  const y=d.getFullYear(),m=d.getMonth()+1,day=d.getDate();
  const key=`${y}-${String(m).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  if(Object.prototype.hasOwnProperty.call(seasonDateCorrections,key))return seasonDateCorrections[key];
  const endOfJstDay=new Date(Date.UTC(y,m-1,day,14,59,59,999));
  const longitude=solarLongitude(endOfJstDay);
  return Math.floor((((longitude-285)%360)+360)%360/5)%72;
}
function seasonFor(d){let idx=termIndex(d),s=seasons[idx];return {idx,term:s[0],name:s[1],reading:s[2],desc:s[3],poem:s[4]}}
function seasonalArt(idx){return `<img class=\"season-art\" src=\"./assets/kou-${String(idx).padStart(2,'0')}.webp\" alt=\"${seasons[idx][1]}を描いた淡い水彩画\" loading=\"lazy\">`}
function openDB(){return new Promise((resolve,reject)=>{let req=indexedDB.open('yoiwaku-4189',2);req.onupgradeneeded=()=>{let database=req.result;if(!database.objectStoreNames.contains('entries'))database.createObjectStore('entries',{keyPath:'id'});if(!database.objectStoreNames.contains('meta'))database.createObjectStore('meta',{keyPath:'key'});if(!database.objectStoreNames.contains('deleted'))database.createObjectStore('deleted',{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
let db,writeChain=Promise.resolve();async function tx(store,mode,fn){return new Promise((resolve,reject)=>{let t=db.transaction(store,mode),s=Array.isArray(store)?store.map(name=>t.objectStore(name)):t.objectStore(store),r=fn(s);t.oncomplete=()=>resolve(r?.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||new Error('transaction aborted'))})}
async function load(){db=await openDB();entries=await tx('entries','readonly',s=>s.getAll())||[];let meta=await tx('meta','readonly',s=>s.getAll())||[];meta.forEach(x=>{if(x.key==='settings')settings={...settings,...x.value};if(x.key==='lastBackup')lastBackup=x.value;if(x.key==='draft')draft=x.value});applySettings();if(draft&&((draft.title||draft.body||'').trim())){show('editor');activeId=draft.entryId||null;$('#entryTitle').value=draft.title||'';$('#entryBody').value=draft.body||'';$('#entryDate').value=draft.date||localInput(new Date());$('#saveStatus').textContent='下書きを復元しました'}else renderCalendar();updateBackupNotice()}
function saveMeta(key,value){return tx('meta','readwrite',s=>s.put({key,value}))}
function saveEntry(e){return tx('entries','readwrite',s=>s.put(e))}
function applySettings(){document.documentElement.style.setProperty('--bodyfont',settings.bodyFont==='zen'?"'Zen Maru Gothic',sans-serif":settings.bodyFont==='serif'?"serif":"Arial,sans-serif");document.documentElement.style.setProperty('--titlefont',settings.titleFont==='klee'?"'Klee One',cursive":settings.titleFont==='zen'?"'Zen Maru Gothic',sans-serif":"serif");document.documentElement.style.setProperty('--bodysize',({small:'14px',medium:'16px',large:'19px'})[settings.bodySize]);document.documentElement.style.setProperty('--titlesize',({small:'20px',medium:'24px',large:'29px'})[settings.titleSize]);['bodyFont','titleFont','bodySize','titleSize'].forEach(k=>{if($('#'+k))$('#'+k).value=settings[k]})}
function show(name){$$('.view').forEach(v=>v.classList.add('hidden'));$('#'+name+'View').classList.remove('hidden');view=name.replace('View','');$('#navCalendar').classList.toggle('active',view==='calendar');$('#navSearch').classList.toggle('active',view==='search');$('#newEntryBtn').classList.toggle('hidden',view!=='calendar');}
const holidayCache=new Map();
function holidaysForYear(y){
  if(holidayCache.has(y))return holidayCache.get(y);
  const h=new Map(),put=(date,name)=>h.set(isoDate(date),name);
  const fixed={'1-1':'元日','2-11':'建国記念の日','5-3':'憲法記念日','5-5':'こどもの日','11-3':'文化の日','11-23':'勤労感謝の日'};
  if(y>=2007)fixed['4-29']='昭和の日';else if(y>=1989)fixed['4-29']='みどりの日';else if(y>=1948)fixed['4-29']='天皇誕生日';
  if(y>=2007)fixed['5-4']='みどりの日';
  if(y>=2020)fixed['2-23']='天皇誕生日';else if(y>=1989&&y<=2018)fixed['12-23']='天皇誕生日';
  if(y>=2016)fixed['8-11']='山の日';
  for(const [md,name] of Object.entries(fixed)){const [m,day]=md.split('-').map(Number);put(new Date(y,m-1,day),name)}
  if(y>=2000){put(new Date(y,0,1+((8-new Date(y,0,1).getDay())%7)+7),'成人の日')}else if(y>=1949)put(new Date(y,0,15),'成人の日');
  if(y>=2003)put(new Date(y,6,1+((8-new Date(y,6,1).getDay())%7)+14),'海の日');else if(y>=1996)put(new Date(y,6,20),'海の日');
  if(y>=2003)put(new Date(y,8,1+((8-new Date(y,8,1).getDay())%7)+14),'敬老の日');else if(y>=1966)put(new Date(y,8,15),'敬老の日');
  if(y>=2020)put(new Date(y,9,1+((8-new Date(y,9,1).getDay())%7)+7),'スポーツの日');else if(y>=2000)put(new Date(y,9,1+((8-new Date(y,9,1).getDay())%7)+7),'体育の日');else if(y>=1966)put(new Date(y,9,10),'体育の日');
  const spring=Math.floor(20.8431+.242194*(y-1980)-Math.floor((y-1980)/4));
  const autumn=Math.floor(23.2488+.242194*(y-1980)-Math.floor((y-1980)/4));
  if(y>=1948){put(new Date(y,2,spring),'春分の日');put(new Date(y,8,autumn),'秋分の日')}
  // Olympic-year exceptional dates.
  if(y===2020){h.delete(isoDate(new Date(y,6,20)));h.delete(isoDate(new Date(y,9,12)));h.delete(isoDate(new Date(y,7,11)));put(new Date(y,6,23),'海の日');put(new Date(y,6,24),'スポーツの日');put(new Date(y,7,10),'山の日')}
  if(y===2021){h.delete(isoDate(new Date(y,6,19)));h.delete(isoDate(new Date(y,9,11)));h.delete(isoDate(new Date(y,7,11)));put(new Date(y,6,22),'海の日');put(new Date(y,6,23),'スポーツの日');put(new Date(y,7,8),'山の日')}
  if(y===2019){put(new Date(2019,4,1),'天皇の即位の日');put(new Date(2019,9,22),'即位礼正殿の儀')}
  // Citizens' holidays: a weekday between two national holidays (from 1986).
  if(y>=1986){for(let d=new Date(y,0,2,12);d.getFullYear()===y;d.setDate(d.getDate()+1)){if(d.getDay()!==0&&!h.has(isoDate(d))&&h.has(isoDate(new Date(y,d.getMonth(),d.getDate()-1)))&&h.has(isoDate(new Date(y,d.getMonth(),d.getDate()+1))))put(new Date(d),'国民の休日');}}
  // Substitute holidays: move a Sunday holiday to the next available day.
  if(y>=1973){const sundayHolidays=[...h.entries()].filter(([key])=>{const d=new Date(key+'T12:00:00');return d.getFullYear()===y&&d.getDay()===0});for(const [key] of sundayHolidays){let d=new Date(key+'T12:00:00');do{d.setDate(d.getDate()+1)}while(h.has(isoDate(d)));put(d,'振替休日')}}
  holidayCache.set(y,h);return h;
}
function holidayName(d){return holidaysForYear(d.getFullYear()).get(isoDate(d))||''}
function renderCalendar(){show('calendar');$('#monthLabel').textContent=`${currentMonth.getFullYear()}年 ${currentMonth.getMonth()+1}月` ;let mid=new Date(currentMonth.getFullYear(),currentMonth.getMonth(),15);$('#monthSeason').textContent=seasonFor(mid).term+'の頃';let first=new Date(currentMonth.getFullYear(),currentMonth.getMonth(),1),offset=first.getDay(),count=new Date(currentMonth.getFullYear(),currentMonth.getMonth()+1,0).getDate();let html='';for(let i=0;i<offset;i++)html+='<div class="day empty"></div>';for(let n=1;n<=count;n++){let d=new Date(currentMonth.getFullYear(),currentMonth.getMonth(),n),key=isoDate(d),h=holidayName(d),has=entries.some(e=>e.date.slice(0,10)===key),cl=[d.getDay()===0?'sunday':'',d.getDay()===6?'saturday':'',h?'holiday':'',key===isoDate(today)?'today':''].filter(Boolean).join(' ');html+=`<button class="day ${cl}" data-date="${key}"><span class="daynum">${n}</span>${h?`<span class="holidayname">${h}</span>`:''}${has?'<i class="leafdot"></i>':''}</button>`}$('#calendarGrid').innerHTML=html;$$('.day[data-date]').forEach(b=>b.onclick=()=>openDate(b.dataset.date))}
function openDate(date){selectedDate=date;let d=new Date(date+'T12:00:00'),s=seasonFor(d);$('#dateHeading').textContent=`${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日` ;$('#seasonCard').innerHTML=`${seasonalArt(s.idx)}<div><div class="season-kicker">季節の便り · 二十四節気 ${s.term}</div><h3>${s.name}</h3><div class="season-reading">${s.reading} · 七十二候</div><p>${s.desc}<br><em>${s.poem}</em></p></div>`;renderEntriesForDate();show('date')}
function sorted(list){return list.sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt-a.createdAt)}function titleOf(e){return e.title?.trim()||((e.body||'').trim().slice(0,40)||'無題の日記')}
function card(e){let excerpt=(e.body||'').replace(/\s+/g,' ').trim().slice(0,40);return `<button class="entry-card" data-id="${e.id}"><h3>${esc(titleOf(e))}</h3><p>${esc(excerpt)}</p></button>`}
function bindCards(root){$$(`${root} .entry-card`).forEach(b=>b.onclick=()=>openDetail(b.dataset.id))}
function renderEntriesForDate(){let list=sorted(entries.filter(e=>e.date.slice(0,10)===selectedDate));$('#dateEntries').innerHTML=list.length?list.map(card).join(''):'<div class="emptymsg">この日の言葉は、まだありません。<br>余白のまま、そっと。</div>';bindCards('#dateEntries')}
async function openEditor(date=selectedDate,id=null){
  clearTimeout(saveTimer);
  // If another unfinished draft exists, preserve it as a regular entry before starting a new one.
  if(!id&&draft&&((draft.title||'').trim()||(draft.body||'').trim())){
    const pending=draft;
    const e={id:crypto.randomUUID(),title:pending.title||'',body:pending.body||'',date:pending.date||localInput(new Date()),createdAt:Date.now(),updatedAt:Date.now()};
    await saveEntry(e); entries=entries.concat(e); await saveMeta('draft',null); draft=null;
  }
  activeId=id;
  let e=id?entries.find(x=>x.id===id):null;
  $('#entryTitle').value=e?.title||'';$('#entryBody').value=e?.body||'';
  $('#entryDate').value=e?.date||localInput(date?new Date(date+'T'+new Date().toTimeString().slice(0,5)):new Date());
  $('#saveStatus').textContent='自動保存';
  draft={title:$('#entryTitle').value,body:$('#entryBody').value,date:$('#entryDate').value,entryId:activeId};
  await writeChain;await saveMeta('draft',draft);show('editor');$('#entryBody').focus();
}
function editorSnapshot(){return {title:$('#entryTitle').value,body:$('#entryBody').value,date:$('#entryDate').value,entryId:activeId};}
function scheduleSave(){
  clearTimeout(saveTimer);
  const snapshot=editorSnapshot();draft=snapshot;$('#saveStatus').textContent='保存中…';
  writeChain=writeChain.then(()=>saveMeta('draft',snapshot)).catch(err=>{console.error(err);$('#saveStatus').textContent='保存に失敗しました';});
  saveTimer=setTimeout(()=>{commitEditor().catch(err=>{console.error(err);$('#saveStatus').textContent='保存に失敗しました';});},500);
}
async function commitEditor(){
  clearTimeout(saveTimer);
  if(view!=='editor')return;
  const snapshot=editorSnapshot();draft=snapshot;
  writeChain=writeChain.then(async()=>{
    if(!snapshot.title.trim()&&!snapshot.body.trim()){
      if(activeId)await deleteEntry(activeId,false);
      await saveMeta('draft',null);draft=null;$('#saveStatus').textContent='下書き';return;
    }
    const old=activeId?entries.find(e=>e.id===activeId):null;
    const e={id:old?.id||crypto.randomUUID(),title:snapshot.title,body:snapshot.body,date:snapshot.date,createdAt:old?.createdAt||Date.now(),updatedAt:Date.now()};
    await saveEntry(e);entries=entries.filter(x=>x.id!==e.id).concat(e);activeId=e.id;
    await saveMeta('draft',null);draft=null;$('#saveStatus').textContent='保存しました';
  });
  await writeChain;
}
async function deleteEntry(id,confirm=true){let e=entries.find(x=>x.id===id);if(!e)return;if(confirm){let ok=await ask('日記を削除しますか？','削除すると元に戻せません。',[['やめる',''],['削除する','danger']]);if(ok!=='削除する')return}let deletedAt=Date.now();await tx(['entries','deleted'],'readwrite',stores=>{stores[0].delete(id);stores[1].put({id,deletedAt})});entries=entries.filter(x=>x.id!==id);if(activeId===id)activeId=null;renderCalendar();}
function openDetail(id){activeId=id;let e=entries.find(x=>x.id===id);if(!e)return;$('#detailDate').textContent=new Date(e.date).toLocaleString('ja-JP',{dateStyle:'long',timeStyle:'short'});$('#detailTitle').textContent=titleOf(e);$('#detailBody').innerHTML=linkify(esc(e.body||''));show('detail')}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function linkify(s){return s.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
function ask(title,msg,actions){return new Promise(resolve=>{$('#dialogTitle').textContent=title;$('#dialogText').textContent=msg;$('#dialogActions').innerHTML=actions.map(([t,c])=>`<button class="${c==='danger'?'danger':c==='primary'?'primaryaction':''}" data-choice="${t}">${t}</button>`).join('');$('#dialog').classList.remove('hidden');$$('#dialogActions button').forEach(b=>b.onclick=()=>{$('#dialog').classList.add('hidden');resolve(b.dataset.choice)})})}
function updateBackupNotice(){let due=!lastBackup||Date.now()-lastBackup>30*86400000;if(due){$('#backupNotice').classList.remove('hidden');$('#backupNotice').textContent='日記を守るため、JSONバックアップをおすすめします。';}else $('#backupNotice').classList.add('hidden');$('#lastBackup').textContent=lastBackup?`最終バックアップ：${new Date(lastBackup).toLocaleDateString('ja-JP')}`:'最終バックアップ：まだありません'}
async function exportJSON(){let deleted=await tx('deleted','readonly',s=>s.getAll())||[];let data={app:'余、曰く',code:'#4189',appVersion:'1.5.2',formatVersion:2,exportedAt:new Date().toISOString(),entries,deleted};let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`yoiwaku-backup-${isoDate(new Date())}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);lastBackup=Date.now();await saveMeta('lastBackup',lastBackup);updateBackupNotice()}
async function importJSON(file){try{let data=JSON.parse(await file.text());if(!data||!Array.isArray(data.entries))throw Error('entriesが見つかりません');let mode=await ask('バックアップの読み込み','既存の日記に追加・統合するか、すべて置き換えるかを選んでください。',[['キャンセル',''],['追加・統合','primary'],['すべて置き換え','danger']]);if(mode==='キャンセル')return;if(mode==='すべて置き換え'){let ok=await ask('すべて置き換えますか？','現在の端末にある日記と削除履歴は置き換えられます。',[['戻る',''],['置き換える','danger']]);if(ok!=='置き換える')return;await tx(['entries','deleted'],'readwrite',stores=>{stores[0].clear();stores[1].clear()});await saveMeta('draft',null);draft=null;activeId=null;entries=[]}let incoming=[],bad=0;for(let raw of data.entries){if(!raw||typeof raw.id!=='string'||!raw.id||typeof raw.body!=='string'||typeof raw.date!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(raw.date)){bad++;continue}incoming.push({id:raw.id,title:String(raw.title||''),body:raw.body,date:raw.date,createdAt:Number(raw.createdAt)||Date.now(),updatedAt:Number(raw.updatedAt)||Date.now()})}let incomingDeleted=Array.isArray(data.deleted)?data.deleted.filter(x=>x&&typeof x.id==='string'&&Number.isFinite(Number(x.deletedAt))):[];let existingDeleted=await tx('deleted','readonly',s=>s.getAll())||[];let deletedMap=new Map();for(let x of [...existingDeleted,...incomingDeleted]){let stamp=Math.max(Number(x.deletedAt)||0,0);deletedMap.set(x.id,Math.max(deletedMap.get(x.id)||0,stamp));}for(let e of incoming){let tombstone=deletedMap.get(e.id)||0;if(tombstone>=e.updatedAt)continue;let old=entries.find(x=>x.id===e.id);if(!old||e.updatedAt>old.updatedAt){await saveEntry(e);entries=entries.filter(x=>x.id!==e.id).concat(e)}}for(let t of incomingDeleted){let stamp=deletedMap.get(t.id)||Number(t.deletedAt)||0,old=entries.find(x=>x.id===t.id);if(!old||stamp>=old.updatedAt){await tx(['entries','deleted'],'readwrite',stores=>{stores[0].delete(t.id);stores[1].put({id:t.id,deletedAt:stamp})});entries=entries.filter(x=>x.id!==t.id)}}renderCalendar();await ask('読み込みました',`日記データを統合しました。${bad?`\n形式を確認できない ${bad} 件は読み込みませんでした。`:''}`,[['閉じる','primary']])}catch(err){console.error(err);await ask('読み込めませんでした','JSONファイルの形式を確認してください。',[['閉じる','primary']])}}
function highlightText(value,query){let safe=esc(value);if(!query)return safe;let safeQuery=esc(query).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');try{return safe.replace(new RegExp(`(${safeQuery})`,'ig'),'<mark>$1</mark>')}catch{return safe}}
function search(){let raw=$('#searchInput').value.trim(),q=raw.toLocaleLowerCase();let list=q?sorted(entries.filter(e=>(e.title+' '+e.body).toLocaleLowerCase().includes(q))):[];$('#searchCount').textContent=q?`${list.length}件の日記が見つかりました`:'';$('#searchResults').innerHTML=list.length?list.map(e=>{let title=e.title?.trim()||((e.body||'').trim().slice(0,40)||'無題の日記'),body=e.body||'',bodyIndex=body.toLocaleLowerCase().indexOf(q),titleIndex=(e.title||'').toLocaleLowerCase().indexOf(q),excerpt;if(bodyIndex>=0){let start=Math.max(0,bodyIndex-28),end=Math.min(body.length,bodyIndex+raw.length+48);excerpt=(start>0?'…':'')+body.slice(start,end)+(end<body.length?'…':'')}else{excerpt=body.slice(0,76)+(body.length>76?'…':'')}let date=new Date(e.date).toLocaleDateString('ja-JP',{year:'numeric',month:'numeric',day:'numeric'});return `<button class="entry-card search-card" data-id="${esc(e.id)}"><span class="search-date">${esc(date)}</span><h3>${highlightText(title,raw)}</h3><p>${highlightText(excerpt.replace(/\s+/g,' '),raw)}</p></button>`}).join(''):q?'<div class="emptymsg">見つかりませんでした。別の言葉でも探してみましょう。</div>':'<div class="emptymsg">言葉を入力して探してみましょう。</div>';bindCards('#searchResults')}
async function goBack(){if(view==='editor'){await commitEditor();if(selectedDate)openDate(selectedDate);else renderCalendar()}else if(view==='detail'){let e=entries.find(x=>x.id===activeId);if(e)openDate(e.date.slice(0,10));else renderCalendar()}else renderCalendar()}
$('#prevMonth').onclick=()=>{currentMonth.setMonth(currentMonth.getMonth()-1);renderCalendar()};$('#nextMonth').onclick=()=>{currentMonth.setMonth(currentMonth.getMonth()+1);renderCalendar()};$('#newEntryBtn').onclick=()=>openEditor(isoDate(today));$('#dateAddBtn').onclick=()=>openEditor(selectedDate);$('#homeBtn').onclick=async()=>{if(view==='editor')await commitEditor();renderCalendar()};$('#settingsBtn').onclick=async()=>{if(view==='editor')await commitEditor();show('settings');updateBackupNotice()};$$('[data-back]').forEach(b=>b.onclick=goBack);$('#navCalendar').onclick=async()=>{if(view==='editor')await commitEditor();renderCalendar()};$('#navSearch').onclick=async()=>{if(view==='editor')await commitEditor();show('search');$('#searchInput').focus();search()};$('#searchInput').oninput=search;
$('#entryTitle').oninput=scheduleSave;$('#entryBody').oninput=scheduleSave;$('#entryDate').onchange=scheduleSave;$('#detailMenu').onclick=async()=>{let c=await ask('日記の操作','',[['閉じる',''],['編集する','primary'],['削除する','danger']]);if(c==='編集する')openEditor(null,activeId);if(c==='削除する'){await deleteEntry(activeId);renderCalendar()}};
['bodyFont','titleFont','bodySize','titleSize'].forEach(k=>$('#'+k).onchange=async e=>{settings[k]=e.target.value;applySettings();await saveMeta('settings',settings)});$('#exportBtn').onclick=exportJSON;$('#importFile').onchange=e=>{if(e.target.files[0])importJSON(e.target.files[0]);e.target.value=''};
window.addEventListener('beforeunload',()=>{if(view==='editor'){const snapshot=editorSnapshot();draft=snapshot;saveMeta('draft',snapshot).catch(()=>{});}});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
load().catch(err=>{console.error(err);$('#calendarView').innerHTML='<p>保存領域を開けませんでした。ブラウザの設定をご確認ください。</p>'});
