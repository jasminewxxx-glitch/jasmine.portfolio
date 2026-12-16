const coverGardenArtwork=new Set([
  'Watercolour garden','Garden fountain','Fox attendant','Hare guest','Peacock guest',
  '水彩庭院','庭院喷泉','狐狸侍者','长耳来宾','孔雀来宾'
]);
const caterpillarArt=`<svg viewBox="0 0 96 56" aria-hidden="true">
  <g stroke="#486248" stroke-width="2.2">
    <circle cx="18" cy="37" r="9" fill="#97ad75"/>
    <circle cx="32" cy="32" r="12" fill="#a8bc80"/>
    <circle cx="49" cy="33" r="13" fill="#8fa76b"/>
    <circle cx="64" cy="29" r="13" fill="#aac185"/>
    <path d="m73 15-4-8m12 8 4-8" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="26" r="14" fill="#bad094"/>
  </g>
  <path d="M76 24h.1m9 0h.1m-7 6q3 4 6 0" fill="none" stroke="#3e503c" stroke-width="2" stroke-linecap="round"/>
  <circle cx="72" cy="30" r="2.4" fill="#e5a4a0"/>
</svg>`;
const butterflyArt=`<svg viewBox="0 0 96 66" aria-hidden="true">
  <g class="cover-butterfly-wings" stroke="#8d5269" stroke-width="2">
    <path d="M46 34C29 3 7 2 10 23c1 10 12 16 24 16-22 7-11 26 2 18 7-5 9-13 10-23Z" fill="#e6a3b3"/>
    <path d="M48 32C62 2 88 1 86 22c-1 10-11 16-24 17 24 6 12 26-1 19-8-4-11-15-13-26Z" fill="#f0b9c0"/>
    <path d="M39 30 22 18m34 12 17-12M36 46l-5 5m28-6 7 6" stroke="#fff1ce" stroke-linecap="round"/>
  </g>
  <path d="m47 21-6-7m7 7 7-7m-7 8 1 26" fill="none" stroke="#5d4350" stroke-width="3" stroke-linecap="round"/>
</svg>`;

function carouselOpeningButterfly(){
  const butterfly=element('span','carousel-opening-butterfly');
  butterfly.setAttribute('aria-hidden','true');
  butterfly.innerHTML=butterflyArt;
  return butterfly;
}

function coverMenu(openPortfolio,stage){
  const menu=element('div','cover-menu');
  const avatar=createPortfolioAvatar();
  menu.append(avatar);
  const follow=setupCoverAvatar(stage,avatar);

  const loading=element('div','cover-loading');
  loading.hidden=true;
  const progress=element('progress','cover-progress');
  progress.max=100;
  progress.value=0;
  progress.setAttribute('aria-label','Opening portfolio');
  const insect=element('span','cover-insect');
  insect.innerHTML=caterpillarArt;
  const caption=element('div','cover-loading-caption');
  caption.setAttribute('aria-hidden','true');
  for(const [index,letter] of Array.from('Loading').entries()){
    const glyph=element('span','',letter);
    glyph.style.animationDelay=index*85+'ms';
    caption.append(glyph);
  }
  loading.append(progress,insect,caption);

  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  stage.addEventListener('openportfolio',event=>{
    if(!loading.hidden) return;
    const letter=event.detail.getBoundingClientRect();
    const origin={x:letter.left+letter.width*.5,y:letter.top+letter.height*.43};
    event.detail.classList.add('cover-title-morphing');
    stage.classList.add('cover-entering','cover-title-opening');
    loading.classList.add('is-emerging');
    loading.hidden=false;
    const emergeTime=250;
    const crawlTime=1800;
    const fullTrackHold=110;
    const flightTime=690;
    const avatarBounds=avatar.getBoundingClientRect();
    const eyeX=avatarBounds.left+avatarBounds.width/2;
    let gazeX=eyeX;
    let gazeY=avatarBounds.top+avatarBounds.height*.34;
    let start;
    let previousGazeTime;
    let exitPadding;
    function track(x,y,now){
      const reach=avatarBounds.width*.77;
      const targetX=Math.max(eyeX-reach,Math.min(eyeX+reach,x));
      const elapsed=previousGazeTime===undefined ? 16 : now-previousGazeTime;
      const blend=1-Math.exp(-elapsed/95);
      gazeX+=(targetX-gazeX)*blend;
      gazeY+=(y-gazeY)*blend;
      previousGazeTime=now;
      follow(gazeX,gazeY);
    }
    function animate(now){
      if(!loading.isConnected) return;
      const lane=loading.getBoundingClientRect();
      if(!lane.width) return;
      start ??= now;
      const sinceClick=now-start;
      if(sinceClick<emergeTime){
        const reveal=sinceClick/emergeTime;
        const travel=Math.max(0,(reveal-.24)/.76);
        const x=origin.x+(lane.left-origin.x)*travel;
        const y=origin.y+(lane.top+lane.height/2-origin.y)*travel-
          Math.sin(travel*Math.PI)*lane.height*.7;
        insect.style.left=(x-lane.left)/lane.width*100+'%';
        insect.style.translate='0 '+(y-lane.top-lane.height/2)+'px';
        insect.style.scale=String(.27+.73*travel);
        insect.style.opacity=String(Math.min(1,reveal*5));
        track(x,y,now);
        requestAnimationFrame(animate);
        return;
      }
      if(loading.classList.contains('is-emerging')){
        loading.classList.remove('is-emerging');
        stage.classList.remove('cover-title-opening');
        insect.style.scale='';
        insect.style.opacity='';
      }
      const elapsed=sinceClick-emergeTime;
      const crawl=Math.min(1,elapsed/crawlTime);
      progress.value=crawl*100;
      let x=crawl*100;
      let rise=-Math.abs(Math.sin(crawl*Math.PI*8))*lane.height*(reduced ? .07 : .22);
      let sightY=lane.height/2;
      if(elapsed>=crawlTime+fullTrackHold){
        if(exitPadding===undefined){
          insect.innerHTML=butterflyArt;
          insect.classList.add('is-butterfly');
          exitPadding=insect.getBoundingClientRect().width/lane.width*55;
        }
        const flight=Math.min(1,(elapsed-crawlTime-fullTrackHold)/flightTime);
        const launch=Math.max(0,(flight-.24)/.76);
        const glide=launch*launch*(2-launch);
        const edge=stage.getBoundingClientRect().right;
        const exitX=(edge-lane.left)/lane.width*100+exitPadding;
        x=100+(exitX-100)*glide;
        const loft=Math.sin(launch*Math.PI);
        const flicker=reduced ? 0 : .024*Math.sin(flight*Math.PI*8)*loft;
        rise=-lane.width*(.035*flight+.16*loft+.195*launch+flicker);
        const tilt=-8-15*Math.sin(flight*Math.PI*1.25)+(reduced ? 0 : 5*Math.sin(flight*Math.PI*6)*loft);
        insect.style.setProperty('--butterfly-tilt',tilt+'deg');
        sightY=-lane.height*.34;
        if(flight===1){
          requestAnimationFrame(()=>{
            if(loading.isConnected) openPortfolio();
          });
        }else requestAnimationFrame(animate);
      }else requestAnimationFrame(animate);
      insect.style.left=x+'%';
      insect.style.translate='0 '+rise+'px';
      track(lane.left+lane.width*x/100,lane.top+sightY+rise,now);
    }
    requestAnimationFrame(animate);
  });
  menu.append(loading);
  return menu;
}

const coverTitleObjects=[
  ['Azazie bridal gown',drawGown],
  ['Vintage camera for product photography',drawCamera],
  ['Greentopia botanical leaf',drawLeaf],
  ['Suzhou concept-store pavilion','<path d="M12 48q36-8 48-35 12 27 48 35L89 57H30Z" fill="#57806a"/><path d="M33 56h54v46H33Z" fill="#f3dcb4"/><path d="M48 102V82a12 12 0 0 1 24 0v20M24 103h72M31 57h58" fill="none"/>'],
  ['Suzhou embroidery hoop','<circle cx="60" cy="62" r="40" fill="#f5dcae"/><circle cx="60" cy="62" r="33" fill="#fff4df"/><path d="M54 22v-9h12v9M60 83c0-17 2-24 10-32m-10 24c-12 0-18-5-20-14 10 0 18 5 20 14" fill="none"/><path d="M70 53c-12-10-8-23 0-19 5-8 19-1 13 7 9 5 3 15-13 12Z" fill="#d898ae"/>'],
  ['Woven handbag for the Bottega Veneta project',drawHandbag],
  ['Swan from the project carousel','<path d="M24 75c22 15 39 12 51 0 9-10 0-21-2-32-4-18 5-29 17-28 11 0 18 10 12 17-3 4-10 6-15 2-4 10 8 19 11 33 5 25-18 38-42 36-19-1-34-11-42-28Z" fill="#fff0df"/><path d="M101 25l13 7-13 5Z" fill="#e8b76e"/><path d="M40 82q17 12 34-2M94 25h1" fill="none"/>'],
  ['Suzhou special-edition packaging','<path d="M23 45l38-21 37 19-38 23Z" fill="#e9cf9d"/><path d="M23 45v43l37 19V66Z" fill="#a8b68a"/><path d="M60 66v41l38-23V43Z" fill="#7c9776"/><path d="M43 34l38 20v39M78 33L42 55v44" fill="none" stroke="#f6e7c7"/>'],
  ['Puppy from the project carousel',drawPuppy]
];
const coverTitleArtwork=new Map();

function renderCoverTitle(content,stage){
  content.setAttribute('role','heading');
  content.setAttribute('aria-level','1');
  content.setAttribute('aria-label','Portfolio');
  const stack=element('div','cover-title-stack');
  stack.append(element('span','cover-title-welcome','Welcome to my'));
  const letters=element('span','cover-title-letters');
  for(const [index,letter] of Array.from('PORTFOLIO').entries()){
    const [name,art]=coverTitleObjects[index];
    const tile=element('button','cover-title-tile');
    tile.type='button';
    tile.title=name;
    tile.setAttribute('aria-label','Open portfolio · '+letter+' · '+name);
    const glyph=element('span','cover-title-glyph',letter);
    glyph.setAttribute('aria-hidden','true');
    const icon=element('span','cover-title-object');
    icon.setAttribute('aria-hidden','true');
    if(typeof art==='function'){
      if(!coverTitleArtwork.has(index)){
        coverTitleArtwork.set(index,artwork(name,225,205,art));
      }
      icon.append(thumbnail(coverTitleArtwork.get(index)));
    }else{
      icon.innerHTML='<svg viewBox="0 0 120 120" stroke="#76505d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
    }
    tile.append(glyph,icon);
    tile.onpointerdown=event=>event.stopPropagation();
    tile.onclick=()=>stage.dispatchEvent(new CustomEvent('openportfolio',{detail:tile}));
    letters.append(tile);
  }
  stack.append(letters,
    element('span','cover-title-name','Jasmine Wu'),
    element('span','cover-title-hint','Click PORTFOLIO to enter'));
  content.append(stack);
}
