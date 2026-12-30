'use strict';
(()=>{
 const q=s=>document.querySelector(s);
 const v=q('#video'),play=q('#play'),note=q('#notice'),key='curso-tca-v2-'+v.dataset.id;
 const chapters=Array.from(document.querySelectorAll('[data-time]'));
 const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 let saved=0,prev=-1;
 try{saved=Number(localStorage.getItem(key))||0}catch{}
 function save(t){try{localStorage.setItem(key,String(t))}catch{}}
 function jump(t=0){
  v.scrollIntoView({block:'center'});
  if(t!==null)v.currentTime=t;
  v.play().catch(()=>note.textContent='Pulsa el botón de reproducción sobre el video o abre el archivo directamente.');
 }
 if(saved>4 && saved<(chapters.length?1036:115))play.textContent='▶ Continuar en '+fmt(saved);
 play.onclick=()=>{if(!v.paused){v.pause();return}jump(v.ended?0:v.currentTime>0?null:saved)};
 chapters.forEach(b=>b.addEventListener('click',()=>jump(Number(b.dataset.time))));
 v.addEventListener('play',()=>{play.textContent='Pausar';note.textContent=''});
 v.addEventListener('pause',()=>{play.textContent='▶ Continuar en '+fmt(v.currentTime)});
 v.addEventListener('error',()=>{note.textContent='No se pudo abrir el video aquí. Prueba el enlace al archivo o lee la transcripción.'});
 v.addEventListener('timeupdate',()=>{
  const t=Math.floor(v.currentTime);
  if(t===prev)return;
  prev=t;save(t);
  const cur=chapters.filter(el=>Number(el.dataset.time)<=v.currentTime+.04).pop();
  chapters.forEach(el=>el.setAttribute('aria-current',String(cur===el)));
 });
 v.addEventListener('ended',()=>{
  saved=0;save(0);play.textContent='▶ Repetir';
  note.textContent=chapters.length?'Terminaste la clase 1. Sigue con la práctica de los doce pozos.':'Terminaste la bienvenida. Continúa con la clase 1.';
  (q('.note')||q('#bienvenida .row strong'))?.scrollIntoView({block:'center'});
 });
 function target(){
  const hash=location.hash.slice(1);
  if(hash==='texto')q('#texto').open=true;
  if(/^cap[1-6]$/.test(hash)&&chapters.length){
    const t=Number(document.getElementById(hash).dataset.time);
    saved=t;v.currentTime=t;play.textContent='▶ Ver desde '+fmt(t);v.scrollIntoView({block:'center'});
  }
  if(!q('#old'))return;
  const names={fase:'Fase',rastro:'Rastro',reloj:'Relevo'};
  const param=new URLSearchParams(location.search).get('utm_content');
  const k=Object.hasOwn(names,hash)?hash:/^relevo_(tt|ig|fb|li)_01$/.test(param)?'reloj':'';
  const old=q('#old');old.hidden=!k;
  if(k){const a=document.createElement('a');a.href='lab.html#'+k;a.textContent='¿Venías a jugar? Abrir '+names[k]+' →';old.replaceChildren(a)}
 }
 window.addEventListener('hashchange',target);target();
 q('a[href="#texto"]').onclick=()=>{q('#texto').open=true};
})();