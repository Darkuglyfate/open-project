(()=>{
const d='M12 20.7 4 13C-2 7.3 5.2-.3 10.2 4.2L12 6l1.8-1.8C18.8-.3 26 7.3 20 13Z';
const ink='#26221f',red='#c4382e',tomato='#e25533',amber='#d3914e',wine='#9f2620';
const clamp=x=>Math.max(0,Math.min(1,x)),phase=(x,a,b)=>clamp((x-a)/(b-a)),ease=x=>x*x*(3-2*x),out=x=>1-Math.pow(1-x,3);
const bell=(x,a,b,c)=>ease(phase(x,a,b))*(1-ease(phase(x,b,c)));
const mix=(t,a,b)=>a+(b-a)*t;
const tint=f=>'rgb('+[mix(f,38,196),mix(f,34,56),mix(f,31,46)].map(Math.round).join(',')+')';
const roll=(scale,turn=0,x=12,y=12)=>'translate('+x+' '+y+') rotate('+turn+') scale('+scale+') translate(-12 -12)';
const dot=(x,y,r,color,alpha=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" opacity="'+alpha+'"/>';
const path=(fill,opacity=1,stroke='none',weight=1.65)=>'<path d="'+d+'" fill="'+fill+'" fill-opacity="'+opacity+'" stroke="'+stroke+'" stroke-width="'+weight+'" stroke-linejoin="round"/>';
const float=(x,y,r,angle,alpha,color)=>'<g opacity="'+alpha+'" transform="'+roll(r,angle,x,y)+'">'+path(color)+'</g>';
function paint(svg,kind,ms,key,remove=false){
 let t=ms/1000,scale=1,rot=0,f=1,line=red,behind='',front='',extra='',inner='';
 if(remove){
   const u=phase(t,0,.32);f=1-ease(u);scale=1-.17*bell(u,0,.39,1);line=tint(f);
 }else if(t<0){line=ink;f=0}
 else if(kind===0){
   const hit=bell(t,.04,.235,.414),echo=bell(t,.39,.518,.72);
   scale=1-.24*bell(t,0,.084,.162)+.32*hit-.085*bell(t,.325,.392,.46)+.14*echo;
   f=ease(phase(t,.064,.175));line=tint(f);
   for(let j=0;j<2;j++){
    const u=phase(t,.12+j*.29,.61+j*.29);
    if(u>0&&u<1)behind+='<g transform="'+roll(1+out(u)*(.88-j*.19))+'" opacity="'+.48*(1-u)+'">'+path('none',0,red,.8*(1-u)+.16)+'</g>';
   }
 }else if(kind===1){
   const v=ease(phase(t,.03,.87));const y=23.5-v*24.8;
   const wave=Math.cos(t*10+.2)*3.1,tilt=Math.sin(t*7-.65)*4.7;
   f=0;line=tint(ease(phase(t,.06,.36)));
   rot=-6*bell(t,0,.27,.54)+4*bell(t,.4,.64,.92);
   scale=1-.1*bell(t,0,.12,.27)+.108*bell(t,.53,.78,.997);
   const surf=(z,a)=>'M-2 '+(z-tilt)+' Q4 '+(z-2*a)+' 12 '+z+' T26 '+(z+tilt)+' V27H-2Z';
   inner='<clipPath id="inside'+key+'"><path d="'+d+'"/></clipPath><g clip-path="url(#inside'+key+')"><path fill="'+tomato+'" opacity=".65" d="'+surf(y-.82,-wave)+'"/><path fill="'+red+'" d="'+surf(y,wave)+'"/></g>';
   for(let j=0;j<3;j++){
     const u=phase(t,.52+j*.049,.914+j*.058);
     if(u>0&&u<1)front+=dot(16+4*j+5*u,7-(10+j%2*4)*Math.sin(u*Math.PI)+u*3,(1.24-j*.18)*Math.sin(Math.PI*u),j===1?tomato:red);
   }
 }else if(kind===2){
   f=ease(phase(t,.07,.155));line=tint(f);
   scale=1-.31*bell(t,0,.076,.157)+.24*bell(t,.104,.21,.376)-.065*bell(t,.31,.423,.542);
   for(let j=0;j<14;j++){
     const a=2*Math.PI*j/14-.8,u=phase(t,.105+.024*(j%3),.675+.082*(j%4)),r=9+out(u)*(10+j%4*2.35);
     if(u===0||u===1)continue;
     const c=[red,tomato,wine,amber][j%4],dx=Math.sin(a),dy=Math.cos(a),x=12+dx*r,y=11+dy*r+2.6*u*u;
     const fade=Math.sin(Math.PI*Math.pow(u,.74));
     if(j%2===0)behind+='<path stroke="'+c+'" stroke-linecap="round" stroke-width="'+1.25*fade+'" d="M'+x+' '+y+'l'+dx*fade*4.8+' '+dy*fade*4.8+'"/>';
     else behind+=dot(x,y,1.66*fade,c);
   }
 }else{
   f=ease(phase(t,.052,.23));line=tint(f);scale=1-.18*bell(t,0,.09,.19)+.17*bell(t,.125,.246,.47);
   for(const [j,delay] of [0,.136,.285].entries()){
     let u=phase(t,delay+.087,delay+.95);
     if(u>0&&u<1){
       let x=12+[0,-12,13][j]*Math.sin(u*1.78)+2.4*Math.sin(u*6+j),y=9-(j===0?32:25)*u;
       const s=[.53,.32,.25][j]*Math.sin(Math.PI*Math.pow(u,.53));
       behind+=float(x,y,s,[10,-22,21][j],1-ease(phase(u,.57,.99)),[red,tomato,wine][j]);
     }
   }
 }
 svg.innerHTML=behind+'<g transform="'+roll(scale,rot)+'">'+path(red,f)+inner+path('none',0,line)+'</g>'+front;
}
let serial=0;
function play(el,kind,liked=true){
 const svg=el.querySelector('svg');
 cancelAnimationFrame(el.run);const id='h'+(++serial);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){paint(svg,kind,1500,id,!liked);return}
 const start=performance.now();
 function tick(now){const pos=now-start;paint(svg,kind,pos,id,!liked);if(pos<(liked?1270:345))el.run=requestAnimationFrame(tick)}
 tick(start);
}
window.heartMotion={paint,play};
})();

(()=>{
const clamp=x=>Math.max(0,Math.min(x,1));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const rise=x=>1-Math.pow(1-clamp(x),3);
const tau=2*Math.PI;
function rand(seed){
 return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
}
function contentRect(photo){
 const box=photo.getBoundingClientRect();
 const useContain=getComputedStyle(photo).objectFit==='contain';
 if(!useContain||!photo.naturalWidth)return box;
 const scale=Math.min(box.width/photo.naturalWidth,box.height/photo.naturalHeight);
 const width=scale*photo.naturalWidth,height=scale*photo.naturalHeight;
 const left=box.left+(box.width-width)/2,top=box.top+(box.height-height)/2;
 return {left,top,width,height,right:left+width,bottom:top+height};
}
function blob(angle,seed,major){
 const pts=[],n=major?80:36,random=rand(seed);
 for(let j=0;j<n;j++){
   const a=tau*j/n;
   const tip=j%8===0;
   const lobe=tip?.38+1.12*random():(j%8===1||j%8===7?.08:0);
   const v=.85+.067*Math.sin(5*a+seed)+.16*random()+lobe;
   const r=a+angle+.085*random();
   pts.push([Math.cos(r)*v,Math.sin(r)*v*.9]);
 }
 const curve=new Path2D();
 for(let i=0;i<n;i++){
   const p=pts[i],q=pts[(i+1)%n],l=pts[(i+n-1)%n];
   if(!i)curve.moveTo((l[0]+p[0])/2,(l[1]+p[1])/2);
   curve.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);
 }
 curve.closePath();return curve;
}
function setup(button){
 const host=button.closest('figure')||document.querySelector('#fullArt .viewPhoto');
 const icon=button.querySelector('svg').getBoundingClientRect();
 const sr=host.getBoundingClientRect(),isGrid=host.tagName==='FIGURE';
 const sx=icon.left+icon.width*.5,sy=icon.top+icon.height*.57;
 const pictures=[...host.querySelectorAll('img')].map(contentRect).filter(b=>b.width>1&&b.height>1);
 const distance=b=>Math.hypot(sx-Math.min(b.right,Math.max(b.left,sx)),sy-b.bottom);
 const picture=pictures.sort((a,b)=>distance(a)-distance(b))[0];
 if(!picture||Math.min(picture.width,picture.height)<45)return;
 const box=picture,unit=Math.min(1.47,Math.max(.5,Math.min(box.width,box.height)/320));
 const centerX=Math.max(box.left+79*unit,Math.min(box.right-78*unit,sx+(isGrid?-65:30)*unit));
 const centerY=box.bottom-Math.min(box.height*.37,101*unit);
 const x0=Math.floor(Math.min(sx-20,centerX-116*unit)),y0=Math.floor(centerY-130*unit);
 const w=Math.ceil(Math.max(sx+22,centerX+116*unit)-x0),h=Math.ceil(sy+20-y0);
 const canvas=document.createElement('canvas'),s=Math.min(devicePixelRatio||1,2.4);
 canvas.className='paintOnArt';canvas.setAttribute('aria-hidden','true');
 canvas.style.cssText='display:block;position:absolute;pointer-events:none;z-index:4;left:'+(x0-sr.left)+'px;top:'+(y0-sr.top)+'px;width:'+w+'px;height:'+h+'px';
 canvas.width=Math.ceil(w*s);canvas.height=Math.ceil(h*s);host.append(canvas);
 const ctx=canvas.getContext('2d');ctx.setTransform(s,0,0,s,-x0*s,-y0*s);
 let frame=0;
 const stop=()=>{cancelAnimationFrame(frame);canvas.remove()};
 const drops=[
    [0,0,17,.433,.782], [-39,24,7.1,.494,.88], [31,-45,8.2,.51,.932],
    [45,11,4.5,.57,.97], [-27,-39,3.8,.456,.823], [13,45,3.4,.593,.995],
    [-60,-14,2.65,.581,.955], [1,-67,2.4,.621,1.05]
 ].map(([dx,dy,r,start,land],i)=>{
    const random=rand(i*173+930);
    const x=centerX+dx*unit,y=centerY+dy*unit,rad=r*unit;
    const spatters=Array.from({length:i===0?21:i<3?9:3},(_,j)=>{
       const a=tau*(j+random()*.72)/(i===0?21:i<3?9:3);
       const d=(1.34+random()*2.13)*rad;
       return {a,dx:d*Math.cos(a),dy:d*Math.sin(a),radius:(.046+.108*random())*rad};
    });
    return {i,x,y,rad,start,land,curve:blob(i*.52,190+i*782,i<3),spatters};
 });
 function ellipse(x,y,rx,ry,angle,fill){
   ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,Math.abs(rx),Math.abs(ry),angle,0,tau);ctx.fill();
 }
 function draw(ms){
   const t=ms/1000;ctx.clearRect(x0-1,y0-1,w+2,h+2);
   for(const drop of drops){
     const {x,y,rad,start,land,i,curve,spatters}=drop;
     if(t<start)continue;
     ctx.save();
     if(t<land){
       const p=(t-start)/(land-start),dx=x-sx,dy=y-sy;
       const bend=(i%2===0?1:-1)*unit*(9+1.5*i),gravity=Math.abs(dy)*.38;
       const cx=sx+dx*p+bend*Math.sin(p*Math.PI),cy=sy+dy*p-gravity*p*(1-p);
       const angle=Math.atan2(dy-gravity*(1-2*p),dx+bend*Math.PI*Math.cos(p*Math.PI));
       const radius=(rad*.285+1.14)*(.56+.44*rise(p*5));
       ctx.translate(cx,cy);ctx.rotate(angle);
       const tail=radius*(1.85+1.74*Math.sin(p*Math.PI));
       ctx.fillStyle='#cc3025';ctx.beginPath();ctx.moveTo(-tail,0);
       ctx.quadraticCurveTo(-radius,-radius,0,-radius);ctx.arc(0,0,radius,-Math.PI/2,Math.PI/2);ctx.quadraticCurveTo(-radius,radius,-tail,0);ctx.fill();
       ellipse(.25*radius,-.43*radius,.45*radius,.115*radius,.28,'#ffb6a0be');
     }else{
       const a=t-land,fade=1-smooth((t-(1.4-i*.023))/.56);
       ctx.beginPath();ctx.rect(box.left,box.top,box.width,box.height);ctx.clip();
       ctx.globalAlpha=fade;
       const v=.16+.84*rise(a/.127)+.12*Math.sin(Math.PI*clamp(a/.17));
       const radius=rad*v*(.9+.1*fade);
       ctx.translate(x,y);
       for(const speck of spatters){
          const u=rise((a-.018)/.205),sz=speck.radius*rise((a-.02)/.06);
          if(sz>.05)ellipse(speck.dx*u,speck.dy*u+3*unit*u,sz*1.35,sz,speck.a,'#cc3024');
       }
       ctx.scale(radius,radius);
       const paint=ctx.createLinearGradient(-.2,-1,.3,1.4);
       paint.addColorStop(0,'#e3412d');paint.addColorStop(.63,'#c93125');paint.addColorStop(1,'#aa211b');
       ctx.fillStyle=paint;ctx.shadowColor='#48140c66';ctx.shadowBlur=.9*unit;ctx.shadowOffsetY=unit;ctx.fill(curve);
       ctx.shadowColor='transparent';
       if(i<3){
         const len=(i===0?1.32:.78)*smooth((a-.095)/.65);
         ctx.beginPath();ctx.moveTo(-.53,.61);ctx.bezierCurveTo(-.27,.91,-.44,.8+len,-.39,.94+len);
         ctx.bezierCurveTo(-.36,1.18+len,-.09,1.14+len,-.16,.89+len);
         ctx.bezierCurveTo(-.23,.58+len,-.24,.93,.01,.58);
         ctx.closePath();ctx.fill();
         ellipse(-.31,len+.95,.022,.063,-.2,'#ffb5a494');
       }
       ellipse(-.43,-.58,.23,.041,-.44,'#ffa9958c');
       ellipse(-.65,-.36,.055,.036,-.74,'#ffddd9a3');
     }
     ctx.restore();
   }
 }
 function run(){
    const initial=performance.now(),width=innerWidth,height=innerHeight;
    function tick(now){
      if(now-initial>1980||!canvas.isConnected||!button.isConnected||button.getAttribute('aria-pressed')!=='true'||!host.getClientRects().length||width!==innerWidth||height!==innerHeight){stop();return}
      draw(now-initial);frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
 }
 return {draw,run,stop}
}
window.makePaintSplash=setup;
})();

(()=>{
 const previous=window.makePaintSplash;
 const modes=['burst','brush','fountain','blot'];
 const clamp=v=>Math.max(0,Math.min(1,v));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const exit=x=>1-Math.pow(1-clamp(x),3);
 const tau=Math.PI*2;
 const colors=['#c52f21','#e04028','#b3251e','#d93822','#cc3321'];
 const randomStream=seed=>()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 function prepare(button,kind,{vary=false}={}){
   if(kind==='blot'){
     const splash=previous(button);
     if(splash){splash.kind='blot';const holder=button.closest('figure')||document.querySelector('#fullArt .viewPhoto');const layer=holder.querySelector('canvas.paintOnArt:last-of-type');if(layer)layer.dataset.splash='blot'}
     return splash;
   }
   const point=button.querySelector('svg').getBoundingClientRect();
   const host=button.closest('figure')||document.querySelector('#fullArt .viewPhoto');
   if(!host||point.width<=0)return;
   const box=host.getBoundingClientRect();
   const x=point.left+point.width*.5,y=point.top+point.height*.54;
   const facing=(x-box.left>box.width*.5)?-1:1;
   const grid=host.tagName==='FIGURE';
   const runOut=facing<0?x-box.left:box.right-x;
   const size=Math.max(.61,Math.min(1.47,point.width/23,kind==='brush'?runOut/145:1.55));
   const room=Math.max(9,Math.min((facing<0?box.right-x:x-box.left)+1,49*size));
   const outer=room/size;
   const canvas=document.createElement('canvas');
   const left=Math.max(1,Math.floor(x-size*(facing<0?155:68))),top=Math.floor(y-155*size);
   const W=Math.max(1,Math.floor(Math.min(innerWidth-1,x+size*(facing<0?68:155))-left));
   const H=Math.ceil(y-top+(kind==='burst'?52:20)*size);
   const s=Math.max(1,Math.min(2.5,devicePixelRatio));
   canvas.setAttribute('aria-hidden','true');canvas.className='paintOnArt';canvas.dataset.splash=kind;
   canvas.style.cssText='position:absolute;display:block;pointer-events:none;z-index:5;left:'+(left-box.left)+'px;top:'+(top-box.top)+'px;width:'+W+'px;height:'+H+'px;';
   canvas.width=Math.ceil(W*s);canvas.height=Math.ceil(H*s);host.append(canvas);
   const ctx=canvas.getContext('2d');
   const random=randomStream(29971);
   function bead(px,py,r,angle,stretch,color){
     if(r<.07)return;
     ctx.save();ctx.translate(px,py);ctx.rotate(angle);
     ctx.fillStyle=color;
     if(stretch<1.17){
        ctx.beginPath();ctx.ellipse(0,0,r*stretch,r,0,0,tau);ctx.fill();
     }else{
        const tail=r*stretch;
        ctx.beginPath();ctx.moveTo(-tail,0);
        ctx.bezierCurveTo(-tail*.55,-r*.27,-r*.66,-r,.04*r,-r);
        ctx.arc(0,0,r,-Math.PI/2,Math.PI/2);
        ctx.bezierCurveTo(-r*.64,r,-tail*.61,r*.29,-tail,0);
        ctx.fill();
     }
     if(r>1.75){ctx.beginPath();ctx.ellipse(.14*r,-r*.51,r*.46,r*.135,.22,0,tau);ctx.fillStyle='#ffdebe93';ctx.fill()}
     ctx.restore();
   }
   // A compact, almost instantaneous, wet ring around the heart.
   const radial=Array.from({length:27},(_,j)=>{
     const a=tau*(j+.45*random())/27;
     const small=j%2;
     const length=(small?22:31)+random()*(small?17:15);
     const cap=Math.cos(a)<-.01?(outer-2)/(-Math.cos(a)):60;
     return {a,limit:Math.min(length,cap),start:.426+random()*.067,flight:.25+random()*.145,
       r:(small?.75:1.55)+random()*(small?1.2:1.85),tone:colors[j%5],tilt:(random()-.5)*.23};
   });
   function burst(t){
     for(const m of radial){
       const dt=t-m.start;
       if(dt<0)continue;
       const u=clamp(dt/m.flight),travel=exit(u),a=m.a+m.tilt*travel;
       const r0=8+(m.limit-8)*travel;
       const fade=1-smooth((dt-m.flight*.83)/.39);
       const r=m.r*fade*smooth(dt/.083);
       const stretch=1+3.45*Math.sin(Math.PI*Math.pow(u,.74))+.36*fade;
       const gx=r0*Math.cos(a),gy=.90*r0*Math.sin(a)+8*dt*dt;
       if(gx< -outer-2)continue;
       bead(gx,gy,r,a,stretch,m.tone);
       if(m.r>2.65)bead(.67*gx-1,.72*gy+1,r*.48,a,1.05,'#cd251c');
     }
   }
   // One curved sweep. Individual bristles separate and dry at the tip.
   const hairs=Array.from({length:43},(_,j)=>({
     b:(j/42-.5)*2,begin:random()*.063,end:.79+random()*.21,stagger:random()*.15,
     weight:.38+random()*.68,tone:colors[j%5],offset:random()*4,opacity:.56+.41*random()
   }));
   const flakes=Array.from({length:21},(_,j)=>({
      v:.41+random()*.61,b:(random()>.5?1:-1)*(.93+random()*1.6),
      r:.4+random()*1.65+iFactor(j),angle:-random()*.38,tone:colors[j%5]
   }));
   function iFactor(i){return i%7===0?1:0}
   const curve=u=>[4+112*u-24*Math.sin(Math.PI*u),-6-67*u-16*Math.sin(Math.PI*u*1.1)+6*Math.sin(2*Math.PI*u)];
   function hairPoint(u,b,phase){
      const p=curve(u),q=curve(u+.002),a=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const w=2+9.5*Math.pow(Math.max(0,Math.sin(Math.PI*u)),.7);
      const n=b*w+.47*Math.sin(u*32+phase);
      return [p[0]-Math.sin(a)*n,p[1]+Math.cos(a)*n,a]
   }
   function brush(t){
     const dt=t-.355;
     if(dt<0||dt>1.28)return;
     const lead=1-Math.pow(1-clamp(dt/.565),1.65),tail=smooth((dt-.56)/.605);
     ctx.save();ctx.globalAlpha=1-smooth((dt-.81)/.4);
     ctx.lineCap='round';
     for(const hair of hairs){
       const from=Math.max(tail+(hair.stagger-.075)*Math.sin(tail*Math.PI),hair.begin),to=Math.min(lead+(hair.stagger-.075)*Math.sin(lead*Math.PI),hair.end);
       if(to<=from)continue;
       ctx.strokeStyle=hair.tone;ctx.lineWidth=hair.weight;
       ctx.globalAlpha=hair.opacity*(1-smooth((dt-.83)/.38));
       ctx.beginPath();
       for(let n=0;n<=38;n++){
         const u=from+(to-from)*n/38,p=hairPoint(u,hair.b,hair.offset);
         if(n===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);
       }
       ctx.stroke();
     }
     ctx.restore();
     for(const flake of flakes){
       const f=clamp((lead-flake.v+.05)*5.5);
       if(!f)continue;
       const p=hairPoint(flake.v,flake.b*(.4+f*.6),.5);
       const a=p[2]+flake.angle,step=exit(dt/.96)*11;
       bead(p[0]+step*Math.cos(a),p[1]+step*Math.sin(a)+dt*dt*3,flake.r*f*(1-smooth((dt-.73)/.47)),a,2.1,flake.tone);
     }
   }
   // Droplets rise, slow down, then fall in small groups under gravity.
   const heightScale=vary?.92+Math.random()*.16:1;
   const spreadScale=vary?.88+Math.random()*.24:1;
   const drift=vary?(Math.random()-.5)*12:0;
   const fountainDrops=Array.from({length:17},(_,j)=>{
     const big=j===0||j===4||j===9;
     const target=j===0?20:j===4?-Math.min(outer-5,24):j===9?58:-.7*outer+random()*(outer*.7+82);
     const vx=Math.max(5-outer,target*spreadScale+drift);
     const height=(j===0?106:(big?67:26)+random()*(big?18:66))*heightScale;
     const g=930+130*random(),vy=Math.sqrt(2*g*height);
     return {start:j===0?.34:.372+.31*random(),vx,vy,g,r:big?(j===0?6.5:4.7):1+random()*2.2,tone:colors[j%5],big}
   });
   function fountain(t){
     for(const m of fountainDrops){
       const dt=t-m.start;
       if(dt<0)continue;
       const f=dt*m.g/(2*m.vy);
       if(f>1.25)continue;
       const vx=m.vx*m.g/(2*m.vy),vy=m.g*dt-m.vy;
       const x=m.vx*f,y=-6-m.vy*dt+.5*m.g*dt*dt;
       if(f<1){
         const stretch=1+2.35*Math.pow(Math.abs(2*f-1),1.52);
         const u=m.r*smooth(f/.081)*(1-smooth((f-.72)/.3));
         bead(x,y,u,Math.atan2(vy,vx),stretch,m.tone);
         if(m.big&&f<.53){
            const tr=dt-.052;
            if(tr>0)bead(vx*tr+1,-6-m.vy*tr+.5*m.g*tr*tr,u*.36,-1.3,1.34,'#df4426');
         }
       }
     }
   }
   const drawMode={burst,brush,fountain}[kind]||burst;
   function draw(ms){
     ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
     ctx.setTransform(s*size*facing,0,0,s*size,s*(x-left),s*(y-top));
     ctx.save();
     if(grid&&outer<34){ctx.beginPath();ctx.rect(-outer-2,-150,170,205);ctx.clip()}
     drawMode(ms/1000);ctx.restore();
   }
   let raf,cleanup;
   const stop=()=>{cancelAnimationFrame(raf);clearTimeout(cleanup);canvas.remove()};
   function run(){
     cleanup=setTimeout(stop,1680);
     const initial=performance.now(),w=innerWidth,h=innerHeight;
     function tick(now){
       if(now-initial>1680||!canvas.isConnected||!button.isConnected||button.getAttribute('aria-pressed')!=='true'||!host.getClientRects().length||w!==innerWidth||h!==innerHeight){stop();return}
       draw(now-initial);raf=requestAnimationFrame(tick);
     }
     raf=requestAnimationFrame(tick);
   }
   return {draw,stop,run,kind};
 }
 window.paintOptions={prepare,modes};
})();
