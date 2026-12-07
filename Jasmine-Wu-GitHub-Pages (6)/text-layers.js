'use strict';

function makeTextAsset(text,w=480,h=120) {
  return artwork(text.slice(0,150)||'Text',w,h,(ctx)=>{
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillStyle='#74364f';
    ctx.font=Math.floor(Math.min(h*.6,64))+'px Georgia, serif';
    ctx.fillText(text,w/2,h/2,w-8);
  });
}

function separateBuiltInText(project) {
  const assets=new Map(project.assets.map(asset=>[asset.id,asset]));
  let diagram;
  const addLabels=(layer,source,labels)=>labels.map(([text,style,x,y,w,h])=>{
    const asset=makeTextAsset(text,w,h);
    project.assets.push(asset);
    const dx=(x/source.w-.5)*layer.w;
    const dy=(y/source.h-.5)*layer.h;
    const angle=layer.angle*Math.PI/180;
    return {
      ...makeLayer(asset,w/source.w*layer.w),
      x:layer.x+dx*Math.cos(angle)-dy*Math.sin(angle),
      y:layer.y+dx*Math.sin(angle)+dy*Math.cos(angle),
      h:h/source.h*layer.h,angle:layer.angle,hidden:layer.hidden,locked:layer.locked,
      style,text
    };
  });
  for(const page of project.pages){
    page.layers=page.layers.flatMap(layer=>{
      const asset=assets.get(layer.asset);
      if(layer.style) return [layer];
      if(asset?.name==='My role at Azazie' && asset.w===1100 && asset.h===133){
        diagram ??= artwork('Azazie · 流程图底板',1100,133,(ctx)=>bridalRoleDiagram(ctx,false));
        if(!project.assets.includes(diagram)) project.assets.push(diagram);
        const labels=[['My role at Azazie','role-heading',150,23,252,26]];
        bridalRoleSteps.forEach(({title,detail},index)=>{
          const x=143+272*index;
          labels.push(['0'+(index+1),'role-number',x,57,40,33],[title,'role-title',x,91,240,29],[detail,'role-detail',x,116,240,24]);
        });
        return [{...layer,asset:diagram.id},...addLabels(layer,asset,labels)];
      }
      if(asset?.name==='海报标题' && asset.w===960 && asset.h===251){
        return addLabels(layer,asset,[
          ['F O R M   S T U D I E S   /   0 1','poster-note',470,27,930,34],
          ['Afterglow','poster-title',470,124,940,161],
          ['A STUDY IN LIGHT AND FORM','poster-note',470,223,930,33]
        ]);
      }
      if(asset?.name==='海报注脚' && asset.w===945 && asset.h===69){
        return addLabels(layer,asset,[
          ['OPTICAL STUDIES','poster-note',225,48,441,36],
          ['FIG. 01  /  SPECTRAL BLOOM','poster-note-right',721,48,440,36]
        ]);
      }
      return [layer];
    });
  }
}

function addRolePrompts(project) {
  const assets=new Map(project.assets.map(asset=>[asset.id,asset.name]));
  let prompt;
  for(const page of project.pages) {
    const diagrams=page.layers.filter(layer=>assets.get(layer.asset)==='Azazie · 流程图底板');
    for(const diagram of diagrams) {
      prompt ??= makeTextAsset('Explore my role: click a step below.',420,27);
      if(!project.assets.includes(prompt)) project.assets.push(prompt);
      const dx=diagram.w*.285;
      const dy=-diagram.h*.335;
      const angle=diagram.angle*Math.PI/180;
      page.layers.push({
        ...makeLayer(prompt,diagram.w*420/1100),
        x:diagram.x+dx*Math.cos(angle)-dy*Math.sin(angle),
        y:diagram.y+dx*Math.sin(angle)+dy*Math.cos(angle),
        h:diagram.h*27/133,angle:diagram.angle,hidden:diagram.hidden,
        style:'role-prompt',text:prompt.name
      });
    }
  }
}

function translateBuiltInPortfolio(project) {
  const pageNames=new Map([
    ['作品集 · 动画首页','Portfolio · Animated cover'],
    ['作品集 · 天鹅旋转木马','Portfolio · Swan carousel'],
    ['作品 · Azazie 婚纱实习','Project · Azazie Bridal Internship'],
    ['光谱海报','Afterglow poster'],
    ['空白画布','Blank canvas']
  ]);
  const text=new Map([
    ['作品集  ·  SELECTED WORKS','PORTFOLIO  ·  SELECTED WORKS'],
    ['选择一只天鹅','Choose a swan'],
    ['作品 01   /   BRIDAL DESIGN','PROJECT 01   /   BRIDAL DESIGN'],
    ['婚纱品牌实习','Bridal Brand Internship'],
    ['从婚纱陈列到场景搭建与线下活动，记录婚纱如何走进真实的相遇。','From bridal displays to set design and in-person events, a look at how a collection comes to life.'],
    ['婚纱陈列','Bridal Displays'],
    ['场景搭建','Set Design'],
    ['花艺、布景与展示空间','Florals, sets and display spaces'],
    ['线下活动','In-Person Events'],
    ['陈列、迎宾与现场体验','Displays, welcome and guest experience'],
    ['新文字','New text']
  ]);
  const names=new Map([
    ['墨紫底色','Ink violet background'],['光谱花形','Spectral bloom'],
    ['海报标题','Poster title'],['海报注脚','Poster caption'],['水彩庭院','Watercolour garden'],
    ['庭院喷泉','Garden fountain'],['狐狸侍者','Fox attendant'],['长耳来宾','Hare guest'],['孔雀来宾','Peacock guest'],
    ['左侧幕布','Left curtain'],['右侧幕布','Right curtain'],['剧场帷幔','Theatre valance'],
    ['作品集标题','Portfolio title'],['作品集副标题','Portfolio subtitle'],['落幕文字','Finale text'],
    ['蝴蝶结裙摆','Ribbon canopy'],['木马舞台','Carousel stage'],['天鹅吊椅','Swan seat'],
    ['下午茶 · 茶壶与杯','Afternoon tea · Teapot and cup'],['下午茶 · 马卡龙','Afternoon tea · Macarons'],
    ['玫瑰左幕','Rose curtain · Left'],['玫瑰右幕','Rose curtain · Right'],['金边帷幔','Gold-trimmed valance'],
    ['木马提示','Carousel prompt'],['舞台玫瑰花饰','Rose garland'],
    ['狐狸侍者 · 骑天鹅','Fox attendant · Swan rider'],['长耳来宾 · 骑天鹅','Hare guest · Swan rider'],
    ['孔雀来宾 · 骑天鹅','Peacock guest · Swan rider'],
    ['婚礼请柬 · 蕾丝纸','Wedding invitation · Lace paper'],['酒红手绘蝴蝶结','Hand-drawn burgundy bow'],
    ['婚纱陈列衣橱','Bridal display wardrobe'],['场景搭建 · 花艺拱门','Set design · Floral arch'],
    ['线下活动 · 迎宾甜点桌','In-person events · Welcome table'],['章节标记','Chapter label'],
    ['品牌标题','Brand title'],['章节标题','Chapter heading'],['实习简介','Internship introduction'],
    ['左侧标题','Wardrobe heading'],['场景搭建标题','Set design heading'],['场景搭建说明','Set design caption'],
    ['线下活动标题','In-person events heading'],['线下活动说明','In-person events caption'],
    ['Azazie · 流程图底板','Azazie · Process diagram'],['文字','Text'],['新文字','New text']
  ]);
  const thumbnailCopy=new Map([
    ['作品集副标题','作品集  ·  SELECTED WORKS'],['木马提示','选择一只天鹅'],
    ['章节标记','作品 01   /   BRIDAL DESIGN'],['章节标题','婚纱品牌实习'],
    ['实习简介','从婚纱陈列到场景搭建与线下活动，记录婚纱如何走进真实的相遇。'],
    ['左侧标题','婚纱陈列'],['场景搭建标题','场景搭建'],['场景搭建说明','花艺、布景与展示空间'],
    ['线下活动标题','线下活动'],['线下活动说明','陈列、迎宾与现场体验'],['新文字','新文字']
  ]);
  for(const page of project.pages){
    page.name=pageNames.get(page.name) ?? page.name.replace(/^作品 (\d{2})$/,'Project $1');
    for(const layer of page.layers) {
      if(text.has(layer.text)) layer.text=text.get(layer.text);
    }
  }
  for(const asset of project.assets){
    const translatedText=text.get(thumbnailCopy.get(asset.name));
    if(translatedText && asset.w<=1200 && asset.h<=300) {
      asset.src=makeTextAsset(translatedText,asset.w,asset.h).src;
    }
    asset.name=names.get(asset.name) ?? asset.name;
  }
}
