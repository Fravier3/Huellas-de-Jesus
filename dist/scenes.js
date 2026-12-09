/* Small perspective models anchored to the active stop on the atlas. */
const sceneKinds = [
  'stable','presentation','egypt','nazareth','teachers','river','desert','wedding','well','synagogue',
  'nain','sermon','storm','springs','lazarus','zacchaeus','gate','supper','olives','crosses',
  'tomb','emmaus','shore','ascension','calling','apostles','mission','bread','water','tabor','magi','catch','matthew','bartimaeus','early-disciples'
];

const sceneLand = {
  grass:['#969467','#7c7a53','#918761','#bcb18a'],
  stone:['#b7a285','#8b7760','#c9b38e','#e9d4a6'],
  sand:['#dfae65','#bd8a50','#dba163','#f0d19a'],
  lake:['#477a82','#315861','#65919a','#9bbdc1'],
  night:['#5b6050','#444a40','#59634d','#8d8d6b']
};

function sceneRandom(seed){
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}

function mesh(){
  const faces=[];
  function face(points,color,shade=1,bias=0){faces.push({points,color,shade,bias});}
  function box(x,y,z,w,h,d,color){
    const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h;
    face([[a,t,c],[b,t,c],[b,t,e],[a,t,e]],color,1.12);
    face([[a,y,e],[b,y,e],[b,t,e],[a,t,e]],color,1);
    face([[a,y,c],[a,y,e],[a,t,e],[a,t,c]],color,.77);
    face([[b,y,e],[b,y,c],[b,t,c],[b,t,e]],color,.87);
    face([[b,y,c],[a,y,c],[a,t,c],[b,t,c]],color,.74);
  }
  function rings(x,y,z,rx,h,rz,color,profile=[[0,1],[1,0]],sides=9){
    const ring=([level,size])=>Array.from({length:sides},(_,i)=>{
      const a=i*2*Math.PI/sides;
      return [x+Math.cos(a)*rx*size,y+level*h,z+Math.sin(a)*rz*size];
    });
    for(let j=1;j<profile.length;j++){
      const below=ring(profile[j-1]),above=ring(profile[j]);
      for(let i=0;i<sides;i++){
        const n=(i+1)%sides;
        const shade=.91+.19*Math.cos((i+.5)*2*Math.PI/sides-1.7)+(j===profile.length-1?.09:0);
        face([below[i],below[n],above[n],above[i]],color,shade);
      }
    }
  }
  function oval(x,y,z,rx,h,rz,color){
    rings(x,y,z,rx,h,rz,color,[[0,.04],[.21,.79],[.53,1],[.8,.84],[1,.02]],8);
  }
  function cylinder(x,y,z,r,h,color,top=.86){
    rings(x,y,z,r,h,r,color,[[0,1],[.92,top],[1,top],[1,0]],8);
  }
  function beam(a,b,width,color){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];
    const side=Math.hypot(dx,dz)||1;
    const px=(dz||(!dx?1:0))/side*width/2,pz=-dx/side*width/2;
    const height=width/2*(1-Math.abs(dy)/(Math.hypot(dx,dy,dz)||1));
    if(height<.025&&Math.abs(dy)>.1&&Math.hypot(dx,dz)<.05){
      box(a[0],Math.min(a[1],b[1]),a[2],width,Math.abs(dy),width,color);return;
    }
    face([[a[0]-px,a[1]+height,a[2]-pz],[b[0]-px,b[1]+height,b[2]-pz],[b[0]+px,b[1]+height,b[2]+pz],[a[0]+px,a[1]+height,a[2]+pz]],color,1.1);
    face([[a[0]+px,a[1]-width/2,a[2]+pz],[b[0]+px,b[1]-width/2,b[2]+pz],[b[0]+px,b[1]+height,b[2]+pz],[a[0]+px,a[1]+height,a[2]+pz]],color,.81);
  }
  return {faces,face,box,rings,oval,cylinder,beam};
}

function buildScene(kind){
  const m=mesh(),random=sceneRandom(728),{face,box,oval,cylinder,rings,beam}=m;
  const limestone='#d4bc90',wood='#795035',stucco='#bd9970',trim='#ede0b6';
  const desert=kind==='desert'||kind==='egypt';
  const storm=kind==='storm';
  const lake=['storm','water','shore','calling','river','catch','early-disciples'].includes(kind);
  const terrain=desert?'sand':lake?'lake':kind==='olives'||kind==='magi'?'night':kind==='crosses'?'stone':'grass';

  function rock(x,z,w,height,y=0,color=limestone){
    rings(x,y,z,w,height,w*.73,color,[[0,.83],[.33,1],[.86,.67],[1,.11]],6);
  }
  function hill(x,z,w,height,color){
    rings(x,-.01,z,w,height,w*.68,color,[[0,1],[.16,.88],[.53,.62],[.82,.38],[1,0]],12);
  }
  function house(x,z,w=2.1,h=1.8,d=1.55,color=limestone){
    box(x,0,z,w,h,d,color);
    box(x,h,z,w+.12,.15,d+.12,trim);
    const front=z+d/2+.025,doorTop=h*.58;
    face([[x-.22,0,front],[x+.22,0,front],[x+.22,doorTop*.83,front],[x,doorTop,front],[x-.22,doorTop*.83,front]],'#684a35',.74,.47);
    for(const side of [-1,1]){
      const open=x+side*w*.32, sill=h*.55;
      face([[open-.11,sill,front],[open+.11,sill,front],[open+.11,sill+.24,front],[open-.11,sill+.24,front]],'#635244',.86,.45);
    }
    for(let row=.25;row<h-.13;row+=.29){
      const wallFace=z+d/2+.031,offset=Math.floor(row/.29)%2*.19;
      face([[x-w/2+.03,row,wallFace],[x+w/2-.03,row,wallFace],[x+w/2-.03,row+.019,wallFace],[x-w/2+.03,row+.019,wallFace]],color,.74,.26);
      for(let seam=-w/2+.12+offset;seam<w/2-.12;seam+=.40){
        if(Math.abs(seam)<.23&&row<h*.60)continue;
        face([[x+seam,row,wallFace],[x+seam+.014,row,wallFace],[x+seam+.014,row-.26,wallFace],[x+seam,row-.26,wallFace]],color,.79,.22);
      }
    }
  }
  function tree(x,z,s=1,olive=false){
    cylinder(x,0,z,.20*s,2.45*s,olive?'#796044':wood,.59);
    const color=olive?'#788757':'#566d37';
    for(const [dx,dz,y] of [[-.9,-.12,2.24],[.88,-.14,2.36],[.18,.7,2.30],[-.24,-.56,2.59]]){
      beam([x,1.23*s,z],[x+dx*s,y*s,z+dz*s],.14*s,wood);
      oval(x+dx*s,(y-.67)*s,z+dz*s,.93*s,1.43*s,.81*s,color);
    }
    oval(x,2.24*s,z,1.15*s,1.35*s,.95*s,olive?'#8f9b68':'#688445');
    for(let i=0;i<16;i++){
      const a=random()*Math.PI*2,r=.72+random()*.72;
      oval(x+Math.cos(a)*r*s,(2.52+random()*.41)*s,z+Math.sin(a)*r*.72*s,.30*s,.32*s,.29*s,i%3===0?'#9a9b54':color);
    }
  }
  function palm(x,z,s=1){
    cylinder(x,0,z,.12*s,2.55*s,'#a77b4d');
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,dx=Math.cos(a)*s,dz=Math.sin(a)*s;
      beam([x,2.7*s,z],[x+dx*.62,2.82*s,z+dz*.62],.24*s,'#64804b');
      beam([x+dx*.6,2.82*s,z+dz*.6],[x+dx*1.2,2.38*s,z+dz*1.2],.21*s,'#4e713e');
    }
  }
  function person(x,z,color='#c69d69',y=0,s=1,pose='stand',headwear=null){
    const lower=pose==='sit'?.3:pose==='kneel'?.21:0;
    const waist=y+(.48-lower)*s,shoulder=y+(.82-lower)*s;
    rings(x,y,z,.26*s,(.86-lower)*s,.19*s,color,[[0,1],[.45,1],[.82,.77],[1,.55]],9);
    const front=z+.155*s;
    beam([x-.19*s,shoulder,front],[x-.28*s,waist+.09*s,front+.05*s],.105*s,color);
    beam([x+.19*s,shoulder,front],[x+.23*s,pose==='reach'?shoulder+.035*s:waist+.08*s,front+.18*s],.105*s,color);
    oval(x+.23*s,pose==='reach'?shoulder+.015*s:waist+.055*s,front+.18*s,.064*s,.085*s,.059*s,'#b68159');
    oval(x,y+( .77-lower)*s,z,.15*s,.30*s,.14*s,'#b97e52');
    if(headwear){
      oval(x,y+(.94-lower)*s,z,.178*s,.20*s,.169*s,headwear);
      cylinder(x,y+(.96-lower)*s,z,.177*s,.055*s,'#b1914f',1);
    }else oval(x,y+(.94-lower)*s,z,.154*s,.16*s,.145*s,'#4d382b');
  }
  function people(count,r=2.35,x=0,z=.3){
    const clothes=['#b27b4a','#a55239','#d2bc8d','#627a72','#937755','#e1cf9e'];
    for(let i=0;i<count;i++){
      const a=(i/(count-1)-.5)*2.9;
      person(x+Math.sin(a)*r,z+Math.cos(a)*r*.74,clothes[i%clothes.length],0,.82+random()*.19);
    }
  }
  function animal(x,z,s=1,camel=false){
    const first=m.faces.length;
    const fur=camel?'#ae7542':'#9a825e';
    oval(x,.77*s,z,.80*s,.70*s,.35*s,fur);
    if(camel)oval(x-.08*s,1.06*s,z,.54*s,.71*s,.32*s,fur);
    for(const [dx,dz,tilt] of [[-.47,-.22,-.12],[.44,-.22,.12],[-.42,.23,.13],[.40,.23,-.10]]){
      const top=[x+dx*s,1.03*s,z+dz*s],knee=[x+(dx+tilt)*s,.45*s,z+dz*s];
      beam(top,knee,.129*s,fur);
      beam(knee,[x+(dx+tilt*1.45)*s,.02,z+dz*s],.105*s,'#9d703f');
    }
    const neckBase=[x+.47*s,1.10*s,z],neckTop=[x+.88*s,(camel?1.90:1.45)*s,z];
    beam(neckBase,neckTop,.28*s,fur);
    oval(x+1.04*s,neckTop[1]-.10*s,z,.29*s,.30*s,.19*s,fur);
    oval(x+1.21*s,neckTop[1]-.07*s,z,.12*s,.17*s,.15*s,wood);
    beam([x-.70*s,1.18*s,z],[x-.86*s,.67*s,z],.064*s,wood);
    if(camel)for(const face of m.faces.slice(first))face.camel=x;
  }
  function temple(synagogue=false){
    box(0,0,0,5.9,.24,3.6,limestone);
    box(0,.24,-.04,5.25,.25,3.2,trim);
    box(0,.46,-.45,4.67,2.8,2.14,synagogue?'#a89f89':limestone);
    box(0,.49,.64,.68,1.52,.06,'#5f4b35');
    for(const x of [-2.04,-1.22,-.41,.41,1.22,2.04]){
      box(x,.49,1.22,.49,.12,.47,trim);
      cylinder(x,.60,1.22,.18,2.33,trim,.75);
      box(x,2.92,1.22,.45,.16,.45,limestone);
    }
    box(0,3.08,-.08,5.1,.39,3.05,trim);
    const roof=synagogue?'#9e7859':'#c7a074';
    face([[-2.57,3.47,1.54],[2.57,3.47,1.54],[2.57,4.06,-.10],[-2.57,4.06,-.10]],roof);
    face([[-2.57,4.06,-.10],[2.57,4.06,-.10],[2.57,3.47,-1.70],[-2.57,3.47,-1.70]],roof,.82);
    face([[-2.57,3.47,1.54],[-2.57,4.06,-.10],[-2.57,3.47,-1.70]],roof,.79);
    face([[2.57,3.47,-1.70],[2.57,4.06,-.10],[2.57,3.47,1.54]],trim);
  }
  function tomb(open=true){
    hill(-.42,-.15,2.75,2.42,'#9d8669');
    box(-.14,0,.99,2.40,1.64,.88,limestone);
    face([[-.66,.04,1.448],[.38,.04,1.448],[.38,1.12,1.448],[-.14,1.46,1.448],[-.66,1.12,1.448]],'#39352b');
    const stone=open?1.26:-.14;
    const ring=Array.from({length:12},(_,i)=>[stone+.75*Math.cos(i*Math.PI/6),.73+.74*Math.sin(i*Math.PI/6),1.5]);
    face(ring,'#9b8261');
    face(ring.map(([x,y,z])=>[x+.07,y+.02,z+.1]),'#c2a886');
  }
  function jar(x,z,r=.24,y=0){
    rings(x,y,z,r,.69,r,'#b4774f',[[0,.63],[.23,1],[.65,1],[.84,.58],[1,.59]],9);
    cylinder(x,y+.67,z,r*.54,.022,'#62422e');
  }
  function boat(x,z,s=1,sail=true){
    const hull=[[-1.72,.14,0],[-.96,.14,-.57],[1.00,.14,-.53],[1.77,.15,0],[.99,.14,.57],[-1.0,.13,.57]];
    const rail=hull.map(([x,y,z])=>[x*1.09,y+.39,z*1.2]);
    const place=([dx,y,dz])=>[x+dx*s,y*s,z+dz*s];
    hull.forEach((corner,i)=>{
      const n=(i+1)%hull.length;
      face([corner,hull[n],rail[n],rail[i]].map(place),wood,i<3?.76:1.10);
    });
    face(rail.map(place),'#b88b59');
    for(const dx of [-.84,-.23,.47])box(x+dx*s,.52*s,z,.13*s,.083*s,.97*s,'#dec295');
    if(!sail){
      beam([x+.38*s,.54*s,z],[x+1.06*s,.24*s,z+1.07*s],.086*s,wood);
      return;
    }
    box(x,.55*s,z,.09*s,2.35*s,.09*s,'#725239');
    face([[x,2.79*s,z],[x+.04*s,.91*s,z],[x+1.31*s,1.09*s,z+.13*s]],'#dfd5b8');
    face([[x,2.79*s,z],[x-.04*s,.91*s,z],[x-1.11*s,1.13*s,z-.08*s]],'#b9ac8d');
  }
  function gate(){
    box(0,0,-.02,4.9,2.72,.65,limestone);
    box(0,0,.32,1.12,1.86,.026,'#584635');
    for(const x of [-2.45,2.45]){
      box(x,0,-.10,1.08,3.52,1.03,stucco);
      for(const dx of [-.38,.38])box(x+dx,3.52,-.1,.25,.31,1.05,trim);
    }
    for(let x=-1.8;x<=2.0;x+=.63)box(x,2.72,-.02,.30,.33,.64,trim);
  }
  function cross(x,y,z,h){
    box(x,y,z,.18,h,.19,'#765138');
    box(x,y+h*.69,z,h*.54,.17,.16,'#896043');
    box(x+.036,y+.12,z+.103,.015,h*.63,.014,'#b18a65');
  }
  function basket(x,z,y=0){
    rings(x,y,z,.29,.24,.23,'#a77e4e',[[0,.68],[.26,.82],[.88,1],[1,1]],10);
    for(const dx of [-.12,.08])oval(x+dx,y+.18,z,.14,.12,.13,'#ddae66');
  }
  function vessel(x,z,y=0,size=1){
    rings(x,y,z,.21*size,.48*size,.21*size,'#b38147',[[0,.65],[.38,1],[.77,.70],[.85,.88],[1,0]],10);
    oval(x,y+.43*size,z,.078*size,.15*size,.078*size,'#d6aa61');
  }
  function pathRibbon(x,z,length,width,color){
    face([[x-length/2,.025,z+width*.06],[x-length*.15,.026,z-width*.32],[x+length/2,.024,z-width*.16],[x+length/2,.024,z+width*.33],[x-length*.18,.024,z+width*.57],[x-length/2,.024,z+width*.39]],color);
  }
  function campfire(x,z){
    for(let i=0;i<7;i++){
      const a=i*Math.PI*2/7;
      rock(x+Math.cos(a)*.38,z+Math.sin(a)*.37,.13,.1);
    }
    rings(x,.05,z,.23,.62,.19,'#e88236',[[0,.72],[.35,1],[1,0]],7);
    rings(x,.07,z,.15,.40,.15,'#f4c381',[[0,.70],[.38,1],[1,0]],7);
  }

  switch(kind){
    case 'presentation':
      temple();
      person(-.68,2.08,'#708c87',.09,1.08);person(.36,1.82,'#e3cca4',.09,1.06,'reach');
      person(-1.48,1.82,'#784d4c',0,1);basket(-1.75,1.8);
      oval(.20,1.74,2.01,.145,.15,.119,'#f1dfba');
      break;
    case 'teachers':
      box(0,0,-1.57,6.24,2.45,.28,limestone);
      box(0,0,-.60,5.7,.23,3.2,trim);
      for(const x of [-2.6,-.9,.9,2.6]){
        cylinder(x,.24,-1.03,.18,2.47,trim);
        box(x,2.72,-1.03,.43,.13,.43,limestone);
      }
      for(const x of [-1.99,-1.20,.83,1.65,2.39])person(x,.65,'#b7906d',.23,1.04,'sit');
      person(-.19,1.01,'#cb9264',.23,.76,'reach');
      box(.12,.24,.78,.58,.31,.35,wood);
      break;
    case 'synagogue':
      temple(true);
      for(const x of [-1.82,-1.05,1.0,1.70])person(x,1.95,'#a97751',0,.88,'sit');
      person(.08,1.7,'#dfcaa6',0,1.07,'reach');
      break;
    case 'stable': {
      rock(-1.05,-.44,2.36,2.58,0,'#a88a68');
      box(-.26,0,.44,2.75,1.74,1.7,'#9b7c58');
      box(-.26,.03,1.31,1.95,1.29,.023,'#473a2d');
      box(-.25,1.74,.43,3.05,.20,1.90,'#856541');
      box(-.27,.10,1.66,.70,.27,.35,'#c09558');
      person(-.90,1.41,'#698275',0,.83);person(.43,1.30,'#b88250',0,.88);break;
    }
    case 'egypt':
      hill(-2.36,-1.21,2.42,.74,'#c2a071');house(-2.14,-.68,1.69,1.57,1.42,'#b29169');
      palm(2.83,-.77,1.02);palm(3.20,.21,.72);
      pathRibbon(.03,.78,7.5,1.28,'#d0ac74');
      animal(.28,.69,1.05);person(.10,.62,'#69838a',1.27,.70,'sit','#c6bc97');
      oval(.38,1.54,.83,.12,.23,.11,'#e2c69c');
      person(1.74,.90,'#be9866',.03,.98,'reach');
      break;
    case 'desert':
      hill(-2.50,-.9,2.45,1.62,'#c79254');hill(2,-.87,2.3,1.92,'#ce9a57');
      hill(.7,.78,2.6,.44,'#dca768');
      animal(-1.58,.67,.88,true);animal(.48,1.30,.71,true);
      person(1.91,.99,'#ddd3ad',.07,.94);
      break;
    case 'nazareth':
      house(-1.5,-.64,2.71,2.17,2.0,stucco);house(1.55,-1.16,1.86,1.57,1.73,limestone);
      tree(2.65,.51,.75,true);
      box(-.27,.34,1.05,1.45,.12,.52,wood);
      for(const x of [-.91,.37])for(const z of [.86,1.24])box(x,0,z,.08,.35,.10,wood);
      person(-.7,.74,'#b88b62',0,.98,'reach');person(.36,1.43,'#e2c590',0,.64);
      person(-1.56,1.33,'#7f9296');jar(-2.1,1.10);
      break;
    case 'nain': case 'wedding':
      house(-1.59,-.42,2.32,2.08,1.93);house(1.1,-.44,2.29,1.8,1.83,stucco);
      if(kind==='wedding'){
        for(let i=0;i<5;i++)jar(-1.45+i*.60,.98);
        jar(1.55,1.15);people(4,2.3,0,-.30);
      }else{
        pathRibbon(.0,.79,7.1,1.5,'#bca177');
        tree(2.68,.72,.65,true);
        box(.0,.38,1.2,1.65,.095,.61,'#b69258');
        oval(.04,.46,1.19,.53,.22,.25,'#d5c8a6');
        person(-.68,1.9,'#87768d',0,.89,'reach');
        person(1.25,1.21,'#e7d7b5',0,1.13,'reach');
        people(4,2.05,0,-.5);
      }
      break;
    case 'well':
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8;
        cylinder(Math.cos(a)*.71,0,Math.sin(a)*.71,.24,.61,limestone,.93);
      }
      cylinder(0,0,0,.60,.07,'#434746');
      box(-.78,.0,0,.10,1.81,.10,wood);box(.78,0,0,.10,1.81,.10,wood);
      box(0,1.79,0,1.61,.11,.11,wood);box(0,.62,0,.032,1.14,.032,'#cfb485');
      jar(.91,1.03);person(-1.63,.45,'#d0ba91');person(1.38,.49,'#6a807a');palm(-2.82,-.7,.8);
      break;
    case 'river':
      for(const x of [-2.7,2.7]){
        hill(x,-.8,1.66,.35,'#a4a16d');palm(x,-.43,.70);
        for(let i=0;i<7;i++)rock(x-.6+random()*1.2,random()*2.9-1.2,.12+random()*.14,.16);
      }
      person(-.55,.32,'#d7c6a1',-.16);person(.62,.04,'#9b704a',-.14);break;
    case 'early-disciples':
      hill(0,-.89,4.23,.57,'#c4ad7b');
      palm(-2.75,-.9,.83);
      for(const [x,z] of [[-2,.67],[-.92,.73],[.07,.89],[1.12,.92],[2.05,.77]]){
        rock(x,z,.25,.18,0,'#b19d75');
      }
      person(-1.15,-.08,'#d9bb81',.32,1.06,'reach');
      person(-.12,-.26,'#a37254',.45,1.02);
      person(1.03,-.29,'#eadcc1',.40,1.14,'reach');
      break;
    case 'storm': case 'water':
      boat(kind==='water'?-1.29:0,.09,1.14);
      if(kind==='water'){person(1.81,.5,'#ede4ca');person(.21,.18,'#9d6c4e');}
      else person(.31,.11,'#d9c9a2',.66);
      break;
    case 'shore': case 'calling':
      hill(0,-.98,4.45,.42,'#bba477');boat(-1.69,1.21,.79);boat(1.75,1.48,.63);
      if(kind==='shore')campfire(.85,-.59);
      people(kind==='calling'?4:7,1.98,0,-1.65);person(.28,-.53,'#dfcbaa',.17);break;
    case 'zacchaeus':
      house(2,-1.45,1.9,1.48,1.56);house(-2.45,-1.65,1.53,1.61,1.15,stucco);
      tree(-.46,-.01,1.26);
      person(.52,.47,'#b16b48',2.18,.82);
      person(-.29,1.35,'#e5d1a5',0,1.13);people(5,2.44,.39,-.24);
      break;
    case 'gate': gate();palm(-3.3,.62,.74);palm(3.44,.93,.79);animal(-.16,1.29,.67);person(-.29,1.26,'#e3d3ae',.90,.69);break;
    case 'supper':
      box(0,0,-1.42,5.6,2.64,.25,limestone);
      box(-2.69,0,-.22,.25,2.03,2.4,stucco);
      for(const x of [-1.9,0,1.9])box(x,1.1,-1.28,.31,.67,.04,'#79634a');
      for(const x of [-1.26,1.26])for(const z of [0,.85])box(x,0,z,.13,.49,.13,wood);
      box(0,.49,.43,3.35,.14,1.3,'#c7a26e');
      for(let i=0;i<5;i++)basket(-1.35+i*.65,.47,.63);
      person(0,-.53,'#f0d9ae',0,1.05,'sit');
      for(let i=0;i<6;i++){
        const x=-1.51+i*.60;
        person(x,-.51,i%2===0?'#ad7753':'#8f866a',0,.79,'sit');
        person(x,1.39,i%2===0?'#9a694b':'#b08f6a',0,.79,'sit');
      }
      break;
    case 'olives':
      tree(-2.39,-.44,.97,true);tree(2.25,-.74,1.02,true);tree(-.24,-1.95,.69,true);
      rock(-.75,1.08,.53,.33);person(.10,.97,'#d8cbaa',0,.64);break;
    case 'crosses':
      hill(0,-.12,4.31,.63,'#a79275');
      rock(-2.58,.8,.61,.30,.04,'#94826c');rock(2.23,.73,.58,.38,.04,'#b09b80');
      cross(-1.78,.36,.09,2.59);cross(0,.52,-.24,3.64);cross(1.78,.34,.09,2.58);
      break;
    case 'tomb':
      tomb();tree(2.77,-.66,.64,true);
      person(1.62,1.03,'#ece2c4',0,1.19);person(.52,1.96,'#ae654c',0,.91,'kneel');
      for(const x of [-2.7,2.64])rock(x,1.23,.35,.28);
      break;
    case 'lazarus':
      hill(.10,-.4,3.14,2.64,'#a18c73');
      box(.1,0,.95,2.21,1.35,.72,limestone);
      box(.1,.06,1.32,1.28,1.06,.045,'#463a30');
      person(.09,1.44,'#e5d9bd',0,1.02);
      for(let segment=.11;segment<.75;segment+=.12)
        box(.09,segment,1.58,.29,.027,.043,'#b5a58c');
      person(-1.26,1.90,'#e7cda6',0,1.16,'reach');
      person(1.82,1.56,'#816c7d',0,.85,'kneel');person(2.5,1.18,'#8d9a7c',0,.98);
      break;
    case 'springs':
      hill(-.35,-.71,3.38,2.83,'#988771');
      oval(-.28,.02,.90,2.29,.085,1.04,'#608580');
      rock(-2.32,.28,.66,1.20);tree(2.6,-.13,.74,true);person(-.68,1.31,'#ded0ae');person(.57,1.36,'#9a7553');
      break;
    case 'emmaus':
      house(2.31,-1.33,2.18,1.64,1.66);tree(-2.89,-.39,.85,true);
      pathRibbon(0,.62,8.5,1.8,'#c5a779');
      for(let i=0;i<3;i++)person(-1.07+i*.85,.70-i*.19,i===1?'#e9d7ae':'#a98463',.025,1.02);
      break;
    case 'mission':
      tree(-3.09,-.76,.86,true);house(2.91,-1.45,1.42,1.6,1.49,stucco);
      pathRibbon(0,.89,8.4,1.8,'#bda076');
      for(const [x,z] of [[-3.22,.48],[-2.75,.86],[-2.02,-.46],[-1.53,-.08],[-1.04,1.02],[-.55,1.4],[.24,.26],[.73,.62],[1.22,1.19],[1.71,1.57],[2.47,.22],[2.97,.60]]){
        person(x,z,'#ad8d63',.03,.91);
        beam([x+.24,.04,z+.25],[x+.3,.91,z+.24],.047,wood);
        box(x-.15,.31,z+.18,.15,.24,.12,'#9f7551');
      }
      person(-.91,-.48,'#eadab5',0,1.14,'reach');
      break;
    case 'ascension':
      hill(-.24,-.53,3.33,.91,'#a8a480');people(9,2.24,0,0);
      for(const [x,y,z] of [[-.78,2.15,-.53],[.44,2.26,-.46],[.02,2.13,.01],[-.02,2.23,-1.04]])
        oval(x,y,z,.75,.47,.47,'#dbe1cb');
      tree(2.61,-.91,.65,true);person(-.14,-.49,'#f7e4aa',2.52,1.22,'reach');
      break;
    case 'tabor':
      hill(0,-.54,3.41,1.63,'#afa482');rock(-1.98,.55,.63,.64,.2);rock(2.18,-.02,.62,.80,.2);
      person(-1.23,-.45,'#e1ca9d',1.0);person(1.18,-.39,'#c3b598',.99);
      person(0,-.54,'#fff1c8',1.61,1.15,'reach');
      for(const [x,z] of [[-1.15,1.37],[.0,1.58],[1.1,1.31]])person(x,z,'#ad896a',0,.89,'kneel');
      break;
    case 'sermon':
      hill(-.14,-1.13,3.78,.91,'#989e73');tree(2.98,-.68,.55,true);
      rock(-.30,-.44,.75,.35,.27);person(-.34,-.34,'#f0ddba',.58,1.19,'sit');
      people(12,2.81,0,.22);break;
    case 'apostles':
      hill(-.31,-.68,3.35,1.12,'#aaa47a');
      person(-.42,-.60,'#ebdaba',.92,1.20,'reach');
      people(12,2.37,-.03,.32);
      for(const [x,z] of [[-3,-.37],[2.9,.71]])rock(x,z,.44,.37,0,'#b7a182');
      break;
    case 'bread':
      hill(-.34,-.89,3.48,.67,'#a0a275');person(-.48,-.4,'#e8d7ad',.56,1.12,'reach');
      people(9,2.26,0,.16);
      for(const [x,z] of [[-1.65,.87],[-.81,1.58],[.02,1.66],[1.12,1.72],[1.91,1.03]])basket(x,z);
      for(const [x,z] of [[-2.14,.77],[.69,1.05],[2.23,.24]])person(x,z,'#9b7461',0,.82,'kneel');
      break;
    case 'magi':
      house(-.1,-1.04,4.82,2.24,1.71,'#ad865e');cylinder(-2.24,0,.74,.18,2.26,'#876145');
      person(-.71,.37,'#728b88',0,1.02,'sit');oval(-.52,.36,.63,.13,.28,.115,'#ecceb0');
      person(-2.31,1.31,'#824b4c',0,1.18,'kneel','#dabb83');
      box(-2.02,.01,1.67,.39,.24,.31,'#ab7c3a');box(-2.02,.25,1.67,.42,.072,.34,'#deaf5b');
      person(.76,1.58,'#6f6e98',0,1.18,'kneel','#cdc39d');vessel(1.02,1.95,0,.94);
      person(2.08,.75,'#b18847',0,1.18,'kneel','#925d4d');jar(2.35,1.16,.192);
      const star=Array.from({length:16},(_,i)=>{
        const angle=-Math.PI/2+i*Math.PI/8;
        const length=i%2===1?.09:i%4===0?.37:.22;
        return [-.04+Math.cos(angle)*length,3.72+Math.sin(angle)*length,-.56];
      });
      face(star,'#f9e4a6',1.06);
      break;
    case 'catch':
      boat(-1.72,-.43,.95,false);boat(1.62,.41,1.02,false);
      for(const [x,z,cloth] of [[-2.11,-.5,'#eee0bf'],[-1.28,-.35,'#a4784e'],[1.39,.50,'#837b62'],[2.30,.49,'#915d45']])
        person(x,z,cloth,.52,.87,'reach');
      for(let i=0;i<8;i++){
        const x=-.90+i*.25,y=.44-Math.sin(i*Math.PI/7)*.34;
        beam([x,y,.21+i*.06],[x+.28,y-.14,.79+i*.06],.025,'#9a7650');
        beam([x,y,.21+i*.06],[x+.26,y-.04,.29+i*.06],.025,'#d0a977');
        oval(x,y+.012,.62+i*.04,.14,.085,.07,'#bac2a7');
      }
      break;
    case 'matthew':
      house(-1.56,-.57,2.51,1.98,1.76,stucco);
      box(.34,0,.76,1.8,.67,.83,wood);box(.34,.67,.76,1.92,.13,.95,'#b48c55');
      box(.12,.80,.70,.48,.045,.34,'#dfc18a');
      for(const [x,z] of [[.51,.82],[.73,.87],[.81,.64],[.59,.56]])cylinder(x,.80,z,.061,.025,'#d6ad5e');
      person(.29,.13,'#986f6a',0,.99,'sit');person(.93,1.60,'#e8d4b1',0,1.11,'reach');
      person(2.25,.82,'#947a60',0,.87);jar(-.93,1.51);
      break;
    case 'bartimaeus':
      pathRibbon(0,.89,8.4,2.1,'#c1a776');palm(-2.58,-.51,1.07);palm(2.65,-.87,.81);
      box(-1.29,.01,1.55,.82,.045,.48,'#9f5d4c');
      person(-.71,1.14,'#98654f',.03,.91,'kneel');
      person(.48,.71,'#eddbb0',.03,1.17,'reach');
      for(const [x,z] of [[-1.59,-.23],[1.53,.10],[2.05,.46]])person(x,z,'#aa8d69',0,.87);
      break;
  }

  const grains=[];
  for(let i=0;i<145;i++){
    const a=random()*Math.PI*2,r=Math.sqrt(random());
    const x=Math.cos(a)*r*4.85,z=Math.sin(a)*r*2.6;
    grains.push({x,z,size:.035+random()*.14,color:i%3});
  }
  const particles=Array.from({length:storm?88:desert?54:23},()=>[random(),random(),random()]);
  return {kind,terrain,faces:m.faces,grains,particles,storm,desert,lake,animated:kind==='magi'};
}

const sceneModels=new Map();
const materialPatterns=new Map();
function materialPattern(ctx,color,shade){
  const light=Math.round(shade*14);
  const key=color+light;
  if(materialPatterns.has(key))return materialPatterns.get(key);
  const [r,g,b]=color.slice(1).match(/../g).map(value=>parseInt(value,16));
  const tile=document.createElement('canvas');
  tile.width=tile.height=40;
  const paint=tile.getContext('2d'),image=paint.createImageData(40,40);
  const random=sceneRandom(74);
  const timber=r>75&&r<155&&g<111&&r-b>31;
  for(let y=0;y<40;y++)for(let x=0;x<40;x++){
    const grain=timber?Math.sin(x*.75+y*.08+Math.sin(y*.28))*7
      :Math.sin(x*.62+y*.54)*Math.sin(x*.13-y*.48)*7;
    const detail=grain+(random()-.5)*(timber?14:27);
    const i=(y*40+x)*4;
    image.data[i]=r*light/14+detail;
    image.data[i+1]=g*light/14+detail;
    image.data[i+2]=b*light/14+detail;
    image.data[i+3]=255;
  }
  paint.putImageData(image,0,0);
  const pattern=ctx.createPattern(tile,'repeat');
  materialPatterns.set(key,pattern);
  return pattern;
}

function sceneModel(art){
  if(!sceneModels.has(art))sceneModels.set(art,buildScene(sceneKinds[art-1]));
  return sceneModels.get(art);
}

function sceneProjector(rotation){
  const angle=.28+rotation,cosine=Math.cos(angle),sine=Math.sin(angle);
  return ([x,y,z])=>{
    const horizontal=x*cosine-z*sine;
    const depth=x*sine+z*cosine;
    const perspective=1/(1-depth*.036-y*.018);
    return [horizontal*perspective*21,(depth*.56-y*.96)*perspective*21,depth+y*.47];
  };
}
const sceneGround=Array.from({length:28},(_,i)=>{
  const a=i*Math.PI*2/28;
  const radial=1+.07*Math.sin(a*7)+.04*Math.cos(a*11);
  return [Math.cos(a)*4.95*radial,-.06,Math.sin(a)*2.65*radial];
});
function modelBounds(model,rotation){
  const project=sceneProjector(rotation);
  let left=model.desert||model.storm?-126:Infinity,right=-left;
  let top=model.storm?-116:Infinity,bottom=-Infinity;
  function visit(vertex){
    const [x,y]=project(vertex);
    left=Math.min(left,x);right=Math.max(right,x);
    top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  sceneGround.forEach(visit);
  for(const face of model.faces)face.points.forEach(visit);
  return {left:left-7,right:right+7,top:top-8,bottom:bottom+12};
}

function paintModel(ctx,model,cx,cy,size,time,opacity,rotation=0){
  const {lake,storm,desert,terrain,faces,grains,particles,kind}=model;
  const colors=sceneLand[terrain];
  ctx.save();
  ctx.translate(cx,cy);
  ctx.scale(size,size);
  ctx.globalAlpha=opacity;
  const project=sceneProjector(rotation);
  function path(points){
    ctx.beginPath();
    points.forEach(([x,y],i)=>{if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});
  }
  const ground=sceneGround.map(project);
  ctx.save();
  ctx.translate(3,8);
  path(ground);ctx.closePath();ctx.shadowColor='#29261580';ctx.shadowBlur=17;
  ctx.fillStyle='#53483863';ctx.fill();ctx.restore();
  const surface=ctx.createLinearGradient(-45,-25,42,35);
  surface.addColorStop(0,colors[terrain==='lake'?1:3]);surface.addColorStop(1,colors[terrain==='lake'?2:0]);
  path(ground);ctx.closePath();ctx.fillStyle=surface;ctx.fill();
  ctx.strokeStyle=colors[1];ctx.lineWidth=1.15;ctx.stroke();
  ctx.save();
  path(ground);ctx.closePath();ctx.clip();
  for(const grain of grains){
    const [x,y]=project([grain.x,-.035,grain.z]);
    ctx.globalAlpha=opacity*(grain.color===0?.53:.35);
    ctx.fillStyle=colors[grain.color===0?1:grain.color===1?3:2];
    ctx.fillRect(x,y,grain.size*(desert?34:18),grain.size*11);
  }
  ctx.globalAlpha=opacity;
  if(lake||desert){
    const strength=storm ? 1.15 : lake ? .33 : .09;
    for(let row=0;row<10;row++){
      const wave=[];
      for(let x=-5.3;x<=5.4;x+=.12){
        const z=-3+row*.66+Math.sin(x*1.7+row*.69+time*(storm?5:1.55))*strength*.31;
        const crest=Math.sin(x*2.35-time*(storm?6:1.7)+row);
        wave.push(project([x,.01+crest*strength*.19,z]));
      }
      path(wave);
      ctx.strokeStyle=storm?(row%2===0?'#cfe7e3c2':'#315862e3'):lake?'#b2d0c995':'#f4ce9099';
      ctx.lineWidth=storm?2.14:1.0;
      ctx.stroke();
    }
  }
  ctx.restore();

  if(kind==='ascension'||kind==='tabor'||kind==='magi'){
    const [x,y]=project([-.12,kind==='magi'?3.72:kind==='tabor'?2.45:3.31,-.6]);
    const light=ctx.createRadialGradient(x,y,2,x,y,59);
    light.addColorStop(0,'#fff5c8e0');light.addColorStop(.45,'#f7dea28e');light.addColorStop(1,'#f6dfa400');
    ctx.fillStyle=light;ctx.fillRect(x-59,y-59,118,118);
  }
  const rockBoat=storm?Math.sin(time*4.1)*.24:0;
  const sorted=faces.map(({points,color,shade,camel,bias})=>{
    const stride=camel===undefined?0:Math.sin(time*1.55+camel);
    const projected=points.map(([x,y,z])=>project([x+stride*.20,y+x*rockBoat+Math.abs(stride)*y*.037,z]));
    return {projected,color,shade,depth:projected.reduce((sum,v)=>sum+v[2],0)/projected.length+bias};
  }).sort((a,b)=>a.depth-b.depth);
  for(const {projected,color,shade} of sorted){
    path(projected);ctx.closePath();
    ctx.fillStyle=materialPattern(ctx,color,shade);ctx.fill();
    ctx.strokeStyle='#58432d18';ctx.lineWidth=.27;ctx.stroke();
  }
  if(storm){
    ctx.beginPath();
    for(const [a,b,c] of particles){
      const x=(a*239+time*47)%239-119;
      const y=(b*139+time*(94+c*111))%139-113;
      ctx.moveTo(x,y);ctx.lineTo(x-6-c*4,y+10+c*8);
    }
    ctx.strokeStyle='#d9eff1d4';ctx.lineWidth=1.12;ctx.stroke();
  }
  if(desert){
    for(const [a,b,c] of particles){
      const x=(a*245+time*(21+c*29))%245-122;
      const y=b*65-34+Math.sin(time*2+c*8)*4;
      ctx.strokeStyle=c>.5?'#e4be82b8':'#9d74456b';
      ctx.lineWidth=.8+c;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+3+c*12,y-.9);ctx.stroke();
    }
  }
  ctx.restore();
}
