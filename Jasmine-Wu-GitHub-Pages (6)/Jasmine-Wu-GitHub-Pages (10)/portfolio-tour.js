const calvinKleinId='project-calvin-klein';
const nobiioId='project-nobiio';
const portfolioFinaleId='portfolio-finale';
const projectCount=5;
let finaleOpened=false;
const tourStorageKey='jasmine-portfolio-viewed';
const finaleStorageKey='jasmine-portfolio-finale-opened';
const tourSeen=new Set();

function resetPortfolioProgress(){
  tourSeen.clear();
  finaleOpened=false;
  try {
    sessionStorage.removeItem(tourStorageKey);
    sessionStorage.removeItem(finaleStorageKey);
  } catch {}
}

const portfolioNavigationType=performance.getEntriesByType('navigation')[0]?.type;
const returningFromGallery=document.referrer.startsWith(new URL('gallery/',location.href).href);
if(portfolioNavigationType==='reload' || portfolioNavigationType==='back_forward' || returningFromGallery){
  try {
    finaleOpened=sessionStorage.getItem(finaleStorageKey)==='yes';
    const saved=JSON.parse(sessionStorage.getItem(tourStorageKey));
    if(Array.isArray(saved)) saved.forEach(id=>tourSeen.add(id));
  } catch {}
}else{
  resetPortfolioProgress();
}

function portfolioSwanDestination(draft,slot){
  const pages=draft.pages.filter(item=>item.id!==calvinKleinId && item.id!==nobiioId && item.id!==portfolioFinaleId);
  if(slot===2) return pages.find(item=>item.layers.some(layer=>layer.style==='suzhou-title')) ?? pages[slot+2];
  if(slot===3) return draft.pages.find(item=>item.id===calvinKleinId) ?? pages[slot+2];
  if(slot===4) return draft.pages.find(item=>item.id===nobiioId) ?? pages[slot+2];
  return pages[slot+2];
}

function orderPortfolioPages(draft){
  const [cover,carousel,...remaining]=draft.pages;
  const finale=remaining.find(item=>item.id===portfolioFinaleId);
  const hasContent=item=>item.layers.length>0 ||
    item.id===calvinKleinId || item.id===nobiioId ||
    item.greenGalleryPhotos?.length>0 ||
    Object.values(item.coverDocuments ?? {}).some(documents=>documents.length>0);
  const numbered=new Set();
  for(let slot=0;slot<projectCount;slot++){
    const item=portfolioSwanDestination(draft,slot);
    if(item && item!==finale && hasContent(item)) numbered.add(item);
  }
  const otherWork=remaining.filter(item=>item!==finale && !numbered.has(item) && hasContent(item));
  draft.pages=[cover,carousel,...numbered,...otherWork];
  if(finale) draft.pages.push(finale);
}

function recordProjectView(id){
  if(tourSeen.has(id)) return;
  tourSeen.add(id);
  try { sessionStorage.setItem(tourStorageKey,JSON.stringify([...tourSeen])); } catch {}
}

function countViewedProjects(draft){
  const viewed=new Set();
  for(let slot=0;slot<projectCount;slot++){
    const destination=portfolioSwanDestination(draft,slot);
    if(destination && tourSeen.has(destination.id)) viewed.add(destination.id);
  }
  return viewed.size;
}

function portfolioIsComplete(draft){
  return countViewedProjects(draft)===projectCount && draft.pages.some(item=>item.id===portfolioFinaleId);
}

function markFinaleOpened(){
  finaleOpened=true;
  try { sessionStorage.setItem(finaleStorageKey,'yes'); } catch {}
}

function portfolioViewCount(draft){
  const count=element('span','carousel-view-count',`${countViewedProjects(draft)}/${projectCount} projects viewed`);
  count.setAttribute('role','status');
  return count;
}

function portfolioFinale(){
  const section=element('section','portfolio-finale');
  const farewell=element('figure','portfolio-finale-farewell');
  const avatar=element('div','portfolio-finale-avatar');
  avatar.setAttribute('aria-hidden','true');
  for(const pose of ['neutral','down']){
    const image=element('img','finale-pose-'+pose);
    image.src='avatar/finale-'+pose+'.webp';
    image.alt='';
    avatar.append(image);
  }
  const portrait=element('div','portfolio-finale-portrait');
  const trackingAvatar=createPortfolioAvatar('portfolio-finale-tracking');
  portrait.append(trackingAvatar,avatar);
  farewell.append(portrait);
  const title=element('h1','finale-thanks','Thank you for watching');
  const butterfly=element('button','finale-butterfly');
  butterfly.type='button';
  butterfly.innerHTML=butterflyArt;
  const status=element('span','finale-game-status');
  status.setAttribute('role','status');
  const stars=element('span','finale-game-stars');
  stars.setAttribute('aria-hidden','true');
  const sparks=Array.from({length:3},()=>{
    const spark=element('span','','✦');
    stars.append(spark);
    return spark;
  });
  let count=0;
  butterfly.setAttribute('aria-label','Catch the butterfly, 0 of 3');
  butterfly.onpointerdown=event=>event.stopPropagation();
  butterfly.onclick=()=>{
    if(count===sparks.length) return;
    sparks[count].classList.add('is-lit');
    count++;
    section.dataset.catches=String(count);
    if(count<sparks.length){
      status.textContent=`${count} of 3 catches`;
      butterfly.setAttribute('aria-label',`Catch the butterfly, ${count} of 3`);
      return;
    }
    status.textContent='You caught the butterfly. Thank you for watching!';
    butterfly.setAttribute('aria-label','Butterfly caught');
    butterfly.setAttribute('aria-disabled','true');
    section.classList.add('finale-rebow');
  };
  const message=element('div','finale-message');
  message.append(title,stars);
  section.dataset.catches='0';
  section.append(message,farewell,butterfly,status);
  setupCoverAvatar(section,trackingAvatar);
  return section;
}

function calvinKleinExhibit(){
  const exhibit=element('section','ck-exhibit');
  exhibit.onpointerdown=event=>event.stopPropagation();
  const intro=element('header','ck-intro');
  const context=element('div','ck-context');
  context.append(element('p','','Campaign photography & film'));
  intro.append(element('h1','','Calvin Klein'),context);
  const trigger=element('button','ck-film-trigger');
  trigger.type='button';
  const thumbnail=element('img','ck-film-cover');
  thumbnail.src='calvin-klein-poster.jpg';
  thumbnail.alt='';
  const play=element('span','ck-film-play','▶');
  play.setAttribute('aria-hidden','true');
  trigger.append(thumbnail,element('span','ck-film-label','Play film'),play);
  trigger.onclick=()=>openCalvinKleinFilm(trigger);
  const media=element('div','ck-campaign-media');
  const sidebar=element('div','ck-campaign-sidebar');
  sidebar.append(campaignPhoto('portrait','Black-and-white Calvin Klein campaign portrait'),trigger);
  media.append(campaignPhoto('landscape','Black-and-white Calvin Klein campaign photograph'),sidebar);
  exhibit.append(intro,media);
  return exhibit;
}

function campaignPhoto(orientation,description){
  const photo=element('a','ck-photo ck-photo-'+orientation);
  photo.href='calvin-klein-'+orientation+'.webp';
  photo.target='_blank';
  photo.rel='noopener';
  const image=element('img');
  image.src=photo.href;
  image.alt=description;
  photo.append(image);
  return photo;
}

function openCalvinKleinFilm(trigger){
  const dialog=element('dialog','ck-film-dialog');
  dialog.setAttribute('aria-label','Calvin Klein fashion film');
  const header=element('header','ck-film-header');
  const close=element('button','ck-film-close','Close');
  close.type='button';
  close.autofocus=true;
  close.onclick=()=>dialog.close();
  header.append(element('strong','','Calvin Klein · Fashion film'),close);
  const video=element('video','ck-film');
  video.src='calvin-klein-campaign.mp4';
  video.poster='calvin-klein-poster.jpg';
  video.controls=true;
  video.playsInline=true;
  video.setAttribute('aria-label','Recorded fashion film');
  dialog.append(header,video);
  dialog.addEventListener('close',()=>{
    video.pause();
    dialog.remove();
  },{once:true});
  (trigger.closest('dialog') ?? document.body).append(dialog);
  dialog.showModal();
  video.play().catch(()=>{ /* Native controls remain available. */ });
}

function nobiioExhibit(){
  const exhibit=element('section','nobiio-exhibit');
  const intro=element('header','nobiio-intro');
  const website=element('a','nobiio-link','Visit Nobiio');
  website.href='https://nobiio.co.uk/';
  website.target='_blank';
  website.rel='noopener';
  const instagram=element('a','nobiio-link nobiio-instagram');
  instagram.href='https://www.instagram.com/nobiio_uk/';
  instagram.target='_blank';
  instagram.rel='noopener noreferrer';
  instagram.title='@nobiio_uk on Instagram';
  instagram.setAttribute('aria-label',instagram.title+' (opens in a new tab)');
  instagram.innerHTML=icon('instagram');
  const links=element('div','nobiio-links');
  links.onpointerdown=event=>event.stopPropagation();
  links.append(website,instagram);
  intro.append(element('h1','','nobiio'),element('p','nobiio-role','Photography & design'),links);
  const reference=element('figure','nobiio-reference');
  const stack=element('button','nobiio-stack');
  stack.type='button';
  stack.setAttribute('aria-label','Next Nobiio photo');
  stack.onpointerdown=event=>event.stopPropagation();
  const photos=[
    ['nobiio-play.webp','A small white dog running across the grass'],
    ['nobiio-sunlight.webp','A small white dog sitting in a patch of sunlight'],
    ['nobiio-rug.webp','A black-and-white dog sitting on a patterned rug'],
    ['nobiio-steps.webp','A curly-haired dog resting on the steps'],
    ['nobiio-knit.webp','A golden dog with pastel accessories'],
    ['nobiio-toy.webp','A dog holding a colourful toy'],
    ['nobiio-outdoors.webp','A dog wearing a purple harness outdoors']
  ];
  const cards=photos.map(([source,description],index)=>{
    const card=element('span','nobiio-photo-card');
    const image=element('img');
    image.src=source;
    image.alt=description;
    card.dataset.layer=String(index);
    card.setAttribute('aria-hidden','true');
    card.append(image);
    return card;
  });
  const caption=element('figcaption','nobiio-stack-caption');
  const status=element('span','nobiio-stack-status');
  status.setAttribute('role','status');
  stack.append(...cards);
  const controls=element('div','nobiio-photo-controls');
  const previous=element('button','nobiio-photo-control','Previous');
  const next=element('button','nobiio-photo-control','Next');
  const full=element('a','nobiio-photo-control','Enlarge');
  previous.type=next.type='button';
  full.target='_blank';
  full.rel='noopener';
  controls.append(previous,status,next,full);
  const thumbnails=element('div','nobiio-thumbnails');
  const choices=photos.map(([source,description],index)=>{
    const button=element('button','nobiio-thumbnail');
    button.type='button';
    button.setAttribute('aria-label',`Photo ${index+1}. ${description}`);
    const image=element('img');
    image.src=source;
    image.alt='';
    button.append(image);
    button.onclick=()=>selectPhoto(index);
    return button;
  });
  thumbnails.append(...choices);
  caption.append(controls,thumbnails,element('span','nobiio-image-credit','Brand imagery from Nobiio'));
  reference.onpointerdown=event=>event.stopPropagation();
  let first=0;
  function selectPhoto(index){
    first=(index+cards.length)%cards.length;
    updateStack();
  }
  function updateStack(){
    cards.forEach((card,index)=>{
      card.dataset.layer=String((index-first+cards.length)%cards.length);
    });
    choices.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===first)));
    full.href=photos[first][0];
    status.textContent=`${first+1}/${cards.length}`;
    status.setAttribute('aria-label',`Photo ${first+1} of ${cards.length}. ${photos[first][1]}`);
  }
  stack.onclick=next.onclick=()=>selectPhoto(first+1);
  previous.onclick=()=>selectPhoto(first-1);
  reference.onkeydown=event=>{
    if(event.key!=='ArrowLeft' && event.key!=='ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    selectPhoto(first+(event.key==='ArrowRight'?1:-1));
  };
  updateStack();
  reference.append(stack,caption);
  intro.append(nobiioInstagramProfile(instagram.href));
  exhibit.append(intro,reference);
  return exhibit;
}

function nobiioInstagramProfile(profileUrl){
  const profile=element('section','nobiio-mini-profile');
  profile.setAttribute('aria-label','Nobiio on Instagram');
  profile.onpointerdown=event=>event.stopPropagation();
  const header=element('header','nobiio-mini-header');
  const handle=element('a','','@nobiio_uk');
  handle.href=profileUrl;
  handle.target='_blank';
  handle.rel='noopener noreferrer';
  header.append(handle,element('span','','Scroll to browse'));
  const feed=element('div','nobiio-mini-feed');
  feed.tabIndex=0;
  feed.setAttribute('role','region');
  feed.setAttribute('aria-label','Scrollable Instagram profile');
  const frame=element('iframe','nobiio-instagram-frame');
  frame.title='Official Instagram profile for @nobiio_uk';
  frame.src=new URL('embed/',profileUrl).href;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  const viewport=element('div','nobiio-embed-viewport');
  viewport.append(frame);
  feed.append(viewport);
  profile.append(header,feed);
  return profile;
}

window.addEventListener('message',event=>{
  if(event.origin!=='https://www.instagram.com') return;
  const frame=[...document.querySelectorAll('.nobiio-instagram-frame')]
    .find(item=>item.contentWindow===event.source);
  if(!frame) return;
  let message;
  try {
    message=typeof event.data==='string' ? JSON.parse(event.data) : event.data;
  } catch {
    return;
  }
  const height=message?.details?.height;
  if(message?.type==='MEASURE' && Number.isFinite(height) && height>0 && height<=5000){
    frame.style.height=Math.ceil(height)+'px';
  }
});
