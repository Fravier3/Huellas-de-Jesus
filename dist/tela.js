/* The two opening scenes deform only the blue fabric in one source image.
 * No second sleeve, hand, or outline is drawn over the original.
 */
function fabricPixels(source,w,h,recipe){
  const selected=[];
  const blue=(data,i)=>{
    const r=data[i],g=data[i+1],b=data[i+2];
    return data[i+3]>246&&b-r>14&&b-g>6&&g-r>2;
  };
  const {x:cx,y:cy,rx,ry}=recipe;
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
    const u=(100*x/w-cx)/rx, v=(100*y/h-cy)/ry, d=u*u+v*v, i=(y*w+x)*4;
    if(d>=1||!blue(source,i))continue;
    // A soft neighbourhood mask damps resampling around folds and colour boundaries.
    let neighbours=0;
    for(let vy=-2;vy<=2;vy++)for(let ux=-2;ux<=2;ux++){
      if(blue(source,i+(vy*w+ux)*4))neighbours++;
    }
    const feather=Math.max(0,(neighbours/25-.55)/.45);
    const gain=(1-d)*(1-d)*feather*feather*Math.min(1,(source[i+2]-source[i]-12)/16);
    const phase=v*3.7+u*1.45;
    selected.push({x,y,i,gain,c:Math.cos(phase),s:Math.sin(phase)});
  }
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  return (target,phase)=>{
    const sin=Math.sin(phase),cos=Math.cos(phase);
    for(const p of selected){
      const {x,y,i,gain,c,s}=p, wave=sin*c+cos*s;
      const xx=clamp(x+wave*gain*recipe.dx*w/100,0,w-2.001);
      const yy=clamp(y+wave*gain*recipe.dy*h/100,0,h-2.001);
      const ix=Math.floor(xx),iy=Math.floor(yy),f=xx-ix,t=yy-iy;
      const j=(iy*w+ix)*4,j1=j+4,j2=j+w*4,j3=j2+4;
      const allowed=blue(source,j)&&blue(source,j1)&&blue(source,j2)&&blue(source,j3);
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
  let frame=0, enabled=false, period=0, change=null, target=null, since=0, painted=0;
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
    change(target.data,.9);ctx.putImageData(target,0,0);
    canvas.hidden=false;image.classList.add('fabric-replaced');
    frame=requestAnimationFrame(tick);
  }
  function tick(now){
    if(!enabled)return;
    if(now-painted>=39){
      change(target.data,.9+((now-since)/period)*2*Math.PI);
      ctx.putImageData(target,0,0);
      painted=now;
    }
    frame=requestAnimationFrame(tick);
  }
  function prepare(spec){
    setActive(false);change=null;
    if(!spec||!ctx||!image.naturalWidth)return;
    const w=Math.min(image.naturalWidth,280),h=Math.round(w*image.naturalHeight/image.naturalWidth);
    canvas.width=w;canvas.height=h;
    try{
      ctx.drawImage(image,0,0,w,h);
      const source=ctx.getImageData(0,0,w,h);
      target=ctx.createImageData(w,h);target.data.set(source.data);
      change=fabricPixels(source.data,w,h,spec);
      period=spec.seconds*1000;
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
