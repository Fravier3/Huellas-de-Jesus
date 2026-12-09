/* Actores SVG ligeros sobre la ilustración original. Se dibuja solo la parada visible. */
const miniSvgNs='http://www.w3.org/2000/svg';
function miniSvg(name,attributes={}){
  const element=document.createElementNS(miniSvgNs,name);
  for(const [key,value] of Object.entries(attributes))element.setAttribute(key,String(value));
  return element;
}
function miniSprite(source){
  const image=miniSvg('image',{href:source,x:0,y:0,width:100,height:100,preserveAspectRatio:'none'});
  image.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',source);
  return image;
}
function renderSceneMotion(layer,recipe,source){
  layer.classList.remove('mini-has-cutouts');
  if(!recipe){layer.replaceChildren();delete layer.dataset.label;return;}
  const defs=miniSvg('defs');
  const actors=[];
  const nativeTurns=[];
  for(const [i,fx] of recipe.effects.entries()){
    const {kind,d,x,y,dx=0,dy=0,r,rx,ry,angle=0,color='#fff5dc',width=1.5,seconds=3,delay=-i*.28}=fx;
    let actor;
    if(kind==='patch'){
      const id='actor-mask-'+i;
      const clip=miniSvg('clipPath',{id});
      clip.append(miniSvg('path',{d,'clip-rule':'evenodd'}));defs.append(clip);
      const cropped=miniSvg('g',{'clip-path':'url(#'+id+')'});
      cropped.append(miniSprite(source));
      actor=miniSvg('g');actor.append(cropped);
      if(fx.cutout){
        // Rotation around the fabric's seam. SVG coordinates keep the pivot stable on mobile.
        const pivot=miniSvg('g');
        const turn=miniSvg('animateTransform',{attributeName:'transform',type:'rotate',
          values:'0 '+x+' '+y+';'+angle+' '+x+' '+y+';0 '+x+' '+y,
          keyTimes:'0;0.48;1',calcMode:'spline',keySplines:'.44 0 .56 1;.44 0 .56 1',
          dur:seconds+'s',begin:'indefinite',repeatCount:'indefinite'});
        cropped.remove();pivot.append(cropped,turn);actor.append(pivot);
        nativeTurns.push([turn,delay]);
        actor.setAttribute('data-cutout','true');
      }
      actor.style.setProperty('--ax',x+'%');actor.style.setProperty('--ay',y+'%');
      actor.style.setProperty('--angle',angle+'deg');
    }else if(kind==='stream'){
      actor=miniSvg('path',{d,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round',pathLength:100});
    }else if(kind==='ripple'){
      actor=miniSvg('ellipse',{cx:x,cy:y,rx,ry,fill:'none',stroke:color,'stroke-width':width});
    }else if(kind==='glint'||kind==='drift'){
      let fill=color;
      if(fx.soft){
        const gradient=miniSvg('radialGradient',{id:'sprite-soft-'+i});
        gradient.append(miniSvg('stop',{offset:'0%', 'stop-color':color, 'stop-opacity':'.95'}),
          miniSvg('stop',{offset:'58%', 'stop-color':color, 'stop-opacity':'.65'}),
          miniSvg('stop',{offset:'100%', 'stop-color':color, 'stop-opacity':'0'}));
        defs.append(gradient);
        fill='url(#sprite-soft-'+i+')';
      }
      actor=miniSvg('circle',{cx:x,cy:y,r,fill});
    }else continue;
    actor.setAttribute('class','mini-actor actor-'+kind);
    actor.style.setProperty('--sx',dx+'%');actor.style.setProperty('--sy',dy+'%');
    actor.style.setProperty('--seconds',seconds+'s');actor.style.setProperty('--delay',delay+'s');
    actors.push(actor);
  }
  layer.dataset.label=recipe.label;
  layer.replaceChildren(defs,...actors);
  layer.classList.toggle('mini-has-cutouts',nativeTurns.length>0);
  for(const [turn,delay] of nativeTurns)turn.beginElementAt?.(delay);
}
function sizeSceneMotion(layer,panel,image){
  if(!image.naturalWidth||!image.naturalHeight)return;
  const scale=Math.min(panel.width/image.naturalWidth,panel.height/image.naturalHeight);
  layer.style.width=(image.naturalWidth*scale).toFixed(2)+'px';
  layer.style.height=(image.naturalHeight*scale).toFixed(2)+'px';
}
