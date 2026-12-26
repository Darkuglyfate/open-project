((assets)=>{const dialog=document.getElementById("zoomStage");const root=document.getElementById("photoRoot").attachShadow({mode:"open"});root.innerHTML="<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;pointer-events:none;overflow:hidden\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\n<filter id=\"forestZoomClarity\" color-interpolation-filters=\"sRGB\" x=\"0%\" y=\"0%\" width=\"100%\" height=\"100%\">\n  <feComponentTransfer in=\"SourceGraphic\" result=\"range\">\n   <feFuncR type=\"table\" tableValues=\"0 .077 .158 .232 .300 .362 .421 .480 .538 .595 .652 .709 .766 .824 .882 .941 1\"/>\n   <feFuncG type=\"table\" tableValues=\"0 .077 .158 .232 .300 .362 .421 .480 .538 .595 .652 .709 .766 .824 .882 .941 1\"/>\n   <feFuncB type=\"table\" tableValues=\"0 .077 .158 .232 .300 .362 .421 .480 .538 .595 .652 .709 .766 .824 .882 .941 1\"/>\n  </feComponentTransfer>\n  <feGaussianBlur in=\"range\" stdDeviation=\"0.95\" edgeMode=\"duplicate\" result=\"soft\"/>\n  <feComposite in=\"range\" in2=\"soft\" operator=\"arithmetic\" k2=\"1.48\" k3=\"-0.48\" result=\"lines\"/>\n  <feGaussianBlur in=\"range\" stdDeviation=\"6\" edgeMode=\"duplicate\" result=\"broad\"/>\n  <feComposite in=\"lines\" in2=\"broad\" operator=\"arithmetic\" k2=\"1.14\" k3=\"-0.14\"/>\n</filter></defs></svg>\r\n<style>.full.woodland{filter:url(#forestZoomClarity)}*{box-sizing:border-box}button{border:none;cursor:pointer;padding:0}#pointer{position:absolute;bottom:max(18px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);background:#10202485;backdrop-filter:blur(16px);color:white;pointer-events:none;border-radius:22px;padding:8px 14px;font:550 13px StudioInter,Arial,sans-serif}#view{position:fixed;inset:0;isolation:isolate;overflow:hidden;background:#485f63;touch-action:none;overscroll-behavior:contain;color:white;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;outline:0}\n#track,.frame,.mat,.full{position:absolute;inset:0;width:100%;height:100%}\n#track{cursor:grab}#track:active{cursor:grabbing}\n.frame{overflow:hidden;pointer-events:none}\n.mat{object-fit:cover;filter:blur(30px) brightness(.66) saturate(.86);transform:scale(1.25)}\n.full{object-fit:contain;transform-origin:center;backface-visibility:hidden}\n#close{position:absolute;right:max(18px,env(safe-area-inset-right));top:max(18px,env(safe-area-inset-top));width:45px;height:45px;border-radius:50%;background:linear-gradient(130deg,#ffffff25,#1c303331),#10202428;backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);box-shadow:0 2px 9px #0f172221,inset 0 0 0 1px #ffffff78,inset 1px 1px 2px #ffffff70;display:grid;place-items:center}\n#close svg{filter:drop-shadow(0 1px 2px #0005)}\n#close:hover{background:#14293465}\n#announce{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden}\n</style><div hidden id=\"grid\"></div><div hidden id=\"project\"></div><div id=\"view\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Очистные сооружения. Просмотр фотографий\" tabindex=\"-1\" hidden>\n<div id=\"track\"></div>\n<button id=\"close\" aria-label=\"Закрыть фотографию\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"white\" stroke-width=\"1.7\" stroke-linecap=\"round\"><path d=\"M3 3l14 14m0-14L3 17\"/></svg></button>\n<span aria-hidden=\"true\" id=\"pointer\"></span><span id=\"announce\" aria-live=\"polite\"></span></div>\n";

const sets=[[{"id":147,"alt":"Тёплый свет у основания резервуара","ratio":0.75},{"id":139,"alt":"Бирюзовые линии и красное оборудование в цехе","ratio":0.75},{"id":3519,"alt":"Общий вид волн на внешней стенке","ratio":1.5},{"id":3540,"alt":"Вид между двумя резервуарами","ratio":1.499873896595208},{"id":3586,"alt":"Пересечение тонких линий и широких волн","ratio":1.5},{"id":3556,"alt":"Резервуар и отражение в воде","ratio":1.4998734497595545}],[{"id":54,"alt":"Грибы и отражения у ручья","ratio":1.7772511848341233},{"id":101,"alt":"Берег и светящиеся шляпки","ratio":1.7777777777777777},{"id":58,"alt":"Поворот росписи на соседнюю стену","ratio":1.7772511848341233},{"id":57,"alt":"Корни деревьев и мелкие грибы","ratio":1.7772511848341233},{"id":53,"alt":"Грибы над водой крупным планом","ratio":1.7773885350318472},{"id":55,"alt":"Общий вид трёх стен","ratio":1.7772808586762074}],[{"id":21,"alt":"Градиент между двумя арками","ratio":0.5625},{"id":42,"alt":"Переход цвета на закруглении","ratio":0.5625},{"id":22,"alt":"Синяя подсветка на изогнутой стене","ratio":0.5625},{"id":16,"alt":"Тёплый градиент у входа","ratio":0.5625},{"id":19,"alt":"Коридор с подсветкой вдоль пола","ratio":0.5625},{"id":4,"alt":"Цвет между шторами","ratio":0.5625}]].map(series=>series.map(({id,ratio,alt})=>({small:assets["a"+id],large:assets["a"+id],ratio,alt})));const extraSets=[{"id":26,"title":"Кофейная ветвь","en":"Coffee branch","items":[{"f":"intFull2","t":"int2","alt":"Ветка на углу","ratio":1},{"f":"intFull7","t":"int7","alt":"Роспись у лестницы","ratio":1.3333333333333333},{"f":"intFull8","t":"int8","alt":"Боковая стена","ratio":1.3333333333333333},{"f":"intFull3","t":"int3","alt":"Над дверью","ratio":1}]},{"id":27,"title":"Дверь в стеллаже","en":"Hidden door","items":[{"f":"intFull5","t":"int5","alt":"Дверь со стороны лестницы","ratio":1.3333333333333333},{"f":"intFull6","t":"int6","alt":"Роспись с обратной стороны двери","ratio":1.3333333333333333}]},{"id":28,"title":"Цветная геометрия","en":"Color geometry","items":[{"f":"intFull0","t":"int0","alt":"Геометрическая роспись за столом","ratio":0.5625}]},{"id":13,"title":"Переговорная","en":"Meeting room","items":[{"f":"intFull13","t":"int13","alt":"Общий вид переговорной","ratio":1.3333333333333333},{"f":"intFull1","t":"int1","alt":"Роспись и бордовые кресла","ratio":1.7777777777777777}]},{"id":22,"title":"Оранжевая геометрия","en":"Orange geometry","items":[{"f":"a66","t":"a66","alt":"Общий вид комнаты","ratio":1.7768595041322315},{"f":"a60","t":"a60","alt":"Вид из дверного проёма","ratio":0.5627906976744186}]},{"id":24,"title":"Лес в арке","en":"Forest arch","items":[{"f":"a49","t":"a49","alt":"Арка с высоты","ratio":1.5003489183531054},{"f":"a179","t":"a179","alt":"Арка с улицы","ratio":0.7497975708502024}]},{"id":29,"title":"Медведь","en":"Bear","items":[{"t":"bear29","f":"bear29Full","ratio":1.5,"alt":"Медведь на фасаде жилого дома в Когалыме"}]},{"id":30,"title":"Под зонтом","en":"Under the Umbrella","items":[{"t":"gallery30_0","f":"gallery30_0Full","ratio":0.75,"alt":"Роспись с прохожими под зонтами над диваном"},{"t":"gallery30_1","f":"gallery30_1Full","ratio":0.75,"alt":"Крупный план уличной сцены с зонтами"}]},{"id":31,"title":"Роботы на кухне","en":"Robots in the Kitchen","items":[{"t":"gallery31_0","f":"gallery31_0Full","ratio":0.75,"alt":"Роспись с роботами за столиками"},{"t":"gallery31_1","f":"gallery31_1Full","ratio":0.75,"alt":"Деталь росписи с венчиком и кастрюлей"}]},{"id":32,"title":"Валерий Чкалов","en":"Valery Chkalov","items":[{"t":"gallery32_0","f":"gallery32_0Full","ratio":0.75,"alt":"Фасад с портретом Валерия Чкалова и маршрутом перелёта"},{"t":"gallery32_1","f":"gallery32_1Full","ratio":0.75,"alt":"Крупный план портрета Валерия Чкалова между окнами"}]},{"id":4,"title":"Русские Витязи","en":"Russian Knights","items":[{"t":"side4_0","f":"side4_0Full","ratio":0.5625,"alt":"Мурал «Русские Витязи» на торце дома в Кубинке"},{"t":"side4_1","f":"side4_1Full","ratio":0.5626366235076509,"alt":"Автовышка у верхней части мурала с лётчиком и самолётами"}]},{"id":6,"title":"Геометрия офиса","en":"Office geometry","items":[{"t":"side6_0","f":"side6_0Full","ratio":1.3333333333333333,"alt":"Геометрическая роспись за белой колонной в офисе"},{"t":"side6_1","f":"side6_1Full","ratio":1.3333333333333333,"alt":"Чёрно-белые полосы на соседней стене офиса"}]},{"id":8,"title":"Квартал наставников","en":"Mentors’ Quarter","items":[{"t":"side8_0","f":"side8_0Full","ratio":0.6666666666666666,"alt":"Портреты на торце жилого дома со стороны улицы"},{"t":"side8_1","f":"side8_1Full","ratio":1.5,"alt":"Вид с высоты на портреты и улицу в Квартале наставников"}]},{"id":23,"title":"Город в альбоме","en":"A city in a sketchbook","items":[{"t":"side23_0","f":"side23_0Full","ratio":0.75,"alt":"Фасад с девочкой, которая рисует город в альбоме"},{"t":"side23_1","f":"side23_1Full","ratio":0.6576026637069923,"alt":"Лицо и руки девочки над альбомом крупным планом"}]},{"id":33,"title":"Кони","en":"Horses","items":[{"t":"gallery33_0","f":"gallery33_0Full","ratio":1.3333333333333333,"alt":"Чёрно-белый триптих на холсте с бегущими лошадьми за диваном"}]},{"id":34,"title":"В движении","en":"In Motion","items":[{"t":"gallery34_0","f":"gallery34_0Full","ratio":0.75,"alt":"Роспись с фигурами людей в движении в разных моделях кроссовок"},{"t":"gallery34_1","f":"gallery34_1Full","ratio":0.75,"alt":"Левая часть росписи с фигурами в движении"},{"t":"gallery34_2","f":"gallery34_2Full","ratio":0.75,"alt":"Правая часть росписи с переплетёнными руками и ногами"}]},{"id":35,"title":"Череповецкий трамвай","en":"Cherepovets Tram","items":[{"t":"gallery35_0","f":"gallery35_0Full","ratio":0.75,"alt":"Красный трамвай на торце жилого дома в Череповце"},{"t":"gallery35_1","f":"gallery35_1Full","ratio":0.75,"alt":"Вид на роспись с трамваем с другой стороны улицы"}]},{"id":16,"title":"Саванна","en":"Savanna","items":[{"t":"tile16","f":"tile16Full","ratio":0.694560669456067,"alt":"Саванна"}]},{"id":9,"title":"Драпировка","en":"Drapery","items":[{"t":"tile9","f":"tile9Full","ratio":0.75,"alt":"Драпировка"}]},{"id":17,"title":"Подводный мир","en":"Underwater world","items":[{"t":"tile17","f":"tile17Full","ratio":0.6976016684045881,"alt":"Подводный мир"}]},{"id":5,"title":"Нефтяники","en":"Oil workers","items":[{"t":"tile5","f":"tile5Full","ratio":0.75,"alt":"Нефтяники"}]},{"id":1,"title":"Загородный коттедж","en":"Country house","items":[{"t":"tile1","f":"tile1Full","ratio":1,"alt":"Загородный коттедж"}]},{"id":3,"title":"ПИК · Ракушка","en":"PIK · Seashell","items":[{"t":"tile3","f":"tile3Full","ratio":0.66640625,"alt":"ПИК · Ракушка"}]},{"id":12,"title":"Портрет","en":"Portrait","items":[{"t":"tile12","f":"tile12Full","ratio":0.74609375,"alt":"Портрет"}]},{"id":15,"title":"Лесные звери","en":"Woodland animals","items":[{"t":"tile15","f":"tile15Full","ratio":1.717153284671533,"alt":"Лесные звери"}]},{"id":14,"title":"Роспись фасада","en":"Facade mural","items":[{"t":"tile14","f":"tile14Full","ratio":0.75,"alt":"Роспись фасада"}]},{"id":2,"title":"ПИК · Стеклянный шар","en":"PIK · Glass sphere","items":[{"t":"tile2","f":"tile2Full","ratio":0.6669921875,"alt":"ПИК · Стеклянный шар"}]},{"id":10,"title":"Архитектурная графика","en":"Architectural drawing","items":[{"t":"tile10","f":"tile10Full","ratio":1.5005861664712778,"alt":"Архитектурная графика"}]},{"id":7,"title":"Apple","en":"Apple","items":[{"t":"tile7","f":"tile7Full","ratio":0.75,"alt":"Apple"}]},{"id":19,"title":"Корабль в бутылке","en":"Ship in a bottle","items":[{"t":"tile19","f":"tile19Full","ratio":1.7768240343347639,"alt":"Корабль в бутылке"}]}];
for(const set of extraSets)sets.push(set.items.map(({t,f,ratio,alt})=>({small:assets[t],large:assets[f],ratio,alt})));
window.frameTotal=index=>sets[index].length;
let files=sets[0],total=files.length;
const sources=sets.flat();
const labels=["Warm light at the base of the tank","Turquoise lines and red equipment inside the plant","Waves along the outer wall","View between two tanks","Fine lines crossing broad waves","Tank reflected in the water","Mushrooms and reflections by the stream","Glowing mushroom caps on the bank","Mural continuing around a corner","Tree roots and small mushrooms","Close-up of mushrooms by the water","All three walls","Gradient between two arches","Color transition on a curved wall","Blue lighting along the curve","Warm tones at the entrance","Corridor with floor-level lighting","Color between the curtains","Branch wrapping around the corner","Mural beside the stairs","Side wall","Above the door","Door viewed from the stairs","Painting on the reverse of the door","Geometric mural behind the table","Meeting room overview","Mural and burgundy chairs","Room overview","View from the doorway","Arch viewed from above","Arch viewed from the street","Bear mural on an apartment building in Kogalym","A rainy street scene painted above the sofa","Close-up of the umbrellas and passersby","Robotic arms painted behind the tables","Detail of the whisk and saucepan","Valery Chkalov mural with the flight route below","Close-up of the portrait between the windows","Russian Knights mural on the end wall of a building in Kubinka","A bucket lift beside the pilot and jets near the top of the mural","Geometric mural behind a white office column","Black and white stripes on the adjacent office wall","Street view of the portraits on the end wall of an apartment building","Aerial view of the portraits and street in Mentors’ Quarter","A girl sketching a city across a building facade","Close-up of the girl’s face and hands as she draws","A black-and-white triptych on canvas showing horses running behind a sofa","A mural of people in motion wearing different sneaker styles","Figures in motion on the left side of the mural","Intertwined arms and legs on the right side of the mural","Red tram painted on an apartment building in Cherepovets","The tram mural seen from across the street","Savanna","Drapery","Underwater world","Oil workers","Country house","PIK · Seashell","Portrait","Woodland animals","Facade mural","PIK · Glass sphere","Architectural drawing","Apple","Ship in a bottle"]
const describePhoto=item=>document.documentElement.lang==='en'?(labels[sources.indexOf(item)]||item.alt):item.alt;
const by=id=>root.getElementById(id);
const view=by('view'), track=by('track'), grid=by('grid'), project=by('project');
let count=files.length;const mod=v=>(v+count)%count,limit=(x,l,h)=>Math.max(l,Math.min(x,h));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0, scale=1, x=0, y=0, width, height, realW, realH, offset=0, moving=false, slideToken=0;
const touches=new Map();
let action='',base, lastTap=null, hasMoved=false;
const frames=files.map((item,k)=>{
 const tile=document.createElement('button'), thumb=new Image();
 thumb.loading='lazy';thumb.src=item.small;thumb.alt=item.alt;tile.append(thumb);grid.append(tile);
 tile.onclick=()=>openViewer(k);
 const frame=document.createElement('div'), bg=new Image(),pic=new Image();
 frame.className='frame';bg.className='mat';bg.alt='';
 pic.className='full';pic.alt=item.alt;
 frame.append(bg,pic);track.append(frame);
 return {frame,pic,tile};
});
function geometry(){
 width=view.clientWidth;height=view.clientHeight;
 let w=files[current].ratio;
 realW=Math.min(width,height*w); realH=realW/w;
}
function position(s=scale,a=x,b=y,ms=0){
 scale=limit(s,1,5);
 const mx=Math.max(0,(realW*scale-width)/2),my=Math.max(0,(realH*scale-height)/2);
 x=limit(a,-mx,mx);y=limit(b,-my,my);
 const p=frames[current].pic;
 p.style.transition=ms&&!reduced.matches?'transform '+ms+'ms cubic-bezier(.2,.7,.25,1)':'none';
 p.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
}
function render(){
 geometry();moving=false;offset=0;track.style.transition='none';track.style.transform='none';
 frames.forEach(({frame,pic},k)=>{
  if(k>=count){frame.hidden=true;frame.setAttribute('aria-hidden','true');return}
  const d=mod(k-current), rel=count>1&&d===count-1?-1:d;
  frame.hidden=rel>1;frame.setAttribute('aria-hidden',String(rel!==0));
  frame.style.transform='translate3d('+rel*100+'%,0,0)';
  pic.style.transition='none';pic.style.transform='none';
 });
 let pic=frames[current].pic;
 if(!pic.dataset.hi){pic.src=files[current].large; pic.dataset.hi='true'}
 position(1,0,0);
 by('pointer').textContent=(mod(current-initial)%total+1)+' / '+total;by('pointer').hidden=total===1;
  by('announce').textContent=(current%total+1)+(document.documentElement.lang==='en'?' of ':' из ')+total+'. '+describePhoto(files[current]);
}
let owner,initial=0;
function openViewer(i,series=0){
 total=sets[series].length;
 // With two views, the same neighbour must sit to both the left and the right.
 files=total===2?[...sets[series],...sets[series]]:sets[series];count=files.length;
 const ru=document.documentElement.lang==="ru";const name=series>2?(ru?extraSets[series-3].title:extraSets[series-3].en):series===2?(ru?"Градиент":"Gradient"):series===1?(ru?"Светящийся лес":"Glowing forest"):(ru?"Очистные сооружения":"Water treatment plant");dialog.setAttribute("aria-label",name);view.setAttribute("aria-label",name);
 frames.forEach(({frame,pic},k)=>{const a=files[k];delete pic.dataset.hi;pic.classList.toggle("woodland",series===1&&k===0);
  if(!a){frame.hidden=true;pic.removeAttribute('src');frame.querySelector(".mat").removeAttribute('src');return}
  frame.querySelector(".mat").src=a.small;pic.src=a.small;pic.alt=describePhoto(a)});
 owner=document.activeElement;initial=current=i;view.hidden=false;dialog.showModal();render();view.focus({preventScroll:true});
 by("close").setAttribute("aria-label",document.documentElement.lang==="ru"?"Закрыть фотографию":"Close photo");
}
function closeViewer(){dialog.close()}
dialog.onclose=()=>{slideToken++;touches.clear();action="";lastTap=null;moving=false;view.hidden=true;owner?.focus({preventScroll:true})};
by("close").onclick=closeViewer;
function drag(dx){
 offset=dx;track.style.transition='none';track.style.transform='translate3d('+dx+'px,0,0)';
}
function finishSwipe(dir){
 if(moving)return;moving=true;const id=++slideToken;
 const duration=reduced.matches?0:Math.round(175+135*(dir?1-Math.abs(offset)/width:.22));
 track.style.transition='transform '+duration+'ms cubic-bezier(.19,.73,.23,1)';
 track.style.transform='translate3d('+(-dir*width)+'px,0,0)';
 setTimeout(()=>{if(id===slideToken){current=mod(current+dir);render()}},duration+12);
}
function zoom(s,cx,cy,ms=0){
 const target=limit(s,1,5),factor=target/scale;
 position(target,cx-(cx-x)*factor,cy-(cy-y)*factor,ms);
}
function point(e){return {x:e.clientX-width/2,y:e.clientY-height/2}}
function pair(){
 const [a,b]=Array.from(touches.values());
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(3,Math.hypot(a.x-b.x,a.y-b.y))};
}
function begin(id,p,t){
 if(moving||touches.size>=2)return;
 touches.set(id,p);
 if(touches.size===2){
  if(offset)drag(0);action='pinch';lastTap=null;hasMoved=true;
  base={...pair(),scale,tx:x,ty:y};return;
 }
 action=scale>1.001?'pan':'swipe';base={...p,t,tx:x,ty:y};hasMoved=false;
}
function move(id,p){
 if(!touches.has(id))return;touches.set(id,p);
 if(action==='pinch'){
  const q=pair(),s=limit(base.scale*q.d/base.d,1,5),r=s/base.scale;
  position(s,q.x-(base.x-base.tx)*r,q.y-(base.y-base.ty)*r);return
 }
 const dx=p.x-base.x,dy=p.y-base.y;
 if(Math.hypot(dx,dy)>6)hasMoved=true;
 if(action==='pan')position(scale,base.tx+dx,base.ty+dy);
 if(total>1&&action==='swipe'&&hasMoved&&(offset||Math.abs(dx)>Math.abs(dy)))drag(limit(dx,-width,width));
}
function end(id,t,cancel=false){
 if(!touches.has(id))return;const p=touches.get(id);touches.delete(id);
 if(touches.size){action='pan';base={...touches.values().next().value,tx:x,ty:y,t};hasMoved=true;return}
 if(action==='swipe'&&offset){
  const n=Math.abs(offset),dt=t-base.t;
  finishSwipe(!cancel&&(n>Math.min(width*.19,170)||(n>32&&dt<280))?-Math.sign(offset):0);
 }else if(!cancel&&!hasMoved&&t-base.t<310){
  if(lastTap&&t-lastTap.t<330&&Math.hypot(lastTap.x-p.x,lastTap.y-p.y)<35){
   zoom(scale>1.001?1:2.5,p.x,p.y,240);lastTap=null;
  }else lastTap={...p,t};
 }else {lastTap=null;if(scale<1.006)position(1,0,0)}
 action='';
}
track.onpointerdown=e=>{
 if(e.button!==0||moving)return;
 e.preventDefault();track.setPointerCapture(e.pointerId);begin(e.pointerId,point(e),e.timeStamp)
};
track.onpointermove=e=>move(e.pointerId,point(e));
track.onpointerup=e=>end(e.pointerId,e.timeStamp);
track.onpointercancel=track.onlostpointercapture=e=>end(e.pointerId,e.timeStamp,true);
track.addEventListener('wheel',e=>{
 e.preventDefault();if(moving||touches.size)return;
 const p=point(e);zoom(scale*Math.exp(-e.deltaY*(e.deltaMode===1?.036:.0021)),p.x,p.y);
},{passive:false});
dialog.addEventListener('keydown',e=>{e.stopPropagation();
 if(view.hidden)return;
 if(e.key==='Escape'){e.preventDefault();closeViewer();return}
 if(e.key==='Tab'){e.preventDefault();by('close').focus();return}
 if(moving||touches.size)return;
 if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();const dx=+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),dy=+(e.key==='ArrowDown')-(e.key==='ArrowUp');
  if(scale>1)position(scale,x-dx*95,y-dy*95,110);else if(dx&&total>1)finishSwipe(dx);
 }
 if(['+','=','-','0'].includes(e.key)&&!e.ctrlKey&&!e.metaKey){
  e.preventDefault();zoom(e.key==='0'?1:scale*(e.key==='-'?.77:1.3),0,0,140)
 }
});
window.addEventListener('resize',()=>{if(!view.hidden){slideToken++;touches.clear();render()}});
window.openSet=openViewer;

})(files);