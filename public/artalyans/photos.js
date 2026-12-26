
(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const rail=q('#prints'),cards=all('#prints button'),[left,right]=all('.step button');
 const viewer=q('#viewer'),big=q('#viewer img'),close=q('#viewer .exit');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const menuState=()=>{};
function edges(){
  left.disabled=rail.scrollLeft<2;
  right.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2;
  rail.closest('#personal').querySelector('.step').hidden=rail.scrollWidth<=rail.clientWidth+1;
 }
 const stop=i=>Math.max(0,cards[i].offsetLeft-cards[0].offsetLeft);
 function next(dir,instant=false){
  const values=cards.map((_,i)=>stop(i)),offset=rail.scrollLeft,eps=3;
  const target=dir===0?0:dir>0?values.find(x=>x>offset+eps):values.reverse().find(x=>x<offset-eps);
  rail.scrollTo({left:target??0,behavior:reduced.matches||instant?'instant':'smooth'});
 }
 left.onclick=()=>next(-1);right.onclick=()=>next(1);
 rail.addEventListener('scroll',edges,{passive:true});
 let drag=null,lockUntil=0,selected=0;
 rail.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse'||e.button!==0)return;
   drag={x:e.clientX,initial:rail.scrollLeft,id:e.pointerId,active:false};
 });
 rail.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId||e.buttons!==1)return;
   const dx=e.clientX-drag.x;
   if(!drag.active&&Math.abs(dx)<5)return;
   if(!drag.active){
     rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');drag.active=true;
   }
   rail.scrollLeft=drag.initial-dx;
 });
 function finish(e){
   if(!drag||drag.id!==e.pointerId)return;
   const d=drag;drag=null;
   if(d.active){
     lockUntil=performance.now()+240;
     let x=rail.scrollLeft;
     if(rail.hasPointerCapture(e.pointerId))rail.releasePointerCapture(e.pointerId);
     rail.classList.remove('dragging');
     let xs=cards.map((_,i)=>Math.min(stop(i),rail.scrollWidth-rail.clientWidth));
     let pos=xs.reduce((a,b)=>Math.abs(a-x)<Math.abs(b-x)?a:b);
     if(Math.abs(x-d.initial)>35&&Math.abs(pos-d.initial)<4)pos=x>d.initial?xs.find(z=>z>d.initial+2)??pos:xs.reverse().find(z=>z<d.initial-2)??pos;
     rail.scrollTo({left:pos,behavior:reduced.matches?'instant':'smooth'});
   }
 }
 window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish);
 rail.addEventListener('lostpointercapture',finish);
 function openPhoto(i){
  selected=i;
  const src=cards[i].querySelector('img');
  big.alt=src.alt;big.src=src.src;
  if(!viewer.open){viewer.showModal();close.focus({preventScroll:true})}
 }
 cards.forEach((c,i)=>c.onclick=()=>{if(performance.now()>=lockUntil)openPhoto(i)});
 viewer.onclick=()=>viewer.close();
 viewer.addEventListener('close',()=>cards[selected].focus({preventScroll:true}));
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape')menuState(false);
   if(viewer.open)return;
   if(!rail.contains(e.target))return;
   const i=cards.indexOf(e.target);
   let pos=e.key==='Home'?0:e.key==='End'?cards.length-1:e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;
   if(pos===null)return;
   e.preventDefault();pos=Math.min(cards.length-1,Math.max(pos,0));cards[pos].focus({preventScroll:true});
   rail.scrollTo({left:stop(pos),behavior:reduced.matches?'instant':'smooth'});
 });
window.addEventListener('resize',edges);document.querySelector('#archive').addEventListener('scroll',edges,{passive:true});for(let img of rail.querySelectorAll('img'))img.addEventListener('load',edges);new ResizeObserver(edges).observe(rail);edges();})();
(()=>{const by=id=>document.getElementById(id),slide=by('compare').querySelector('.slide'),range=slide.querySelector('input');function fit(){
 const k=slide.getBoundingClientRect().width/720;
 if(!k)return;const [a,b,c,d,e,f,g,h]=[1.001391527002982,-0.027225917572961174,64.88290839473709,0.034925761320907946,0.9907317651667094,14.076741525546549,0.0000241912254495692,-6.374806770595053e-7];
 by('contour').style.transform='matrix3d('+[a,d,0,g/k,b,e,0,h/k,0,0,1,0,c*k,f*k,0,1].join(',')+')';
}
window.addEventListener('resize',fit);fit();
function reveal(){slide.style.setProperty('--pct',range.value+'%');range.setAttribute('aria-valuetext',range.value+(document.documentElement.lang==='ru'?'% — контур':'% outline'))}
range.oninput=reveal;reveal();
new ResizeObserver(fit).observe(slide);document.addEventListener('artalyans-language',reveal)})();
(()=>{
const $=q=>document.querySelector(q);
const stack=()=>$('#viewer').open?'print':$('#zoomStage').open?'photo':$('form[data-step]')?'inquiry':$('#pearl[data-open]')?'contactOptions':document.documentElement.hasAttribute('data-panel')?'menu':'';
const hide={
 print:()=>$('#viewer').close(),photo:()=>$('#zoomStage').close(),
 inquiry:()=>$('form[data-step]>button[aria-label]')?.click(),
 contactOptions:()=>$('#number-shield').click(),
 menu:()=>window.studioMenu(false)
};
let closing=false,ignore=false,launching=false,release;
document.addEventListener('click',e=>{
 if(!e.target.closest('#pen, #contact a[href^="mailto:"]'))return;
 launching=true;clearTimeout(release);release=setTimeout(()=>{launching=false;sync()},1800)
},true);
const sync=()=>{
 if(closing||ignore)return;
 const name=stack(),old=history.state?.layer;
 if(launching){if(name!=='inquiry')return;launching=false;clearTimeout(release)}
 if(name===old)return;
 if(name){
    if(old)history.replaceState({...history.state,layer:name},'',location.href);
    else history.pushState({layer:name,workInPortfolio:history.state?.workInPortfolio},'',location.href);
 }else if(old){
    closing=true;history.back();
 }
};
window.addEventListener('popstate',e=>{
 const name=stack();
 if(closing){closing=false;e.stopImmediatePropagation();queueMicrotask(sync);return}
 if(name&&name!==e.state?.layer){
  e.stopImmediatePropagation();
  closing=false;ignore=true;
  if(name)hide[name]();
  setTimeout(()=>{ignore=false;sync()},100);
 }
},true);
const watch=new MutationObserver(sync);
watch.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['data-panel','open','data-open'],childList:true});
document.addEventListener('artalyans-language',()=>{
 if($('#viewer').open)$('#viewer img').alt=$('#prints button:focus img')?.alt||$('#viewer img').alt
});
})();