'use strict';

function greenPaper(ctx) {
  const ink='#48553e';
  ctx.fillStyle='#3b4635';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#f3ead4';ctx.fillRect(51,55,1248,970);
  ctx.strokeStyle='#b4a67d';ctx.lineWidth=2;ctx.strokeRect(64,68,1222,944);
  ctx.strokeStyle='#a5a984';ctx.lineWidth=2;ctx.strokeRect(76,80,1198,920);
  ctx.fillStyle='#e9e9ce';ctx.fillRect(661,144,572,782);
  for (const y of [521,703,883]) coverPath(ctx,'M702 '+y+'h490',null,'#a1a783',1.5);
  for (const [x,y] of [[68,70],[1282,70],[68,1008],[1282,1008]]) {
    coverPath(ctx,'M'+x+' '+(y-14)+'q1 12 12 14q-11 2-12 14q-2-12-12-14q10-2 12-14Z','#e8c486',ink,1.5);
  }
  paper(ctx,W,H,.15);
}

function woodlandStage(ctx) {
  const outline='#657357';
  const wash=ctx.createLinearGradient(0,0,0,780);
  wash.addColorStop(0,'#d3dfcb');wash.addColorStop(.56,'#dce8d5');wash.addColorStop(1,'#9aa77f');
  coverPath(ctx,'M17 741V229Q17 24 303 22Q593 23 593 229v512Z',wash,outline,4);
  coverPath(ctx,'M21 608Q178 523 291 590Q429 541 590 612v123H21Z','#b4be90',outline,2);
  coverPath(ctx,'M82 733q104-86 218-37q151-78 276 30v13H83Z','#80926d',null);
  coverPath(ctx,'M18 233Q22 43 303 23Q582 36 592 232Q509 217 509 125Q463 200 403 155Q361 215 303 159Q244 212 207 156Q143 199 96 126Q97 215 18 233Z','#c0c69a','#68765a',3);
  coverPath(ctx,'M45 172q41-35 54-95m48 70q28-29 41-73m53 91q31-38 39-95m44 97q-9-45-8-86m60 82q-9-64-26-91m70 80q-9-62-42-80m100 97q-8-42-49-105',null,'#a2ad8120',7);
  for(const [x,y] of [[65,350],[518,312],[463,491],[122,573],[221,187],[458,222],[330,552],[549,599],[88,452]]) {
    coverPath(ctx,'M'+x+' '+(y-12)+'q1 10 10 12q-9 1-10 11q-1-10-10-11q9-2 10-12Z','#fff0ba','#a89c64',1);
  }
  paper(ctx,610,770,.14);
}

function pinkBell(ctx,x,y,scale=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  const gradient=ctx.createLinearGradient(0,-59,0,81);
  gradient.addColorStop(0,'#fff0e0');gradient.addColorStop(1,'#d990a5');
  const ink='#815e69';
  coverPath(ctx,'M-74 18Q-84-31-48-49Q-35-73 0-64Q34-71 50-50Q92-36 74 15Q66 42 79 56Q60 70 42 44Q28 82 0 74Q-35 83-44 45Q-60 67-80 54Q-66 45-74 18Z',gradient,ink,3);
  coverPath(ctx,'M-48-48Q-73-13-41 28Q-24 40-8 28Q11 42 31 29Q78-1 49-49',null,ink,3);
  coverPath(ctx,'M-20 33l-7 19m15-16-4 22m12-21v24m8-24 6 20m4-25 10 20',null,'#b79259',2.6);
  for(const [dx,dy] of [[-27,56],[-16,63],[-3,58],[13,62],[26,53]])oval(ctx,dx,dy,2.7,2.7,'#fff7db');
  ctx.restore();
}

function botanicalSprig(ctx) {
  const ink='#53694f';
  coverPath(ctx,'M198 560Q245 412 225 267Q208 113 315 43Q368 12 393 91Q407 138 385 182M223 338Q176 233 121 270Q85 289 92 344M232 433Q263 350 317 359Q371 369 362 438M229 220Q167 142 127 162',null,ink,6);
  coverPath(ctx,'M210 518Q97 438 74 463Q100 544 210 544ZM223 460Q323 434 398 478Q357 522 225 501ZM219 389Q107 371 135 420Q160 452 219 437Z','#9ea878',ink,2.5);
  coverPath(ctx,'M210 530q-60-42-121-55m138 13q65-23 151-9m-166-57q-25-12-66-21',null,'#dbe1af',2);
  pinkBell(ctx,384,208,.89);
  pinkBell(ctx,91,373,.8);
  pinkBell(ctx,359,445,1);
  pinkBell(ctx,123,174,.57);
  paper(ctx,470,580,.13);
}

function woodlandSprite(ctx) {
  const ink='#695e51';
  coverPath(ctx,'M32 188q14 45 58 28q31 17 68-14q17-32-12-61l-17-27H66l-19 25Z','#fff0d9',ink,3);
  coverPath(ctx,'M69 200l-13 28 9 10 23-27m34-1 17 24 14-8-10-27','#fff0d9',ink,3);
  coverPath(ctx,'M57 225l-20 14q1 10 27 2l6-8m71-2 19-11q9 6-7 18l-11 1','#48513f',ink,2);
  coverPath(ctx,'M56 145Q21 131 22 105q12-8 19 14l29 7m58 4q22-8 30-39q8-12 17-1q2 44-31 63','#fff0d9',ink,3);
  oval(ctx,103,106,38,34,'#f3c7ae',ink);
  coverPath(ctx,'M68 104Q56 72 92 62q35-15 53 22l-20 19q-3-18-23-12q-10 17-34 13Z','#dfb263',ink,3);
  oval(ctx,100,106,3,4,ink);oval(ctx,119,105,3,4,ink);
  coverPath(ctx,'M105 119q6 4 10-1m-44 11q16 18 42 10q13 5 23-10',null,ink,2);
  coverPath(ctx,'M44 84Q39 71 57 70Q89 59 112 16Q135 5 142 26Q131 58 153 68Q174 70 173 82Q117 105 44 84Z','#e4e4bb','#6d785a',3);
  coverPath(ctx,'M112 18q14-9 26 1m-31 21q13-4 25-1',null,'#a6ae79',2);
  paper(ctx,190,253,.13);
}

function stitchedFern(ctx) {
  const moss='#758958';
  const thread='#d7d7a2';
  oval(ctx,151,143,105,112,'#9b7757','#715641');
  oval(ctx,151,143,94,103,'#af8a64','#715641');
  coverPath(ctx,'M150 219q-19-63 3-119q9-22 1-43',null,thread,4);
  for(const [y,w] of [[80,34],[105,48],[132,55],[160,58],[186,45]]){
    coverPath(ctx,'M151 '+y+'q-13-28-'+w+'-31q2 30 '+w+' 31m0 8q13-28 '+w+'-31q-2 30-'+w+' 31',moss,'#536a48',2);
    coverPath(ctx,'M151 '+y+'q-23-13-'+(w-9)+'-23m'+(w-9)+' 30q23-13 '+(w-9)+'-23',null,thread,1.8);
  }
  for(const [x,y] of [[91,191],[201,198],[111,72],[192,74]])pinkBell(ctx,x,y,.16);
  paper(ctx,310,280,.17);
}

function addGreentopiaPage(project) {
  const backdrop=artwork('Greentopia · Forest paper',W,H,greenPaper);
  const stage=artwork('Greentopia · Woodland theatre',610,770,woodlandStage);
  const flowers=artwork('Greentopia · Pink bellflower branch',470,580,botanicalSprig);
  const sprite=artwork('Greentopia · Flower sprite',190,253,woodlandSprite);
  const fern=artwork('Greentopia · Stitched fern medallion',310,280,stitchedFern);
  const images=[backdrop,stage,flowers,sprite,fern];
  const layer=(asset,w,x,y,extra={})=>({...makeLayer(asset,w),x,y,...extra});
  function label(text,style,w,h,x,y){
    const asset=makeTextAsset(text,w,h);
    images.push(asset);
    return layer(asset,w,x,y,{style,text});
  }
  const previous=project.pages[3];
  const page={id:previous?.layers.length?uid():(previous?.id??uid()),name:'Project · Greentopia',layers:[
    layer(backdrop,W,675,540,{locked:true}),
    layer(stage,552,365,567),
    layer(flowers,441,388,528),
    layer(fern,210,226,805),
    layer(sprite,155,286,585),
    layer(sprite,103,471,749,{angle:10}),
    label('PROJECT 02  /  WORK EXPERIENCE','green-kicker',489,50,948,211),
    label('Greentopia','green-title',510,144,948,312),
    label('Botanical field notes','green-subtitle',490,61,948,416),
    label('My role','green-label',490,42,948,557),
    label('Describe your role and the responsibilities you took on at Greentopia.','green-copy',490,79,948,624),
    label('Selected work','green-label',490,42,948,739),
    label('Add a project you contributed to, how you approached it, and what came out of it.','green-copy',490,95,948,810)
  ]};
  if(previous?.returnButton) page.returnButton={...previous.returnButton};
  project.assets.push(...images);
  const [archived]=project.pages.splice(3,1,page);
  if(archived?.layers.length) project.pages.push(archived);
}

function addGreentopiaMedia(project){
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='green-title'));
  if(!page) return;
  const logoTitle=page.layers.find(layer=>layer.style==='green-title');
  const showLogoAsTitle=logoTitle.text==='Greentopia' && logoTitle.x===948 && logoTitle.y===312 &&
    logoTitle.w===510 && logoTitle.h===144 && logoTitle.angle===0 && !logoTitle.hidden;
  if(showLogoAsTitle) logoTitle.hidden=true;
  greentopiaMedia.forEach((media,index)=>{
    const asset={...media,id:uid()};
    project.assets.push(asset);
    const layer=makeLayer(asset,index===0?(showLogoAsTitle?248:112):119);
    if(index===0){
      layer.x=showLogoAsTitle?948:1171;
      layer.y=showLogoAsTitle?309:162;
      layer.mediaFrame='logo';
    } else {
      layer.x=171+(index-1)*130;
      layer.y=858;
      layer.mediaFrame='product';
    }
    page.layers.push(layer);
  });
}

const greentopiaStories=[
  {
    title:'Influencer partnerships',
    text:'Coordinated Instagram influencer partnerships from creator outreach and product seeding to content briefs and deliverables.',
    image:'Staghorn fern'
  },
  {
    title:'Content and campaigns',
    text:'Created product photography, social content and brand storytelling; supported product launches and campaign performance.',
    image:'Pink embroidered orchid'
  }
];

function updateGreentopiaRole(project){
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='green-title'));
  if(!page) return;
  const placeholders=new Set([
    'Botanical field notes','My role','Describe your role and the responsibilities you took on at Greentopia.',
    'Selected work','Add a project you contributed to, how you approached it, and what came out of it.'
  ]);
  page.layers=page.layers.filter(layer=>!placeholders.has(layer.text) || !layer.style?.startsWith('green-'));
  function label(copy,style,w,h,x,y,extra={}){
    const asset=makeTextAsset(copy,w,h);
    project.assets.push(asset);
    page.layers.push({...makeLayer(asset,w),x,y,style,text:copy,...extra});
  }
  const logo=page.layers.find(layer=>layer.mediaFrame==='logo');
  if(logo && logo.x===948 && logo.y===309 && logo.w===248) {
    logo.y=286;
    logo.w=214;
    logo.h*=214/248;
  }
  const title=page.layers.find(layer=>layer.style==='green-title');
  if(title?.text==='Greentopia' && title.hidden) title.text='GREENTOPIA UK';
  label('GREENTOPIA UK','green-employer',492,40,948,374);
  label('Brand Operations Executive / Freelance','green-role',510,50,948,415);
  label('July 2025–Present','green-date',490,36,948,453);
  const positions=[560,745];
  greentopiaStories.forEach((story,index)=>{
    const y=positions[index];
    label(story.title,'green-label',476,36,948,y-64);
    label(story.text,'green-story',486,129,948,y+35,{greenStory:index});
  });
  label('Visit Greentopia ↗','green-website',490,51,948,885);
}

function openGreentopiaStory(layer,assets) {
  const story=greentopiaStories[layer.greenStory];
  const image=$('greenStoryImage');
  const photos=page().layers.filter(item=>item.mediaFrame==='product' && !item.hidden);
  const related=photos.find(item=>assets.get(item.asset)?.name===story.image) ?? photos[layer.greenStory];
  const asset=related && assets.get(related.asset);
  image.hidden=!asset;
  if(asset){
    image.src=asset.src;
    image.alt=asset.name;
  } else image.removeAttribute('src');
  $('greenStoryTitle').textContent=story.title;
  $('greenStoryText').textContent=layer.text;
  $('greenStoryDialog').showModal();
}

function greenScrapbook(ctx,lines=true){
  const shade=ctx.createLinearGradient(0,0,W,H);
  shade.addColorStop(0,'#3c5140');
  shade.addColorStop(1,'#263c33');
  ctx.fillStyle=shade;
  ctx.fillRect(0,0,W,H);
  coverPath(ctx,'M57 57H1293V1023H57Z','#f3ebd6',lines?'#b7a577':null,3);
  if(lines) coverPath(ctx,'M68 70H1282V1011H68Z',null,'#8f9872',2);
  coverPath(ctx,'M108 913V258Q104 151 366 151Q625 151 635 258V913Z','#d5dcc0',lines?'#889679':null,3);
  if(lines) coverPath(ctx,'M122 909V263Q122 172 366 171Q611 172 620 263V909',null,'#eee9cc',2);
  coverPath(ctx,'M674 959V171H1242V959Z','#faf1df',lines?'#bda88d':null,2);
  if(lines) coverPath(ctx,'M689 944V186H1227V944Z',null,'#d8c7a5',2);
  if(lines) coverPath(ctx,'M733 451h450M733 641h450',null,'#a6ad8b',2);
  for(const [x,y] of [[92,983],[1260,983],[652,143],[652,936],[1250,113]]){
    coverPath(ctx,'M'+x+' '+(y-12)+'q2 10 10 12q-8 2-10 12q-2-10-10-12q8-2 10-12Z','#b1a874','#78845e',1.5);
  }
  paper(ctx,W,H,.15);
}

function redesignGreentopia(project){
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='green-title'));
  if(!page) return;
  const assets=new Map(project.assets.map(asset=>[asset.id,asset]));
  const newPaper=artwork('Greentopia · Botanical scrapbook',W,H,greenScrapbook);
  project.assets.push(newPaper);
  const backdrop=page.layers.find(layer=>assets.get(layer.asset)?.name==='Greentopia · Forest paper');
  if(backdrop) Object.assign(backdrop,{asset:newPaper.id,x:675,y:540,w:W,h:H,angle:0});
  else page.layers.unshift({...makeLayer(newPaper,W),locked:true});
  const decorations={
    'Greentopia · Woodland theatre':null,
    'Greentopia · Stitched fern medallion':null,
    'Greentopia · Flower sprite':null,
    'Greentopia · Pink bellflower branch':{x:587,y:168,w:152,h:188,angle:-4}
  };
  const textLayouts={
    'green-kicker':{x:958,y:112,w:440,h:36},
    'green-employer':{x:958,y:350,w:470,h:46},
    'green-role':{x:958,y:391,w:500,h:44},
    'green-date':{x:958,y:424,w:480,h:33},
    'green-website':{x:958,y:896,w:365,h:46}
  };
  function place(layer,layout){
    Object.assign(layer,layout);
    if(layer.style){
      delete layer.textBaseW;
      delete layer.textBaseH;
    }
  }
  const positions=[[228,395,-4],[506,400,3],[230,704,2],[508,704,-3]];
  let photo=0;
  let labelIndex=0;
  for(const layer of page.layers){
    const name=assets.get(layer.asset)?.name;
    if(Object.hasOwn(decorations,name)){
      const layout=decorations[name];
      if(layout) place(layer,layout);
      else layer.hidden=true;
    }
    if(layer.mediaFrame==='logo') place(layer,{x:958,y:261,w:205,h:138,angle:0});
    if(layer.mediaFrame==='product' && photo<positions.length){
      const [x,y,angle]=positions[photo++];
      place(layer,{x,y,w:216,h:254,angle});
    }
    if(textLayouts[layer.style]) place(layer,textLayouts[layer.style]);
    if(layer.style==='green-label' && labelIndex<2){
      place(layer,{x:958,y:[487,664][labelIndex++],w:455,h:39});
    }
    if(layer.style==='green-story' && Number.isInteger(layer.greenStory)){
      place(layer,{x:958,y:layer.greenStory===0?563:741,w:462,h:124});
    }
  }
  function text(copy,style,w,h,x,y) {
    const asset=makeTextAsset(copy,w,h);
    project.assets.push(asset);
    page.layers.push({...makeLayer(asset,w),x,y,style,text:copy});
  }
  text('Product gallery','green-employer',420,41,367,224);
  text('Select a photo to enlarge','green-date',440,34,367,873);
}

function separateGreentopiaRules(project){
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='green-title'));
  if(!page) return;
  const old=project.assets.find(asset=>asset.name==='Greentopia · Botanical scrapbook');
  const index=page.layers.findIndex(layer=>layer.asset===old?.id);
  if(index<0) return;
  const backdrop=page.layers[index];
  const surface=artwork('Greentopia · Scrapbook paper',W,H,ctx=>greenScrapbook(ctx,false));
  project.assets.push(surface);
  backdrop.asset=surface.id;
  const rules=[
    ['Outer border',54,54,1242,972,true,[['M57 57H1293V1023H57Z','#b7a577',3],['M68 70H1282V1011H68Z','#8f9872',2]]],
    ['Gallery outline',104,147,535,770,true,[['M108 913V258Q104 151 366 151Q625 151 635 258V913Z','#889679',3],['M122 909V263Q122 172 366 171Q611 172 620 263V909','#eee9cc',2]]],
    ['Experience panel outline',671,168,574,794,true,[['M674 959V171H1242V959Z','#bda88d',2],['M689 944V186H1227V944Z','#d8c7a5',2]]],
    ['Top divider line',731,442,454,18,false,[['M733 451h450','#a6ad8b',2]]],
    ['Middle divider line',731,632,454,18,false,[['M733 641h450','#a6ad8b',2]]]
  ];
  const angle=backdrop.angle*Math.PI/180;
  const layers=rules.map(([name,x,y,w,h,outline,paths])=>{
    const asset=artwork(name,w,h,ctx=>{
      ctx.translate(-x,-y);
      for(const [path,color,width] of paths) coverPath(ctx,path,null,color,width);
    });
    project.assets.push(asset);
    const dx=(x+w/2-W/2)*backdrop.w/W;
    const dy=(y+h/2-H/2)*backdrop.h/H;
    return {...makeLayer(asset,w*backdrop.w/W),h:h*backdrop.h/H,
      x:backdrop.x+dx*Math.cos(angle)-dy*Math.sin(angle),
      y:backdrop.y+dx*Math.sin(angle)+dy*Math.cos(angle),angle:backdrop.angle,
      hidden:backdrop.hidden,decorativeOutline:outline};
  });
  page.layers.splice(index+1,0,...layers);
}

function updateGreentopiaGalleryPhotos(project){
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='green-title'));
  if(!page) return;
  const byName=new Map(project.assets.map(asset=>[asset.name,asset]));
  const photos=page.layers.filter(layer=>layer.mediaFrame==='product');
  const frameFor=name=>photos.find(layer=>layer.asset===byName.get(name)?.id &&
    byName.get(name)?.src===greentopiaMedia.find(asset=>asset.name===name)?.src);
  const white=frameFor('White embroidered orchid');
  const pink=frameFor('Pink embroidered orchid');
  if(white && pink) [white.asset,pink.asset]=[pink.asset,white.asset];
  const begonia=frameFor('Embroidered begonia');
  if(begonia){
    const silver={...silverFernPhoto,id:uid()};
    project.assets.push(silver);
    begonia.asset=silver.id;
  }
}

function greentopiaFernStudy(ctx){
  const ink='#49604a';
  const leaf=ctx.createLinearGradient(85,470,368,62);
  leaf.addColorStop(0,'#536d4e');
  leaf.addColorStop(.56,'#8ca681');
  leaf.addColorStop(1,'#d0d6a0');
  coverPath(ctx,'M180 531Q122 501 137 428Q144 374 174 332Q219 290 274 327Q308 353 307 423Q301 499 264 541Z','#a27a58','#725b46',5);
  coverPath(ctx,'M180 508Q169 459 187 410m38 117q17-58 6-113m37 95q19-38 17-82',null,'#cfac7d',3);
  coverPath(ctx,'M220 425Q157 428 162 374Q171 332 216 335Q264 324 286 371Q307 423 220 425Z','#9fad79',ink,4);
  coverPath(ctx,'M219 415Q200 328 150 289Q105 258 79 205Q51 171 55 141Q68 127 88 166L120 202Q101 162 93 115Q88 85 101 87Q117 91 140 149L164 200Q156 149 165 125Q174 111 183 135Q184 186 201 235Q214 273 227 299Q236 235 255 197Q273 162 277 113Q280 71 294 69Q310 76 300 127L292 164Q332 139 342 91Q350 56 365 58Q377 63 367 96Q354 144 324 173Q350 172 378 141Q406 118 411 135Q405 174 356 196Q310 216 285 260Q250 321 236 416Z',leaf,ink,5);
  coverPath(ctx,'M226 401q-14-95-71-151q-43-40-64-84M234 405q11-104 47-157q31-47 61-73M220 383q-47-3-58-13m71 17q33-12 51-9',null,'#deebbc',3);
  for(const [x,y] of [[91,326],[354,294],[89,412],[351,371]]) {
    coverPath(ctx,'M'+x+' '+(y-10)+'q2 8 9 10q-7 1-9 10q-1-8-9-10q7-2 9-10Z','#ddbc80',null);
  }
  paper(ctx,470,580,.16);
}

function updateGreentopiaDecoration(project){
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='green-title'));
  if(!page) return;
  const source=project.assets.find(asset=>asset.name==='Greentopia · Pink bellflower branch');
  const decoration=page.layers.find(layer=>layer.asset===source?.id);
  if(!decoration) return;
  const fern=artwork('Greentopia · Staghorn fern illustration',470,580,greentopiaFernStudy);
  project.assets.push(fern);
  decoration.asset=fern.id;
}

function openGreentopiaGallery(id,editing){
  const dialog=$('greenGalleryDialog');
  const grid=$('greenGalleryGrid');
  const input=$('greenGalleryFiles');
  const feedback=$('greenGalleryStatus');
  const captions=$('greenGalleryCaption');
  const rotate=$('greenGalleryRotate');
  const previous=$('greenGalleryPrevious');
  const next=$('greenGalleryNext');
  let cards=[];
  let active=0;
  let phase=0;
  let animationFrame=null;

  function stopRotation(){
    if(animationFrame!==null) cancelAnimationFrame(animationFrame);
    animationFrame=null;
    grid.classList.remove('rotating');
    rotate.setAttribute('aria-pressed','false');
    rotate.textContent='Play rotation';
  }
  function positionPhotos(index){
    if(!cards.length) return;
    phase=((index%cards.length)+cards.length)%cards.length;
    active=Math.round(phase)%cards.length;
    for(const [i,{figure,button,asset}] of cards.entries()){
      const theta=(i-phase)*2*Math.PI/cards.length;
      const depth=(1+Math.cos(theta))/2;
      figure.style.setProperty('--orbit-x',(Math.sin(theta)*31).toFixed(2)+'cqw');
      figure.style.setProperty('--orbit-y',(-9+depth*12).toFixed(2)+'%');
      figure.style.setProperty('--orbit-size',(.55+depth*.45).toFixed(3));
      figure.style.zIndex=String(1+Math.round(depth*100));
      figure.classList.toggle('front',i===active);
      button.setAttribute('aria-label',(i===active?'Enlarge ':'Bring forward ')+asset.name);
    }
    const caption=cards[active].caption;
    if(captions.firstChild!==caption) captions.replaceChildren(...(caption?[caption]:[]));
    captions.hidden=!caption;
  }
  previous.onclick=()=>{stopRotation();positionPhotos(active-1);};
  next.onclick=()=>{stopRotation();positionPhotos(active+1);};
  function startRotation(){
    if(animationFrame!==null || cards.length<2) return;
    rotate.setAttribute('aria-pressed','true');
    rotate.textContent='Pause rotation';
    grid.classList.add('rotating');
    let lastTime;
    function animate(now){
      if(!dialog.open){stopRotation();return;}
      const elapsed=lastTime===undefined?0:Math.min(now-lastTime,50);
      lastTime=now;
      positionPhotos(phase+elapsed*cards.length/Math.max(38000,cards.length*4500));
      animationFrame=requestAnimationFrame(animate);
    }
    animationFrame=requestAnimationFrame(animate);
  }
  rotate.onclick=()=>animationFrame===null?startRotation():stopRotation();
  dialog.onclose=stopRotation;

  function showFeedback(message){
    feedback.textContent=message;
    feedback.hidden=!message;
  }
  let photoRender=0;
  async function renderPhotos(preferredKey=cards[active]?.key){
    const renderId=++photoRender;
    const gallery=project.pages.find(page=>page.id===id);
    if(!gallery) return;
    const assets=new Map(project.assets.map(asset=>[asset.id,asset]));
    const frames=gallery.layers.filter(layer=>layer.mediaFrame==='product' && !layer.hidden);
    const extras=gallery.greenGalleryPhotos ?? [];
    const photos=frames.map(layer=>({key:layer.id,asset:assets.get(layer.asset)}));
    const defaultExtra=project.assets.find(asset=>asset.src===greentopiaMedia.find(asset=>asset.name==='Embroidered begonia').src);
    if(defaultExtra && !photos.some(photo=>photo.asset?.id===defaultExtra.id)){
      photos.push({key:defaultExtra.id,asset:defaultExtra});
    }
    photos.push(...extras.map(key=>({key,asset:assets.get(key),uploaded:true})));
    const uniquePhotos=await uniquePortfolioPhotos(photos,photo=>photo.asset?.src);
    if(renderId!==photoRender || !dialog.open || input.onchange!==uploadPhotos) return;
    const balloon=thumbnail(greentopiaGalleryBalloon(),'green-orbit-balloon');
    balloon.setAttribute('aria-hidden','true');
    grid.replaceChildren(balloon);
    cards=[];
    for(const {key,asset,uploaded} of uniquePhotos){
      if(!asset) continue;
      const figure=element('figure',asset.w>asset.h?'green-gallery-photo landscape':'green-gallery-photo');
      const image=thumbnail(asset);
      image.alt=asset.name;
      image.loading='lazy';
      const caption=gallery.greenGalleryCaptions?.[key] ?? '';
      const enlarge=element('button','green-gallery-image');
      enlarge.type='button';
      enlarge.setAttribute('aria-label','Enlarge '+asset.name);
      enlarge.onclick=()=>{
        stopRotation();
        const index=cards.findIndex(card=>card.key===key);
        if(index!==active){positionPhotos(index);return;}
        $('bubbleImageTitle').textContent=asset.name;
        $('bubbleImageFull').src=asset.src;
        $('bubbleImageFull').alt=asset.name;
        $('bubbleImageDialog').showModal();
      };
      enlarge.append(image);
      figure.append(enlarge);
      let captionNode;
      if(editing){
        const editor=element('figcaption','green-gallery-caption-editor');
        const field=element('textarea');
        field.rows=2;
        field.value=caption;
        field.onfocus=stopRotation;
        editor.dataset.caption=caption;
        field.oninput=()=>{editor.dataset.caption=field.value;};
        field.placeholder='Write a caption for this photo';
        field.setAttribute('aria-label','Caption for '+asset.name);
        field.onchange=()=>{
          const value=field.value;
          commit(draft=>{
            const page=draft.pages.find(item=>item.id===id);
            if(!page) return;
            (page.greenGalleryCaptions ??= {})[key]=value;
            return draft;
          });
        };
        editor.append(element('span','green-caption-label','Photo caption'),field);
        if(uploaded){
          const remove=iconButton('trash','Delete '+asset.name,'green-gallery-delete');
          remove.onfocus=stopRotation;
          remove.onclick=async()=>{
            stopRotation();
            remove.disabled=true;
            const following=cards[(active+1)%cards.length]?.key;
            await commit(draft=>{
              const page=draft.pages.find(item=>item.id===id);
              if(!page?.greenGalleryPhotos?.includes(key)) return;
              page.greenGalleryPhotos=page.greenGalleryPhotos.filter(photoId=>photoId!==key);
              if(page.greenGalleryCaptions) delete page.greenGalleryCaptions[key];
              return draft;
            });
            if(dialog.open && input.onchange===uploadPhotos){
              renderPhotos(following);
              showFeedback('Photo removed from the gallery.');
              next.focus();
            }
          };
          editor.append(remove);
        }
        captionNode=editor;
      }else if(caption){
        captionNode=element('figcaption','',caption);
      }
      cards.push({key,figure,button:enlarge,asset,caption:captionNode});
      grid.append(figure);
    }
    previous.disabled=next.disabled=rotate.disabled=cards.length<2;
    if(cards.length<2) stopRotation();
    captions.hidden=true;
    captions.replaceChildren();
    positionPhotos(Math.max(0,cards.findIndex(card=>card.key===preferredKey)));
  }

  $('greenGalleryUpload').hidden=!editing;
  showFeedback('');
  input.value='';
  input.onchange=async()=>{
    const files=Array.from(input.files);
    input.value='';
    if(!editing || !files.length) return;
    input.disabled=true;
    showFeedback('Adding photos…');
    try{
      const results=await Promise.allSettled(files.map(readImage));
      const images=results.filter(result=>result.status==='fulfilled').map(result=>result.value);
      if(images.length){
        await commit(draft=>{
          const page=draft.pages.find(item=>item.id===id);
          if(!page) return;
          draft.assets.push(...images);
          (page.greenGalleryPhotos ??= []).push(...images.map(image=>image.id));
          return draft;
        });
        if(dialog.open && input.onchange===uploadPhotos) renderPhotos(images[0].id);
      }
      if(input.onchange===uploadPhotos){
        const failures=results.flatMap((result,index)=>result.status==='rejected'?[files[index].name]:[]);
        showFeedback(failures.length ? 'Could not open '+failures.join(', ')+'. Try JPG, PNG or WebP.' :
          (images.length===1?'Photo added.':images.length+' photos added.'));
      }
    }finally{
      if(input.onchange===uploadPhotos) input.disabled=false;
    }
  };
  const uploadPhotos=input.onchange;
  input.disabled=false;
  stopRotation();
  renderPhotos();
  dialog.showModal();
  if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) startRotation();
}

let greentopiaExhibitPaper;
function greentopiaExhibitBackdrop(){
  return greentopiaExhibitPaper ??= artwork('Greentopia exhibition paper',W,H,ctx=>{
    const forest=ctx.createLinearGradient(0,0,W,H);
    forest.addColorStop(0,'#19392e');
    forest.addColorStop(.55,'#355443');
    forest.addColorStop(1,'#142e27');
    ctx.fillStyle=forest;
    ctx.fillRect(0,0,W,H);

    const parchment=ctx.createLinearGradient(58,60,1294,1024);
    parchment.addColorStop(0,'#f9efd1');
    parchment.addColorStop(.58,'#f2e8ca');
    parchment.addColorStop(1,'#e2d3aa');
    coverPath(ctx,'M57 57H1293V1023H57Z',parchment,'#c9ae70',3);
    const sage=ctx.createLinearGradient(106,170,635,913);
    sage.addColorStop(0,'#e4e9c5');
    sage.addColorStop(.47,'#b9c9a0');
    sage.addColorStop(1,'#8ca887');
    coverPath(ctx,'M108 913V258Q104 151 366 151Q625 151 635 258V913Z',sage,null);
    coverPath(ctx,'M674 959V171H1242V959Z','#fff6df',null);
    for(let y=284;y<901;y+=18){
      coverPath(ctx,'M122 '+y+'H620',null,'#35544315',1);
    }

    function sprig(x,y,angle,length){
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.scale(length/160,length/160);
      coverPath(ctx,'M0 0Q-9-78 12-158',null,'#a39259',2);
      for(let i=0;i<5;i++){
        const y=-20-i*24;
        const x=i*1.5-2;
        for(const side of [-1,1]){
          ctx.save();
          ctx.translate(x,y);
          ctx.scale(side,1);
          coverPath(ctx,'M0 0Q7-28 32-31Q30-9 0 0Z',i%2?'#849b72':'#b3bd8e','#657f5c',1);
          coverPath(ctx,'M0 0Q15-10 26-24',null,'#d8deae',.8);
          ctx.restore();
        }
      }
      ctx.restore();
    }
    sprig(77,306,-.13,155);
    sprig(116,984,1.02,175);
    sprig(1271,796,2.97,183);
    sprig(1244,92,-1.48,155);
    for(const [x,y,r] of [[650,108,10],[658,919,7],[606,961,11],[1206,98,8],[88,942,7]]){
      coverPath(ctx,'M'+x+' '+(y-r)+'q2 '+(r-2)+' '+r+' '+r+'q'+(-r+2)+' 2 '+(-r)+' '+r+'q-2 '+(-r+2)+' '+(-r)+' '+(-r)+'q'+(r-2)+' -2 '+r+' '+(-r)+'Z','#ba9353',null);
    }
    paper(ctx,W,H,.18);
  });
}


let galleryBalloon;
function greentopiaGalleryBalloon(){
  return galleryBalloon ??= artwork('Botanical hot-air balloon',520,520,ctx=>{
    const outline='M260 23C150 19 65 76 58 165C48 242 113 302 176 342Q226 372 234 402H286Q295 372 344 342C407 302 472 242 462 165C455 76 370 19 260 23Z';
    const linen=ctx.createLinearGradient(58,100,462,275);
    linen.addColorStop(0,'#b7c69a');
    linen.addColorStop(.4,'#fff9e5');
    linen.addColorStop(.73,'#f2ebce');
    linen.addColorStop(1,'#9bb794');
    coverPath(ctx,outline,linen,'#6b8060',4);
    ctx.save();
    ctx.clip(new Path2D(outline));
    coverPath(ctx,'M45 126Q260 81 475 126V8H45Z','#a7cbbc','#5d8a77',3);
    coverPath(ctx,'M46 142Q260 112 474 142L471 154Q260 124 49 154Z','#729789',null);
    coverPath(ctx,'M52 283Q260 323 468 283V410H52Z','#a5cab9','#668977',3);
    for(const offset of [-144,-82,0,82,144]){
      const x=260+offset;
      coverPath(ctx,'M260 23Q'+(x+offset*.57)+' 90 '+x+' 190Q'+x+' 310 260 404',null,'#74836083',1.8);
    }
    for(let x=92;x<=410;x+=54){
      coverPath(ctx,'M'+x+' 151q28 32 54 0',null,'#608f7c',3);
      oval(ctx,x,152,3,3,'#bfac62');
      coverPath(ctx,'M'+(x+15)+' 275q-6-23 13-36t-2-30q-24-12-11-27q12-9 19 4',null,'#889e5d',2.5);
      oval(ctx,x+17,217,5,3,'#7d9c60');
      oval(ctx,x+37,235,4,6,'#a6aa62');
      oval(ctx,x+15,188,5,4,'#a8b773');
    }
    paper(ctx,520,520,.12);
    ctx.restore();
    coverPath(ctx,'M233 382l-18 59m72-59 18 59m-45-46v45',null,'#756e45',2);
    coverPath(ctx,'M199 436Q260 449 321 436L310 484Q260 513 210 484Z','#bdaf77','#6e7150',3);
    coverPath(ctx,'M205 449q55 35 111 0m-106 17q50 33 100 0',null,'#edddb1',3);
    for(let x=222;x<=302;x+=16) oval(ctx,x,475,2.5,3,'#80764d');
  });
}

let instagramGuide;
function greentopiaInstagramGuide(){
  return instagramGuide ??= artwork('Woodland guide pointing left',104,116,ctx=>{
    const ink='#56483c';
    coverPath(ctx,'M50 85l-1 18-10 3q-4 6 3 6h15l5-25m8 0 5 17 9 2q5 5-1 6H70l-8-25','#785641',ink,2.6);
    coverPath(ctx,'M52 59q12-9 25 1l10 30q-22 12-45 0Z','#8ca579',ink,3);
    coverPath(ctx,'M58 64Q44 65 30 60l-8 8q18 15 38 7Z','#e6ddb8',ink,3);
    coverPath(ctx,'M29 61l-7-4-16-3q-6 1-2 5l14 5q-3 5 3 7l9-3Z','#efbfa5',ink,2.5);
    oval(ctx,64,41,18,20,'#f1c5a9',ink,2.6);
    coverPath(ctx,'M47 40q0-15 14-19 17-4 22 11-7 9-22 5l-5 7-5-4Z','#866048',ink,2);
    coverPath(ctx,'M38 30q13-11 18-25 11 10 26 12l11 13q-27 10-55 0Z','#718d61',ink,3);
    coverPath(ctx,'M51 24q15 4 30-1',null,'#c5d196',2);
    oval(ctx,55,44,1.9,2.2,ink);
    oval(ctx,57,49,4,2,'#db927f');
    coverPath(ctx,'M52 51q3 4 7 1m1 11q9 6 18 0m-14 7v14',null,ink,1.8);
  });
}
