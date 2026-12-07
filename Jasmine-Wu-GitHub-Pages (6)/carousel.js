'use strict';

function carouselCanopy(ctx) {
  const ink='#74485b', rose='#bd7587', cream='#fff2d9';
  const path=(d,fill,stroke=ink,width=3)=>coverPath(ctx,d,fill,stroke,width);
  path('M453 90Q430 62 450 37Q483 1 528 36Q552 52 538 87L526 126L473 134Z','#ebacb5');
  for (const [x,y,r] of [[459,55,15],[472,37,12],[492,28,13],[514,39,11],[531,58,11],[462,80,13]]) {
    oval(ctx,x,y,r,r,'#d99aa8',ink);
    coverPath(ctx,'M'+(x-5)+' '+y+'q6-10 12-1q-1 7-8 5',null,ink,1.7);
  }
  path('M479 106q7 29-15 45l-60 39 54 63 88-5 22-70 41 15q20 10 35-10l45-46 41-2-35-9q-14-5-34 9l-55 35-63-37q-21-8-26-34Z','#f7cdba');
  oval(ctx,512,97,29,36,'#f8d6c4',ink);
  path('M494 70q22 6 44-2l-8-24-43 4-18 29 8 29 10-6Z','#e0a4b0');
  oval(ctx,521,96,3.5,3,ink); oval(ctx,528,113,5,2.8,'#b75e73');
  path('M455 167q34 48 64 14q29 22 57-12l-27 83-30 35-59-43Z',cream);
  path('M519 199q-15 40-3 75m-38-69 25 44m49-48-20 51',null,'#c39179',2);
  const fabric=ctx.createLinearGradient(0,233,0,505);
  fabric.addColorStop(0,'#fff5de');fabric.addColorStop(.57,'#eac5c8');fabric.addColorStop(1,'#d292a4');
  path('M22 445Q55 319 190 269Q344 204 520 278Q667 201 813 267Q918 309 978 445L956 482Q878 510 804 468Q706 532 606 483Q508 544 409 483Q307 526 212 468Q104 519 35 473Z',fabric);
  path('M520 278Q480 365 417 431m103-153q46 88 91 145m-173-158q-125 25-239 140m379-140q140 25 238 140M93 384Q131 428 213 423Q302 484 410 443Q506 497 606 443Q709 484 806 423Q878 428 926 384',null,'#aa7281',2.5);
  path('M46 450Q132 487 213 450Q313 511 411 466Q510 524 607 466Q706 511 806 450Q890 484 953 451',null,'#a98050',4);
  for(const [x,y] of [[103,383],[211,424],[319,446],[411,443],[509,466],[607,443],[710,446],[806,424],[902,384]]) {
    path('M'+x+' '+y+'q-44-40-46-10q-3 25 43 15q45 14 49-11q1-30-46 6Z','#de9aaf');
    oval(ctx,x,y,6,7,rose,ink);
  }
  paper(ctx,1000,550,.14);
}

function carouselBase(ctx) {
  const ink='#754559';
  coverPath(ctx,'M21 85v60q0 75 459 77q459-2 459-77V85Z','#ca8f9e',ink,4);
  oval(ctx,480,99,459,84,'#efbec6',ink);
  oval(ctx,480,95,427,65,'#f5d1d1','#b98678');
  ctx.strokeStyle='#c99955';ctx.lineWidth=3;
  for(let x=80;x<905;x+=63) {
    const y=164+29*Math.sin(Math.PI*x/960);
    coverPath(ctx,'M'+x+' '+y+'q25 22 50 0',null,'#fbdf9a',3);
  }
  paper(ctx,960,225,.15);
}

function swanSeat(ctx, rider) {
  const ink='#684753', ivory='#fff5de';
  const d=(shape,fill,stroke=ink,width=3)=>coverPath(ctx,shape,fill,stroke,width);
  const gold=ctx.createLinearGradient(111,0,128,0);
  gold.addColorStop(0,'#9c6f46');gold.addColorStop(.5,'#ffe5a0');gold.addColorStop(1,'#9c6f46');
  d('M112 4h11v254h-11Z',gold,'#976d49',1);
  for(let y=8;y<239;y+=13) d('M112 '+y+'l11-7',null,'#a47751',1);
  oval(ctx,121,312,106,12,'#66465028');
  d('M25 249Q61 251 92 233Q135 210 197 247Q219 242 228 230Q241 267 208 295Q173 321 111 319Q55 316 29 280Z',ivory);
  if (rider) {
    ctx.save();
    ctx.translate(58,112);
    ctx.scale(.46,.46);
    ctx.beginPath();
    ctx.rect(0,0,300,317);
    ctx.clip();
    costume(ctx,rider);
    ctx.restore();
    d('M119 238q8-8 18-2l21 15-7 8-17-9-11 8Z','#7a5a54',ink,2);
  }
  d('M58 281Q44 277 54 255Q82 226 74 199Q70 185 58 194Q47 201 49 217Q40 223 31 217Q21 164 66 158Q113 154 110 202Q111 222 91 258Q91 270 107 275Q91 294 58 281Z',ivory);
  d('M48 207Q47 221 49 233L36 223L33 214Z','#cc9550');
  oval(ctx,46,197,3,3,'#62434e');
  d('M101 271Q133 226 183 247L212 260Q197 289 156 301Q117 301 101 271Z','#f4e4cc');
  for(let i=0;i<5;i++) d('M'+(126+i*12)+' '+(270-i*3)+'q14 7 29 2',null,'#ab8490',2);
  d('M81 284Q112 298 135 278L135 307Q109 318 82 308Z','#d896ab');
  oval(ctx,108,288,7,6,'#c49053');
  paper(ctx,240,330,.18);
}

function teaService(ctx) {
  const ink='#79505b';
  const d=(path,fill,stroke=ink,width=3)=>coverPath(ctx,path,fill,stroke,width);
  oval(ctx,178,211,165,18,'#70544f29');
  oval(ctx,153,191,120,21,'#f9e1af',ink);
  d('M102 88Q60 81 56 108Q53 129 90 140M158 103Q180 70 222 68Q210 102 183 132L160 147','#edc1c2');
  d('M95 101Q124 78 161 99Q185 124 163 156Q129 181 93 157Q67 135 95 101Z','#fff0d9');
  d('M90 103Q117 67 163 99Z','#df9aaa');
  oval(ctx,128,79,8,7,'#b9788e',ink);
  d('M96 138q27 23 60 0',null,'#bd7c93',4);
  oval(ctx,223,185,62,14,'#efd3a3',ink);
  d('M239 147q41-13 38 6q-1 18-34 15','#fff0d9');
  d('M194 144h61q-3 40-31 40q-27 0-30-40Z','#fff1dd');
  oval(ctx,225,144,31,6,'#b48058',ink);
  d('M199 154q22 12 50 0',null,'#c589a1',3);
  paper(ctx,350,237,.14);
}

function teaCakes(ctx) {
  const ink='#805762';
  oval(ctx,155,216,139,14,'#71505130');
  coverPath(ctx,'M148 38h14v169h-14Z','#d1aa6b',ink,2);
  oval(ctx,155,43,14,15,'#f8e2aa',ink);
  oval(ctx,155,202,138,14,'#e7c28d',ink);
  oval(ctx,155,128,95,11,'#e9cb9c',ink);
  for (const [x,y,r,c] of [[101,113,23,'#cb8ea3'],[157,112,20,'#ddbb7a'],[205,111,19,'#a8ac88'],[82,183,27,'#a9b08f'],[133,177,25,'#ecc09b'],[185,181,24,'#ce8fa4'],[233,181,24,'#e7b777']]) {
    oval(ctx,x,y+8,r,10,c,ink);
    oval(ctx,x,y+4,r,7,'#fff0d8',ink);
    oval(ctx,x,y,r,10,c,ink);
  }
  paper(ctx,310,237,.15);
}

function swanOrbit(slot, revolution=0) {
  const angle=Math.PI/2+slot*Math.PI*2/5+revolution;
  return {x:675+320*Math.cos(angle),y:626+69*Math.sin(angle),depth:Math.sin(angle)};
}

function stageFlowers(ctx) {
  for (let x=30;x<=810;x+=78) {
    const y=24+13*Math.sin(x*Math.PI/840);
    coverPath(ctx,'M'+(x-22)+' '+y+'q22 13 44 0',null,'#f2d49a',2);
    oval(ctx,x-10,y+3,7,2.8,'#a9a979');
    oval(ctx,x+10,y+3,7,2.8,'#a9a979');
    for (let n=0;n<5;n++) {
      const a=n*Math.PI*2/5;
      oval(ctx,x+Math.cos(a)*5,y+Math.sin(a)*5,3.5,3.5,'#edb9bd','#b87986');
    }
    oval(ctx,x,y,2.5,2.5,'#f8d58c');
  }
}

let generatedEmptyCarouselSeat;
function emptyCarouselSeat(project){
  return project.assets.find(asset=>asset.name==='天鹅吊椅' && asset.w===240 && asset.h===330)
    ?? (generatedEmptyCarouselSeat ??= artwork('天鹅吊椅',240,330,swanSeat));
}

function addCarouselRiders(project) {
  const scene=project.pages.find(page=>page.scene==='carousel');
  if (!scene) return;
  const assets=new Map(project.assets.map(asset=>[asset.id,asset]));
  const riders=[['fox','狐狸侍者'],['hare','长耳来宾'],['bird','孔雀来宾']];
  const swans=scene.layers.filter(layer=>Number.isInteger(layer.swan) && assets.get(layer.asset)?.name==='天鹅吊椅');
  const sprites=new Map();
  for (const layer of swans) {
    const [kind,name]=riders[layer.swan%riders.length];
    if (!sprites.has(kind)) {
      const sprite=artwork(name+' · 骑天鹅',240,330,(ctx)=>swanSeat(ctx,kind));
      project.assets.push(sprite);
      sprites.set(kind,sprite);
    }
    layer.asset=sprites.get(kind).id;
  }
  const baseIndex=scene.layers.findIndex(layer=>assets.get(layer.asset)?.name==='木马舞台');
  if (baseIndex < 0) return;
  const base=scene.layers[baseIndex];
  const flowers=artwork('舞台玫瑰花饰',840,52,stageFlowers);
  const trim=makeLayer(flowers,base.w*.93);
  const distance=base.h*.405;
  const angle=base.angle*Math.PI/180;
  Object.assign(trim,{
    x:base.x-Math.sin(angle)*distance,
    y:base.y+Math.cos(angle)*distance,
    angle:base.angle,
    hidden:base.hidden
  });
  project.assets.push(flowers);
  scene.layers.splice(baseIndex+1,0,trim);
}

function addSwanCarousel(project) {
  const backdrop=project.assets.find(asset=>asset.name==='水彩庭院' && asset.w===W && asset.h===H)
    ?? artwork('水彩庭院',W,H,garden);
  const canopy=artwork('蝴蝶结裙摆',1000,550,carouselCanopy);
  const base=artwork('木马舞台',960,225,carouselBase);
  const seat=artwork('天鹅吊椅',240,330,swanSeat);
  const tea=artwork('下午茶 · 茶壶与杯',350,237,teaService);
  const cakes=artwork('下午茶 · 马卡龙',310,237,teaCakes);
  const roseCurtain=(mirror)=>(ctx)=>{
    curtain(ctx,mirror);
    ctx.globalCompositeOperation='source-atop';ctx.fillStyle='#e7909880';ctx.fillRect(0,0,690,H);
  };
  const left=artwork('玫瑰左幕',690,H,roseCurtain(false));
  const right=artwork('玫瑰右幕',690,H,roseCurtain(true));
  const frame=artwork('金边帷幔',W,107,valance);
  const caption=artwork('木马提示',760,74,(ctx)=>{
    ctx.font='28px Georgia';ctx.textAlign='center';ctx.fillStyle='#531e3a';ctx.fillText('选择一只天鹅',380,43);
  });
  if (!project.assets.includes(backdrop)) project.assets.push(backdrop);
  project.assets.push(canopy,base,seat,tea,cakes,left,right,frame,caption);
  const layer=(asset,w,x,y,extra={})=>({...makeLayer(asset,w),x,y,...extra});
  const seats=Array.from({length:5},(_,swan)=>{
    const {x,y}=swanOrbit(swan);
    return layer(seat,202,x,y,{swan,motion:'orbit'});
  }).sort((a,b)=>a.y-b.y);
  project.pages.splice(1,0,{id:uid(),name:'作品集 · 天鹅旋转木马',scene:'carousel',layers:[
    layer(backdrop,W,675,540),
    layer(base,900,675,839),
    ...seats,
    layer(canopy,937,675,351),
    layer(tea,264,154,874),
    layer(cakes,222,1197,872),
    layer(caption,755,675,1007,{style:'subtitle',text:'选择一只天鹅'}),
    layer(left,690,-258,540,{motion:'curtainLeft'}),
    layer(right,690,1608,540,{motion:'curtainRight'}),
    layer(frame,W,675,53.5)
  ]});
  while(project.pages.length<7) {
    project.pages.push({id:uid(),name:'作品 '+String(project.pages.length-1).padStart(2,'0'),layers:[]});
  }
  return project;
}

const swanKeepsakes = [
  ['Wedding dress',drawGown],
  ['Variegated leaf',drawLeaf],
  ['Handbag',drawHandbag],
  ['Vintage camera',drawCamera],
  ['Puppy',drawPuppy]
];
const keepsakeImages = new Map();

function swanKeepsake(slot) {
  if (keepsakeImages.has(slot)) return keepsakeImages.get(slot);
  const [name,draw]=swanKeepsakes[slot];
  const asset=artwork(name,240,330,(ctx)=>{
    coverPath(ctx,'M112 4h11v235h-11Z','#d5ab63','#9c734d',1);
    for(let y=8;y<213;y+=13) coverPath(ctx,'M112 '+y+'l11-7',null,'#98744e',1);
    oval(ctx,121,312,94,11,'#66465032');
    ctx.translate(10,113);
    draw(ctx);
    ctx.translate(-10,-113);
    paper(ctx,240,330,.14);
  });
  keepsakeImages.set(slot,asset);
  return asset;
}
function keepsakeRose(ctx,x,y,s) {
  ctx.save();
  ctx.translate(x,y);ctx.scale(s,s);
  coverPath(ctx,'M-13 3q-12 5-17 14q14 2 23-8m14-2q17-3 25 5q-11 8-23 2','#9aaa81','#75815e',1.6);
  oval(ctx,0,0,13,12,'#eaa3aa','#ab677c');
  coverPath(ctx,'M-9 3q-4-10 8-11q13 0 10 10q-4 10-11 6q-7-3-3-8q5-6 9-1',null,'#b57386',1.8);
  ctx.restore();
}
function drawGown(ctx) {
  const edge='#a46f82';
  const blush=ctx.createLinearGradient(20,40,187,192);
  blush.addColorStop(0,'#fff8e8');blush.addColorStop(.55,'#f4cdd5');blush.addColorStop(1,'#db92a8');
  coverPath(ctx,'M75 23q-2-14 13-9l22 26 22-26q15-5 13 9l-10 40-9 16q44 47 68 98q-15 22-44 18q-23 21-43 10q-19 7-39-9q-30 5-45-13q28-62 68-104l-9-17Z',blush,edge,3);
  coverPath(ctx,'M76 25q10-17 34 9q24-26 34-9M87 51q17 17 46 0M89 79q19 12 40 0M91 89q-18 27-24 70m35-68q-7 33-8 64m19-64q1 35 12 66m-1-68q26 26 38 66',null,'#b98296',2);
  coverPath(ctx,'M47 142q22 17 40 12q16 16 33 4q20 13 41-6l13-8 20 33q-15 22-44 18q-23 21-43 10q-19 7-39-9q-30 5-45-13Z','#f9e1e1',edge,2);
  coverPath(ctx,'M110 82q-27-25-32-9q0 12 30 10q30 11 35-3q0-16-33 2Z','#d48ba4',edge,2);
  for(const [x,y,s] of [[78,151,.6],[104,161,.65],[132,161,.54],[152,152,.55]]) keepsakeRose(ctx,x,y,s);
}
function drawLeaf(ctx) {
  const color=ctx.createRadialGradient(108,80,6,108,104,111);
  color.addColorStop(0,'#ed9bb2');color.addColorStop(.48,'#d8b594');color.addColorStop(.69,'#a9ad71');color.addColorStop(1,'#557454');
  coverPath(ctx,'M109 196Q65 159 33 119Q9 77 34 38Q42 5 73 8Q95 11 109 45Q131 7 156 11Q183 13 190 39Q211 83 186 119Q163 157 109 196Z',color,'#607255',3);
  coverPath(ctx,'M109 194Q104 137 110 79Q103 49 70 28M110 79q20-45 52-51M108 91q-34-23-69-23m70 24q30-30 72-25m-73 39q-32-3-62 14m63-11q41-9 66 10m-66 4q-18 6-34 31m34-28q22 10 37 25',null,'#954c66',2.8);
  for(const [x,y] of [[51,46],[76,61],[50,89],[76,107],[134,57],[156,71],[165,89],[135,116],[93,138],[125,151]]) oval(ctx,x,y,4.6,2.9,'#f8eee1');
}
function drawCamera(ctx) {
  const gold='#ab7939';
  coverPath(ctx,'M25 63h40l15-27h57l17 27h41q10 0 10 12v95q0 11-11 11H26q-12 0-12-12V76q0-13 11-13Z','#efbbbc',gold,4);
  coverPath(ctx,'M25 63h40l15-27h57l17 27h41q10 0 10 12v19H14V76q0-13 11-13Z','#f1d49b',gold,3);
  coverPath(ctx,'M29 61v-11h24v11m114 0V47h26v15','#b9d5d6',gold,3);
  for(const [r,color] of [[48,'#e6b961'],[40,'#f7dd9e'],[32,'#96bccb'],[25,'#6698b5']]) oval(ctx,109,123,r,r,color,gold);
  oval(ctx,118,111,7,5,'#e8f6ef');
  oval(ctx,41,79,8,5,'#fff1ce');
  keepsakeRose(ctx,45,145,.65);keepsakeRose(ctx,177,145,.65);
}
function drawHandbag(ctx) {
  const seam='#ab6480', gold='#ac7d42';
  const bag=new Path2D('M39 66Q112 80 179 66Q195 104 202 159Q172 188 109 186Q42 185 16 161Z');
  coverPath(ctx,'M77 78Q65 24 108 24Q152 24 141 77',null,gold,12);
  ctx.fillStyle='#f9e0da';ctx.fill(bag);
  ctx.save();ctx.clip(bag);
  for(let x=17;x<215;x+=17) coverPath(ctx,'M'+(x+11)+' 63q-8 66-14 128',null,'#d797ae',8);
  ctx.restore();
  ctx.strokeStyle=seam;ctx.lineWidth=3;ctx.stroke(bag);
  coverPath(ctx,'M39 66q70 15 140 0',null,'#d2a258',8);
  oval(ctx,109,119,35,23,'#fff0ce',gold);
  keepsakeRose(ctx,109,119,.75);
}
function drawPuppy(ctx) {
  const ink='#8b715e';
  const fur='#f6e8cf';
  coverPath(ctx,'M149 130q43-3 42 25q1 25-35 22l-16-12','#f3e0c2',ink,3);
  coverPath(ctx,'M63 91q17-17 44-6q35 5 47 34q32 15 28 48q-2 21-32 21h-29q-8 9-25 7q-12-1-10-12H67q-22-5-15-27q10-36 11-65Z',fur,ink,3);
  coverPath(ctx,'M31 69q4-36 37-34q12-14 40-4q32 11 31 45q1 24-23 32q-21 8-39-1q-28 4-38-17q-18-3-8-21Z',fur,ink,3);
  coverPath(ctx,'M104 47q29-9 36 23q7 25-18 31q-22-3-18-54Z','#d7bc9d',ink,2.5);
  for(const [x,y] of [[74,52],[69,86],[79,142],[106,160],[125,125],[146,151],[145,169]]) coverPath(ctx,'M'+x+' '+y+'q-8-6 0-11q7-2 9 5',null,'#c4a98b',2);
  oval(ctx,38,68,7,5,'#5a4640');oval(ctx,79,63,3.5,4,'#59433c');
  coverPath(ctx,'M65 108q26 13 59-5l-33 37-25-17Z','#e3ac76','#a37760',2.5);
  coverPath(ctx,'M122 108q6-18 27-22q2 18-24 24q25-5 31 11q-21 4-34-13Z','#e3ac76','#a37760',2.5);
  keepsakeRose(ctx,87,119,.44);
}


const swanCarouselScale=.9;

function fitSwanCarousel(project,zoom,offset){
  const scene=project.pages[1];
  if(scene?.scene!=='carousel') return;
  const structure=new Set(['Ribbon canopy','Carousel stage','Rose garland','蝴蝶结裙摆','木马舞台','舞台玫瑰花饰']);
  const structureIds=new Set(project.assets.filter(asset=>structure.has(asset.name)).map(asset=>asset.id));
  const floor=925;
  for(const layer of scene.layers){
    if(!Number.isInteger(layer.swan) && !structureIds.has(layer.asset)) continue;
    layer.x=W/2+offset+(layer.x-W/2)*zoom;
    layer.y=floor+(layer.y-floor)*zoom;
    layer.w*=zoom;
    layer.h*=zoom;
  }
}
