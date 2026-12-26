(()=>{
const W=853,H=1280,cap=x=>Math.min(1,Math.max(0,x)),ease=x=>cap(x)**2*(3-2*cap(x));
const sheet=(w=W,h=H)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')};
const paper='#fff7e7',lead='#362c26',red='#b33723';
const colours=['#652617','#b94921','#e19949','#f1b6a1','#fff2d6'];
const edge='M277 -8Q267 14 255 25Q224 14 242 45Q219 23 222 62Q192 52 211 81C219 135 145 79 127 104Q115 110 139 121Q114 116 127 130L167 165Q97 148 84 107Q76 187 91 225L174 249Q135 223 97 284Q77 282 102 312Q80 325 98 352Q80 367 102 401Q84 425 116 442Q158 453 164 388Q171 439 210 439C201 483 134 486 120 506Q114 517 146 514Q119 533 154 536Q127 547 159 558Q141 567 166 582Q143 594 173 599Q166 637 130 646Q137 665 151 655Q187 628 218 553C202 642 227 666 205 692Q168 726 94 702L88 731Q150 756 209 706L151 758Q176 791 234 708Q221 776 170 800L185 812Q159 833 181 837Q229 864 253 857Q205 908 126 938Q137 971 161 961Q177 954 201 908L227 994L278 989L307 945L365 1021Q393 961 349 904Q296 893 299 853L316 849L372 887L363 852Q389 847 397 830Q333 813 322 743Q322 707 355 712L381 753L395 760L391 719L438 802L452 809L438 768Q479 809 469 789Q443 758 461 770L463 756L428 708Q462 722 500 779Q521 733 519 682Q484 667 448 661Q489 638 516 660L527 625L517 600L482 580Q492 551 476 508Q506 517 517 495L534 511Q553 464 524 451Q555 401 531 327Q514 356 501 419Q478 423 468 408Q452 339 523 308Q537 270 530 249L517 266L535 210L526 159L506 254Q453 276 404 254Q367 211 410 217L452 222L457 202L430 197L457 166L439 166L462 141L441 138L439 124L410 132Q391 187 361 167L360 118L387 99L381 83Q321 99 374 70L359 61L321 58L328 26L315 35L305 -9Z';
const folds=[
'M81 132C160 234 252 145 306 199S406 204 437 137','M90 204C201 267 289 243 345 224C405 198 411 221 455 163',
'M92 222Q222 285 337 252Q357 286 402 274Q436 310 503 254','M180 248C240 322 321 289 343 290C385 287 391 344 430 349Q497 319 529 307',
'M179 251C161 331 330 388 430 349C408 420 309 455 194 436','M101 366Q148 395 166 378Q184 415 269 390',
'M114 508Q258 507 359 436Q298 501 307 581Q321 728 223 819','M170 599Q238 472 389 462Q444 432 464 410',
'M232 744Q263 666 306 597M315 623Q432 592 402 476Q432 444 456 469Q483 494 486 568Q476 638 405 691Q376 711 338 715Q302 739 328 791',
'M331 720Q290 803 375 877M303 701Q254 775 295 852M241 850Q224 934 225 976M293 851Q303 914 367 1000',
'M348 221L347 269Q358 298 373 286M411 215C479 237 417 271 526 300M457 352Q446 401 478 497M497 420Q522 434 534 360',
'M155 753Q184 773 234 695M232 844Q214 838 245 789M204 901Q230 897 245 859M400 682L463 755M439 667L514 701'
];
const oval='M113 60C55 67 21 112 44 168C65 223 143 204 158 166C182 96 89 73 79 129C67 169 126 176 129 139Q128 114 108 127M110 61C192 53 239 142 184 224L135 193Q175 163 145 119M81 194Q78 227 104 239L180 225M149 112Q129 69 102 65M114 104L81 72M94 111L60 86M80 132L42 116M80 149L40 144M89 164L49 175M111 171L82 200M126 154L121 191';
const fan='M93 216Q80 176 36 146Q11 132 22 107Q17 84 38 84Q39 63 58 65Q66 39 85 48Q103 26 122 42Q142 37 151 56Q173 44 182 74Q200 73 196 96Q218 109 197 141L133 209L147 226L81 232L93 216M93 216L39 84M99 216L57 64M106 216L85 47M111 216L122 42M118 216L151 56M122 216L182 74M128 215L196 96M52 136Q111 86 180 131M71 160Q108 126 157 155M85 187Q104 163 142 175';
const take='M188 681 C90 634 15 719 31 858 C38 1017 227 1030 238 838 C251 643 100 635 56 725';
const arrow='M208 706 Q221 599 302 570 M270 568 L304 570 L288 592';
const curve=d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return {p:new Path2D(d),len:p.getTotalLength()}};
const ink=(c,s,q,w,col,alpha=1)=>{
 if(q<=0)return;c.save();c.globalAlpha*=cap(alpha);c.lineCap=c.lineJoin='round';c.lineWidth=w;c.strokeStyle=col;
 if(q<1)c.setLineDash([s.len*q,s.len+3]);c.stroke(s.p);c.restore()
};
function line(c,x,y,u,v,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function box(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function shading(c,a,b,d,e,colors){const gr=c.createLinearGradient(a,b,d,e);colors.forEach((v,i)=>gr.addColorStop(i/(colors.length-1),v));return gr}
function shadow(c,x=6,y=15,blur=20,col='#1a0b058c'){c.shadowOffsetX=x;c.shadowOffsetY=y;c.shadowBlur=blur;c.shadowColor=col}
function at(c,x,y,r,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}
const layers={};let loading;
window.loadStudy=()=>loading??=Promise.all(Object.entries({"desk":"/artalyans/media/e9648dc56d52456273a0.webp","graphite":"/artalyans/media/e8c5f8fe69e31a70b077.webp","tint":"/artalyans/media/88a2883eb28883da0c54.webp","scrap":"/artalyans/media/f7be1267bbb0d642c6b4.webp","print":"/artalyans/media/f24e0ede47c3b6fd1fc2.webp"}).map(([key,src])=>{const img=new Image();img.fetchPriority='low';img.src=src;layers[key]={canvas:img};return img.decode()}));
const tape=(c,x,y,w,r)=>{
 at(c,x,y,r);box(c,-w/2,-22,w,44,'#e1c490b3');
 for(let i=0;i<47;i++)line(c,-w/2+Math.sin(i*12)*3,i-23,w/2+Math.cos(i*8)*3,i-23,'#ffe6ad44',1);c.restore()
};
function chips(c,x,y,s,t,vert){
 for(let i=0;i<5;i++){
  const p=cap(t*6-i);if(p<=0)continue;
  at(c,x+(vert?0:i*s*76),y+(vert?i*s*61:0),-.104+.06*Math.cos(i),s);
  for(let k=0;k<34*p;k++)line(c,k*1.72,5+Math.sin(k*17)*3,k*1.72+16,-30+Math.cos(k*11)*4,colours[i],1.7+.7*Math.sin(k));c.restore()
 }
}
window.createShellStudy=({photo,bare,fine,plane,ref,variant})=>{
 const outline=curve(edge),details=folds.concat(fine.slice(0,31),fine.slice(39,53)).map(curve);
 const forms=[curve(fan),curve(oval),curve(take),curve(arrow)];
 let desk,graphite,tint,scrap,strokes,print;
 function build(){({desk,graphite,tint,scrap,print}=layers);strokes=sheet(577,1050)}
 function reveal(c,img,k){
   if(k<=0)return;
   if(k>=1){c.drawImage(img,0,0);return}
   const y=k*1510-250,front=k*42,lane=Math.floor(front),dir=lane%2?1:-1;
   c.save();c.beginPath();c.moveTo(0,-5);
   for(let x=0;x<=580;x+=4){
     const px=dir*(x-286)/576+.5;
     const l=cap(4*(front-lane-px)+.55)*34;
     c.lineTo(x,y+.45*(285-x)+16*Math.cos(.034*x)+9*Math.sin(x*5.13)+l)
   }
   c.lineTo(580,-5);c.closePath();c.clip();c.drawImage(img,0,0);c.restore()
 }
 function drawStudy(c,q,h,t,dark){
   const col=dark?'#ffc89c':lead;
   if(t>0||h>0){
     strokes.clearRect(0,0,577,1050);
     if(h>0&&t<1){strokes.globalAlpha=dark?.24:.91;reveal(strokes,graphite.canvas,h)}
     if(dark&&q>.08&&t<.65){
       strokes.globalAlpha=.94*(1-ease(t*1.55));
       for(let i=0;i<3;i++){
         const a=ease((q-.06-i*.2)/.4),y=[0,464,730][i],high=[464,266,310][i];
         if(a)strokes.drawImage(scrap.canvas,0,y,577,high,(-1)**i*(1-a)*275,y-(1-a)*42,577,high)
       }
     }
     if(t>0){strokes.globalAlpha=1;reveal(strokes,tint.canvas,t)}
     strokes.globalAlpha=1;c.save();c.clip(outline.p);c.drawImage(strokes.canvas,0,0);c.restore()
   }
   for(let i=0;i<3;i++){at(c,i*2-2,1.5-i*.9,(i-1)*.005);ink(c,outline,q,1.49+i*.28,col,(i===1?.92:.3)*(1-t*.37));c.restore()}
   for(let i=0;i<details.length;i++){
     const a=cap(h*1.42-.42*i/details.length);
     ink(c,details[i],a,1.24+(i%3)*.51,i%4&&t>.08?(dark?'#ffdab1':'#672b15'):col,(.85-i%3*.12)*(1-.59*t))
   }
 }
 function page(c,m){
    const prog=(t,d)=>ease((m-t)/d);
    at(c,411,640,-.056);c.translate(-362,-558);
    const q=prog(1770,1630),h=prog(2180,1980),t=prog(3700,1640);
    for(let i=0;i<3;i++){
      const v=prog(240+i*432,485);
      if(v<=0)continue;
      at(c,136,224+i*301,[-.14,.135,-.08][i]);
      c.globalAlpha=v*.32;
      line(c,-106,0,97,0,'#493734',1.5);line(c,0,-135,0,138,'#493734',1.3);
      c.globalAlpha=1;
      if(i<2){
        c.translate(-89,-109);c.scale(.81,.81);
        ink(c,forms[i],v,2.45,lead,.83);c.translate(-1.7,2.4);ink(c,forms[i],v,1.55,lead,.55);
        c.rotate(-.021);ink(c,forms[i],v,1.65,lead,.28);
        c.save();c.clip(forms[i].p);
        for(let j=0;j<68*v;j++){const u=79+Math.sin(j*.5)*19;line(c,3,111+j*2.7,u+Math.sin(j*12)*18,72+j*2.7,'#3b2d2463',1.2)}
        c.restore()
      }else{
        c.scale(.29,.26);c.translate(-301,-512);
        ink(c,outline,v,6.6,lead,.89);c.globalAlpha=.78*v;c.drawImage(graphite.canvas,0,0);c.globalAlpha=1;
        details.slice(0,13).forEach(s=>ink(c,s,v,4.6,lead,.71))
      }
      c.restore()
    }
    ink(c,forms[2],prog(1470,425),4,red);ink(c,forms[3],prog(1650,420),3.7,red);
    at(c,231,124,.012,.809);
    c.globalAlpha=prog(1730,350)*.28;
    line(c,304,-33,297,1074,lead,1.5);line(c,28,287,578,280,lead,1.3);line(c,49,680,554,655,lead,1.6);
    c.globalAlpha=1;drawStudy(c,q,h,t,false);c.restore();
    chips(c,283,1020,1.02,prog(3310,1390),false);
    c.restore()
 }
 function board(c,m){
    const deft=(st,d)=>ease((m-st)/d), u=ref.naturalWidth/2,v=ref.naturalHeight/2;
    const spread=deft(2110,795);
    const pieces=[
      [0,0,1,2,293,605,433,862,-.11,215,367,243,469,-.155],
      [1,0,1,1,617,395,337,337,.12,202,736,244,238,.102],
      [1,1,1,1,555,890,380,336,-.059,215,973,271,226,-.104]
    ];
    const pinned=m>=2905&&pinnedSheet;
    if(pinned)c.drawImage(pinned.canvas,0,0);
    else pieces.forEach(([sx,sy,sw,sh,...a],i)=>{
      const p=deft(160+i*490,540);if(!p)return;
      const v0=k=>a[k]+(a[k+5]-a[k])*spread;
      const x=v0(0)+(i===0?-630:610)*(1-p),y=v0(1)-(1-p)*142,w=v0(2),h=v0(3);
      at(c,x,y,v0(4)+(.5-i)*.3*(1-p));shadow(c,-4,12,17);
      box(c,-w/2-12,-h/2-12,w+24,h+24,paper);c.shadowColor='transparent';
      c.drawImage(ref,u*sx+6,v*sy+6,u*sw-12,v*sh-12,-w/2,-h/2,w,h);
      c.globalAlpha=deft(600+i*490,150);tape(c,0,-h/2-8,w*.47,i===0?-.03:.18);c.restore()
    });
    const on=deft(2200,640);if(!on)return;
    at(c,545+526*(1-on),617,.052+.16*(1-on));
    if(!pinned){
      shadow(c,-7,15,19);box(c,-221,-479,442,958,'#f3eee1');c.shadowColor='transparent';
      box(c,-206,-464,412,874,shading(c,-207,-460,206,410,['#35302e','#201a1b','#2e2827']));
      tape(c,14,-469,173,-.062);
      if(m>=2905){pinnedSheet=sheet();pinnedSheet.drawImage(c.canvas,0,0)}
    }
    chips(c,-166,458,.93,deft(2920,1010),false);
    c.translate(-257,-448);c.scale(.85,.823);
    drawStudy(c,deft(2560,1420),deft(2660,1660),deft(3790,1640),true);c.restore()
 }
 function mock(c,ms){
   const arrive=ease((ms+230)/760),place=ease((ms-510)/1210),adjust=ease((ms-1470)/550);
   const shift=1-arrive;
   at(c,427+shift*884,639-shift*245,-.058+shift*.16,.76+.055*arrive);
   if(!mount){
     mount=sheet(1000,1440);
     shadow(mount,-12,16,18);box(mount,47,54,906,1342,paper);mount.shadowColor='transparent';
     mount.drawImage(bare.canvas,74,80)
   }
   c.drawImage(mount.canvas,-500,-720);c.translate(-426,-640);
   c.save();c.clip(plane,'evenodd');
   const sc=.65+.35*place,dx=298*(1-sc)+23*(1-adjust),dy=474*(1-sc);
   c.translate(dx,dy);c.scale(sc,sc);c.globalAlpha=ease((ms-318)/450)*.93;c.drawImage(print.canvas,0,0);c.restore();
   c.globalAlpha=ease((ms-318)/445)*(1-ease((ms-1940)/480));
   const x=67*sc+dx,y=dy+4,w=484*sc,h=1030*sc;
   c.strokeStyle='#f9eee2';c.lineWidth=1.5;c.strokeRect(x,y,w,h);
   for(const a of [x,x+w])for(const b of [y,y+h]){box(c,a-9,b-9,18,18,'#211b19');box(c,a-7,b-7,14,14,'#fff8ed')}
   c.globalAlpha=ease((ms-381)/245);
   tape(c,375,-14,212,.143);
   c.restore()
 }
 function draw(c,t){
   if(!desk)build();
   const a=ease((t-1860)/465)*(1-ease((t-11260)/440));
   if(a<=0)return;
   const m=cap((t-1960)/5600)*5600;
   // Fade the pad, the drawings and the mounted print together.
   const stage=staging;
   if(m!==previous){
     if(variant!==3||m<2905||!pinnedSheet)stage.drawImage(desk.canvas,0,0);
     if(variant===3)board(stage,m);else page(stage,m);
     previous=m
   }
   if(t>8170&&(t<10830||!mountedReady)){
     mounted.drawImage(stage.canvas,0,0);mock(mounted,t-8400)
     mountedReady=t>=10830
   }
   c.save();c.globalAlpha=a;c.drawImage(t>8170?mounted.canvas:stage.canvas,0,0);c.restore()
 }
 const staging=sheet(),mounted=sheet();
 let previous=-1,pinnedSheet,mount,mountedReady=false;
 return draw
}
})();
