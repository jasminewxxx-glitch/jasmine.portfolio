const pitchedCrops=[[116, 20, 302, 465], [604, 21, 294, 465], [1107, 15, 275, 470], [120, 529, 296, 474], [602, 528, 292, 476], [1107, 528, 287, 475]];
const crops=[[125, 11, 293, 473], [608, 10, 290, 476], [1107, 7, 280, 478], [123, 520, 281, 483], [623, 521, 285, 483]];
const views=[
  [0,false],[1,false],[2,false],[3,false],[4,false],
  [3,true],[2,true],[1,true]
];

const coverNeutralArt=document.createElement('img');
const coverVerticalArt=document.createElement('img');
coverNeutralArt.src='avatar/turnaround.webp?v=3';
coverVerticalArt.src='avatar/look-up-down.webp?v=3';

function createPortfolioAvatar(extraClass=''){
  const avatar=element('canvas',('cover-avatar '+extraClass).trim());
  avatar.width=460;
  avatar.height=560;
  avatar.setAttribute('role','img');
  avatar.setAttribute('aria-label','Illustrated avatar of Jasmine Wu');
  return avatar;
}

function setupCoverAvatar(stage,canvas){
  const context=canvas.getContext('2d');
  const artwork=coverNeutralArt;
  const pitchedArtwork=coverVerticalArt;
  let lastPitchBand=0;
  const wand=document.createElement('span');
  wand.className='cover-wand';
  wand.setAttribute('aria-hidden','true');
  wand.innerHTML='<svg viewBox="0 0 32 32"><path d="m8 8 20 20" stroke="#784658" stroke-width="4" stroke-linecap="round"/><path d="m9 9 18 18" stroke="#f4c68e" stroke-width="1.6" stroke-linecap="round"/><path d="m7 1 2 4 5 1-3.5 3.2.5 5-4-2.5-4 2.5.6-5L0 6l5-1z" fill="#ffda8d" stroke="#9b5668" stroke-width="1.3" stroke-linejoin="round"/><circle cx="19" cy="5" r="1.5" fill="#e681a1"/><circle cx="4" cy="20" r="1.3" fill="#f1b765"/></svg>';
  stage.append(wand);
  function position(x,y){
    return 'translate('+x+'px,'+y+'px)';
  }
  function handPosition(){
    const picture=canvas.getBoundingClientRect();
    const scene=stage.getBoundingClientRect();
    return position(picture.left-scene.left+picture.width*.704-27,
      picture.top-scene.top+picture.height*.683-27);
  }
  function moveWand(end,from){
    wand.style.transform=end;
    wand.style.visibility='visible';
    if(!from || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    wand.getAnimations?.().forEach(animation=>animation.cancel());
    wand.animate?.([{transform:from},{transform:end}],{duration:200,easing:'ease-out'});
  }
  requestAnimationFrame(()=>{
    if(canvas.isConnected && !stage.classList.contains('cover-wand-active')) moveWand(handPosition());
  });

  let trackingAnimation=false;
  let trackedPoint;
  function lookAt(clientX,clientY){
    const bounds=canvas.getBoundingClientRect();
    if(!bounds.width || !bounds.height) return;
    const x=(clientX-bounds.left-bounds.width/2)/bounds.width;
    const y=(clientY-bounds.top-bounds.height*.34)/bounds.height;
    draw(Math.max(-90,Math.min(90,x*82)),Math.max(-1,Math.min(1,y*2)));
  }
  function drawOnLoad(){
    if(!canvas.isConnected) return;
    if(trackedPoint) lookAt(...trackedPoint);
    else draw(0,0);
  }
function draw(rotation,pitch){
  if(!artwork.complete || !artwork.naturalWidth) return;
  const slot=((Math.round(rotation/45)%8)+8)%8;
  const [frame,mirror]=views[slot];
  if(Math.abs(pitch)<.19) lastPitchBand=0;
  if(pitch>.28) lastPitchBand=1;
  if(pitch<-.28) lastPitchBand=-1;
  const pitchBand=frame<=2 && pitchedArtwork.complete && pitchedArtwork.naturalWidth?lastPitchBand:0;
  const sprite=pitchBand?pitchedArtwork:artwork;
  const [x,y,width,height]=pitchBand?pitchedCrops[(pitchBand>0?3:0)+frame]:crops[frame];
  const scale=Math.min(395/width,530/height);
  const renderedWidth=width*scale,renderedHeight=height*scale;
  context.clearRect(0,0,460,560);
  context.save();
  context.translate(230,545);
  if(mirror) context.scale(-1,1);
  context.drawImage(sprite,x,y,width,height,-renderedWidth/2,-renderedHeight,renderedWidth,renderedHeight);
  context.restore();
  canvas.dataset.view=String(slot);
  canvas.dataset.pitch=String(pitchBand);
}

  draw(0,0);
  if(!artwork.complete) artwork.addEventListener('load',drawOnLoad,{once:true});
  if(!pitchedArtwork.complete) pitchedArtwork.addEventListener('load',drawOnLoad,{once:true});
  stage.onpointermove=event=>{
    const bounds=canvas.getBoundingClientRect();
    if(!bounds.width || !bounds.height) return;
    if(event.pointerType==='mouse' && !event.buttons){
      const scene=stage.getBoundingClientRect();
      const firstMove=!stage.classList.contains('cover-wand-active');
      stage.classList.add('cover-wand-active');
      moveWand(position(event.clientX-scene.left-7,event.clientY-scene.top-7),
        firstMove?handPosition():null);
    }
    if(!trackingAnimation) lookAt(event.clientX,event.clientY);
  };
  stage.onpointerleave=()=>{
    if(!trackingAnimation) draw(0,0);
    const previous=wand.style.transform;
    stage.classList.remove('cover-wand-active');
    moveWand(handPosition(),previous);
  };
  stage.onpointerdown=()=>wand.getAnimations?.().forEach(animation=>animation.cancel());
  return (x,y)=>{
    trackingAnimation=x!==undefined;
    trackedPoint=trackingAnimation ? [x,y] : undefined;
    if(trackedPoint) lookAt(...trackedPoint);
    else draw(0,0);
  };
}
