'use strict';
const $ = (id) => document.getElementById(id);
const W = 1350;
const H = 1080;
const icons = {
  brand:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7 16l9-9m-5 10h6v-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
  canvas:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h5"/>',
  edit:'<path d="m4 16-1 5 5-1L20 8l-4-4ZM14 6l4 4"/>',
  undo:'<path d="m8 5-5 5 5 5m-5-5h12a5 5 0 1 1 0 10"/>',
  import:'<path d="M12 3v12m-4-4 4 4 4-4M4 15v5h16v-5"/>',
  export:'<path d="M12 15V3m-4 4 4-4 4 4M4 15v5h16v-5"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01" stroke-width="3"/>',
  upload:'<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',
  preview:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  hidden:'<path d="m3 3 18 18M4 9l-2 3s4 7 10 7c2 0 4-1 5-2M8 6l4-1c6 0 10 7 10 7l-2 3"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7-3"/>',
  trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-7 4v7m3-7v7"/>',
  fit:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  grip:'<path d="M9 5h.01M9 12h.01M9 19h.01m6-14h.01M15 12h.01M15 19h.01" stroke-width="3"/>',
  mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',
  play:'<path d="m8 4 13 8-13 8Z"/>'
};
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
}
for (const el of document.querySelectorAll('[data-icon]')) el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));
function element(tag, cls, value) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (value) el.textContent = value;
  return el;
}
function iconButton(name, label, cls) {
  const el = element('button',cls);
  el.innerHTML = icon(name);
  el.title = label;
  el.setAttribute('aria-label',label);
  return el;
}
function thumbnail(asset, cls) {
  const img = element('img',cls);
  img.alt = '';
  img.draggable = false;
  img.src = asset.src;
  return img;
}
function uid() {
  return globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)+Math.random().toString(36).slice(2);
}
function artwork(name, w, h, draw) {
  const canvas = element('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'));
  return {id:uid(),name,w,h,src:canvas.toDataURL('image/png')};
}
function defaultProject() {
  const background = artwork('墨紫底色',W,H,(ctx) => {
    const light = ctx.createRadialGradient(930,525,25,900,525,820);
    light.addColorStop(0,'#28204d');
    light.addColorStop(1,'#100e23');
    ctx.fillStyle = light;
    ctx.fillRect(0,0,W,H);
    ctx.strokeStyle = '#f1dcff26';
    ctx.lineWidth = 2;
    ctx.strokeRect(43,43,W-86,H-86);
    for (let y=105;y<H-60;y+=35) {
      for (let x=90;x<W-60;x+=35) {
        ctx.fillStyle = '#c5aeff14';
        ctx.fillRect(x,y,2,2);
      }
    }
  });
  const bloom = artwork('光谱花形',900,915,(ctx) => {
    ctx.translate(450,458);
    const ink = ctx.createLinearGradient(-410,-430,420,435);
    ink.addColorStop(0,'#fde8e8');
    ink.addColorStop(.35,'#f0a2e6');
    ink.addColorStop(.66,'#a686fa');
    ink.addColorStop(1,'#6f59ee');
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.65;
    for (let i=0;i<73;i++) {
      const angle = i/73*Math.PI*2;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(3,-12);
      ctx.bezierCurveTo(-162,-118,-173,-300-53*Math.sin(angle*3),-12,-385-38*Math.cos(angle*4));
      ctx.bezierCurveTo(178,-316,145,-113,3,-12);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = '#eae0ff8c';
    for (const radius of [77,394,420]) {
      ctx.beginPath();
      ctx.arc(0,0,radius,0,Math.PI*2);
      ctx.stroke();
    }
  });
  const title = artwork('海报标题',960,251,(ctx) => {
    ctx.fillStyle='#eae1ff';
    ctx.font='23px monospace';
    ctx.fillText('F O R M   S T U D I E S   /   0 1',7,32);
    ctx.font='italic 157px Georgia, serif';
    ctx.fillText('Afterglow',0,181);
    ctx.font='22px monospace';
    ctx.fillText('A STUDY IN LIGHT AND FORM',8,230);
  });
  const caption = artwork('海报注脚',945,69,(ctx) => {
    ctx.fillStyle='#d9c8fa';
    ctx.font='21px monospace';
    ctx.fillText('OPTICAL STUDIES',4,51);
    ctx.textAlign='right';
    ctx.fillText('FIG. 01  /  SPECTRAL BLOOM',942,51);
    ctx.fillRect(4,9,937,1);
  });
  return {format:2,rev:0,assets:[background,bloom,title,caption],pages:[
    {id:uid(),name:'光谱海报',layers:[
      {...makeLayer(background, W),locked:true},
      {...makeLayer(bloom,790),x:912,y:506},
      {...makeLayer(title,935),x:546,y:487},
      {...makeLayer(caption,1195),y:943}
    ]},
    {id:uid(),name:'空白画布',layers:[]}
  ]};
}
function makeLayer(asset, width=Math.min(asset.w, 480, 600*asset.w/asset.h)) {
  return {id:uid(),asset:asset.id,x:W/2,y:H/2,w:width,h:width*asset.h/asset.w,angle:0,hidden:false,locked:false};
}
function toLandscape(draft) {
  if (draft.format !== 1) return draft;
  const portraitWidth = 1080;
  const portraitHeight = 1350;
  const fit = H/portraitHeight;
  for (const page of draft.pages) {
    for (const layer of page.layers) {
      layer.x = W/2 + (layer.x-portraitWidth/2)*fit;
      layer.y *= fit;
      layer.w *= fit;
      layer.h *= fit;
    }
  }
  draft.format = 2;
  return draft;
}

function upgradeProject(draft) {
  if (draft.format === 27) return draft;
  if (draft.format < 3) {
    toLandscape(draft);
    addPortfolioCover(draft);
  }
  if (draft.format < 4) addSwanCarousel(draft);
  if (draft.format < 5) addCarouselRiders(draft);
  if (draft.format < 6) addBridalPage(draft);
  if (draft.format < 7) addBridalRole(draft);
  if (draft.format < 8) separateBuiltInText(draft);
  if (draft.format < 9) addRolePrompts(draft);
  if(draft.format<10) translateBuiltInPortfolio(draft);
  if(draft.format<11) addAzaziePerformance(draft);
  if(draft.format<12) fitAzazieLandscape(draft);
  if(draft.format<13) addGreentopiaPage(draft);
  if(draft.format<14) addGreentopiaMedia(draft);
  if(draft.format<15) updateGreentopiaRole(draft);
  if(draft.format<16) redesignGreentopia(draft);
  if(draft.format<17) separateGreentopiaRules(draft);
  if(draft.format<18) updateGreentopiaGalleryPhotos(draft);
  if(draft.format<19) updateGreentopiaDecoration(draft);
  if(draft.format<20) addSuzhouPage(draft);
  if(draft.format<21) fitSwanCarousel(draft,swanCarouselScale,65);
  if(draft.format<22) fitSwanCarousel(draft,1,W*.03);
  if(draft.format<24 && draft.pages[1]?.scene==='carousel'){
    const index=draft.pages.findIndex(item=>item.id===calvinKleinId);
    const calvinKlein=index<0
      ? {id:calvinKleinId,name:'Calvin Klein',layers:[]}
      : draft.pages.splice(index,1)[0];
    draft.pages.splice(4,0,calvinKlein);
  }
  if(draft.pages[1]?.scene==='carousel' && !draft.pages.some(item=>item.id===nobiioId)){
    draft.pages.splice(5,0,{id:nobiioId,name:'Nobiio',layers:[]});
  }
  if(draft.pages[1]?.scene==='carousel' && !draft.pages.some(item=>item.id===portfolioFinaleId)){
    draft.pages.push({id:portfolioFinaleId,name:'Portfolio Finale',layers:[]});
  }
  if(draft.pages[1]?.scene==='carousel') orderPortfolioPages(draft);
  draft.format = 27;
  return draft;
}


let project, pageId;
const playing=false;
const swanTransitions=new WeakMap();
function page() { return project?.pages.find((item) => item.id === pageId); }
function hasAnimation() { return page()?.layers.some((layer) => !layer.hidden && layer.motion && layer.motion !== 'none'); }
function textAlignment(layer) {
  if(layer.textAlign) return layer.textAlign;
  if(layer.style==='bridal-copy') return 'justify';
  if(layer.style==='green-label' || layer.style==='green-copy' || layer.style==='green-story' || layer.style==='role-heading' || layer.style==='poster-title' || layer.style==='poster-note') return 'left';
  if(layer.style==='role-prompt' || layer.style==='poster-note-right') return 'right';
  return 'center';
}
function geometry(node, layer, factor) {
  node.style.left = (layer.x-layer.w/2)*factor+'px';
  node.style.top = (layer.y-layer.h/2)*factor+'px';
  node.style.width = layer.w*factor+'px';
  node.style.height = layer.h*factor+'px';
  node.style.transform = 'rotate('+layer.angle+'deg)';
}
const desktopLayout = matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)");

function fitScale(viewport,paddingX,paddingY) {
  if (desktopLayout.matches) return viewport.clientWidth / W;
  return Math.max(.04,Math.min((viewport.clientWidth-paddingX)/W,(viewport.clientHeight-paddingY)/(page().canvasHeight ?? H),1));
}
function paint(target,factor,editing) {
  target.style.width = W*factor+'px';
  target.style.height = (page().canvasHeight ?? H)*factor+'px';
  const animation = editing ? playing : hasAnimation();
  const carousel = page().scene === 'carousel';
  const art = element('div','art-clip'+(animation?' show-animation':'')+(carousel?' carousel-stage':''));
  const seats = [];
  const badges=[];
  const transition=swanTransitions.get(target);
  if(transition?.source===pageId) art.classList.add('choosing-swan');
  const secondPage = pageId === project.pages[0].id ? project.pages[1] : null;
  const assets = new Map(project.assets.map((asset) => [asset.id,asset]));
  const currentPage=page();
  if(currentPage.id===calvinKleinId) art.append(calvinKleinExhibit());
  if(currentPage.id===nobiioId) art.append(nobiioExhibit());
  if(currentPage.id===portfolioFinaleId) art.append(portfolioFinale());
  const isAzazie=currentPage.layers.some(layer=>layer.style==='bridal-title');
  if(isAzazie) art.classList.add('azazie-exhibit');
  const isPortfolioCover=!!secondPage && currentPage.layers.some(layer=>layer.motion==='curtainLeft') &&
    currentPage.layers.some(layer=>layer.motion==='curtainRight');
  if(isPortfolioCover){
    art.classList.add('portfolio-cover-stage');
    const mark=element('img','cover-ual-mark');
    mark.src='ual-mark.svg';
    mark.alt='UAL · University of the Arts London';
    art.append(mark);
  }
  const showCarouselAvatar=carousel && currentPage.id===project.pages[1]?.id;
  let carouselAvatarAdded=false;
  let navigationAdded=false;
  const hasGallery=currentPage.layers.some(layer=>layer.mediaFrame==='product');
  if(hasGallery) art.classList.add('greentopia-exhibit');
  for (const layer of currentPage.layers) {
    if(showCarouselAvatar && !carouselAvatarAdded && ['curtainLeft','curtainRight'].includes(layer.motion)){
      const avatar=createPortfolioAvatar('carousel-avatar');
      art.classList.add('carousel-with-avatar');
      const guide=element('p','carousel-avatar-guide','Each swan tells a different story from my portfolio. ');
      guide.append(element('span','carousel-avatar-instruction','Choose one to explore more.'));
      art.append(avatar,guide);
      art.append(carouselOpeningButterfly());
      setupCoverAvatar(art,avatar);
      carouselAvatarAdded=true;
    }
    if(isPortfolioCover && !navigationAdded && ['curtainLeft','curtainRight'].includes(layer.motion)){
      const openPortfolio=()=>{
        openPage(secondPage.id,editing && secondPage.scene==='carousel');
        $(editing?'canvasName':'previewTitle').focus();
      };
      art.append(coverMenu(openPortfolio,art));
      navigationAdded=true;
    }
    if(isPortfolioCover && (layer.style==='subtitle' || (layer.style==='end' && layer.text==='Let the show begin'))) continue;
    if (layer.hidden || (hasGallery && layer.style==='green-date' && layer.text==='Select a photo to enlarge')) continue;
    const original=assets.get(layer.asset);
    if(isPortfolioCover && coverGardenArtwork.has(original.name)) continue;
    const destination=carousel && Number.isInteger(layer.swan)
      ? portfolioSwanDestination(project,layer.swan) : null;
    let asset=hasGallery && original.name==='Greentopia · Scrapbook paper' ? greentopiaExhibitBackdrop() : original;
    if(destination && tourSeen.has(destination.id)) asset=emptyCarouselSeat(project);
    const item = element('div','art'+(layer.locked?' locked backdrop':''));
    item.dataset.layer = layer.id;
    if(layer.decorativeOutline) item.classList.add('decorative-outline');
    else if(layer.decorativeOutline===false){
      item.classList.add('decorative-divider');
      if(editing && !playing && !layer.locked) item.title='Drag to move '+asset.name.toLowerCase();
    }
    const isCallToAction = layer.style === 'end' && !!secondPage;
    const actionable = isCallToAction && (!editing || playing);
    const greenLink=layer.style==='green-website' && !editing;
    const suzhouPoster=layer.style==='suzhou-poster';
    const suzhouOutcome=Object.hasOwn(suzhouOutcomes,layer.style);
    const greenStory=Number.isInteger(layer.greenStory) && !editing;
    const textTag=greenLink || suzhouPoster?'a':actionable || greenStory || suzhouOutcome?'button':'div';
    const content = layer.style
      ? element(textTag,'scene-text scene-'+layer.style)
      : thumbnail(asset);
    if (isCallToAction) {
      content.classList.add('scene-cta');
      content.append(element('span','scene-cta-label',layer.text));
    }
    if(isPortfolioCover && layer.style==='title'){
      item.classList.add('cover-title-layer');
      renderCoverTitle(content,art);
    }else if(layer.style && !isCallToAction){
      content.append(element('span','scene-text-value',layer.text));
    }
    if(greenLink){
      content.href='https://greentopia.uk/';
      content.target='_blank';
      content.rel='noopener noreferrer';
    }
    if(suzhouPoster){
      content.href='suzhou/project-poster.pdf';
      content.target='_blank';
      content.rel='noopener noreferrer';
      content.onpointerdown=event=>event.stopPropagation();
    }
    if(suzhouOutcome){
      content.type='button';
      content.onpointerdown=event=>event.stopPropagation();
      content.onclick=()=>showSuzhouOutcome(layer.style);
    }
    if(greenStory){
      content.type='button';
      content.append(element('span','green-story-affordance','View story ↗'));
      content.setAttribute('aria-label','View '+greentopiaStories[layer.greenStory].title.toLowerCase());
      content.onclick=()=>openGreentopiaStory(layer,assets);
    }
    if (actionable) {
      content.type = 'button';
      content.setAttribute('aria-label',layer.text || 'Open the carousel');
      content.onclick = () => {
        openPage(secondPage.id,editing && secondPage.scene === 'carousel');
        $(editing?'canvasName':'previewTitle').focus();
      };
    }
    content.classList.add('scene-content');
    if (layer.motion && layer.motion !== 'none') content.classList.add('motion-'+layer.motion);
    if (layer.style) {
      content.style.textAlign=textAlignment(layer);
      content.style.setProperty('--text-scale',(layer.fontPercent ?? 100)/100);
      content.style.setProperty('--tw',((layer.textBaseW ?? layer.w)*factor/100)+'px');
      content.style.setProperty('--th',((layer.textBaseH ?? layer.h)*factor/100)+'px');
    }
    item.append(content);
    if(isAzazie && !layer.style) addAzazieExhibit(item,asset,assets);
    if(suzhouPoster){
      const explore=element('button','suzhou-model-open','Explore in 3D');
      explore.type='button';
      explore.onpointerdown=event=>event.stopPropagation();
      explore.onclick=openSuzhouModel;
      item.append(explore);
    }
    const isGreentopiaInstagram=layer.style==='green-website';
    if(isGreentopiaInstagram || layer.style==='bridal-title'){
      const instagram=element('a',isGreentopiaInstagram?'greentopia-instagram':'azazie-instagram');
      const handle=isGreentopiaInstagram?'greentopiauk':'azazie.uk';
      instagram.href='https://www.instagram.com/'+handle+'/';
      instagram.target='_blank';
      instagram.rel='noopener noreferrer';
      instagram.title='@'+handle+' on Instagram';
      instagram.setAttribute('aria-label',instagram.title+' (opens in a new tab)');
      instagram.innerHTML=icon('instagram');
      instagram.onpointerdown=event=>event.stopPropagation();
      item.append(instagram);
      if(isGreentopiaInstagram) item.append(thumbnail(greentopiaInstagramGuide(),'greentopia-instagram-guide'));
    }
    if(layer.mediaFrame){
      item.classList.add('greentopia-media','greentopia-'+layer.mediaFrame);
      content.alt=asset.name;
      if(layer.mediaFrame==='product' && asset.w>asset.h) item.classList.add('greentopia-landscape');
      if(!editing && layer.mediaFrame==='product'){
        const show=element('button','greentopia-photo-open');
        show.type='button';
        show.setAttribute('aria-label','Enlarge '+asset.name);
        show.onclick=()=>{
          $('bubbleImageTitle').textContent=asset.name;
          $('bubbleImageFull').src=asset.src;
          $('bubbleImageFull').alt=asset.name;
          $('bubbleImageDialog').showModal();
        };
        item.append(show);
      }
    }
    if (asset.name === 'Azazie · Process diagram') item.classList.add('has-role-labels');
    if (!layer.style && (item.classList.contains('has-role-labels') || asset.name === 'My role at Azazie')) attachBridalRole(art,item,layer,editing);
    if (carousel && (!editing || playing) && Number.isInteger(layer.swan)) {
      if (destination) {
        const keepsake = swanKeepsake(layer.swan);
        item.classList.add('swan-seat');
        item.append(thumbnail(keepsake,'swan-keepsake'));
        const button = element('button','swan-link');
        button.type = 'button';
        button.setAttribute('aria-label',(layer.swan+1)+' Swan · '+keepsake.name+' · '+destination.name);
        const number=String(layer.swan+1);
        button.append(element('span','swan-number',number));
        button.tabIndex=-1;
        const badge=element('button','swan-badge',number);
        badge.type='button';
        badge.setAttribute('aria-label',button.getAttribute('aria-label'));
        badge.onpointerenter=()=>item.classList.add('swan-badge-hover');
        badge.onpointerleave=()=>item.classList.remove('swan-badge-hover');
        badge.onfocus=()=>item.classList.add('swan-badge-hover');
        badge.onblur=()=>item.classList.remove('swan-badge-hover');
        badge.onclick=()=>transitionFromSwan(target,editing,layer.id,destination.id);
        badges.push({badge,layer,x:layer.x,y:layer.y});
        if(transition?.layerId===layer.id) item.classList.add('swan-chosen');
        button.onclick=()=>transitionFromSwan(target,editing,layer.id,destination.id);
        item.append(button);
      }
      if (animation && layer.motion === 'orbit') seats.push({item,layer});
    }
    geometry(item,layer,factor);
    art.append(item);
  }
  if(hasGallery){
    const controls=element('div','green-gallery-controls');
    controls.style.left=367*factor+'px';
    controls.style.top=873*factor+'px';
    controls.onpointerdown=event=>event.stopPropagation();
    const more=element('button','green-gallery-open','See more photos');
    more.type='button';
    more.onclick=()=>openGreentopiaGallery(currentPage.id,editing && !playing);
    controls.append(more);
    art.append(controls);
  }
  if(showCarouselAvatar){
    art.append(portfolioViewCount(project));
  }
  if(badges.length){
    const badgeOverlay=element('div','swan-badges');
    badges.sort((a,b)=>a.layer.swan-b.layer.swan);
    badgeOverlay.append(...badges.map(({badge})=>badge));
    art.append(badgeOverlay);
    positionSwanBadges(badges,factor);
  }
  if (seats.length) {
    const group = element('div','swan-orbit');
    seats[0].item.before(group);
    group.append(...seats.map(({item})=>item));
    animateSwanOrbit(group,seats,badges,factor,showCarouselAvatar ? swanCarouselScale : 1);
  }
  const veil=target.querySelector(':scope > .swan-veil');
  const back=target.querySelector(':scope > .carousel-return-wrap');
  back.hidden=!canReturnToCarousel();
  paintReturnButton(back,page().returnButton ?? defaultReturnButton,factor);
  target.replaceChildren(art,back);
  if(veil && (transition || veil.classList.contains('reveal'))) target.append(veil);
}
function transitionFromSwan(target,editing,layerId,destinationId) {
  if(swanTransitions.has(target)) return;
  const transition={source:pageId,layerId};
  const go=()=>{
    recordProjectView(destinationId);
    openPage(destinationId);
    $(editing?'canvasName':'previewTitle').focus();
  };
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    go();
    return;
  }
  swanTransitions.set(target,transition);
  target.querySelector('.carousel-stage')?.classList.add('choosing-swan');
  target.querySelector('[data-layer="'+layerId+'"]')?.classList.add('swan-chosen');
  const current=()=>swanTransitions.get(target)===transition &&
    pageId===transition.source && (editing || $('previewDialog').open);
  setTimeout(()=>{
    if(!current()) return;
    target.append(element('div','swan-veil bridal-veil'));
    setTimeout(()=>{
      if(!current()) return;
      go();
      const veil=element('div','swan-veil bridal-veil reveal');
      target.append(veil);
      veil.onanimationend=(event)=>{if(event.target===veil) veil.remove();};
      setTimeout(()=>veil.remove(),700);
    },430);
  },240);
}
function animateSwanOrbit(group,seats,badges,factor,orbitScale) {
  if (typeof requestAnimationFrame !== 'function') return;
  const offsets = seats.map(({item,layer})=>({item,layer,origin:swanOrbit(layer.swan)}));
  const labels=new Map(badges.map(label=>[label.layer.id,label]));
  let previous;
  let elapsed=0;
  function tick(now) {
    if (!group.isConnected) return;
    if (previous !== undefined && !group.parentElement.querySelector('.swan-badge:focus-visible')) elapsed += Math.min(now-previous,64);
    previous=now;
    for (const {item,layer,origin} of offsets) {
      const point=swanOrbit(layer.swan,elapsed/17000*Math.PI*2);
      const rise=Math.sin(elapsed/2400*Math.PI*2+layer.swan*1.26)*17;
      const dx=(point.x-origin.x)*orbitScale;
      const dy=(point.y-origin.y+rise)*orbitScale;
      const label=labels.get(layer.id);
      if(label){
        label.x=layer.x+dx;
        label.y=layer.y+dy;
      }
      item.style.transform='translate('+(dx*factor)+'px,'+(dy*factor)+'px) rotate('+layer.angle+'deg) scale('+((1+point.depth*.10)/(1+origin.depth*.10))+')';
      item.style.zIndex=String(Math.round((point.depth+1)*100));
    }
    positionSwanBadges(badges,factor);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function positionSwanBadges(badges,factor){
  const diameter=Math.max(20,Math.min(36,50*factor));
  const gap=diameter+4;
  const margin=diameter/2+2;
  const clamp=(value,max)=>Math.min(Math.max(margin,value),Math.max(margin,max-margin));
  const maxY=(page().canvasHeight ?? H)*factor;
  const placed=[];
  for(const {badge,layer,x,y} of badges){
    const anchorX=(x+layer.w*.19)*factor;
    const anchorY=(y+layer.h*.34)*factor;
    let spot;
    for(const [dx,dy] of [[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2],[2,0],[-2,0]]){
      const candidate={x:clamp(anchorX+dx*gap,W*factor),y:clamp(anchorY+dy*gap,maxY)};
      if(placed.every(other=>Math.hypot(candidate.x-other.x,candidate.y-other.y)>=gap-1)){
        spot=candidate;
        break;
      }
    }
    spot ??= {x:clamp(anchorX,W*factor),y:clamp(anchorY,maxY)};
    placed.push(spot);
    badge.style.left=spot.x+'px';
    badge.style.top=spot.y+'px';
    badge.style.setProperty('--badge-size',diameter+'px');
  }
}
const defaultReturnButton={x:68,y:54,w:286,h:68};
function paintReturnButton(node,bounds,factor) {
  for(const [prop,key] of [['left','x'],['top','y'],['width','w'],['height','h']]){
    node.style[prop]=bounds[key]*factor+'px';
  }
  node.style.setProperty('--return-font',Math.max(8,bounds.h*factor*.39)+'px');
}
function canReturnToCarousel() {
  return project.pages[1]?.scene === 'carousel' && project.pages.findIndex(item=>item.id===pageId)>=2;
}

function showPublishedPage(){
  $('previewTitle').textContent=page().name;
  paint($('previewBoard'),fitScale($('previewViewport'),16,16),false);
}

function openPage(id){
  if(!project.pages.some(item=>item.id===id)) return;
  if(pageId===project.pages[0]?.id && id===project.pages[1]?.id){
    resetPortfolioProgress();
  }
  const board=$('previewBoard');
  swanTransitions.delete(board);
  board.querySelector('.swan-veil')?.remove();
  pageId=id;
  showPublishedPage();
  $('previewViewport').scrollTop=0;
}

$('backCarousel').onclick=()=>{
  if(!canReturnToCarousel()) return;
  const finish=pageId!==portfolioFinaleId && !finaleOpened && portfolioIsComplete(project);
  if(finish) markFinaleOpened();
  openPage(finish?portfolioFinaleId:project.pages[1].id);
  $('previewTitle').focus();
};

$('previewDialog').open=true;
project=publishedProject;
const entry=new URLSearchParams(location.search).get('page');
const entryPage={
  carousel:()=>project.pages[1],
  azazie:()=>portfolioSwanDestination(project,0),
  greentopia:()=>portfolioSwanDestination(project,1),
  suzhou:()=>portfolioSwanDestination(project,2),
  'calvin-klein':()=>portfolioSwanDestination(project,3),
  nobiio:()=>portfolioSwanDestination(project,4),
  finale:()=>project.pages.find(item=>item.id===portfolioFinaleId)
};
openPage((Object.hasOwn(entryPage,entry)?entryPage[entry]():project.pages[0]).id);
new ResizeObserver(showPublishedPage).observe($('previewViewport'));
desktopLayout.addEventListener('change', showPublishedPage);
