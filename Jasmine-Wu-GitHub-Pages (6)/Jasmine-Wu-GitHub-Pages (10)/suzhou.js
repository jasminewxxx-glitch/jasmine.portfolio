const suzhouOutcomes={
  'suzhou-store':{
    title:'Suzhou flagship concept',image:'flagship',alt:'Flagship rendering and architectural concept sketch',
    text:'I designed a two-storey flagship around the language of a classical Suzhou garden. Curved tiled roofs, latticed windows, a moon gate and linked walkways guide visitors from the retail space to a separate artisan workshop.'
  },
  'suzhou-workshop':{
    title:'Su embroidery workshop',image:'workshop',alt:'Architectural sketch showing the standalone workshop next to the flagship',
    text:'I proposed a hands-on Su embroidery session led by local artisans for invited clients. Guests could also emboss their initials on a piece from the collection, giving them a personal keepsake connected to the craft.'
  },
  'suzhou-packaging':{
    title:'Suzhou-exclusive packaging',image:'packaging',alt:'Box dieline, shopping bag mockups and embroidered bag sketches',
    text:'I designed shopping bags, a folding box and collection details that draw on Suzhou garden motifs and Su embroidery. A short story about Suzhou on the box connects the packaging to the place that inspired it.'
  },
  'suzhou-campaign':{
    title:'Digital launch strategy',image:'campaign',alt:'Editorial and mobile campaign mockups for the Suzhou launch',
    text:'My launch proposal pairs cultural storytelling with a Tmall partnership and AR/VR experiences. The campaign mockups show how the Suzhou concept could reach younger luxury consumers before and after a store visit.'
  }
};

function addSuzhouPage(project){
  const existing=project.pages.find(page=>page.layers.some(layer=>layer.style==='suzhou-title'));
  if(existing) return;
  const background=artwork('Suzhou · Woven paper',W,H,ctx=>{
    ctx.fillStyle='#143b30';
    ctx.fillRect(0,0,W,H);
    ctx.save();
    ctx.translate(W/2,H/2);
    ctx.rotate(Math.PI/4);
    for(let y=-1100;y<1100;y+=58){
      for(let x=-1100;x<1100;x+=58){
        ctx.fillStyle=((x+y+2200)/58)%2?'#ffffff12':'#00000018';
        ctx.fillRect(x,y,53,53);
      }
    }
    ctx.restore();
    coverPath(ctx,'M48 49H1302V1029H48Z','#f3eddb','#b99a60',3);
    coverPath(ctx,'M59 60H1291V1018H59Z',null,'#809584',1.5);
    coverPath(ctx,'M70 736H1280V979H70Z','#e1e9d8',null);
    coverPath(ctx,'M94 719H1256M94 957H1256',null,'#9b9e7e',1.5);
    paper(ctx,W,H,.12);
  });
  const hero={...suzhouHero,id:uid()};
  project.assets.push(background,hero);
  function text(copy,style,w,h,x,y){
    const asset=makeTextAsset(copy,w,h);
    project.assets.push(asset);
    return {...makeLayer(asset,w),x,y,style,text:copy};
  }
  const previous=project.pages[4];
  const page={
    id:previous&&!previous.layers.length?previous.id:uid(),
    name:'Project · Bottega Veneta',
    layers:[
      {...makeLayer(background,W),locked:true},
      {...makeLayer(hero,698),x:446,y:417},
      text('UNIVERSITY GRADUATION PROJECT','suzhou-kicker',445,44,1041,215),
      text('Bottega Veneta','suzhou-title',445,76,1041,288),
      text('A Suzhou expansion plan','suzhou-subtitle',445,58,1041,367),
      text('I proposed a garden-inspired flagship in Suzhou to connect Bottega Veneta with Chinese Gen Z through local craft, immersive retail and digital storytelling.','suzhou-copy',445,158,1041,488),
      text('View project poster','suzhou-poster',282,50,959,621),
      text('Explore the final outcomes','suzhou-heading',586,48,389,777),
      text('Flagship concept','suzhou-store',271,68,244,872),
      text('Artisan workshop','suzhou-workshop',271,68,531,872),
      text('Packaging design','suzhou-packaging',271,68,818,872),
      text('Digital launch','suzhou-campaign',271,68,1105,872)
    ]
  };
  if(previous&&!previous.layers.length) project.pages[4]=page;
  else project.pages.push(page);
}

function showSuzhouOutcome(style){
  const outcome=suzhouOutcomes[style];
  $('suzhouOutcomeTitle').textContent=outcome.title;
  $('suzhouOutcomeText').textContent=outcome.text;
  const image=$('suzhouOutcomeImage');
  image.src='suzhou/'+outcome.image+'.webp';
  image.alt=outcome.alt;
  $('suzhouOutcomeFull').href=image.src;
  $('suzhouOutcomeDialog').showModal();
}

function openSuzhouModel(){
  const dialog=$('suzhouModelDialog');
  const canvas=$('suzhouModelCanvas');
  const ctx=canvas.getContext('2d');
  let faces=[];
  const face=(fill,...points)=>faces.push({fill,points});
  function box(x,y,z,w,h,d,color){
    const a=[x,y,z], b=[x+w,y,z], c=[x+w,y+h,z], e=[x,y+h,z];
    const f=[x,y,z+d], g=[x+w,y,z+d], j=[x+w,y+h,z+d], k=[x,y+h,z+d];
    face(color,a,b,c,e);face(color,f,g,j,k);face(color,a,f,k,e);
    face(color,b,g,j,c);face(color,e,c,j,k);
  }
  const ivory='#e8dfc7', timber='#704d34', stone='#a7a18b', glass='#bf975b';
  function panel(x,y,z,w,h,color){
    face(color,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);
  }
  function plaque(text,x,y,z,w,h){
    faces.push({text,points:[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]]});
  }
  function mossPanel(x,y,z,w,h){
    panel(x,y,z,w,h,'#42562d');
    const colors=['#586e38','#637742','#364a29','#4d6032'];
    for(let row=0;row<Math.floor(h/3);row++){
      for(let col=0;col<Math.floor(w/3.4);col++){
        const px=x+col*3.4+1.6,py=y+row*3+1.5;
        face(colors[(row*11+col*7+row*col)%colors.length],
          [px-1.45,py,z+.08],[px,py-1.35,z+.08],
          [px+1.45,py,z+.08],[px,py+1.35,z+.08]);
      }
    }
  }
  function lantern(x,y,z,size){
    box(x+size*.46,y+size,z+size*.46,size*.08,15,size*.08,'#422f22');
    box(x,y,z,size,size,size,'#e2ba72');
    for(const rail of [0,size-.45]){
      panel(x+rail,y,z+size+.03,.45,size,'#624329');
      panel(x,y+rail,z+size+.04,size,.45,'#624329');
    }
    for(let i=1;i<4;i++) panel(x+size*i/4,y,z+size+.04,.18,size,'#ad814b');
  }
  function displayBag(x,y,z,color){
    box(x,y,z,8,6,3,color);
    for(let row=0;row<3;row++){
      for(let col=0;col<4;col++){
        const u=x+1+2*col,v=y+1+2*row;
        face('#dec69332',[u-.8,v,z+3.2],[u,v-.8,z+3.2],[u+.8,v,z+3.2],[u,v+.8,z+3.2]);
      }
    }
    for(let i=1;i<4;i++){
      panel(x+i*2,y,z+3.1,.35,6,'#9d835a');
      panel(x,y+i*1.5,z+3.15,8,.3,'#9d835a');
    }
    face('#372d24',[x+2,y+6,z+2],[x+2.4,y+9,z+2],[x+5.5,y+9,z+2],[x+6,y+6,z+2],
      [x+5.1,y+6,z+2],[x+4.9,y+8.25,z+2],[x+3,y+8.25,z+2],[x+2.9,y+6,z+2]);
  }
  function roof(x,y,z,w,d,rise){
    const point=(u,v)=>{
      const edge=Math.abs(2*u-1);
      const slope=Math.abs(2*v-1);
      return [x+(w+24)*u-12,y+rise*(1-slope)**2+11*edge**6*slope**1.8,z+(d+22)*v-11];
    };
    const roofColors=['#343b39','#444c49','#535852','#3b423e'];
    for(let rib=0;rib<24;rib++){
      for(let slope=0;slope<8;slope++){
        const u=rib/24,v=slope/8,nextU=(rib+1)/24,nextV=(slope+1)/8;
        face(roofColors[rib%roofColors.length],point(u,v),point(nextU,v),point(nextU,nextV),point(u,nextV));
      }
    }
    box(x-12,y+rise-1,z+d/2-2,w+24,4,4,'#283730');
    for(const side of [0,1]){
      for(let end=1;end<24;end++){
        const [tx,ty,tz]=point(end/24,side);
        box(tx-.6,ty-2,tz-.65,1.2,2,1.3,'#8a8a70');
      }
      for(let rib=0;rib<12;rib++){
        const a=point(rib/12,side),b=point((rib+1)/12,side);
        face('#293b33',a,b,[b[0],b[1]-4,b[2]],[a[0],a[1]-4,a[2]]);
      }
    }
  }
  function lattice(x,y,z,w,h){
    panel(x,y,z,w,h,timber);
    panel(x+1.5,y+1.5,z+.2,w-3,h-3,glass);
    for(let row=0;row<3;row++){
      for(let column=0;column<3;column++){
        const cx=x+w*(column+1)/4, cy=y+h*(row+1)/4;
        face('#6c533b',[cx-1.9,cy,z+.54],[cx,cy-1.9,z+.54],[cx+1.9,cy,z+.54],[cx,cy+1.9,z+.54]);
      }
    }
    for(let i=1;i<4;i++){
      panel(x+i*w/4-.5,y,z+.4,1,h,timber);
      panel(x,y+i*h/4-.5,z+.4,w,1,timber);
    }
  }
  function moonGate(x,y,z,r){
    const outer=r+3;
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18,b=(i+1)*Math.PI/18;
      const point=(angle,radius)=>[x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,z];
      face(i%2?'#a59c80':'#bcb499',point(a,r),point(b,r),point(b,outer),point(a,outer));
    }
    // Fit the front wall around the opening so the courtyard can be seen through it.
    const columns=26;
    for(let i=0;i<columns;i++){
      const left=x-r+i*2*r/columns;
      const right=left+2*r/columns;
      const height=Math.sqrt(Math.max(0,r*r-((left+right)/2-x)**2));
      panel(left,y+height,z-.3,right-left,46-y-height,ivory);
      panel(left,4,z-.3,right-left,Math.max(0,y-height-4),ivory);
    }
  }
  function wing(x,z,w,d){
    box(x,0,z,w,5,d,stone);
    box(x,4,z,w,29,3,ivory);
    for(let column=x+2;column<=x+w;column+=17) box(column,5,z+d-4,3,27,4,timber);
    roof(x,34,z,w,d,17);
  }
  function garden(){
    // Lay the approach and water underneath the structures.
    face('#9aa780',[-187,-1,-123],[187,-1,-123],[187,-1,127],[-187,-1,127]);
    const pond=[[-132,47],[-98,36],[-40,37],[24,56],[39,87],[8,110],[-77,117],[-135,99],[-151,73]];
    face('#557e73',...pond.map(([x,z])=>[x,0,z]));
    const approach=[[-91,127],[-79,106],[-67,81],[-55,55],[-49,35],[-44,14],[-44,-1],[0,-3],[39,10],[78,27],[105,16]];
    for(let i=1;i<approach.length;i++){
      const [x,z]=approach[i-1], [x2,z2]=approach[i];
      if(i===3 || i===4) continue;
      face(i%2?'#dbcfaa':'#d0c099',[x-10,1,z],[x+10,1,z],[x2+10,1,z2],[x2-10,1,z2]);
    }
    for(const [x,z] of [[-110,60],[-102,76],[-72,96],[-34,63],[-23,91],[5,76]]){
      for(const offset of [0,4]){
        face('#a1ad875e',[x-10,.12,z+offset],[x+8,.12,z+offset-.6],[x+13,.12,z+offset+.4],[x-5,.12,z+offset+1]);
      }
      face('#779654',[x-3,.2,z+7],[x+1,.2,z+5],[x+5,.2,z+7],[x+2,.2,z+10]);
    }
    for(let i=0;i<15;i++){
      const a=i/15,b=(i+1)/15;
      const bridge=(t,side,lift=0)=>[-80+28*t+side*11,2+Math.sin(t*Math.PI)*14+lift,108-60*t];
      face(i%2?'#ded6bb':'#c9bda0',bridge(a,-1),bridge(a,1),bridge(b,1),bridge(b,-1));
      for(const side of [-1,1]){
        face('#8e8267',bridge(a,side,3),bridge(b,side,3),bridge(b,side,4.3),bridge(a,side,4.3));
        face('#a39779',bridge(a,side,8),bridge(b,side,8),bridge(b,side,10),bridge(a,side,10));
        if(i%3===0){
          const [x,y,z]=bridge(a,side);
          box(x-1,y,z-1,2.4,11,2.4,'#b3a88b');
        }
      }
    }
    const trees=[[-154,-96],[-144,-39],[-130,23],[-163,105],[151,-98],[172,-47],[166,25],[131,99],[64,-94],[9,-107]];
    for(const [i,[x,z]] of trees.entries()){
      box(x,0,z,4,34,4,timber);
      const canopy=[[x-17,29,z-9],[x-8,36,z-20],[x+12,37,z-15],[x+20,30,z-4],[x+15,33,z+15],[x-9,34,z+14]];
      const top=[x+(i%3)*3,55+i%4*4,z-3];
      for(let side=0;side<canopy.length;side++) face(['#50724d','#6e8a58','#829b62'][side%3],canopy[side],canopy[(side+1)%canopy.length],top);
    }
    for(let i=0;i<22;i++){
      const x=-121+(i*37%137),z=61+(i*13%30),w=2+i%6;
      face(i%3?'#c0b78242':'#f6d88d68',[x,.24,z],[x+w,.24,z-.45],[x+w+4,.24,z+.18],[x+2,.24,z+.72]);
    }
    for(const [x,z] of [[-159,64],[-115,33],[-36,107],[19,31],[49,73],[123,63],[152,21],[-92,-81]]){
      for(let i=0;i<6;i++){
        const u=x+(i*13%19)-9,v=z+(i*7%13)-6;
        const h=4+i%4;
        face(['#6a8049','#7c9256','#546d42'][i%3],[u-5,0,v],[u,0,v-5],[u+4,h,v],[u,0,v+5]);
        face('#526744',[u-5,0,v],[u,0,v+5],[u+4,h,v]);
      }
    }
    for(const [i,[x,z]] of pond.entries()){
      box(x-9,0,z-4,17,3+(i%3),8,'#807f6a');
    }
  }
  garden();

  // Two-storey flagship, with wings turning visitors toward the garden.
  wing(-140,-52,49,44);
  wing(14,-52,42,41);
  box(-95,0,-75,112,5,78,stone);
  box(-95,5,-75,3,86,78,ivory);
  box(14,5,-75,3,86,78,ivory);
  box(-95,5,-75,112,86,4,ivory);
  box(-95,46,-74,112,45,77,ivory);
  panel(-95,6,3,33,40,ivory);
  panel(-18,6,3,35,40,ivory);
  moonGate(-40,24,3,22);
  lattice(-91,11,3.3,22,26);
  lattice(-11,11,3.3,22,26);
  lattice(-58,61,3.3,35,24);
  for(const x of [-94,-65,-15,13]) box(x,5,4,2.5,84,2.3,timber);
  box(-94,44,3.3,110,4,3,timber);
  mossPanel(-92,49,5.55,104,10);
  mossPanel(-92,60,3.7,30,26);
  mossPanel(-19,60,3.7,31,26);
  box(-65,47,5.8,50,10,2,'#32543f');
  plaque('BOTTEGA VENETA',-62,49,8.1,44,6);
  roof(-95,91,-75,112,78,29);
  for(const x of [-87,1]){
    box(x,8,-2,14,2,6,timber);
    displayBag(x+2,10,0,x<0?'#466347':'#997650');
  }
  box(-53,5,-23,24,10,11,timber);
  displayBag(-49,15,-18,'#3d5942');
  displayBag(-39,15,-18,'#a98151');

  // Standalone artisan workshop with a deep entrance and visible worktable.
  box(63,0,-54,80,5,66,stone);
  box(63,5,-54,80,39,4,ivory);
  box(63,5,-54,4,39,66,ivory);
  box(139,5,-54,4,39,66,ivory);
  panel(63,5,12,22,37,ivory);
  panel(120,5,12,23,37,ivory);
  panel(85,31,12,35,11,ivory);
  lattice(68,11,12.3,13,16);
  lattice(125,11,12.3,13,16);
  box(91,11,1,22,3,8,timber);
  box(91,5,2,2,6,2,timber);
  box(110,5,2,2,6,2,timber);
  box(85,34,12.4,35,7,1.5,'#62503a');
  plaque('WORKSHOP',88,35,14.1,29,5);
  box(95,14,4,10,.5,4,'#ac735c');
  face('#d7b47b',[98,14.6,4],[101,14.6,5],[101,14.6,7],[98,14.6,8],[96,14.6,6]);
  for(const x of [92,106,109]) box(x,14.5,2.1,.5,.5,4,'#493b29');
  roof(63,44,-54,80,66,21);
  wing(17,-74,45,24);
  for(const x of [23,40,57]) lantern(x,18,-48,5);
  for(const x of [-117,-9,128]) lantern(x,25,x<0 ? -8 : 10,5);


  const exterior=faces;
  function makeInterior(workshop){
    faces=[];
    const oak='#9e7149', walnut='#533b2a', brass='#d6af67';
    face('#c2ae87',[-135,0,-93],[135,0,-93],[135,0,93],[-135,0,93]);
    face('#a88c62',[-65,.04,-15],[70,.04,-15],[70,.04,66],[-65,.04,66]);
    for(let x=-130;x<130;x+=13){
      face('#79644845',[x,.08,-92],[x+.5,.08,-92],[x+.5,.08,91],[x,.08,91]);
    }
    box(-135,0,-93,270,123,4,'#d8c8a7');
    box(-135,0,-89,4,123,179,'#c6b092');
    for(const x of [-131,-69,2,68,131]) box(x,0,-87,4,123,5,walnut);
    for(const y of [6,103,119]) box(-133,y,-86,265,4,5,walnut);
    for(const x of [-106,-41,26,93]) box(x,118,-87,5,5,113,walnut);
    for(const z of [-67,-44,-21,2,25]) box(-133,116,z,266,3,3,walnut);
    for(const x of [-102,-51,1,51,102]){
      for(let i=0;i<4;i++) panel(x+i*3.4,104,-82,.75,10,walnut);
    }


    function shelves(x,width){
      box(x,6,-83,width,82,3,walnut);
      for(const y of [8,32,55,80]){
        box(x,y,-81,width,2,16,oak);
        if(y<80){
          panel(x+2,y+18,-78,width-4,2.3,'#f9d98d');
          displayBag(x+width*.23,y+2,-75,'#987651');
          displayBag(x+width*.6,y+2,-75,'#4a6547');
        }
      }
      for(const end of [x,x+width-2]) box(end,6,-81,2,76,16,walnut);
    }
    function table(x,z,w,d){
      box(x,31,z,w,4,d,oak);
      for(const lx of [x+4,x+w-8]){
        for(const lz of [z+4,z+d-8]) box(lx,1,lz,4,31,4,walnut);
      }
    }
    function stool(x,z){
      box(x,15,z,18,4,15,'#d8c6a1');
      for(const dx of [0,14]) for(const dz of [0,11]) box(x+dx,1,z+dz,3,14,3,walnut);
    }
    function lamp(x,z){
      box(x,35,z,9,1,7,brass);
      box(x+4,36,z+3,1.2,17,1.2,brass);
      box(x+4,51,z+3,11,1.2,1.2,brass);
      box(x+12,47,z+1,7,5,6,'#decba1');
      box(x+12,46.8,z+1,7,.3,6,'#ffe6a0');
    }
    function roundWindow(x,y,z,r){
      for(let i=0;i<40;i++){
        const a=i*Math.PI/20,b=(i+1)*Math.PI/20;
        const point=(angle,radius)=>[x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,z];
        face(i%2?'#6e895d':'#81976b',[x,y,z-.05],point(a,r),point(b,r));
        face(walnut,point(a,r),point(b,r),point(b,r+4),point(a,r+4));
      }
      for(const [dx,dy,extent] of [[-.46,-.22,.26],[.42,-.17,.24],[-.12,.19,.22]]){
        const u=x+r*dx,v=y+r*dy;
        panel(u,v-r*.32,z+.12,r*.05,r*.32,'#584d34');
        for(let layer=0;layer<3;layer++){
          const crown=r*extent*(1-layer*.19),height=v+layer*r*.12;
          face(layer%2?'#79925e':'#516f45',[u-crown,height,z+.2],[u-crown*.55,height+crown*.55,z+.2],
            [u+crown*.52,height+crown*.58,z+.2],[u+crown,height,z+.2]);
        }
      }
      panel(x-r*.64,y-r*.29,z+.4,r*1.28,2,'#cfc7a7');
      panel(x-r*.46,y-r*.27,z+.45,r*.92,1.3,'#9d9d78');
    }

    if(workshop){
      shelves(-123,53);
      shelves(83,43);
      roundWindow(32,61,-79,33);
      lattice(-63,37,-81.7,28,50);
      box(-116,89,-83,49,13,2,'#32543f');
      plaque('SU EMBROIDERY',-113,92,-80.8,43,8);
      table(-53,-23,106,44);
      table(67,-54,48,26);
      stool(-28,27);
      stool(20,27);
      lantern(-74,92,-29,10);
      lantern(54,91,-42,9);
      lamp(-47,-18);
      lamp(85,-50);
      displayBag(-4,35,-4,'#a67d49');
      box(13,35,-15,27,1,18,'#ba9366');
      const hoop=(angle,r)=>[26+Math.cos(angle)*r,36,-6+Math.sin(angle)*r];
      for(let segment=0;segment<24;segment++){
        const a=segment*Math.PI/12,b=(segment+1)*Math.PI/12;
        face('#ead7a6',hoop(a,7),hoop(b,7),[26,36,-6]);
        face('#785535',hoop(a,7),hoop(b,7),hoop(b,8.3),hoop(a,8.3));
      }
      for(const x of [-24,-20,-16,-12]) box(x,35,-14,1.1,1,9,'#564139');
      for(const [x,z,color] of [[-31,9,'#d3b65e'],[-23,9,'#994c4c'],[-15,9,'#536e51']]){
        box(x,35,z,3,6,3,color);
        box(x-.6,35,z-.6,4.2,.7,4.2,walnut);
        box(x-.6,40.5,z-.6,4.2,.7,4.2,walnut);
      }
    }else{
      shelves(-120,58);
      lantern(-75,86,-15,16);
      lantern(20,93,-45,13);
      mossPanel(57,72,-80,70,36);
      plaque('BOTTEGA VENETA',61,83,-79.5,62,14);
      roundWindow(-26,63,-78,34);
      lattice(16,35,-81.7,25,53);
      const stairPoint=(t,rise=0)=>[84+25*Math.sin(t*Math.PI*.8),3+t*42+rise,49-t*109];
      for(let step=0;step<15;step++){
        const t=step/15,n=(step+1)/15;
        const [x,y,z]=stairPoint(t);
        const [nx,,nz]=stairPoint(n);
        face('#dbbd90',[x-24,y,z],[x+24,y,z],[nx+24,y,nz],[nx-24,y,nz]);
        face('#ae8a65',[x-24,y-2.8,z],[x+24,y-2.8,z],[x+24,y,z],[x-24,y,z]);
        for(const side of [-24,24]){
          const [sx,sy,sz]=stairPoint(t,19),[ex,ey,ez]=stairPoint(n,19);
          box(sx+side-.9,y,z-1,1.8,19,2,walnut);
          face(walnut,[sx+side,sy,sz],[ex+side,ey,ez],[ex+side,ey+2,ez],[sx+side,sy+2,sz]);
          face('#aa8b64',[sx+side,y+4,sz],[ex+side,ey-15,ez],[ex+side,ey-12,ez],[sx+side,y+7,sz]);
        }
      }
      box(59,42,-78,59,3,27,oak);
      displayBag(80,45,-69,'#677c4e');
      table(-68,2,80,33);
      displayBag(-48,35,9,'#285d39');
      displayBag(-18,35,11,'#b78a58');
      stool(-58,40);
      stool(-24,40);
      box(-105,12,-38,26,72,3,walnut);
      panel(-103,15,-34.8,22,65,'#c4b496');
      for(let stripe=0;stripe<5;stripe++){
        const x=-102+stripe*4;
        face('#667b54',[x,33+stripe*5,-34.5],[x+9,44+stripe*4,-34.5],[x+2,46+stripe*6,-34.5]);
      }
    }
    return faces;
  }
  const interiors={flagship:makeInterior(false),workshop:makeInterior(true)};
  faces=exterior;
  let currentView='exterior';
  let dusk=false;

  let yaw=-.39,pitch=.48,zoom=1;
  let walking=false;
  let camera={x:58,z:75,yaw:-.6,pitch:0};
  const walkPanel=$('suzhouWalkControls');
  const walkMode=$('suzhouWalkMode');
  const help=$('suzhouModelHelp');
  const walkNames={exterior:'Courtyard',flagship:'Flagship interior',workshop:'Embroidery workshop'};
  const walkStarts={
    exterior:{x:58,z:75,yaw:-.6,pitch:0},
    flagship:{x:7,z:74,yaw:-.19,pitch:0},
    workshop:{x:30,z:75,yaw:-.19,pitch:0}
  };
  const near=5;
  function walkProjection(width,height){
    const cos=Math.cos(camera.yaw),sin=Math.sin(camera.yaw);
    const cosPitch=Math.cos(camera.pitch),sinPitch=Math.sin(camera.pitch);
    const focal=Math.min(width*.86,height*.93);
    function viewPoint([x,y,z]){
      const dx=x-camera.x,dz=z-camera.z,dy=y-30;
      const forward=dx*sin-dz*cos;
      return [dx*cos+dz*sin,dy*cosPitch-forward*sinPitch,forward*cosPitch+dy*sinPitch];
    }
    return ({fill,points,text})=>{
      const vertices=points.map(viewPoint);
      if(text && vertices.some(point=>point[2]<near)) return null;
      const clipped=[];
      for(let i=0;i<vertices.length;i++){
        const from=vertices[i],to=vertices[(i+1)%vertices.length];
        if(from[2]>=near) clipped.push(from);
        if((from[2]>=near)!==(to[2]>=near)){
          const t=(near-from[2])/(to[2]-from[2]);
          clipped.push([from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t,near]);
        }
      }
      if(clipped.length<3) return null;
      return {fill,text,depth:-clipped.reduce((sum,point)=>sum+point[2],0)/clipped.length,
        corners:clipped.map(([x,y,z])=>({x:width/2+x*focal/z,y:height*.5-y*focal/z}))};
    };
  }

  function draw(){
    const bounds=canvas.getBoundingClientRect();
    const width=Math.max(1,bounds.width),height=Math.max(1,bounds.height),ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*ratio);
    canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    const sky=ctx.createLinearGradient(0,0,0,height);
    sky.addColorStop(0,dusk?'#202c3c':'#e5e9dc');
    sky.addColorStop(1,dusk?'#596160':'#f7efdb');
    ctx.fillStyle=sky;
    ctx.fillRect(0,0,width,height);
    const scale=Math.min(width/(currentView==='exterior'?455:355),height/300)*zoom;
    function projectPoint([x,y,z]){
      const xx=x*Math.cos(yaw)-z*Math.sin(yaw);
      const zz=x*Math.sin(yaw)+z*Math.cos(yaw);
      const yy=(y-27)*Math.cos(pitch)-zz*Math.sin(pitch);
      const depth=(y-27)*Math.sin(pitch)+zz*Math.cos(pitch);
      const perspective=640/(640-depth);
      return {x:width/2+xx*scale*perspective,y:height*.53-yy*scale*perspective,depth};
    }
    const project=walking ? walkProjection(width,height) : ({fill,points,text})=>{
      const corners=points.map(projectPoint);
      return {fill,corners,text,depth:corners.reduce((sum,point)=>sum+point.depth,0)/corners.length};
    };
    const ground=faces.slice(0,2).map(project).filter(Boolean);
    const objects=faces.slice(2).map(project).filter(Boolean).sort((a,b)=>a.depth-b.depth);
    const surfaces=[...ground,...objects];
    for(const {fill,corners,text} of surfaces){
      if(text){
        const [left,right,,upperLeft]=corners;
        if(right.x<=left.x) continue;
        ctx.save();
        ctx.transform((right.x-left.x)/100,(right.y-left.y)/100,
          (left.x-upperLeft.x)/16,(left.y-upperLeft.y)/16,upperLeft.x,upperLeft.y);
        ctx.fillStyle='#fff0ce';
        ctx.font='600 12px Georgia, serif';
        ctx.textAlign='center';
        ctx.fillText(text,50,12,100);
        ctx.restore();
        continue;
      }
      ctx.beginPath();
      corners.forEach(({x,y},index)=>index?ctx.lineTo(x,y):ctx.moveTo(x,y));
      ctx.closePath();
      ctx.fillStyle=fill;
      ctx.fill();
      if(dusk && !['#e2ba72','#f9d98d','#bf975b','#ffe6a0'].includes(fill)){
        ctx.fillStyle='#15274148';
        ctx.fill();
      }
      ctx.strokeStyle='#33433845';
      ctx.lineWidth=walking ? .35 : .75;
      ctx.stroke();
    }
  }
  function turn(dx,dy){
    if(walking){
      camera.yaw+=dx;
      camera.pitch=Math.max(-.45,Math.min(.45,camera.pitch+dy));
    }else{
      yaw+=dx;
      pitch=Math.max(.16,Math.min(1.37,pitch+dy));
    }
    draw();
  }
  function walk(forward,side=0){
    const sin=Math.sin(camera.yaw),cos=Math.cos(camera.yaw);
    const x=camera.x+forward*sin+side*cos;
    const z=camera.z-forward*cos+side*sin;
    if(currentView==='exterior' && forward>0 && z<=18 && z<camera.z){
      if(x>-58 && x<-22){enterWalk('flagship');return;}
      if(x>88 && x<118){enterWalk('workshop');return;}
    }
    function clear(px,pz){
      if(currentView==='exterior'){
        return px>-174 && px<157 && pz>18 && pz<119 &&
          (px>40 || pz<35 || px<-153);
      }
      if(px<-126 || px>126 || pz<-72 || pz>84) return false;
      if(currentView==='workshop') return !(px>-57 && px<57 && pz>-26 && pz<24);
      return !(px>-71 && px<15 && pz>-1 && pz<38) &&
        !(px>54 && px<118 && pz>-72 && pz<54);
    }
    if(clear(x,camera.z)) camera.x=x;
    if(clear(camera.x,z)) camera.z=z;
    draw();
  }
  let drag;
  canvas.onpointerdown=event=>{
    if(event.button!==0) return;
    canvas.focus({preventScroll:true});
    drag={id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove=event=>{
    if(drag?.id!==event.pointerId) return;
    turn((event.clientX-drag.x)*.009,(drag.y-event.clientY)*.009);
    drag.x=event.clientX;
    drag.y=event.clientY;
  };
  canvas.onlostpointercapture=()=>{drag=null;};
  const turns={ArrowLeft:[-.22,0],ArrowRight:[.22,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]};
  canvas.onkeydown=event=>{
    const steps={ArrowUp:[5,0],ArrowDown:[-5,0],w:[5,0],s:[-5,0],a:[0,-5],d:[0,5]};
    const key=event.key.length===1 ? event.key.toLowerCase() : event.key;
    if(walking && Object.hasOwn(steps,key)){
      event.preventDefault();
      walk(...steps[key]);
      return;
    }
    if(!Object.hasOwn(turns,event.key)) return;
    event.preventDefault();
    turn(...turns[event.key]);
  };
  const viewControls={
    exterior:$('suzhouModelReset'),
    flagship:$('suzhouModelFlagship'),
    workshop:$('suzhouModelWorkshop')
  };
  function setView(view,angle,elevation,magnification){
    walking=false;
    walkPanel.hidden=true;
    walkMode.setAttribute('aria-pressed','false');
    walkMode.textContent='Walk through in first person';
    help.textContent='Choose an interior or view the garden. Drag to rotate, or use the arrow keys.';
    currentView=view;
    faces=interiors[view] ?? exterior;
    yaw=angle;
    pitch=elevation;
    zoom=magnification;
    for(const [name,button] of Object.entries(viewControls)){
      button.setAttribute('aria-pressed',String(name===view));
    }
    draw();
  }
  viewControls.exterior.onclick=()=>setView('exterior',-.39,.48,1);
  viewControls.flagship.onclick=()=>setView('flagship',-.28,.59,1.18);
  viewControls.workshop.onclick=()=>setView('workshop',-.31,.65,1.18);
  function enterWalk(view){
    walking=true;
    currentView=view;
    faces=interiors[view] ?? exterior;
    camera={...walkStarts[view]};
    walkMode.setAttribute('aria-pressed','true');
    walkMode.textContent='Return to 3D overview';
    walkPanel.hidden=false;
    help.textContent=walkNames[view]+' · Drag to look. Use W A S D or the on-screen controls to walk.';
    for(const [name,button] of Object.entries(viewControls)){
      button.setAttribute('aria-pressed',String(name===view));
    }
    draw();
    canvas.focus({preventScroll:true});
  }
  walkMode.onclick=()=>walking ? viewControls.exterior.onclick() : enterWalk('exterior');
  $('suzhouWalkCourtyard').onclick=()=>enterWalk('exterior');
  $('suzhouWalkFlagship').onclick=()=>enterWalk('flagship');
  $('suzhouWalkWorkshop').onclick=()=>enterWalk('workshop');
  $('suzhouWalkForward').onclick=()=>walk(12);
  $('suzhouWalkBack').onclick=()=>walk(-12);
  $('suzhouWalkLeft').onclick=()=>turn(-.23,0);
  $('suzhouWalkRight').onclick=()=>turn(.23,0);
  const duskButton=$('suzhouModelDusk');
  duskButton.setAttribute('aria-pressed','false');
  duskButton.onclick=()=>{
    dusk=!dusk;
    duskButton.setAttribute('aria-pressed',String(dusk));
    draw();
  };
  $('suzhouModelGarden').onclick=()=>setView('exterior',-.39,.94,.96);
  $('suzhouModelFront').onclick=()=>setView('exterior',-.1,.22,1.05);
  $('suzhouModelZoomIn').onclick=()=>{if(walking){walk(10);return;}zoom=Math.min(1.75,zoom+.15);draw();};
  $('suzhouModelZoomOut').onclick=()=>{if(walking){walk(-10);return;}zoom=Math.max(.65,zoom-.15);draw();};
  dialog.showModal();
  const observer=new ResizeObserver(draw);
  observer.observe(canvas);
  dialog.addEventListener('close',()=>observer.disconnect(),{once:true});
  enterWalk('exterior');
}
