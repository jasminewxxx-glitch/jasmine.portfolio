'use strict';

function bridalStationery(ctx,height=1080) {
  const wash=ctx.createLinearGradient(0,0,1350,height);
  wash.addColorStop(0,'#fbede2');wash.addColorStop(1,'#e5aeb7');
  ctx.fillStyle='#f9f0e3';ctx.fillRect(0,0,1350,height);
  ctx.fillStyle=wash;ctx.fillRect(54,54,1242,height-108);
  ctx.strokeStyle='#aa6675';ctx.lineWidth=2;ctx.strokeRect(67,67,1216,height-134);
  ctx.strokeStyle='#fff5e6';ctx.lineWidth=2;ctx.strokeRect(75,75,1200,height-150);
  for(let x=79;x<1290;x+=34) {
    for(const y of [49,height-49]) {
      oval(ctx,x,y,20,15,'#fffaec','#cc9f9f');
      oval(ctx,x,y,8,5,'#dbadb0');
      oval(ctx,x-12,y,2,2,'#dbadb0');oval(ctx,x+12,y,2,2,'#dbadb0');
    }
  }
  for(let y=75;y<height-63;y+=34) {
    for(const x of [48,1302]){
      oval(ctx,x,y,15,20,'#fffaec','#cc9f9f');
      oval(ctx,x,y,5,8,'#dbadb0');
    }
  }
  ctx.strokeStyle='#965265';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(586,151);ctx.lineTo(586,923);ctx.stroke();
  for (const [x,y] of [[99,98],[1247,98],[99,height-105],[1247,height-105]]) {
    keepsakeRose(ctx,x,y,1.04);
  }
  paper(ctx,1350,height,.16);
}

function bridalRibbon(ctx) {
  const ink='#782a48';
  coverPath(ctx,'M204 49Q148 30 102 18Q47 2 34 38Q30 76 99 75Q152 77 207 55Q257 84 321 75Q384 71 372 37Q362 6 315 16Q263 24 204 49Z','#a04761',ink,5);
  coverPath(ctx,'M201 52Q142 36 108 29Q65 18 59 42Q57 62 102 64Q155 65 201 52m8 0q46-16 94-24q43-8 48 13q6 21-35 23q-47 3-107-12Z','#f4d0ce',ink,3);
  coverPath(ctx,'M201 49Q159 104 97 113Q38 119 18 153m194-102q50 57 111 66q40 7 62 32',null,ink,12);
  oval(ctx,205,51,12,14,'#ae5a71',ink);
  paper(ctx,410,170,.14);
}

function bridalWardrobe(ctx) {
  const ink='#865567';
  const frame='M51 550V160Q50 129 78 121Q120 58 219 63Q313 65 366 120Q394 132 394 160V550Z';
  coverPath(ctx,frame,'#f4d4d3',ink,6);
  coverPath(ctx,'M73 535V158Q81 140 99 137Q145 84 220 85Q295 90 344 138Q366 141 372 159V535Z','#fff1db','#bd8390',4);
  coverPath(ctx,'M51 167Q6 137 10 201V540L51 550m342-384q45-28 49 34v341l-49 9', '#e6afb9',ink,4);
  coverPath(ctx,'M20 203q16-16 18 1v313H20Zm387 1q15-19 23 0v313h-23Z','#f8d9d8','#be8794',2);
  coverPath(ctx,'M89 155h263M51 549h343v31H51Zm36 31-11 27m282-27 10 27',null,ink,5);
  oval(ctx,221,565,9,5,'#c48e4e');
  for(const [x,y,scale] of [[138,189,.53],[302,191,.51],[220,170,1.12]]){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    coverPath(ctx,'M-22 15l22-18 22 18M0-3v-12q17-8 4-20',null,ink,3);
    coverPath(ctx,'M-33 19q14 1 19-8l14 17 14-17q5 9 19 8l-9 47-7 17q43 47 92 215q-17 29-52 25q-27 19-57 5q-39 12-62-6q-36 2-46-24q45-156 92-215l-8-17Z','#fff3df','#a77981',3);
    coverPath(ctx,'M-23 64q22 9 47 0m-35 26q-29 65-43 164m49-163q-10 95-10 195m23-195q17 89 24 177m-16-180q37 60 66 179m-177 22q23 22 55 17q31 17 58 5q32 14 55-6q21 4 39-15',null,'#d39ca4',2.4);
    for(const [rx,ry] of [[-28,111],[25,105],[-42,279],[27,281],[61,271]]) keepsakeRose(ctx,rx,ry,.27);
    ctx.restore();
  }
  for(const [x,y] of [[68,512],[365,512],[190,116],[251,116]]) keepsakeRose(ctx,x,y,.61);
  paper(ctx,450,620,.15);
}

function bridalSet(ctx) {
  const ink='#8b5967';
  oval(ctx,151,147,126,18,'#ad758638');
  coverPath(ctx,'M42 145V77Q42 24 101 24Q159 24 159 77v68H42Z','#ecc0c4',ink,3);
  coverPath(ctx,'M54 144V79q0-43 46-43q46 0 46 43v65',null,'#fff1d9',4);
  coverPath(ctx,'M58 60q19 15 43 6q30 11 44-6M58 63q15 39 1 75m86-75q-12 38 1 75',null,'#a8697d',2.4);
  coverPath(ctx,'M174 145H270l-17-29h-61Z','#e8b9b5',ink,3);
  coverPath(ctx,'M200 116v-34h43v34Z','#f8ead3',ink,2);
  for(const [x,y,s] of [[57,56,.7],[74,42,.5],[134,46,.55],[148,62,.59],[223,83,.47],[184,125,.5]]) keepsakeRose(ctx,x,y,s);
  paper(ctx,310,176,.13);
}

function bridalEvent(ctx) {
  const ink='#86566b';
  oval(ctx,151,151,129,15,'#b97c8d3b');
  coverPath(ctx,'M40 94q112-32 225 0l-15 62q-28 15-53 0q-19 14-42 2q-27 14-49-1q-29 14-52-1Z','#e6a8b8',ink,3);
  oval(ctx,152,94,113,17,'#f8d4d2',ink);
  coverPath(ctx,'M143 54h19v33h-19m-29 1h78',null,'#a97857',3);
  coverPath(ctx,'M115 54V40h73v14Zm17-15V24h39v15Z','#faeed5',ink,2);
  keepsakeRose(ctx,150,23,.51);
  for(const x of [76,224]){
    coverPath(ctx,'M'+(x-9)+' 70q9 21 18 0l1-12h-20Zm9 13v13m-7 0h14','#fff0d7',ink,2);
    coverPath(ctx,'M'+(x-7)+' 70h14',null,'#cf9a69',2);
  }
  coverPath(ctx,'M67 111v31m37-33v27m96-27v29m27-29v28',null,'#bc7e92',2);
  paper(ctx,310,176,.13);
}

function addBridalPage(project) {
  const assets=[
    artwork('婚礼请柬 · 蕾丝纸',W,H,bridalStationery),
    artwork('酒红手绘蝴蝶结',410,170,bridalRibbon),
    artwork('婚纱陈列衣橱',450,620,bridalWardrobe),
    artwork('场景搭建 · 花艺拱门',310,176,bridalSet),
    artwork('线下活动 · 迎宾甜点桌',310,176,bridalEvent)
  ];
  const layer=(asset,w,x,y,extra={})=>({...makeLayer(asset,w),x,y,...extra});
  function textLayer(name,text,style,w,h,x,y) {
    const asset=artwork(name,w,h,(ctx)=>{
      ctx.textAlign='center';ctx.fillStyle='#713449';ctx.font=Math.floor(Math.min(h*.48,42))+'px serif';
      ctx.fillText(text,w/2,h*.67,w-10);
    });
    assets.push(asset);
    return layer(asset,w,x,y,{style,text});
  }
  const work={
    id:uid(),name:'作品 · Azazie 婚纱实习',layers:[
      layer(assets[0],W,675,540,{locked:true}),
      layer(assets[1],325,327,166),
      layer(assets[2],462,325,539),
      layer(assets[3],270,780,673),
      layer(assets[4],270,1085,673),
      textLayer('章节标记','作品 01   /   BRIDAL DESIGN','bridal-kicker',565,60,933,205),
      textLayer('品牌标题','Azazie','bridal-title',580,170,933,327),
      textLayer('章节标题','婚纱品牌实习','bridal-subtitle',570,75,933,437),
      textLayer('实习简介','从婚纱陈列到场景搭建与线下活动，记录婚纱如何走进真实的相遇。','bridal-copy',563,100,933,528),
      textLayer('左侧标题','婚纱陈列','bridal-label',430,70,325,914),
      textLayer('场景搭建标题','场景搭建','bridal-label',250,50,780,793),
      textLayer('场景搭建说明','花艺、布景与展示空间','bridal-copy',255,70,780,843),
      textLayer('线下活动标题','线下活动','bridal-label',250,50,1085,793),
      textLayer('线下活动说明','陈列、迎宾与现场体验','bridal-copy',255,70,1085,843)
    ]
  };
  project.assets.push(...assets);
  const [previous]=project.pages.splice(2,1,work);
  if(previous?.layers.length) project.pages.push(previous);
}

function bridalRoleDiagram(ctx,includeText=true) {
  const ink='#74364f';
  const muted='#785763';
  ctx.fillStyle='#f9e7de';
  ctx.strokeStyle='#bb858d';
  ctx.lineWidth=1.5;
  ctx.beginPath();
  ctx.roundRect(1,1,1098,131,12);
  ctx.fill();
  ctx.stroke();
  ctx.textBaseline='middle';
  ctx.textAlign='left';
  ctx.fillStyle=ink;
  ctx.font='600 21px Georgia, serif';
  if(includeText) ctx.fillText('My role at Azazie',24,23);
  ctx.textAlign='center';
  bridalRoleSteps.forEach(({title,detail},index)=>{
    const x=143+272*index;
    oval(ctx,x,57,19,19,'#f2c9cc','#ad6d80');
    ctx.fillStyle=ink;
    ctx.font='600 17px Georgia, serif';
    if(includeText) ctx.fillText('0'+(index+1),x,58);
    ctx.font='600 25px Georgia, serif';
    if(includeText) ctx.fillText(title,x,91);
    ctx.fillStyle=muted;
    ctx.font='19px Georgia, serif';
    if(includeText) ctx.fillText(detail,x,116);
    if(index<bridalRoleSteps.length-1) {
      coverPath(ctx,'M'+(x+31)+' 57h210m-7-5 7 5-7 5',null,'#b07986',1.7);
    }
  });
  paper(ctx,1100,133,.07);
}

function addBridalRole(project) {
  const page=project.pages[2];
  if (!page) return;
  const assets=new Map(project.assets.map(asset=>[asset.id,asset.name]));
  const isBridal=page.layers.some(layer=>assets.get(layer.asset)==='婚礼请柬 · 蕾丝纸');
  if (!isBridal) return;
  const adjustments={
    '婚纱陈列衣橱':{x:325,y:539,w:462,newY:511,newW:441},
    '左侧标题':{x:325,y:914,w:430,newY:837},
    '场景搭建说明':{x:780,y:843,w:255,newY:828},
    '线下活动说明':{x:1085,y:843,w:255,newY:828}
  };
  for (const layer of page.layers) {
    const change=adjustments[assets.get(layer.asset)];
    if (!change || layer.x!==change.x || layer.y!==change.y || layer.w!==change.w || layer.angle!==0) continue;
    layer.y=change.newY;
    if (change.newW) {
      layer.h*=change.newW/layer.w;
      layer.w=change.newW;
    }
  }
  const diagram=artwork('My role at Azazie',1100,133,bridalRoleDiagram);
  project.assets.push(diagram);
  page.layers.push({...makeLayer(diagram,1100),x:675,y:936});
}

const bridalRoleSteps=[
  {title:'Planning', detail:'Operations', art:bridalSet, text:'Turn an event concept into a practical plan by organising the venue, materials and on-site responsibilities.'},
  {title:'Promotion', detail:'Awareness', art:bridalPromotion, text:'Prepare materials around the bridal collection and event theme so guests know what to look forward to.'},
  {title:'Experience', detail:'Engagement', art:bridalEvent, text:'Optimised the guest journey from reception to product displays, enhancing engagement with the bridal collection and the overall brand experience.'},
  {title:'Review', detail:'Optimisation', art:bridalReview, text:'Resolved customer enquiries and evaluated post–event performance and guest feedback to identify opportunities for improvement and optimise future activations.'}
];

function bridalPromotion(ctx) {
  coverPath(ctx,'M31 129l113-90 132 84-5 31H35Z','#e6a4b1','#a26779',3);
  coverPath(ctx,'M74 27h159v114H74Z','#fff3dd','#ab6e80',3);
  coverPath(ctx,'M90 43h126v84H90Z',null,'#c68b94',2);
  coverPath(ctx,'M37 151l91-63 30 20 21-18 86 61Z','#f3c3ca','#b87987',3);
  keepsakeRose(ctx,153,67,1.12);
  oval(ctx,155,117,12,11,'#a7425d','#823448');
  paper(ctx,310,176,.12);
}

function bridalReview(ctx) {
  coverPath(ctx,'M73 26l162 12-8 119-163-10Z','#e6a6b4','#9d6376',3);
  coverPath(ctx,'M86 37l135 8-5 102-137-10Z','#fff2df','#be8792',2);
  coverPath(ctx,'M121 31l57 5-2 18-56-4Z','#d8b177','#a57656',2);
  for(const y of [70,91,112]){
    coverPath(ctx,'M100 '+y+'l5 5 8-9m13 5h67',null,'#9d6074',2.7);
  }
  keepsakeRose(ctx,215,127,.72);
  paper(ctx,310,176,.12);
}

const bridalRoleArt=new Map();
const bridalFontSizes=[12,13,14,16,18,20,22];
function attachBridalRole(art,item,layer,editing) {
  const target=pageId;
  let trigger;
  let openBubble;
  const close=()=>{
    openBubble?.remove();
    openBubble=null;
    trigger?.setAttribute('aria-expanded','false');
    trigger=null;
  };
  art.addEventListener('pointerdown',(event)=>{
    if (!event.target.closest('.bridal-bubble,.bridal-step')) close();
  });
  bridalRoleSteps.forEach((step,index)=>{
    const button=element('button','bridal-step');
    button.type='button';
    button.style.left=(index*25+.4)+'%';
    button.setAttribute('aria-label',step.title+' / '+step.detail);
    button.setAttribute('aria-expanded','false');
    button.onclick=()=>{
      if (trigger===button) { close(); return; }
      art.querySelector('.bridal-bubble-close')?.click();
      close();
      trigger=button;
      button.setAttribute('aria-expanded','true');
      const bubble=element('div','bridal-bubble');
      bubble.setAttribute('role','group');
      bubble.setAttribute('aria-label',step.title+' / '+step.detail);
      const uploaded=project.assets.find(asset=>asset.id===layer.roleImageIds?.[index]);
      if (!uploaded && !bridalRoleArt.has(step.title)) bridalRoleArt.set(step.title,artwork(step.title,310,176,step.art));
      const image=thumbnail(uploaded ?? bridalRoleArt.get(step.title),'bridal-bubble-art');
      let illustration=image;
      if(uploaded || !editing) {
        const artAsset=uploaded ?? bridalRoleArt.get(step.title);
        bubble.classList.add('has-photo');
        image.alt=uploaded?.name ?? step.title+' illustration';
        illustration=element('div','bridal-photo');
        const enlarge=element('button','bridal-enlarge-image','Enlarge image');
        enlarge.type='button';
        enlarge.onclick=()=>{
          $('bubbleImageTitle').textContent=step.title+' image';
          const full=$('bubbleImageFull');
          full.src=artAsset.src;
          full.alt=image.alt;
          $('bubbleImageDialog').showModal();
        };
        illustration.append(image,enlarge);
      }
      const copy=element('div','bridal-bubble-copy');
      const description=layer.roleDescriptions?.[index] ?? step.text;
      const body=element('p','',description);
      const size=layer.roleFontSizes?.[index] ?? (editing ? 13 : 15);
      body.style.fontSize=size+'px';
      const heading=element('strong','',step.title);
      const detail=element('span','',step.detail);
      heading.style.fontSize=Math.round(size*17/13)+'px';
      detail.style.fontSize=Math.round(size*12/13)+'px';
      copy.append(heading,detail,body);
      if(editing && !layer.locked){
        const save=async(change,focusSelector)=>{
          const reopen=openBubble===bubble && art.isConnected;
          await commit((draft)=>{
            const current=draft.pages.find(page=>page.id===target)?.layers.find(item=>item.id===layer.id);
            if(!current || current.locked || change(current,draft)===false) return;
            return draft;
          });
          if(!reopen || pageId!==target || $('previewDialog').open || art.isConnected) return;
          const diagram=$('board').querySelector('[data-layer="'+layer.id+'"]');
          diagram?.querySelectorAll('.bridal-step')[index]?.click();
          $('board').querySelector(focusSelector)?.focus();
        };
        const label=element('label','bridal-font-size','Bubble font size');
        const select=element('select');
        for(const value of bridalFontSizes){
          const option=element('option','',value+' px');
          option.value=String(value);
          select.append(option);
        }
        select.value=String(size);
        select.onchange=()=>{
          const value=Number(select.value);
          if(!bridalFontSizes.includes(value)) return;
          save((draft)=>{
            if((draft.roleFontSizes?.[index] ?? 13)===value) return false;
            const sizes=draft.roleFontSizes ?? Array(bridalRoleSteps.length).fill(null);
            sizes[index]=value;
            draft.roleFontSizes=sizes;
          },'.bridal-font-size select');
        };
        label.append(select);
        const edit=element('button','bridal-edit-description','Edit description');
        edit.type='button';
        const form=element('form','bridal-description-form');
        form.hidden=true;
        const descriptionLabel=element('label','','Description');
        const field=element('textarea');
        field.value=description;
        field.rows=4;
        descriptionLabel.append(field);
        const saveButton=element('button','primary','Save description');
        saveButton.type='submit';
        form.append(descriptionLabel,saveButton);
        edit.onclick=()=>{
          form.hidden=!form.hidden;
          body.hidden=!form.hidden;
          edit.textContent=form.hidden?'Edit description':'Cancel edit';
          if(!form.hidden) field.focus();
          positionBubble();
        };
        form.onsubmit=(event)=>{
          event.preventDefault();
          const value=field.value.trim();
          if(value===description){
            edit.click();
            return;
          }
          save((draft)=>{
            const descriptions=draft.roleDescriptions ?? Array(bridalRoleSteps.length).fill(null);
            descriptions[index]=value;
            draft.roleDescriptions=descriptions;
          },'.bridal-edit-description');
        };
        const imageActions=element('div','bridal-image-actions');
        const chooseImage=element('button','bridal-choose-image',uploaded?'Replace image':'Upload image');
        chooseImage.type='button';
        const fileInput=element('input');
        fileInput.type='file';
        fileInput.accept='image/*';
        fileInput.hidden=true;
        chooseImage.onclick=()=>fileInput.click();
        fileInput.onchange=async()=>{
          const file=fileInput.files[0];
          fileInput.value='';
          if(!file) return;
          chooseImage.disabled=true;
          try {
            const photo=await readImage(file);
            await save((current,draft)=>{
              const ids=current.roleImageIds ?? Array(bridalRoleSteps.length).fill(null);
              ids[index]=photo.id;
              current.roleImageIds=ids;
              draft.assets.push(photo);
            },'.bridal-choose-image');
          } catch(error) {
            status(error.message || 'Could not open the image',true);
          } finally {
            chooseImage.disabled=false;
          }
        };
        imageActions.append(chooseImage,fileInput);
        if(uploaded){
          const reset=element('button','bridal-reset-image','Use illustration');
          reset.type='button';
          reset.onclick=()=>save((current)=>{
            if(!current.roleImageIds?.[index]) return false;
            current.roleImageIds[index]=null;
          },'.bridal-choose-image');
          imageActions.append(reset);
        }
        copy.append(label,imageActions,edit,form);
      }
      const dismiss=iconButton('close','Close details','bridal-bubble-close');
      const returnFocus=()=>{close();button.focus();};
      dismiss.onclick=returnFocus;
      bubble.onkeydown=(event)=>{
        if(event.key==='Escape'){event.preventDefault();event.stopPropagation();returnFocus();}
      };
      bubble.append(illustration,copy,dismiss);
      art.append(bubble);
      function positionBubble(){
        const stage=art.getBoundingClientRect();
        const anchor=button.getBoundingClientRect();
        const bounds=bubble.getBoundingClientRect();
        const left=Math.max(4,Math.min(anchor.left+anchor.width/2-stage.left-bounds.width/2,stage.width-bounds.width-4));
        const top=Math.max(4,anchor.top-stage.top-bounds.height-9);
        bubble.style.left=left+'px';
        bubble.style.top=top+'px';
        bubble.style.setProperty('--bubble-tip',Math.max(15,Math.min(bounds.width-15,anchor.left+anchor.width/2-stage.left-left))+'px');
      }
      positionBubble();
      openBubble=bubble;
      dismiss.focus();
    };
    item.append(button);
  });
}

const azazieCanvasHeight=1460;

function azaziePerformanceDiagram(ctx) {
  const ink='#74364f';
  const faded='#8c5b6d';
  function card(x,y,w,h,r=12) {
    ctx.fillStyle='#fff2e7';
    ctx.strokeStyle='#bd8593';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fill();
    ctx.stroke();
  }
  function text(value,x,y,size,{color=ink,italic=false,bold=false}={}) {
    ctx.fillStyle=color;
    ctx.font=(italic?'italic ':'')+(bold?'600 ':'')+size+'px Georgia, serif';
    ctx.fillText(value,x,y);
  }
  function emblem(x,y) {
    ctx.save();ctx.translate(x,y);ctx.scale(.7,.7);
    keepsakeRose(ctx,0,0,.72);
    ctx.restore();
  }
  card(3,3,1124,345,17);
  coverPath(ctx,'M22 57h255m577 0h255',null,'#c18c9a',2);
  emblem(290,57);emblem(838,57);
  ctx.textAlign='center';
  text('From Planning to Performance',565,68,40,{italic:true,bold:true});
  const stats=[
    ['14','Team members','Managed at peak'],
    ['4','Marketing channels','Digital promotion'],
    ['On budget','Event delivery','Cost control']
  ];
  stats.forEach(([value,label,detail],index)=>{
    const x=204+360*index;
    card(x-166,91,332,107);
    text(value,x,128,36,{bold:true});
    text(label,x,155,23,{bold:true});
    text(detail,x,179,19,{color:faded});
  });
  card(38,215,513,108);
  card(578,215,513,108);
  text('Multi-channel promotion',294,248,26,{bold:true});
  text('Post-event performance analysis',835,248,26,{bold:true});
  ctx.textAlign='left';
  for(const [values,x1,x2] of [
    [['Instagram','Eventbrite','Email','Website'],72,329],
    [['Sales performance','Order volume','Conversion rates','Bestselling styles'],607,857]
  ]) {
    values.forEach((label,index)=>{
      const x=index%2===0?x1:x2;
      const y=index<2?278:307;
      oval(ctx,x,y-6,4,4,'#b37b8e');
      text(label,x+14,y,21);
    });
  }
  paper(ctx,1130,352,.075);
}

function addAzaziePerformance(project) {
  const page=project.pages.find(item=>item.layers.some(layer=>layer.style==='bridal-title'));
  if(!page) return;
  const background=page.layers.find(layer=>{
    const asset=project.assets.find(item=>item.id===layer.asset);
    return asset?.name==='Wedding invitation · Lace paper' && layer.x===W/2 && layer.y===H/2 &&
      layer.w===W && layer.h===H && layer.angle===0;
  });
  page.canvasHeight=azazieCanvasHeight;
  if(background) {
    const paper=artwork('Wedding invitation · Full lace border',W,azazieCanvasHeight,
      ctx=>bridalStationery(ctx,azazieCanvasHeight));
    project.assets.push(paper);
    Object.assign(background,{asset:paper.id,y:azazieCanvasHeight/2,h:azazieCanvasHeight});
  }
  const diagram=artwork('From Planning to Performance',1130,352,azaziePerformanceDiagram);
  project.assets.push(diagram);
  page.layers.push({...makeLayer(diagram,1130),x:W/2,y:1193});
}

function fitAzazieLandscape(project) {
  const assets=new Map(project.assets.map(asset=>[asset.id,asset]));
  const page=project.pages.find(item=>item.canvasHeight===azazieCanvasHeight &&
    item.layers.some(layer=>layer.style==='bridal-title'));
  if(!page) return;
  const originalPaper=project.assets.find(asset=>asset.name==='Wedding invitation · Lace paper' &&
    asset.w===W && asset.h===H);
  for(const layer of page.layers){
    const name=assets.get(layer.asset)?.name;
    if(name==='Wedding invitation · Full lace border' && originalPaper &&
      layer.x===W/2 && layer.y===azazieCanvasHeight/2 && layer.w===W && layer.h===azazieCanvasHeight && layer.angle===0){
      Object.assign(layer,{asset:originalPaper.id,y:H/2,h:H});
      continue;
    }
    if(name==='From Planning to Performance'){
      const fit=Math.min(1,920/layer.w,286/layer.h);
      layer.w*=fit;
      layer.h*=fit;
      layer.x=Math.max(layer.w/2+74,Math.min(W-layer.w/2-74,layer.x));
      layer.y=880;
      continue;
    }
    if(layer.y>=865 && layer.y<=1025){
      layer.y-=270;
      continue;
    }
    const fit=.63;
    layer.y=80+(layer.y-80)*fit;
    layer.w*=fit;
    layer.h*=fit;
    if(layer.textBaseW!==undefined) layer.textBaseW*=fit;
    if(layer.textBaseH!==undefined) layer.textBaseH*=fit;
  }
  delete page.canvasHeight;
}

const azazieExhibits=[
  {
    names:['Bridal display wardrobe','婚纱陈列衣橱'],
    title:'Bridal displays',
    description:'I worked on bridal displays that helped visitors discover the collection and see the details of each gown.'
  },
  {
    names:['Set design · Floral arch','场景搭建 · 花艺拱门'],
    title:'Set design',
    description:'I supported the floral styling and set preparation for the bridal display and event spaces.'
  },
  {
    names:['In-person events · Welcome table','线下活动 · 迎宾甜点桌'],
    title:'In-person events',
    description:'I helped prepare the guest welcome area and supported the event experience on site.'
  }
];

function addAzazieExhibit(item,asset,assets){
  const index=azazieExhibits.findIndex(exhibit=>exhibit.names.includes(asset.name));
  if(index<0) return;
  item.classList.add('azazie-exhibit-card',index===0?'azazie-feature':'azazie-detail');
  const trigger=element('button','azazie-exhibit-trigger');
  trigger.type='button';
  trigger.setAttribute('aria-label','Explore '+azazieExhibits[index].title.toLowerCase());
  trigger.append(element('span','','View details'));
  trigger.onpointerdown=event=>event.stopPropagation();
  trigger.onclick=()=>{
    const dialog=$('azazieExhibitDialog');
    const available=azazieExhibits.flatMap((exhibit,position)=>{
      const image=[...assets.values()].find(entry=>exhibit.names.includes(entry.name));
      return image ? [{exhibit,image,position}] : [];
    });
    let active=available.findIndex(entry=>entry.position===index);
    function show(){
      const {exhibit,image}=available[active];
      $('azazieExhibitTitle').textContent=exhibit.title;
      $('azazieExhibitCopy').textContent=exhibit.description;
      const img=$('azazieExhibitImage');
      img.src=image.src;
      img.alt=exhibit.title;
      $('azazieExhibitPrevious').disabled=active===0;
      $('azazieExhibitNext').disabled=active===available.length-1;
    }
    $('azazieExhibitPrevious').onclick=()=>{ active--; show(); };
    $('azazieExhibitNext').onclick=()=>{ active++; show(); };
    show();
    dialog.showModal();
  };
  item.append(trigger);
}
