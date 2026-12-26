(()=>{
 const dock=document.querySelector('#pearl'),root=document.querySelector('#works');
 const shield=document.querySelector('#number-shield');
 let line,pen,digits,focusReturn=false,pressed;
 function set(n,focus=false){
   const open=n>0,phone=n===2;
   dock.toggleAttribute('data-open',open);
   dock.toggleAttribute('data-number',phone);
   line.setAttribute('aria-label',phone?'Закрыть номер телефона':open?'Позвонить в студию':'Связаться со студией. Показать телефон и форму заявки');
   line.setAttribute('aria-expanded',String(open));
   line.setAttribute('aria-controls',open?'digits':'pen');
   pen.tabIndex=open&&!phone?0:-1;
   pen.setAttribute('aria-hidden',String(!open||phone));
   pen.inert=!open||phone;
   digits.setAttribute('aria-hidden',String(!phone));digits.inert=!phone;
   shield.hidden=!open;
   if(focus)line.focus({preventScroll:true})
 }
 function init(){
   line=dock.querySelector('#line');pen=dock.querySelector('#pen');digits=dock.querySelector('#digits');
   if(!line)return requestAnimationFrame(init);
   set(0);
   line.addEventListener('pointerdown',()=>{
    clearTimeout(pressed);dock.setAttribute('data-press','');pressed=setTimeout(()=>dock.removeAttribute('data-press'),124)
   });
   line.onclick=()=>set(dock.hasAttribute('data-number')?0:dock.hasAttribute('data-open')?2:1);
   line.onkeydown=e=>{
     if(e.key==='ArrowUp'&&!dock.hasAttribute('data-number')){
       e.preventDefault();set(1);pen.focus({preventScroll:true})
     }
   };
   pen.onkeydown=e=>{
     if(e.key==='ArrowDown'){e.preventDefault();line.focus({preventScroll:true})}
   };
   digits.querySelector('button').onclick=()=>set(0,true);
   shield.onpointerup=e=>{
     if(e.pointerType==='touch'||e.pointerType==='pen'){
       e.preventDefault();
       set(0,true);
     }
   };
   shield.onclick=()=>set(0,true);
   const watcher=new MutationObserver(()=>{
     const dialog=!!document.querySelector('[role=dialog]');
     if(dialog!==focusReturn){
       focusReturn=dialog;
       if(dialog){dock.style.opacity='0';dock.style.pointerEvents='none'}
       else{set(0,true);dock.style.opacity='';dock.style.pointerEvents=''}
     }
   });
   watcher.observe(document.body,{childList:true,subtree:true});
   const swap=new MutationObserver(()=>{if(!focusReturn)set(0)});
   swap.observe(root,{attributes:true,attributeFilter:['data-current']});

   document.addEventListener('keydown',e=>{
    if(!focusReturn&&e.key==='Escape'&&dock.hasAttribute('data-open')){
     e.preventDefault();e.stopImmediatePropagation();set(0,true)
    }
   },true);
   dock.addEventListener('focusout',e=>{if(e.relatedTarget&&!dock.contains(e.relatedTarget)&&!e.relatedTarget.closest('[role=dialog]')&&!focusReturn)set(0)});
   window.readyOrb=true
 }
 init()
})();
