const $=id=>document.getElementById(id);
const icons={
 steps:'<g fill="currentColor" stroke="none"><path d="M7.8 20.1c-1.3.8-3-.6-3.4-2.4-.3-1.4.2-2.8 1.1-3.2 1.2-.5 2.5.8 2.9 2 .3 1.4.3 3.1-.6 3.6Zm-1.5-7.4c-1.2.6-2.6-.4-3.2-1.9-.8-2.2-.4-5 1.2-5.7 1.3-.6 2.8.6 3.6 2.2 1 2.3.3 4.4-1.6 5.4Zm9.7 1.4c-1.2-.6-1.6-2.1-1.2-3.5.4-1.3 1.6-2.5 2.7-2.2 1.2.3 1.8 1.8 1.5 3.2-.3 1.8-1.7 3.1-3 2.5Zm1.6-7.6c-1.7-.3-2.5-2.2-1.6-4 .7-1.3 2-2.2 3.3-1.8 1.5.4 2 2.1 1.4 3.7-.5 1.4-1.8 2.4-3.1 2.1Z" transform="translate(0 1.6)"/></g>',
 rotate:'<path d="M17 8h4V4m0 4a8 8 0 1 0 0 8"/><path d="M12 8v4l2.5 1.5"/>',
 flag:'<path d="M5 21V4m0 1c2-2 5-2 7 0s5 2 7 0v9c-2 2-5 2-7 0s-5-2-7 0"/>',
 shuffle:'<path d="M3 7h3c4 0 6 10 10 10h5m-4-4 4 4-4 4M3 17h3c1 0 2-1 3-3m5-4c1-2 2-3 4-3h3m-4-4 4 4-4 4"/>',
 water:'<path d="M3 8c2.5-2.5 3.5 2.5 6 0s3.5 2.5 6 0 3.5 2.5 6 0M3 14c2.5-2.5 3.5 2.5 6 0s3.5 2.5 6 0 3.5 2.5 6 0"/>',
 places:'<path d="M12 22s7-6 7-13a7 7 0 1 0-14 0c0 7 7 13 7 13Z"/><circle cx="12" cy="9" r="2"/>',
 routes:'<path d="M4 19c0-8 16 1 16-10 0-6-9-6-14-3"/><circle cx="4" cy="19" r="2"/><circle cx="5" cy="6" r="2"/>',
 cube:'<path d="M12 2 3.5 7v10l8.5 5 8.5-5V7L12 2Zm0 10 8.5-5M12 12 3.5 7m8.5 5v10"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m12 4 3.4 11-3.4-2.2L8.6 15 12 4Z" fill="currentColor" stroke-width=".5"/>',
 plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
 fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/><circle cx="12" cy="12" r="2"/>',
 play:'<path d="m8 5 12 7-12 7z" fill="currentColor" stroke-linejoin="round"/>',
 pause:'<path d="M9 5v14m6-14v14" stroke-width="3"/>',restart:'<path d="M4 11a8 8 0 1 1 3 7m-3-12v5h5"/>',
 left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',book:'<path d="M12 19V6m0 0c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/>'
};
function icon(name){return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';}
const footprintMarker=icon('steps');
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
const map=$('map'),canvas=$('atlas'),ctx=canvas.getContext('2d');
const mapSceneImage=$('map-scene-image'),mapSceneMotion=$('map-scene-motion');
const waterSurface=$('water-surface'),waterContext=waterSurface.getContext('2d');
const liveTrail=$('live-trail'),liveContext=liveTrail.getContext('2d'),walker=$('live-walker');
const relief=new Image();
relief.onload=()=>paint();
relief.src='./relieve.webp?v=31';
const regionSelect=$('region-select'),modelPanel=$('model-panel'),arrival=$('arrival');
const progress=$('progress'), phase=$('phase'), group=$('group-dialog'), markerLayer=$('markers');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fabricMotion=createFabricMotion($('map-scene-fabric'),mapSceneImage);
const miniMotion=$('mini-motion'),waterMotion=$('water-motion');
const miniMotionKey='huellas-mini-motion',waterMotionKey='huellas-water-motion';
try{
  miniMotion.checked=localStorage.getItem(miniMotionKey)!=='off';
  waterMotion.checked=localStorage.getItem(waterMotionKey)!=='off';
}catch{}
function syncMiniMotion(){
  map.classList.toggle('mini-motion-off',!miniMotion.checked);
  syncFabricMotion();
}
function syncFabricMotion(){
  fabricMotion.setActive(miniMotion.checked&&!modelPanel.hidden&&!document.hidden&&!modelPanel.classList.contains('mini-offscreen'));
}
miniMotion.addEventListener('change',()=>{
  syncMiniMotion();
  try{localStorage.setItem(miniMotionKey,miniMotion.checked?'on':'off');}catch{}
});
syncMiniMotion();
const scene=$('scene-image');
const last=events.length-1;
const speedOptions=[1,1.5,2,.75];
const camera={x:34.78,y:32.14,s:1};
let w=0,h=0,pixelRatio=1,fitScale=1,selected=0,furthest=0,playing=false,speedIndex=0,travel=null,wait=0,raf=0,cameraFrame=0;
let markerCache=new Map();
let waterFrame=0,lastWaterTime=-Infinity,waterInView=true;
let mode='route',region=null,locality=null,discovery=null,filter='all';
let stopAtArrival=false,arrivalPaused=false;
let modelPosition=null,routeSamples=[],markerBounds=[],atlasLabelBounds=[];
const discoveryButtons=new Map();
const seenDiscoveries=new Set();
const answeredDiscoveries=new Map();
try {
  const stored=JSON.parse(localStorage.getItem('huellas-curiosidades')||'[]');
  for(const item of discoveries)if(stored.includes(item.id))seenDiscoveries.add(item.id);
}catch{}
const savedCameras={};
const regionButtons=new Map();
const placeButtons=new Map();
const placeSelect=$('place-select');
for(const places of placeLayers.values())for(const item of places){
  const button=document.createElement('button');
  button.type='button';button.className='marker place-marker';
  button.textContent=item.short||item.name;
  if(item.kind){button.dataset.kind=item.kind;button.setAttribute('aria-label',item.name);}
  button.addEventListener('click',()=>chooseRegion(region,false,item));
  placeButtons.set(item.id,button);
}
const isMobile=matchMedia('(max-width: 700px)');
regionSelect.add(new Option('Todas las regiones',''));
for(const item of regions){
  regionSelect.add(new Option(item.name,item.id));
  const button=document.createElement('button');
  button.type='button';button.className='marker region-marker';button.textContent=item.name;
  button.addEventListener('click',()=>chooseRegion(item,true));
  regionButtons.set(item.id,button);
}
for(const item of discoveries){
  const button=document.createElement('button');
  button.type='button';button.className='marker discovery-marker '+item.type;
  button.setAttribute('aria-label',item.name);button.title=item.name;
  button.innerHTML=icon(item.type);
  button.addEventListener('click',()=>chooseDiscovery(item,true));
  discoveryButtons.set(item.id,button);
}
for(const item of discoveryTypes){
  const button=document.createElement('button');
  button.type='button';button.textContent=item.label;
  button.setAttribute('aria-pressed',String(item.id===filter));
  button.addEventListener('click',()=>{
    filter=item.id;
    for(const control of $('discovery-filters').children)control.setAttribute('aria-pressed',String(control===button));
    if(discovery&&!visibleDiscovery(discovery))chooseRegion(region);
    else paint();
  });
  $('discovery-filters').append(button);
}
updateDiscoveries();
$('progress-total').textContent=events.length;
progress.max=last;
phases.forEach((label,index)=>phase.add(new Option(label,index)));
const point=([lon,lat])=>[(lon-camera.x)*aspect*camera.s+w/2,(camera.y-lat)*camera.s+h*.46];
function appendRing(target,points){
  points.forEach((coord,index)=>{
    const [x,y]=point(coord);
    if(index===0)target.moveTo(x,y);
    else target.lineTo(x,y);
  });
}
function trace(points){
  ctx.beginPath();appendRing(ctx,points);
}
function shape(target,polygons){
  for(const polygon of polygons)for(const ring of polygon){
    appendRing(target,ring);target.closePath();
  }
}
// Trace shared edges once so adjacent regions use one consistent dash pattern.
const routeBorders=new Map();
for(const {outline} of regions){
  outline.forEach((from,index)=>{
    const to=outline[(index+1)%outline.length];
    const key=[from.join(','),to.join(',')].sort().join('/');
    routeBorders.set(key,[from,to]);
  });
}
function drawRouteBorders(){
  ctx.save();ctx.beginPath();
  for(const edge of routeBorders.values())appendRing(ctx,edge);
  ctx.lineWidth=4.4;ctx.strokeStyle='#faf4d9db';ctx.stroke();
  ctx.setLineDash([6,3]);ctx.lineWidth=2;ctx.strokeStyle='#303c2d';ctx.stroke();
  ctx.restore();
}
function drawRegions(){
  ctx.setLineDash([4,3]);ctx.lineWidth=1.3;
  for(const item of regions){
    const active=region===item;
    trace(item.outline);ctx.closePath();
    ctx.fillStyle=item.color+(active?'42':'16');
    ctx.strokeStyle=active?'#213c33':'#4c604eb5';
    ctx.fill();ctx.stroke();
  }
  ctx.setLineDash([]);
  if(!region||region.precision)return;
  ctx.save();
  trace(region.outline);ctx.closePath();ctx.clip();
  for(const [index,item] of (placeLayers.get(region.id)||[]).entries()){
    if(!item.outline.length)continue;
    trace(item.outline);ctx.closePath();
    ctx.fillStyle=locality===item?region.color+'60':index%2===0?'#f6f0cc35':'#32493913';
    ctx.fill();
    ctx.setLineDash([2,3]);
    ctx.lineWidth=locality===item?1.8:1.05;
    ctx.strokeStyle=locality===item?'#315448':'#3c504f9e';
    ctx.stroke();
  }
  ctx.restore();
}
// Render the Mediterranean and the inland lakes separately, using the observed
// coastline/lake masks rather than coloring any land pixels with the water layer.
let waterMaskCache=null;
let waterGrain=null;
function waterSeed(x,y){
  const n=Math.imul(x^0x935d,2246822519)^Math.imul(y^0x617b,3266489917);
  return ((n^(n>>>15))>>>0)/4294967296;
}
function waterMasks(){
  const key=[w,h,camera.x,camera.y,camera.s].join('/');
  if(waterMaskCache?.key===key)return waterMaskCache;
  const sea=new Path2D(),coast=new Path2D(),lakes=[];
  sea.rect(0,0,w,h);
  for(const polygon of physicalLand){
    appendRing(coast,polygon[0]);coast.closePath();
    appendRing(sea,polygon[0]);sea.closePath();
  }
  for(const polygon of physicalLakes){
    const path=new Path2D();
    shape(path,[polygon]);
    const affine=polygon[0].map(point);
    const left=Math.max(0,Math.min(...affine.map(p=>p[0]))),right=Math.min(w,Math.max(...affine.map(p=>p[0])));
    const top=Math.max(0,Math.min(...affine.map(p=>p[1]))),bottom=Math.min(h,Math.max(...affine.map(p=>p[1])));
    if(right>left&&bottom>top)lakes.push({path,left,right,top,bottom});
  }
  return waterMaskCache={key,sea,coast,lakes};
}
function waterTexture(c){
  if(!waterGrain){
    const tile=document.createElement('canvas'),tc=tile.getContext('2d');
    tile.width=tile.height=144;
    const pixels=tc.createImageData(144,144);
    for(let y=0;y<144;y++)for(let x=0;x<144;x++){
      // Integer harmonics keep tile edges seamless. Fine undulations and broad
      // bands combine with restrained speckle instead of repeated wave icons.
      const scan=2*Math.PI*(y*5+x*2)/144;
      const cross=2*Math.PI*(y*3-x*5)/144;
      const broad=Math.sin(2*Math.PI*(y+x)/144);
      const d=Math.sin(scan+.66*Math.sin(cross))*.50+Math.sin(cross)*.18+broad*.13+(waterSeed(x,y)-.5)*.35;
      const i=(y*144+x)*4;
      pixels.data[i]=d>0?211:12; pixels.data[i+1]=d>0?238:46; pixels.data[i+2]=d>0?229:65;
      pixels.data[i+3]=Math.floor(Math.abs(d)*43);
    }
    tc.putImageData(pixels,0,0);waterGrain=tile;
  }
  return c.createPattern(waterGrain,'repeat');
}
function waterMaterial(c,area,lake=false){
  const {left,top,right,bottom}=area,dx=right-left,dy=bottom-top;
  const g=c.createLinearGradient(left,top+dy*.86,right,top+dy*.18);
  if(lake){
    g.addColorStop(0,'#46787b');g.addColorStop(.54,'#62949a');g.addColorStop(1,'#80aaa8');
  }else{
    g.addColorStop(0,'#487988');g.addColorStop(.38,'#487987');g.addColorStop(.72,'#65969d');g.addColorStop(1,'#87aea9');
  }
  c.fillStyle=g;c.fillRect(left,top,dx,dy);
  const texture=waterTexture(c);
  if(texture){
    c.save();c.translate(-((camera.x*camera.s*aspect)%144),((camera.y*camera.s)%144)-144);
    c.fillStyle=texture;c.globalAlpha=lake?.67:.85;
    c.fillRect(left-144,top-144,dx+288,dy+288);c.restore();
  }
}
function drawSeaBase(){
  waterMaterial(ctx,{left:0,top:0,right:w,bottom:h});
}
function drawWaterEdges(){
  const {sea,coast,lakes}=waterMasks();
  ctx.save();ctx.clip(sea,'evenodd');ctx.lineJoin='round';
  const shelves=Math.min(30,Math.max(8,camera.s*.039));
  for(const [scale,color] of [[1,'#acd1b322'],[.7,'#a7cfb638'],[.42,'#a9d4be49'],[.21,'#bce0c354']]){
    ctx.lineWidth=shelves*scale;ctx.strokeStyle=color;ctx.stroke(coast);
  }
  ctx.restore();
  ctx.lineWidth=.7;ctx.strokeStyle='#41666a90';ctx.stroke(coast);
  for(const area of lakes){
    ctx.save();ctx.clip(area.path,'evenodd');waterMaterial(ctx,area,true);
    const shelf=Math.min(11,Math.max(3,camera.s*.018));
    ctx.lineJoin='round';ctx.strokeStyle='#abd3b86b';ctx.lineWidth=shelf;ctx.stroke(area.path);
    ctx.strokeStyle='#c7e1bf7b';ctx.lineWidth=shelf*.36;ctx.stroke(area.path);ctx.restore();
    ctx.lineWidth=.7;ctx.strokeStyle='#446f71bd';ctx.stroke(area.path);
  }
}
function drawWaterStreaks(c,area,time,lake=false){
  const {left,top,right,bottom}=area;
  const stepX=lake?20:w<700?44:37,stepY=lake?9:w<700?17:14;
  // Phase and distribution are based on fixed map offsets and deterministic
  // noise. Gentle oscillation changes the glints, not the whole water mass.
  const ox=-(camera.x*camera.s*aspect)%stepX,oy=(camera.y*camera.s)%stepY;
  const nx=Math.floor(-camera.x*camera.s*aspect/stepX),ny=Math.floor(camera.y*camera.s/stepY);
  const passes=Array.from({length:5},()=>new Path2D());
  for(let row=Math.floor((top-oy)/stepY)-1;row<Math.ceil((bottom-oy)/stepY)+1;row++){
    for(let i=Math.floor((left-ox)/stepX)-1;i<Math.ceil((right-ox)/stepX)+1;i++){
      const a=waterSeed(i+nx,row+ny),b=waterSeed(i+31+nx,row-17+ny);
      const cellX=i*stepX+ox,cellY=row*stepY+oy;
      if(b<.19)continue;
      const phase=(cellY+ny*stepY)*.045+(cellX+nx*stepX)*.021-time*(lake?1.12:1.28)+2*a;
      const crest=Math.sin(phase),shine=.5+.5*Math.sin(phase+.85+b*2);
      const x=cellX+(a-.5)*stepX*.9+Math.cos(phase)*(lake?4.8:8.3);
      const y=cellY+(b-.5)*stepY*.85+crest*(lake?2.2:4);
      const len=(lake?6:9)+shine*(lake?7:13)+a*(lake?3:10);
      const rise=(b-.5)*(lake?2:3.9)+crest*(lake?1.6:2.6);
      const group=Math.round(b*4);
      const path=passes[group];
      path.moveTo(x,y);path.bezierCurveTo(x+len*.26,y-rise*.4,x+len*.69,y+rise*.55,x+len,y+rise);
    }
  }
  c.lineCap='round';
  c.strokeStyle='#173e5352';c.lineWidth=1;
  c.stroke(passes[1]);
  c.strokeStyle='#e5f4ed';c.lineWidth=lake?1.12:1.05;
  for(let group=2;group<passes.length;group++){
    c.globalAlpha=.29+.20*(.5+.5*Math.sin(time*.88+group*2.09));
    c.stroke(passes[group]);
  }
  c.globalAlpha=1;
}
function stopWaterAnimation(){
  cancelAnimationFrame(waterFrame);
  waterFrame=0;
}
function waterTick(now){
  waterFrame=0;
  drawWaterMotion(now);
}
function drawWaterMotion(now=performance.now(),force=false){
  if(!w||!h||!waterInView||document.hidden){stopWaterAnimation();return;}
  const animate=waterMotion.checked;
  if(force||(animate&&now-lastWaterTime>=52)){
    const c=waterContext, {sea,lakes}=waterMasks();
    c.setTransform(pixelRatio,0,0,pixelRatio,0,0);c.clearRect(0,0,w,h);
    // The map setting governs the effect. System reduced motion picks the gentler speed.
    const time=animate?now*(reduced.matches?.00072:.001):0;
    c.save();c.clip(sea,'evenodd');drawWaterStreaks(c,{left:0,top:0,right:w,bottom:h},time);c.restore();
    for(const area of lakes){
      c.save();c.clip(area.path,'evenodd');drawWaterStreaks(c,area,time,true);c.restore();
    }
    lastWaterTime=now;
  }
  if(!animate)stopWaterAnimation();
  else if(!waterFrame)waterFrame=requestAnimationFrame(waterTick);
}
waterMotion.addEventListener('change',()=>{
  try{localStorage.setItem(waterMotionKey,waterMotion.checked?'on':'off');}catch{}
  drawWaterMotion(performance.now(),true);
});
const legMetrics=new WeakMap();
function metricsForLeg(line){
  let metrics=legMetrics.get(line);
  if(!metrics){
    const lengths=line.slice(1).map(([x,y],i)=>Math.hypot(x-line[i][0],y-line[i][1]));
    const screenDistance=line.slice(1).reduce((sum,[x,y],i)=>sum+Math.hypot((x-line[i][0])*aspect,y-line[i][1]),0);
    metrics={lengths,total:lengths.reduce((a,b)=>a+b,0),screenDistance};
    legMetrics.set(line,metrics);
  }
  return metrics;
}
function routePosition(line,ratio){
  const {lengths,total}=metricsForLeg(line);
  let remaining=total*ratio;
  for(let i=0;i<lengths.length;i++){
    if(remaining<=lengths[i] || i===lengths.length-1){
      const [x,y]=line[i],[endX,endY]=line[i+1];
      const t=lengths[i]?Math.min(1,remaining/lengths[i]):0;
      return {xy:[x+(endX-x)*t,y+(endY-y)*t],angle:Math.atan2(y-endY,(endX-x)*aspect),i};
    }
    remaining-=lengths[i];
  }
}
const sandalPrint=new Path2D('M-.8 .6C-1.8-.4-2-2.5-1.1-3.3C.1-4.1 1.8-3.7 1.8-2.2C1.9-.7 1 .2 .8 .8ZM-.8 1.4Q0 1.1 .9 1.6Q1.4 3.6 .1 3.7Q-1.2 3.6-.8 1.4Z');
function foot(x,y,angle,size,color,target=ctx){
  target.save();target.translate(x,y);target.rotate(angle+Math.PI/2);target.scale(size,size);target.fillStyle=color;
  for(const [dx,dy,tilt] of [[-2,1,-.24],[2,-2,.24]]){
    target.save();target.translate(dx,dy);target.rotate(tilt);
    target.beginPath();target.ellipse(0,-.8,1.13,1.64,0,0,Math.PI*2);target.fill();
    target.beginPath();target.ellipse(0,1.34,.78,.59,0,0,Math.PI*2);target.fill();target.restore();
  }
  target.restore();
}
function eventHistoricalRegion(item){
  if(item.art===3)return regions.find(e=>e.id==='egipto');
  if(item.art===9)return regions.find(e=>e.id==='samaria');
  return null;
}
$('open-historical-context').onclick=()=>{
  const area=eventHistoricalRegion(events[selected]);
  if(!area)return;
  changeMode('regions');chooseRegion(area,true);
};
function historicalArea(){
  return mode==='route'?eventHistoricalRegion(events[travel?.index??selected]):region?.precision?region:null;
}
function drawHistoricZones(area,showLabels){
  const layers=placeLayers.get(area.id)||[];
  ctx.save();trace(area.outline);ctx.closePath();ctx.clip();
  for(const spot of layers){
    if(!spot.outline.length)continue;
    trace(spot.outline);ctx.closePath();
    ctx.fillStyle=spot===locality?'#9cab6955':'#8c9b6825';
    ctx.strokeStyle='#4f5b50c7';ctx.lineWidth=1.12;ctx.setLineDash([3,4]);ctx.fill();ctx.stroke();
  }
  ctx.setLineDash([]);
  if(showLabels){
    for(const spot of layers){
      const [x,y]=point(spot.coords);
      if(x<20||x>w-20||y<82||y>h-70)continue;
      ctx.save();
      ctx.font=spot.kind==='zone'?'600 11px system-ui':'11px system-ui';
      const label=spot.short||spot.name;
      const f=ctx.measureText(label).width;
      const lx=Math.min(w-f-8,Math.max(8,x+8));
      const b={x:lx-3,y:y-16,width:f+6,height:20};
      if(atlasLabelBounds.some(q=>areaOverlap(q,b)>0)){ctx.restore();continue;}
      atlasLabelBounds.push(b);
      if(spot.kind!=='zone'){
        ctx.beginPath();ctx.arc(x,y,2.4,0,Math.PI*2);ctx.fillStyle='#542c39';ctx.fill();
      }
      ctx.strokeStyle='#f7f1ddbf';ctx.lineWidth=2.5;ctx.lineJoin='round';
      ctx.strokeText(label,lx,y-4);
      ctx.fillStyle=spot.kind==='zone'?'#39513d':'#472e36';ctx.fillText(label,lx,y-4);
      ctx.restore();
    }
  }
  ctx.restore();
}
// Fine mineral grain follows map coordinates and blends with the elevation raster.
let mineralPattern;
function drawMineralGrain(){
  const detail=Math.min(1,Math.max(0,camera.s/fitScale-1));
  if(!detail)return;
  if(!mineralPattern){
    const tile=document.createElement('canvas');
    tile.width=tile.height=128;
    const brush=tile.getContext('2d');
    const grains=brush.createImageData(128,128);
    for(let y=0;y<128;y++)for(let x=0;x<128;x++){
      const i=(y*128+x)*4;
      const fleck=waterSeed(x,y)*.6+waterSeed((x>>1),(y>>1))*.4;
      const value=Math.round(255*fleck);
      grains.data.set([value,value,value,255],i);
    }
    brush.putImageData(grains,0,0);
    mineralPattern=ctx.createPattern(tile,'repeat');
  }
  const scale=Math.max(.25,camera.s/650);
  const [x,y]=point([35,32]);
  ctx.save();
  ctx.translate(x,y);ctx.scale(scale,scale);
  ctx.fillStyle=mineralPattern;ctx.globalCompositeOperation='soft-light';
  ctx.globalAlpha=.22*detail;
  ctx.fillRect(-x/scale,-y/scale,w/scale,h/scale);ctx.restore();
}
function drawAtlas(){
  atlasLabelBounds=[];
  ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
  drawSeaBase();
  ctx.save();
  ctx.beginPath();shape(ctx,physicalLand);ctx.clip('evenodd');
  ctx.fillStyle='#c9bc94';ctx.fillRect(0,0,w,h);
  if(relief.complete&&relief.naturalWidth){
    const [left,bottom,right,top]=terrainBounds;
    const [rx,ry]=point([left,top]);
    ctx.drawImage(relief,rx,ry,(right-left)*aspect*camera.s,(top-bottom)*camera.s);
  }
  drawMineralGrain();
  const historic=historicalArea();
  if(historic?.id==='egipto'&&typeof egyptNileLines!=='undefined'){
    ctx.save();
    ctx.lineJoin=ctx.lineCap='round';
    // The agricultural corridor is a geographic tint, not a historic border.
    for(const line of egyptNileLines){trace(line);ctx.strokeStyle='#88976325';ctx.lineWidth=Math.min(31,Math.max(8,camera.s*.06));ctx.stroke();}
    ctx.restore();
  }
  if(mode==='regions')drawRegions();
  else drawRouteBorders();
  if(historic&&(mode==='regions'||camera.s>=fitScale*1.12))drawHistoricZones(historic,mode==='route');
  if(typeof egyptNileLines!=='undefined'&&historic?.id==='egipto'){
    ctx.save();
    for(const line of egyptNileLines){trace(line);ctx.strokeStyle='#5289589f';ctx.lineWidth=5.5;ctx.stroke();ctx.strokeStyle='#3b7782';ctx.lineWidth=1.85;ctx.stroke();}
    ctx.restore();
  }
  ctx.restore();
  drawWaterEdges();
  for(const river of [jordan,jordanSouth]){
    trace(river);ctx.strokeStyle='#55858b';ctx.lineWidth=1.16;ctx.stroke();
  }
  for(const [name,lon,lat,type,rotation] of atlasLabels){
    if(mode==='regions'&&type==='region')continue;
    const terrain=type==='mountain'||type==='desert';
    if(terrain&&mode!=='regions')continue;
    const [x,y]=point([lon,lat]);
    if(x<-150||x>w+150||y<0||y>h)continue;
    if(w<510&&type==='city')continue;
    if(terrain&&(x<35||x>w-35||y<40||y>h-40))continue;
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.textAlign='center';
    ctx.letterSpacing=type==='region'?'2px':type==='water'?'.6px':'0px';
    ctx.font=type==='water'?(name==='Mar Mediterráneo'?(w<510?'italic 15px Georgia':'italic 25px Georgia'):'italic 13px Georgia'):type==='region'?'700 11px system-ui':'11px system-ui';
    if(terrain)ctx.font=w<510?'italic 11px Georgia':'italic 13px Georgia';
    ctx.fillStyle=type==='water'?'#234b57':type==='desert'?'#624426':terrain?'#35402d':type==='region'?'#374836':'#344238';
    ctx.strokeStyle='#eef0d49f';ctx.lineWidth=2.2;ctx.lineJoin='round';
    const textWidth=ctx.measureText(name).width;
    const labelBounds={x:x-textWidth/2-4,y:y-(type==='city'?4:17),width:textWidth+8,height:22};
    if((terrain||historic&&mode==='route')&&atlasLabelBounds.some(label=>areaOverlap(label,labelBounds)>0)){
      ctx.restore();continue;
    }
    atlasLabelBounds.push(labelBounds);
    if(type==='city'){ctx.beginPath();ctx.arc(0,0,2,0,Math.PI*2);ctx.fill();ctx.fillText(name,0,13);}
    else {ctx.strokeText(name,0,0);ctx.fillText(name,0,0);}
    ctx.restore();
  }
}
function drawRoute(){
  routeSamples=[];
  const spacing=Math.max(13,Math.min(22,camera.s/22));
  for(let pass=0;pass<2;pass++){
    legs.forEach((line,index)=>{
      const done=index<furthest;
      if(done!==Boolean(pass))return;
      const length=metricsForLeg(line).screenDistance*camera.s;
      if(length<17)return;
      const count=Math.min(350,Math.floor(length/spacing));
      for(let n=1;n<=count;n++){
        const t=n/(count+1);
        const {xy,angle}=routePosition(line,t),[x,y]=point(xy);
        if(x>=-10&&x<=w+10&&y>=-10&&y<=h+10){
          routeSamples.push([x,y]);
          const fresh=index===furthest-1;
          foot(x,y,angle,fresh ? 1.12 : pass ? .96 : .84,fresh?'#a45b29':pass?'#8d5427':'#655b3f99');
        }
      }
    });
  }
}
function paintTravel(){
  liveContext.setTransform(pixelRatio,0,0,pixelRatio,0,0);
  liveContext.clearRect(0,0,w,h);
  walker.hidden=mode!=='route'||!travel;
  if(walker.hidden)return;
  const line=legs[travel.index];
  const {xy,angle,i}=routePosition(line,travel.amount);
  const [x,y]=point(xy);
  const narrow=w<700;
  const visible=point=>point[0]>-18&&point[0]<w+18&&point[1]>-18&&point[1]<h+18;
  const tangentSpan=.5/travel.steps;
  const behind=point(routePosition(line,Math.max(0,travel.amount-tangentSpan)).xy);
  const ahead=point(routePosition(line,Math.min(1,travel.amount+tangentSpan)).xy);
  const heading=Math.hypot(ahead[1]-behind[1],ahead[0]-behind[0])>.01?Math.atan2(ahead[1]-behind[1],ahead[0]-behind[0]):angle;
  walker.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+(heading+Math.PI/2)+'rad)';
  liveContext.lineCap='round';liveContext.lineJoin='round';
  liveContext.beginPath();
  liveContext.moveTo(...point(line[0]));
  for(let step=1;step<=i;step++)liveContext.lineTo(...point(line[step]));
  liveContext.lineTo(x,y);
  liveContext.strokeStyle='#fff6db';
  liveContext.lineWidth=narrow?5.6:4.5;
  liveContext.stroke();
  liveContext.strokeStyle='#ae5c27';
  liveContext.lineWidth=narrow?2.4:1.8;
  liveContext.stroke();
  const count=travel.steps;
  for(let step=1;step<=count;step++){
    const ratio=step/(count+1);
    if(ratio>travel.amount)break;
    const stepAt=routePosition(line,ratio);
    const coords=point(stepAt.xy);
    if(!visible(coords))continue;
    const side=step%2===0?1:-1;
    liveContext.save();
    liveContext.translate(...coords);liveContext.rotate(stepAt.angle+Math.PI/2);
    liveContext.translate(side*2.5,0);liveContext.scale(side*(narrow?1.2:1),narrow?1.2:1);
    liveContext.fillStyle='#693a23';
    liveContext.fill(sandalPrint);
    liveContext.restore();
  }
}
function groupMarkers(){
  const positions=events.map((item,i)=>({i,p:point([item.lon,item.lat])}));
  const groups=[];
  for(const item of positions){
    const close=groups.find(entry=>Math.hypot(item.p[0]-entry[0].p[0],item.p[1]-entry[0].p[1])<(w<500?29:27));
    if(close)close.push(item);else groups.push([item]);
  }
  return groups;
}
function areaOverlap(a,b){
  return Math.max(0,Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x))
    *Math.max(0,Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y));
}
function mapBox(el,padding=0){
  return {x:el.offsetLeft-padding,y:el.offsetTop-padding,width:el.offsetWidth+padding*2,height:el.offsetHeight+padding*2};
}
function layoutArrival(controls,anchor){
  const width=arrival.offsetWidth,height=arrival.offsetHeight;
  const x=(map.clientWidth-width)/2;
  const preferred=Math.max(35,Math.min(105,h*.14));
  const bottom=Math.min(h-height-8,controls[0].y-height-6);
  let best=null;
  // Center the title, then choose a strip with room for both the title and the route.
  for(let y=9;y<=bottom;y+=4){
    const box={x,y,width,height};
    if(areaOverlap(box,anchor)||controls.some(control=>areaOverlap(box,control)))continue;
    let steps=0;
    for(const [px,py] of routeSamples){
      if(px>x-5&&px<x+width+5&&py>y-5&&py<y+height+5&&++steps>=12)break;
    }
    let score=Math.abs(y-preferred)*.72+steps*1.6;
    for(const marker of markerBounds)score+=areaOverlap(box,marker)*.012;
    for(const label of atlasLabelBounds)score+=areaOverlap(box,label)*.008;
    if(!best||score<best.score)best={...box,score};
  }
  if(!best){arrival.hidden=true;return null;}
  arrival.style.setProperty('--arrival-y',best.y+'px');
  return best;
}
function layoutModel(){
  const [x,y]=point([events[selected].lon,events[selected].lat]);
  const visible=mode==='route'&&!travel&&camera.s>fitScale*1.24&&x>=13&&x<=w-13&&y>=20&&y<=h-51;
  modelPanel.hidden=arrival.hidden=!visible;
  map.classList.toggle('at-stop',visible);
  if(!visible){modelPosition=null;syncFabricMotion();return;}
  const width=Math.min(246,h*.51,Math.max(142,w*.47)),height=Math.round(width*.72);
  const candidateOffsets=[
    [30,25],[-width-30,25],[30,-height-23],[-width-30,-height-23],
    [-width/2,-height-34],[-width/2,34],[42,-height/2],[-width-42,-height/2]
  ];
  const bound=(value,max)=>Math.max(8,Math.min(max-8,value));
  const controls=[$('player'),map.querySelector('.map-tools'),map.querySelector('.compass'),$('scale')].map(el=>mapBox(el,4));
  const anchor={x:x-23,y:y-23,width:46,height:46};
  const caption=layoutArrival(controls,anchor);
  if(caption)controls.push({x:caption.x-4,y:caption.y-4,width:caption.width+8,height:caption.height+8});
  let best=null;
  for(const [dx,dy] of candidateOffsets){
    const card={x:bound(x+dx,w-width),y:bound(y+dy,h-height),width,height};
    let penalty=areaOverlap(card,anchor)*50;
    for(const control of controls)penalty+=areaOverlap(card,control)*22;
    for(const marker of markerBounds)penalty+=areaOverlap(card,marker)*12;
    for(const label of atlasLabelBounds)penalty+=areaOverlap(card,label)*2.5;
    for(const [px,py] of routeSamples)if(px>card.x-5&&px<card.x+width+5&&py>card.y-5&&py<card.y+height+5)penalty+=44;
    penalty+=Math.hypot(x-card.x-width/2,y-card.y-height/2)*.36;
    if(!best||penalty<best.penalty)best={...card,penalty};
  }
  const {x:left,y:top}=best;
  modelPanel.style.width=width+'px';modelPanel.style.height=height+'px';
  modelPanel.style.transform='translate('+left+'px,'+top+'px)';
  const geometryChanged=!modelPosition||best.width!==modelPosition.width||best.height!==modelPosition.height;
  modelPosition=best;
  if(geometryChanged){sizeSceneMotion(mapSceneMotion,modelPosition,mapSceneImage);fabricMotion.size(modelPosition);syncFabricMotion();}
  refreshModel();
}
function refreshModel(){
  if(!modelPosition||modelPanel.hidden)return;
  const item=miniScenes.get(events[selected].art);
  if(!item||mapSceneImage.dataset.src===item.src)return;
  delete modelPanel.dataset.ready;
  mapSceneMotion.replaceChildren();
  fabricMotion.prepare(null);
  delete mapSceneMotion.dataset.label;
  modelPanel.dataset.motion=item.motion;
  mapSceneImage.dataset.src=item.src;
  mapSceneImage.src=item.src;
}
mapSceneImage.addEventListener('load',()=>{
  const current=miniScenes.get(events[selected].art);
  if(!current||!mapSceneImage.naturalWidth||mapSceneImage.dataset.src!==current.src)return;
  // El número se deriva del archivo asociado al ID estable, no del orden mostrado.
  const number=Number(current.src.match(/(\d+)\.webp$/)[1]);
  if(modelPosition)sizeSceneMotion(mapSceneMotion,modelPosition,mapSceneImage);
  const recipe=sceneMotion[number];
  renderSceneMotion(mapSceneMotion,recipe,mapSceneImage.src);
  fabricMotion.prepare(recipe?.fabric);
  fabricMotion.size(modelPosition);
  syncFabricMotion();
  modelPanel.dataset.ready='true';
});
mapSceneImage.addEventListener('error',()=>delete modelPanel.dataset.ready);
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
    modelPanel.classList.toggle('mini-offscreen',!entry.isIntersecting);
    waterInView=entry.isIntersecting;
    drawWaterMotion(performance.now(),true);
    syncFabricMotion();
  }).observe(map);
}
document.addEventListener('visibilitychange',()=>{
  syncFabricMotion();
  drawWaterMotion(performance.now(),true);
});
function drawRegionLabels(){
  for(const item of regions){
    const button=regionButtons.get(item.id);
    if(!button.parentNode)markerLayer.append(button);
    const [x,y]=point(item.label);
    button.hidden=item===region||x<32||x>w-32||y<36||y>h-25;
    button.classList.toggle('active',item===region);
    button.setAttribute('aria-pressed',String(item===region));
    button.style.left=x+'px';button.style.top=y+'px';
  }
}
function drawPlaceLabels(){
  const items=region?placeLayers.get(region.id)||[]:[];
  for(const [id,button] of placeButtons)if(!items.some(item=>item.id===id))button.remove();
  const occupied=[];
  const ordered=items.slice().sort((a,b)=>Number(b===locality)-Number(a===locality));
  for(const item of ordered){
    const button=placeButtons.get(item.id);
    if(!button.parentNode)markerLayer.append(button);
    const [x,y]=point(item.coords);
    const radius=Math.min(88,Math.max(24,(item.short||item.name).length*3+10));
    button.hidden=x<19||x>w-19||y<41||y>h-24||occupied.some(other=>
      Math.abs(other.y-y)<23&&Math.abs(other.x-x)<other.radius+radius);
    button.setAttribute('aria-pressed',String(item===locality));
    button.classList.toggle('active',item===locality);
    button.style.left=Math.max(radius,Math.min(w-radius,x))+'px';
    button.style.top=y+'px';
    if(!button.hidden)occupied.push({x,y,radius});
  }
}
function drawMarkers(){
  markerBounds=[];
  const keep=new Map();
  const labels=[];
  const groups=groupMarkers().sort((a,b)=>Number(b.some(x=>x.i===selected))-Number(a.some(x=>x.i===selected)));
  for(const members of groups){
    const anchor=members.find(item=>item.i===selected)||members[0], [x,y]=anchor.p;
    if(x<13||x>w-13||y<12||y>h-62)continue;
    const ids=members.map(item=>item.i),key=ids.join(','),name=events[anchor.i].place;
    const isSelected=anchor.i===selected;
    const width=Math.min(name.length*6.7+11,172);
    const occupied=sign=>groups.some(other=>{
      if(other===members)return false;
      const [otherX,otherY]=other[0].p,distance=(otherX-x)*sign;
      return Math.abs(otherY-y)<15&&distance>7&&distance<width+31;
    });
    const rightBlocked=x+width+23>w-9||occupied(1);
    const flip=rightBlocked&&x-width-23>9&&!occupied(-1);
    let btn=markerCache.get(key);
    if(!btn){
      btn=document.createElement('button');btn.type='button';
      btn.className='marker';
      btn.innerHTML='<span class="marker-dot"></span><span class="marker-name"></span>';
      btn.addEventListener('click',()=>openStops(ids));
      markerLayer.append(btn);
    }
    const labelX=x+(flip?-1:1)*(name.length*2.9+20);
    const obstructed=(rightBlocked&&!flip)||labels.some(a=>Math.abs(a.y-y)<19&&Math.abs(a.x-labelX)<(a.width+width)/2+5);
    markerBounds.push({x:x-16,y:y-17,width:32,height:34});
    if(!obstructed||isSelected){
      labels.push({x:labelX,y,width});
      markerBounds.push({x:labelX-width/2-4,y:y-13,width:width+8,height:26});
    }
    const nearby=ids.length-1;
    const label=nearby?name+' y '+nearby+(nearby===1?' parada cercana':' paradas cercanas'):name+' · '+events[anchor.i].title;
    btn.className='marker'+(isSelected?' active':'')+(flip?' flip':'')+(obstructed?' compact':'');
    btn.style.left=x+'px';btn.style.top=y+'px';
    if(btn.getAttribute('aria-label')!==label){btn.setAttribute('aria-label',label);btn.title=label;}
    const dot=btn.firstChild;
    if(!dot.firstElementChild)dot.innerHTML=footprintMarker;
    if(btn.lastChild.textContent!==name)btn.lastChild.textContent=name;
    keep.set(key,btn);
  }
  for(const [key,btn] of markerCache)if(!keep.has(key))btn.remove();
  markerCache=keep;
}
function paint(){
  if(!w||!h)return;
  drawAtlas();
  if(mode==='route'){drawRoute();drawMarkers();}
  else {drawRegionLabels();drawPlaceLabels();drawDiscoveryMarkers();}
  layoutModel();
  paintTravel();
  drawWaterMotion(performance.now(),true);
  const km=camera.s<400?25:camera.s<900?10:5;
  $('scale').style.width=Math.max(21,km*camera.s/111)+'px';$('scale').textContent=km+' km';
}
function openMapEvent(index){jump(index);}
function openStops(ids){
  halt();
  if(ids.length===1){openMapEvent(ids[0]);return;}
  $('group-stops').replaceChildren(...ids.map(index=>stopButton(index,()=>{group.close();openMapEvent(index);})));
  group.showModal();
}
function stopButton(index,action){
  const btn=document.createElement('button'),number=document.createElement('span');
  btn.type='button';btn.className='stop';btn.setAttribute('aria-current',String(index===selected));
  number.textContent=index+1;
  btn.append(number,events[index].title);
  btn.addEventListener('click',action);
  return btn;
}
function catholicPassageUrl(citation){
  const [book,chapter]=citation.trim().split(/\s+/);
  const slug={Mateo:'nuevo-testamento-mateo',Marcos:'marcos',Lucas:'lucas',Juan:'juan',Hechos:'hechos-apostoles'}[book];
  return 'https://www.conferenciaepiscopal.es/biblia/'+slug+'/#cap'+chapter.match(/^\d+/)[0];
}
function showEvent(){
  const item=events[selected];
  phase.value=item.phase;
  $('event-index').textContent='Parada '+(selected+1);
  $('event-location').textContent=item.place;
  $('event-title').textContent=item.title;
  scene.alt=illustrations[item.art-1];
  const imagePath=art=>'./estampas/'+String(art).padStart(2,'0')+'.webp';
  scene.src=imagePath(item.art);
  if(events[selected+1])new Image().src=imagePath(events[selected+1].art);
  $('focus-scene').setAttribute('aria-label','Enfocar parada: '+item.title);
  $('arrival-place').textContent=item.place;
  $('arrival-title').textContent=item.title;
  refreshModel();
  $('open-historical-context').hidden=!eventHistoricalRegion(item);
  $('scene').setAttribute('aria-label','Ampliar ilustración: '+item.title);
  $('story-body').scrollTop=0;
  $('event-description').textContent=item.description;
  const company=episodeCompany[item.art];
  $('event-company').hidden=!company;
  $('event-company-text').textContent=company||'';
  $('event-note').hidden=!item.note;
  $('event-note').textContent=item.note||'';
  $('event-links').replaceChildren(...item.links.map(([caption])=>{
    const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';
    a.href=catholicPassageUrl(caption);
    a.innerHTML=icon('book');a.append(caption);
    a.setAttribute('aria-label','Leer '+caption+' en una pestaña nueva');
    return a;
  }));
  const list=$('stops');
  const restoreFocus=list.contains(document.activeElement);
  list.replaceChildren(...events.flatMap((event,index)=>{
    if(event.phase!==item.phase)return [];
    const li=document.createElement('li');
    li.append(stopButton(index,()=>{jump(index);}));
    return [li];
  }));
  const active=list.querySelector('[aria-current="true"]');
  if(restoreFocus&&active)active.focus({preventScroll:true});
  if(active){
    const offset=active.getBoundingClientRect().top-list.getBoundingClientRect().top;
    if(offset<0||offset+active.offsetHeight>list.clientHeight)list.scrollTop+=offset;
  }
  $('prev').disabled=selected===0;$('next').disabled=selected===last;
  $('progress-index').textContent=selected+1;progress.value=selected;progress.setAttribute('aria-valuetext',item.title);
  updatePlay();
}
function select(index,follow=false){
  selected=Math.max(0,Math.min(last,index));furthest=selected;
  showEvent();paint();
  if(follow)focusStop();
}
function fit(){
  cancelAnimationFrame(cameraFrame);
  camera.x=w<580?34.82:34.72;camera.y=32.20;camera.s=fitScale;
  paint();
}
function resize(){
  const {width,height}=map.getBoundingClientRect();
  if(width<1||height<1)return;
  const firstSize=!w||!h;
  const wasFit=Math.abs(camera.s-fitScale)<.1;
  w=width;h=height;
  pixelRatio=Math.min(devicePixelRatio||1,2);
  canvas.width=waterSurface.width=liveTrail.width=Math.round(w*pixelRatio);
  canvas.height=waterSurface.height=liveTrail.height=Math.round(h*pixelRatio);
  fitScale=Math.min(w/(2.68*aspect),(h-86)/2.54);
  // Start at Belén without an initial jump. «Ver mapa completo» still opens the atlas.
  if(firstSize&&mode==='route')focusStop(true);
  else if(wasFit)fit();
  else paint();
  refreshModel();
}
function animateCamera(target,duration=590){
  cancelAnimationFrame(cameraFrame);
  if(reduced.matches){Object.assign(camera,target);paint();return;}
  const start=performance.now(),from={...camera};
  function shift(now){
    const t=Math.min(1,(now-start)/duration);
    const ease=t*t*(3-2*t);
    camera.x=from.x+(target.x-from.x)*ease;
    camera.y=from.y+(target.y-from.y)*ease;
    camera.s=from.s*(target.s/from.s)**ease;
    paint();
    if(t<1)cameraFrame=requestAnimationFrame(shift);
  }
  cameraFrame=requestAnimationFrame(shift);
}
function stopCamera(index){
  const item=events[index];
  const localScale=Math.min(w/.52,h/.40,1550);
  return {x:item.lon,y:item.lat,s:Math.max(fitScale*1.7,localScale)};
}
function focusStop(immediate=false){
  const target=stopCamera(selected);
  if(immediate){
    cancelAnimationFrame(cameraFrame);
    Object.assign(camera,target);
    paint();
  }else{
    animateCamera(target,selected<2?850:590);
  }
}
function stopHoldTime(){
  const speed=speedOptions[speedIndex];
  if(selected===0)return Math.max(1850,2850/speed);
  if(selected===1)return Math.max(4200,6200/speed);
  return Math.max(2400,4400/speed);
}
function legCamera(line,from,to){
  let west=Infinity,east=-Infinity,north=-Infinity,south=Infinity;
  for(const [lon,lat] of line){
    west=Math.min(west,lon);east=Math.max(east,lon);
    north=Math.max(north,lat);south=Math.min(south,lat);
  }
  const left=28,right=w-(w<700?44:52);
  const top=w<700?77:84,bottom=h-$('player').offsetHeight-23;
  const breathingRoom=reduced.matches?.87:.76;
  const scale=Math.min(
    Math.max(45,right-left)/(Math.max(.1,east-west)*aspect),
    Math.max(65,bottom-top)/Math.max(.1,north-south),
    Math.min(from.s,to.s)*breathingRoom
  );
  return {
    x:(west+east)/2-(left+right-w)/(2*aspect*scale),
    y:(north+south)/2+((top+bottom)/2-h*.46)/scale,
    s:scale
  };
}
const narrator=new Audio();
const voiceOn=$('voice-on'),listenStop=$('listen-stop');
let spokenIndex=-1,voiceToken=0;
try{voiceOn.checked=localStorage.getItem('huellas-voz')!=='off';}catch{}
function pauseVoice(){
  voiceToken++;
  narrator.onended=null;
  narrator.pause();
  listenStop.textContent='Escuchar relato';
}
function speakStop(onFinish){
  pauseVoice();
  const token=voiceToken;
  if(spokenIndex!==selected||narrator.ended||narrator.error){
    narrator.src='./narracion/'+String(narrationNumber.get(events[selected].art)).padStart(2,'0')+'.mp3';
    spokenIndex=selected;
  }
  $('voice-status').textContent='';
  listenStop.textContent='Pausar relato';
  narrator.onended=()=>{
    if(token!==voiceToken)return;
    pauseVoice();
    if(onFinish)onFinish();
  };
  narrator.play().catch(()=>{
    if(token!==voiceToken)return;
    halt();
    $('voice-status').textContent='Audio en pausa. Toca Escuchar relato para intentarlo de nuevo.';
  });
}
function finishStop(){
  if(selected===last||stopAtArrival){
    arrivalPaused=selected!==last;
    halt();return;
  }
  wait=setTimeout(walk,voiceOn.checked?500:stopHoldTime());
}
listenStop.onclick=()=>{
  const wasSpeaking=!narrator.paused;
  halt();
  if(!wasSpeaking)speakStop(null);
};
voiceOn.onchange=()=>{
  try{localStorage.setItem('huellas-voz',voiceOn.checked?'on':'off');}catch{}
  if(!playing||travel)return;
  clearTimeout(wait);
  if(voiceOn.checked)speakStop(finishStop);
  else{pauseVoice();finishStop();}
};
function updatePlay(){
  const mode=playing?'pause':selected===last?'restart':'play';
  $('play').firstElementChild.innerHTML=icon(mode);
  $('play-text').textContent=playing?'Pausar':selected===last?'Reiniciar':arrivalPaused?'Continuar':'Reproducir';
}
function halt(){
  pauseVoice();
  playing=false;clearTimeout(wait);cancelAnimationFrame(raf);updatePlay();
}
function walk(){
  if(!playing)return;
  if(selected===last){halt();return;}
  if(!travel){
    cancelAnimationFrame(cameraFrame);
    const line=legs[selected],distance=metricsForLeg(line).screenDistance;
    const from={...camera},to=stopCamera(selected+1);
    const wide=distance<.004?{...from}:legCamera(line,from,to);
    const zoomSpan=Math.max(0,Math.log(Math.max(from.s,to.s)/wide.s));
    const duration=Math.max(3000,Math.min(5300,3000+distance*1250+zoomSpan*260));
    const steps=Math.min(128,Math.max(1,Math.round(distance*wide.s/10)));
    travel={index:selected,amount:0,elapsed:0,duration,from,wide,to,steps};
    layoutModel();
    paintTravel();
  }
  let previous=null,lastMapPaint=-Infinity;
  function advance(now){
    if(!playing||!travel)return;
    if(previous!==null)travel.elapsed+=Math.min(95,Math.max(0,now-previous))*speedOptions[speedIndex];
    previous=now;
    const phase=Math.min(1,travel.elapsed/travel.duration);
    travel.amount=avanceEnMarcha(phase);
    if(phase>=1){
      Object.assign(camera,travel.to);
      arrive();
      return;
    }
    const view=camaraEnMarcha(travel.from,travel.wide,travel.to,phase);
    const changed=view.x!==camera.x||view.y!==camera.y||view.s!==camera.s;
    if(changed&&now-lastMapPaint>=(w<700?31:22)){
      Object.assign(camera,view);
      paint();
      lastMapPaint=now;
    }else paintTravel();
    raf=requestAnimationFrame(advance);
  }
  raf=requestAnimationFrame(advance);
}
function arrive(){
  travel=null;
  // Already centered on the next stop; no second zoom or recentering snap.
  select(selected+1);
  if(voiceOn.checked)speakStop(finishStop);
  else finishStop();
}
function jump(index){
  spokenIndex=-1;
  arrivalPaused=false;halt();travel=null;select(index,true);
}
$('play').addEventListener('click',()=>{
  if(playing){halt();return;}
  if(selected===last&&!(spokenIndex===last&&narrator.currentTime>0&&!narrator.ended)){travel=null;select(0,true);}
  const resumeWalk=arrivalPaused;
  arrivalPaused=false;playing=true;updatePlay();
  if(voiceOn.checked&&!travel&&!resumeWalk){speakStop(finishStop);return;}
  if(!travel&&selected===0&&map.classList.contains('at-stop'))wait=setTimeout(walk,stopHoldTime());
  else walk();
});
$('speed').addEventListener('click',()=>{
  speedIndex=(speedIndex+1)%speedOptions.length;
  $('speed').textContent=String(speedOptions[speedIndex]).replace('.',',')+'×';
  $('speed').setAttribute('aria-label','Cambiar velocidad, actual '+$('speed').textContent);
});
$('stop-mode').onclick=()=>{
  stopAtArrival=!stopAtArrival;
  $('stop-mode').setAttribute('aria-pressed',String(stopAtArrival));
};
$('prev').onclick=()=>jump(selected-1);$('next').onclick=()=>jump(selected+1);
progress.oninput=()=>jump(Number(progress.value));
phase.onchange=()=>jump(events.findIndex(event=>event.phase===Number(phase.value)));
function openScene(){
  halt();
  $('scene-large').src=scene.src;
  $('scene-large').alt=scene.alt;
  $('scene-title').textContent=events[selected].title;
  $('scene-dialog').showModal();
}
$('scene').onclick=openScene;
for(const id of ['about','footer-about'])$(id).onclick=()=>{halt();$('about-dialog').showModal();};
function manualCamera(){
  if(playing||travel){halt();travel=null;}
}
function zoom(factor,x=w/2,y=h*.46){
  manualCamera();
  cancelAnimationFrame(cameraFrame);
  const old=camera.s;
  camera.s=Math.min(5500,Math.max(fitScale*.74,old*factor));
  camera.x+=(x-w/2)*(1/old-1/camera.s)/aspect;
  camera.y-=(y-h*.46)*(1/old-1/camera.s);
  paint();
}
$('zoom-in').onclick=()=>zoom(1.4);
$('zoom-out').onclick=()=>zoom(1/1.4);
$('fit').onclick=()=>{manualCamera();fit();};
function scrollToHeading(heading){
  const target=$(heading);
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
}
$('focus-scene').onclick=()=>{
  halt();travel=null;focusStop();scrollToHeading('view-title');
};
$('read-stop').onclick=()=>{
  halt();scrollToHeading('event-title');
};
map.addEventListener('wheel',event=>{
  if(event.target.closest('.player'))return;
  event.preventDefault();
  const bounds=map.getBoundingClientRect();
  zoom(Math.exp(-event.deltaY*.002),event.clientX-bounds.left,event.clientY-bounds.top);
},{passive:false});
const touches=new Map();
let dragged=false;
map.addEventListener('pointerdown',event=>{
  if(event.target.closest('button,.player,.map-diorama')||(event.pointerType==='mouse'&&event.button!==0))return;
  if(!touches.size)dragged=false;
  cancelAnimationFrame(cameraFrame);map.setPointerCapture(event.pointerId);
  touches.set(event.pointerId,[event.clientX,event.clientY]);
});
map.addEventListener('pointermove',event=>{
  const old=touches.get(event.pointerId);
  if(!old)return;
  const [oldX,oldY]=old,{clientX:x,clientY:y}=event;
  if(!dragged&&Math.hypot(x-oldX,y-oldY)<3&&touches.size===1)return;
  if(!dragged)manualCamera();
  dragged=true;map.classList.add('dragging');
  touches.set(event.pointerId,[x,y]);
  if(touches.size>1){
    const other=[...touches].find(([id])=>id!==event.pointerId)[1];
    const distance=Math.hypot(oldX-other[0],oldY-other[1]);
    if(distance>5){
      const bounds=map.getBoundingClientRect();
      zoom(Math.hypot(x-other[0],y-other[1])/distance,(x+other[0])/2-bounds.left,(y+other[1])/2-bounds.top);
    }
    return;
  }
  camera.x-=(x-oldX)/(camera.s*aspect);camera.y+=(y-oldY)/camera.s;
  camera.x=Math.max(32.0,Math.min(37.0,camera.x));camera.y=Math.max(30.0,Math.min(34.8,camera.y));
  paint();
});
function hitRoute(x,y){
  let best=13,index=-1;
  legs.forEach((line,i)=>{
    const count=Math.min(220,Math.max(8,Math.round(metricsForLeg(line).screenDistance*camera.s/10)));
    for(let n=1;n<=count;n++){
      const [px,py]=point(routePosition(line,n/(count+1)).xy),distance=Math.hypot(px-x,py-y);
      if(distance<best){best=distance;index=i+1;}
    }
  });
  if(index>=0)openMapEvent(index);
}
map.addEventListener('pointerup',event=>{
  if(!touches.delete(event.pointerId))return;
  if(!touches.size)map.classList.remove('dragging');
  if(!dragged){
    const bounds=map.getBoundingClientRect();
    const x=event.clientX-bounds.left,y=event.clientY-bounds.top;
    if(mode==='regions'){
      const lon=camera.x+(x-w/2)/(aspect*camera.s),lat=camera.y+(h*.46-y)/camera.s;
      const found=regionAt(lon,lat);
      if(found){
        const closeSite=found===region?(placeLayers.get(found.id)||[]).find(item=>item.kind==='site'&&Math.hypot((lon-item.coords[0])*aspect,lat-item.coords[1])*camera.s<12):null;
        const area=closeSite||(found===region?(placeLayers.get(found.id)||[]).find(item=>ringContains(lon,lat,item.outline)):null);
        chooseRegion(found,found!==region,area||null);
      }
    }else hitRoute(x,y);
  }
});
map.addEventListener('pointercancel',event=>{touches.delete(event.pointerId);if(!touches.size)map.classList.remove('dragging');});
function visibleDiscovery(item){return filter==='all'||item.type===filter;}
function updateDiscoveries(){
  $('discovery-count').textContent=seenDiscoveries.size+' de '+discoveries.length+' curiosidades';
}
function drawDiscoveryMarkers(){
  const regionSites=regions.flatMap(item=>{
    const button=regionButtons.get(item.id);
    if(button.hidden)return [];
    return [[...point(item.label),button.offsetWidth/2+17]];
  });
  for(const button of placeButtons.values()){
    if(button.isConnected&&!button.hidden)regionSites.push([button.offsetLeft,button.offsetTop,button.offsetWidth/2+17]);
  }
  const placed=[];
  for(const item of discoveries){
    const button=discoveryButtons.get(item.id);
    if(!button.parentNode)markerLayer.append(button);
    const [x,y]=point(item.coords);
    const available=visibleDiscovery(item)&&x>14&&x<w-14&&y>26&&y<h-24;
    button.hidden=!available;
    if(!available)continue;
    const close=(a,b)=>regionSites.some(([rx,ry,width])=>Math.abs(a-rx)<width&&Math.abs(b-ry)<26)
      ||placed.some(([px,py])=>Math.hypot(a-px,b-py)<27);
    let dx=x,dy=y;
    if(close(x,y)){
      const candidate=[[0,29],[28,-20],[-27,-20],[27,26],[-27,26],[0,-38]]
        .map(([u,v])=>[x+u,y+v]).find(([a,b])=>a>17&&a<w-17&&b>30&&b<h-23&&!close(a,b));
      if(candidate)[dx,dy]=candidate;
      else if(discovery!==item){button.hidden=true;continue;}
    }
    placed.push([dx,dy]);
    button.style.left=dx+'px';button.style.top=dy+'px';
    button.classList.toggle('active',discovery===item);
    button.classList.toggle('discovered',seenDiscoveries.has(item.id));
    button.setAttribute('aria-pressed',String(discovery===item));
  }
}
function chooseDiscovery(item,center){
  discovery=item;locality=null;
  $('place-select-wrap').hidden=true;
  region=regions.find(current=>current.id===item.region)||null;
  regionSelect.value=region?.id||'';
  seenDiscoveries.add(item.id);
  try{localStorage.setItem('huellas-curiosidades',JSON.stringify([...seenDiscoveries]));}catch{}
  updateDiscoveries();
  $('region-summary').hidden=$('region-episodes').hidden=true;
  $('discovery-card').hidden=false;
  $('discovery-place').textContent=item.place;
  $('discovery-name').textContent=item.name;
  $('discovery-fact').textContent=item.fact;
  const source=$('discovery-source');
  if(item.source){[source.textContent,source.href]=item.source;}
  else{
    source.textContent='Leer '+item.passage;
    source.href=catholicPassageUrl(item.passage);
  }
  const routeButton=$('discovery-stop');
  routeButton.hidden=!item.art;
  routeButton.onclick=()=>{changeMode('route');jump(events.findIndex(event=>event.art===item.art));};
  $('discovery-back').onclick=()=>chooseRegion(region);
  $('discovery-question').textContent=item.question;
  const options=$('discovery-options');
  const feedback=$('discovery-feedback');
  feedback.textContent=answeredDiscoveries.get(item.id)===item.answer?'¡Eso es! '+item.options[item.answer]+'.':'';
  options.replaceChildren(...item.options.map((choice,index)=>{
    const button=document.createElement('button');button.type='button';button.textContent=choice;
    if(answeredDiscoveries.get(item.id)===index)button.dataset.result='correct';
    button.onclick=()=>{
      const correct=index===item.answer;
      for(const btn of options.children)delete btn.dataset.result;
      feedback.textContent=correct?'¡Eso es! '+choice+'.':'Casi. Puedes probar otra opción.';
      button.dataset.result=correct?'correct':'retry';
      if(correct)answeredDiscoveries.set(item.id,index);
    };
    return button;
  }));
  $('region-body').scrollTop=0;
  if(center){
    animateCamera({x:item.coords[0],y:item.coords[1],s:Math.max(camera.s,fitScale*1.48)});
    if(isMobile.matches)$('discovery-card').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'nearest'});
  }else paint();
}
$('discover-random').onclick=()=>{
  const pool=discoveries.filter(item=>visibleDiscovery(item)&&item!==discovery);
  const unseen=pool.filter(item=>!seenDiscoveries.has(item.id));
  const candidates=unseen.length?unseen:pool;
  if(candidates.length)chooseDiscovery(candidates[Math.floor(Math.random()*candidates.length)],true);
};
function fitPlaces(item){
  const points=(placeLayers.get(item.id)||[]).map(place=>place.coords);
  if(points.length<2){
    const [x,y]=points[0]||item.label;
    animateCamera({x,y,s:Math.max(fitScale*1.55,Math.min(w/.85,h/.85))});
    return;
  }
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const west=Math.min(...xs),east=Math.max(...xs),south=Math.min(...ys),north=Math.max(...ys);
  const scale=Math.min((w-86)/(Math.max(.27,east-west)*aspect),(h-104)/Math.max(.24,north-south),1700);
  animateCamera({x:(west+east)/2,y:(north+south)/2,s:scale});
}
function chooseRegion(item,center=false,place=null){
  discovery=null;region=item;locality=place;
  $('region-summary').hidden=$('region-episodes').hidden=false;
  $('discovery-card').hidden=true;
  regionSelect.value=item?.id||'';
  const places=item?placeLayers.get(item.id)||[]:[];
  $('place-select-wrap').hidden=places.length===0;
  placeSelect.replaceChildren(new Option('Todos los lugares',''),...places.map(area=>new Option(area.name,area.id)));
  placeSelect.value=place?.id||'';
  $('region-location').textContent=place?(place.label||item.name):item?'Región histórica':'';
  $('region-name').textContent=place?.name||item?.name||'Regiones del siglo I';
  $('region-description').textContent=place
    ?(place.detail||(place.arts.length?'Episodios asociados con este lugar.':'Lugar de referencia dentro de la región.'))
    :item?.summary||'Toca una región para ver sus pueblos, ciudades y episodios.';
  const precision=$('region-precision');
  precision.hidden=!item?.precision;precision.textContent=item?.precision||'';
  const reference=$('region-reference');
  const historicalSource=place?.source||item?.source;
  reference.hidden=!historicalSource&&!item?.reference;
  if(historicalSource){[reference.textContent,reference.href]=historicalSource;}
  else if(item?.reference){
    const [name,passage]=item.reference;
    reference.textContent='Leer '+name;
    reference.href=catholicPassageUrl(passage);
  }
  const listing=$('region-episodes');
  listing.replaceChildren();
  if(item){
    for(const [index,event] of events.entries()){
      if(!(place?.arts||item.arts).includes(event.art))continue;
      const details=document.createElement('details'),summary=document.createElement('summary');
      const labels=document.createElement('span'),title=document.createElement('strong'),eventPlace=document.createElement('small');
      title.textContent=event.title;eventPlace.textContent=event.place;
      labels.append(title,eventPlace);summary.append(labels);summary.insertAdjacentHTML('beforeend',icon('chevron'));
      const description=document.createElement('p');description.textContent=event.description;
      const button=document.createElement('button');button.type='button';button.textContent='Ver en la trayectoria';
      button.onclick=()=>{changeMode('route');jump(index);};
      details.append(summary,description,button);listing.append(details);
    }
  }
  $('region-body').scrollTop=0;
  if(center&&place){
    const [x,y]=place.coords;
    animateCamera({x,y,s:Math.max(camera.s,Math.min(w/.29,h/.27,2100))});
  }else if(center&&item)fitPlaces(item);
  else if(center)fit();
  else paint();
}
function changeMode(next){
  if(next===mode)return;
  halt();travel=null;
  cancelAnimationFrame(cameraFrame);
  savedCameras[mode]={...camera};mode=next;
  markerLayer.replaceChildren();markerCache.clear();
  const browsing=next==='regions';
  voiceOn.parentElement.hidden=browsing;
  map.dataset.mode=next;
  markerLayer.setAttribute('aria-label',browsing?'Regiones y curiosidades':'Paradas del mapa');
  $('mode-route').setAttribute('aria-pressed',String(!browsing));
  $('mode-regions').setAttribute('aria-pressed',String(browsing));
  $('view-title').textContent=browsing?'Regiones del siglo I':'Trayectoria de Jesús';
  $('view-caption').textContent=browsing?'Toca una región o descubre una curiosidad':'De Belén al monte de los Olivos';
  $('player').hidden=browsing;
  $('view-head').dataset.mode=next;
  $('read-stop').hidden=browsing;
  $('route-panel').hidden=browsing;
  $('region-panel').hidden=!browsing;
  if(savedCameras[next]){Object.assign(camera,savedCameras[next]);paint();}
  else fit();
  refreshModel();
}
$('mode-route').onclick=()=>changeMode('route');
$('mode-regions').onclick=()=>changeMode('regions');
regionSelect.onchange=()=>chooseRegion(regions.find(item=>item.id===regionSelect.value)||null,true);
placeSelect.onchange=()=>{
  if(!region)return;
  chooseRegion(region,true,(placeLayers.get(region.id)||[]).find(item=>item.id===placeSelect.value)||null);
};
new ResizeObserver(resize).observe(map);
showEvent();
if('serviceWorker' in navigator && window.isSecureContext){
  const sw=navigator.serviceWorker;
  let controlled=Boolean(sw.controller), reloading=false;
  sw.addEventListener('controllerchange',()=>{
    if(controlled&&!reloading){reloading=true;location.reload();}
    controlled=true;
  });
  sw.register('./sw.js').then(registration=>{
    let lastCheck=Date.now();
    document.addEventListener('visibilitychange',()=>{
      if(document.visibilityState==='visible'&&Date.now()-lastCheck>60_000){
        lastCheck=Date.now();
        registration.update().catch(()=>{});
      }
    });
  }).catch(()=>{});
}
