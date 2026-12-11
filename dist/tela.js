/* Deform only mapped fabric in one source image.
 * No second sleeve, hand, or outline is drawn over the original.
 */
function fabricPixels(source,w,h,recipe){
  const selected=[];
  const ochre=recipe.palette==='ochre';
  const rust=recipe.palette==='rust';
  const clip=recipe.clip;
  function inCloth(x,y){
    if(!clip)return true;
    let inside=false;
    for(let a=0,b=clip.length-1;a<clip.length;b=a++){
      const [ax,ay]=clip[a],[bx,by]=clip[b];
      if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
    }
    return inside;
  }
  const eligible=new Uint8Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4,r=source[i],g=source[i+1],b=source[i+2];
    const dyed=rust?(r-g>39&&g-b>5&&r>55):ochre?(r-g>22&&g-b>8&&r>64):(b-r>14&&b-g>6&&g-r>2);
    eligible[i/4]=source[i+3]>246&&dyed&&inCloth(100*x/w,100*y/h)?1:0;
  }
  const fabric=i=>eligible[i/4]===1;
  const {x:cx,y:cy,rx,ry}=recipe;
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
    const u=(100*x/w-cx)/rx, v=(100*y/h-cy)/ry, d=u*u+v*v, i=(y*w+x)*4;
    if(d>=1||!fabric(i))continue;
    // A soft neighbourhood mask damps resampling around folds and colour boundaries.
    let neighbours=0;
    for(let vy=-2;vy<=2;vy++)for(let ux=-2;ux<=2;ux++){
      if(fabric(i+(vy*w+ux)*4))neighbours++;
    }
    const feather=Math.max(0,(neighbours/25-.55)/.45);
    const tone=rust?(source[i]-source[i+1]-35)/28:ochre?(source[i]-source[i+1]-19)/24:(source[i+2]-source[i]-12)/16;
    const gain=(1-d)*(1-d)*feather*feather*Math.min(1,tone);
    const phase=v*3.7+u*1.45;
    selected.push({x,y,i,gain,c:Math.cos(phase),s:Math.sin(phase)});
  }
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  return (target,phase)=>{
    const sin=Math.sin(phase),cos=Math.cos(phase);
    for(const p of selected){
      const {x,y,i,gain,c,s}=p, primary=sin*c+cos*s, lag=cos*c-sin*s,
        wave=.82*primary+.18*(2*primary*lag);
      const xx=clamp(x+wave*gain*recipe.dx*w/100,0,w-2.001);
      const yy=clamp(y+wave*gain*recipe.dy*h/100,0,h-2.001);
      const ix=Math.floor(xx),iy=Math.floor(yy),f=xx-ix,t=yy-iy;
      const j=(iy*w+ix)*4,j1=j+4,j2=j+w*4,j3=j2+4;
      const allowed=fabric(j)&&fabric(j1)&&fabric(j2)&&fabric(j3);
      const light=1+gain*recipe.light*(wave*.75+(cos*c-sin*s)*.25);
      for(let k=0;k<3;k++){
        const a=allowed?(source[j+k]*(1-f)+source[j1+k]*f)*(1-t)+(source[j2+k]*(1-f)+source[j3+k]*f)*t:source[i+k];
        target[i+k]=Math.round(a*light);
      }
    }
  };
}
function createFabricMotion(canvas,image){
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  let frame=0, enabled=false, change=null, target=null, since=0, painted=0;
  function setActive(on){
    const should=Boolean(on&&change);
    if(enabled===should)return;
    enabled=should;
    if(!enabled){
      cancelAnimationFrame(frame);frame=0;
      canvas.hidden=true;image.classList.remove('fabric-replaced');
      return;
    }
    since=performance.now();painted=since;
    change(target.data,0);ctx.putImageData(target,0,0);
    canvas.hidden=false;image.classList.add('fabric-replaced');
    frame=requestAnimationFrame(tick);
  }
  function tick(now){
    if(!enabled)return;
    if(now-painted>=39){
      change(target.data,now-since);
      ctx.putImageData(target,0,0);
      painted=now;
    }
    frame=requestAnimationFrame(tick);
  }
  function prepare(spec){
    setActive(false);change=null;
    if(!spec||!ctx||!image.naturalWidth)return;
    const w=Math.min(image.naturalWidth,448),h=Math.round(w*image.naturalHeight/image.naturalWidth);
    canvas.width=w;canvas.height=h;
    try{
      ctx.drawImage(image,0,0,w,h);
      const source=ctx.getImageData(0,0,w,h);
      target=ctx.createImageData(w,h);target.data.set(source.data);
      const regions=Array.isArray(spec)?spec:[spec];
      const motions=regions.map(region=>({paint:fabricPixels(source.data,w,h,region),period:region.seconds*1000,offset:region.phase||0}));
      change=(pixels,elapsed)=>{
        for(const {paint,period,offset} of motions)paint(pixels,.9+offset+elapsed/period*2*Math.PI);
      };
    }catch{
      // If this browser cannot sample the image, preserve the unaltered illustration.
      change=null;
    }
  }
  function size(panel){
    if(!image.naturalWidth||!panel)return;
    const scale=Math.min(panel.width/image.naturalWidth,panel.height/image.naturalHeight);
    canvas.style.width=(image.naturalWidth*scale).toFixed(2)+'px';
    canvas.style.height=(image.naturalHeight*scale).toFixed(2)+'px';
  }
  return {prepare,setActive,size};
}
