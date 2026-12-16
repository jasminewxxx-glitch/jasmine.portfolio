'use strict';

function coverPath(ctx, data, fill, stroke, width=2) {
  const path = new Path2D(data);
  if (fill) { ctx.fillStyle=fill; ctx.fill(path); }
  if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke(path); }
}
function oval(ctx,x,y,rx,ry,fill,stroke) {
  ctx.beginPath();
  ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
  if (fill) { ctx.fillStyle=fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle=stroke; ctx.stroke(); }
}
function paper(ctx,w,h,amount=.10) {
  let seed=3175;
  const random=() => ((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  ctx.save();
  ctx.globalCompositeOperation='source-atop';
  for (let i=0;i<w*h/22;i++) {
    const x=random()*w;
    const y=random()*h;
    ctx.globalAlpha=random()*amount;
    ctx.fillStyle=i%2?'#fff2d1':'#3f2530';
    ctx.fillRect(x,y,1+random()*3,1+random()*3);
  }
  ctx.restore();
}
function garden(ctx) {
  const sky=ctx.createLinearGradient(0,0,0,1080);
  sky.addColorStop(0,'#dfebe1');
  sky.addColorStop(.48,'#f6edce');
  sky.addColorStop(1,'#bcc794');
  ctx.fillStyle=sky;
  ctx.fillRect(0,0,1350,1080);
  oval(ctx,672,250,580,210,'#fff3c67d');
  coverPath(ctx,'M0 680 Q 350 590 670 641 Q990 570 1350 660 L1350 1080 H0Z','#b6c286');
  coverPath(ctx,'M0 1080 L430 735 Q 680 681 918 736 L1350 1080 Z','#e5d6a9');
  coverPath(ctx,'M50 939 Q450 785 675 807 Q 918 781 1300 942','', '#c6b78380',3);
  coverPath(ctx,'M80 750V466h232V329h726v137h232v284Z','#d6c7a5','#a29577',3);
  coverPath(ctx,'M259 329 444 247H908l181 82ZM55 466l143-111 147 111Zm950 0 146-111 146 111Z','#aea38c','#897f69',4);
  coverPath(ctx,'M462 330 675 226 888 330Z','#c9bca0','#968a71',4);
  coverPath(ctx,'M535 346h280v348H535Z','#e0cfab','#a99a79',3);
  coverPath(ctx,'M601 694V576Q675 493 749 576v118Z','#7b836f','#eee0bb',6);
  for (const x of [124,213,342,436,553,727,834,928,1054,1143]) {
    for (const y of (x<310||x>1040?[496,603]:[385,485,591])) {
      if (y>580 && x>500 && x<795) continue;
      coverPath(ctx,'M'+x+' '+(y+70)+'v-48q26-42 52 0v48Z','#8e9d8b','#f1e2bd',4);
      coverPath(ctx,'M'+(x+26)+' '+(y+3)+'v65m-25-28h50',null,'#ebe0bb',3);
    }
  }
  coverPath(ctx,'M83 565h225m0-4h226m280 0h230m0 4h225M308 463h226m280 0h228M81 694h1188',null,'#f0dfb9',5);
  for (const [x,y,r] of [[56,678,108],[150,733,84],[271,738,58],[1287,691,110],[1193,757,83],[1082,754,49]]) {
    for (let n=0;n<9;n++) {
      const angle=n*.76;
      oval(ctx,x+Math.cos(angle)*r*.42,y+Math.sin(angle)*r*.26,r*(.55+n*.02),r*(.4+n*.024),['#758766a8','#98a478b8','#a6ae78b3'][n%3]);
    }
  }
  for (let n=0;n<150;n++) {
    const x=(n*181.37)%1350;
    const y=751+(n*71.79)%318;
    if (x>365+(y-755)*-.64 && x<987+(y-755)*.65) continue;
    ctx.fillStyle=n%5===0?'#f5e0a9':'#637c5750';
    ctx.fillRect(x,y,3+n%7,1+n%4);
  }
  paper(ctx,1350,1080,.17);
}
function fountain(ctx) {
  oval(ctx,245,187,222,29,'#756e5642');
  oval(ctx,245,170,212,27,'#7c8268','#626d5c');
  oval(ctx,245,163,204,24,'#a4b8a6','#e0d6ad');
  oval(ctx,245,163,175,15,'#588e8f');
  coverPath(ctx,'M224 161l10-50-27-11h76l-24 11 9 50Z','#c6be9e','#85856e',3);
  oval(ctx,246,97,65,10,'#a6c9c0','#677a6e');
  coverPath(ctx,'M245 93Q246 11 204 44Q182 57 166 136 M246 86Q255 8 293 42Q318 57 329 143 M243 105Q198 60 158 90Q141 103 132 155 M252 105Q298 74 338 104Q348 115 354 153 M244 86q-14-57 2-75q17 16 4 78',null,'#d6f5e8',4);
  coverPath(ctx,'M246 92Q246 17 215 36M249 84Q275 12 296 45M241 107Q189 62 159 93M251 101Q309 81 337 103',null,'#529aa6',3);
  paper(ctx,490,220);
}
function curtain(ctx, mirror) {
  if (mirror) {ctx.translate(690,0);ctx.scale(-1,1);}
  const edge='M0 0H675 Q 651 157 670 333 Q 685 482 654 624 Q 631 786 680 1042 Q 351 1090 0 1048Z';
  const velvet=ctx.createLinearGradient(0,0,690,0);
  for (let n=0;n<17;n++) velvet.addColorStop(n/16,['#562044','#822748','#ae4b70','#6a2148','#96325d','#c65b80','#752748'][n%7]);
  coverPath(ctx,edge,velvet,'#4b2636',6);
  ctx.save();
  ctx.clip(new Path2D(edge));
  for(let n=0;n<10;n++) {
    const x=22+n*72;
    coverPath(ctx,'M'+x+' 34 q-44 268 -5 522 q42 187 3 474',null,n%2?'#eea1aa51':'#3e152c70',9+n%3*6);
  }
  for(let n=0;n<46;n++) {
    const x=27+(n*197)%630;
    const y=115+(n*293)%900;
    const r=6+n%9;
    coverPath(ctx,'M'+(x-r)+' '+y+'h'+(r*2)+'m-'+r+' -'+r+'v'+(r*2)+'m-'+r+' -'+(r*2)+' '+(r*2)+' '+(r*2),null,'#f3c2ac83',2);
  }
  ctx.restore();
  coverPath(ctx,'M673 0Q647 158 670 333Q685 482 654 624Q631 786 680 1042Q350 1090 0 1048',null,'#c29b56',13);
  for(let x=6;x<685;x+=12) {
    const y=1051+14*Math.sin(x/690*Math.PI);
    coverPath(ctx,'M'+x+' '+y+'q-4 13 0 22q7-6 7-20',null,'#e2bb66',4);
  }
  paper(ctx,690,1080,.18);
}
function valance(ctx) {
  const hem='M0 0H1350V64 Q1237 135 1125 64 Q1012 135 900 64 Q787 135 675 64 Q562 135 450 64 Q337 135 225 64 Q112 135 0 64Z';
  coverPath(ctx,hem,'#512538','#b99457',5);
  for(let x=0;x<1350;x+=225) {
    coverPath(ctx,'M'+x+' 45q112 85 225 0',null,'#c39d61',4);
    coverPath(ctx,'M'+x+' 24q112 76 225 0',null,'#8c4552',3);
    oval(ctx,x+112,69,3,6,'#e1c685');
  }
  paper(ctx,1350,107);
}
function costume(ctx,kind) {
  const outline='#504139';
  const palette={fox:['#a66147','#77826a','#e4d5b2'],hare:['#b6a788','#8a5769','#f0dabc'],bird:['#4d7775','#315f58','#d1c586']}[kind];
  const [fur,coat,trim]=palette;
  oval(ctx,159,444,103,19,'#4b433a32');
  coverPath(ctx,'M117 307 109 400 77 431Q71 444 98 444L143 426 159 323m7 0 13 104 43 16q25-2 12-14l-32-30 3-96',fur,outline,3);
  if(kind==='fox') coverPath(ctx,'M105 285Q24 268 29 342Q34 394 92 371L131 341Q98 355 78 331Z',fur,outline,4);
  if(kind==='bird') {
    for(let n=0;n<7;n++) {
      ctx.save();ctx.translate(162,264);ctx.rotate((n-3)*.13);
      coverPath(ctx,'M-21 0Q-74 107 0 169Q68 93 21 0Z',n%2?'#55735d':'#376a67',outline,2);
      oval(ctx,0,125,10,19,'#bf9b65');oval(ctx,0,124,6,10,'#477a84');
      ctx.restore();
    }
  }
  coverPath(ctx,'M120 151Q157 139 198 160L225 214 208 282 237 361Q162 388 84 356L113 274 96 220Z',coat,outline,4);
  coverPath(ctx,'M147 149L160 243 180 152 197 173 181 247 191 343 137 350 142 238 128 171Z',trim,outline,2);
  coverPath(ctx,'M108 166 76 211 57 190 39 207 69 252Q84 257 101 239l27-42m69-31 25 54 40 25-6 20-53-14-28-47',coat,outline,4);
  oval(ctx,48,193,15,12,fur,outline);
  oval(ctx,258,255,14,12,fur,outline);
  coverPath(ctx,'M35 185 38 139h18l-4 46m-14-25h16m-12-21-8-13h28l-8 13', '#e5c998',outline,2);
  if(kind==='hare') {
    coverPath(ctx,'M123 92Q75 7 105 10Q139 19 148 82m12-2Q163-4 184 6Q208 20 183 96',fur,outline,4);
    coverPath(ctx,'M121 67 103 28m66 39 15-46',null,'#925962',4);
  } else if(kind==='fox') {
    coverPath(ctx,'M109 113 99 53 147 85 173 78 204 52 203 119Z',fur,outline,4);
    coverPath(ctx,'M112 87l-4-19 23 17m52-1 13-17 1 22',null,'#eecaa8',4);
  } else {
    coverPath(ctx,'M164 83Q153 44 127 41M172 83Q174 49 194 40M170 85Q188 60 212 62',null,outline,3);
    for (const [x,y] of [[126,40],[195,39],[212,62]]) oval(ctx,x,y,6,9,fur,outline);
  }
  oval(ctx,159,117,50,40,fur,outline);
  if(kind==='bird') coverPath(ctx,'M122 117 82 131 129 133Z','#c3945f',outline,2);
  else coverPath(ctx,'M117 121Q138 112 152 135Q181 107 198 119Q186 154 156 155Q120 153 117 121Z',trim,outline,2);
  oval(ctx,138,111,4,5,outline);oval(ctx,179,110,4,5,outline);
  if(kind!=='bird') oval(ctx,155,132,6,4,outline);
  coverPath(ctx,'M151 175 131 163 132 181 150 181 173 189 172 168Z','#9d5160',outline,2);
  for (let n=0;n<4;n++) oval(ctx,164,213+n*27,3,4,'#9a684d');
  coverPath(ctx,'M101 328q50 23 111-2m-105 14q44 24 109 0',null,'#ece0ad87',3);
  paper(ctx,300,465,.17);
}

function addPortfolioCover(project) {
  const bg=artwork('水彩庭院',W,H,garden);
  const water=artwork('庭院喷泉',490,220,fountain);
  const fox=artwork('狐狸侍者',300,465,(ctx)=>costume(ctx,'fox'));
  const hare=artwork('长耳来宾',300,465,(ctx)=>costume(ctx,'hare'));
  const bird=artwork('孔雀来宾',300,465,(ctx)=>costume(ctx,'bird'));
  const left=artwork('左侧幕布',690,H,(ctx)=>curtain(ctx,false));
  const right=artwork('右侧幕布',690,H,(ctx)=>curtain(ctx,true));
  const top=artwork('剧场帷幔',W,107,valance);
  const title=artwork('作品集标题',940,195,(ctx)=>{
    ctx.fillStyle='#531e3a';ctx.font='italic 94px Georgia';ctx.textAlign='center';ctx.fillText('The Garden Party',470,130);
  });
  const subtitle=artwork('作品集副标题',760,78,(ctx)=>{
    ctx.fillStyle='#531e3a';ctx.font='28px serif';ctx.textAlign='center';ctx.fillText('作品集  ·  SELECTED WORKS',380,49);
  });
  const end=artwork('落幕文字',680,76,(ctx)=>{
    ctx.fillStyle='#531e3a';ctx.font='italic 36px Georgia';ctx.textAlign='center';ctx.fillText('Let the show begin',340,52);
  });
  const layer=(asset,width,x,y,motion,style,text)=>({...makeLayer(asset,width),x,y,motion,
    ...(style ? {style,text} : {})});
  project.assets.push(bg,water,fox,hare,bird,title,subtitle,end,left,right,top);
  project.pages.unshift({id:uid(),name:'作品集 · 动画首页',layers:[
    layer(bg,W,W/2,H/2,'none'),
    layer(water,455,675,744,'water'),
    layer(fox,305,305,695,'enterLeft'),
    layer(hare,240,481,736,'enterLeft'),
    layer(bird,320,1010,704,'enterRight'),
    layer(title,940,675,317,'intro','title','The Garden Party'),
    layer(subtitle,760,675,411,'intro','subtitle','作品集  ·  SELECTED WORKS'),
    layer(end,680,675,983,'outro','end','Let the show begin'),
    layer(left,690,-258,H/2,'curtainLeft'),
    layer(right,690,1608,H/2,'curtainRight'),
    layer(top,W,W/2,53.5,'none')
  ]});
  return project;
}
