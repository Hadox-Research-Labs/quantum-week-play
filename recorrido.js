/* Neurolitiks Advanced Studies · El caso de los dos detectores */
;(()=>{
'use strict'
const nombres=['Apaga la salida B','Borra la marca','Rescata el mensaje','Busca el mínimo','Lee el diamante','Cruza la fibra','Siete horas de campo']
const roles=[
 'Antes de enviar el equipo a reparar, comprueba si las dos salidas siguen empatadas al girar el mando. Cada clic cuenta un fotón detectado.',
 'Ayer bastó girar el mando para cambiar el reparto de luz. Hoy dejó de funcionar. Averigua si los caminos llevan marcas distintas.',
 'Protege un mensaje. Comprueba cuándo tres copias corrigen un fallo y cuándo la mayoría te engaña.',
 'Tu laboratorio necesita elegir una distancia entre átomos. Cada cálculo cuesta tiempo. Decide dónde medir primero.',
 'Te toca medir un campo magnético sin confundirlo con un cambio de temperatura. Observa qué sucede con las dos caídas de brillo.',
 'Elige qué fibra instalar. Calcula cuánta luz llegará después de atravesar ambos tramos.',
 'Una brigada quiere comprar un sensor. Antes de recomendarlo, revisa si el equipo llegó al punto más importante.'
]
const reels={
 2:['TikTok','El fotón','https://www.tiktok.com/@hadox_research_labs/video/7725421353557413172'],
 15:['LinkedIn','El empate','https://www.linkedin.com/feed/update/urn:li:ugcPost:7544553110384377856/'],
 16:['Facebook','Cambiar la pregunta','https://www.facebook.com/reel/1335774945382905/']
}
const read=(name,def)=>{try{return localStorage.getItem(claveCurso(name))||def}catch{return def}}
const write=(name,v)=>{try{localStorage.setItem(claveCurso(name),v)}catch{}}
let idea=read('ctc-idea-1',''),reel=16
function progresoDe(n){
 try{return JSON.parse(read('ctc-hallazgos-1','{}'))?.[n]?.level||0}catch{return 0}
}
function nombreAccion(n){
 return ['Jugar · '+nombres[n-1],'Retomar la pregunta 1 de 2','Retomar la pregunta 2 de 2','Descargar mi microcredencial'][progresoDe(n)]||'Jugar'
}
const clip=$('inicio'),ver=$('verCorto')
clip.controls=false
ver.onclick=()=>{clip.controls=true;clip.muted=false;clip.play().catch(()=>{ver.hidden=true;$('trasCorto').innerHTML='Usa los controles del video o <a href="'+clip.getAttribute('src')+'">abre el corto</a>.'})}
clip.onplaying=()=>{ver.hidden=true;clip.parentElement.classList.add('enPlay');if(matchMedia('(max-width:730px)').matches)clip.scrollIntoView({block:'center'});$('trasCorto').textContent=''}
clip.onended=()=>{
 clip.parentElement.classList.remove('enPlay')
 $('trasCorto').textContent=reel===2?'Un clic es un registro de luz. Ahora decide qué harías con los dos contadores.':'Ahora te toca a ti. Tienes una medición más antes de tomar la decisión.'
 $('aceptar').focus({preventScroll:true});$('aceptar').scrollIntoView({block:'nearest'})
}
$('alternos').onclick=e=>{
 const i=+e.target.closest('[data-reel]')?.dataset.reel
 if(!reels[i])return
 reel=i;const [red,title,url]=reels[i],code='d01c'+String(i).padStart(2,'0')
 clip.pause();clip.dataset.archivo=code;clip.poster=code+'.jpg';clip.src=code+'.mp4'
 clip.setAttribute('aria-label',title+' · Corto con subtítulos')
 $('origenCorto').textContent=({2:'El reto de TikTok · ¿Qué cuenta un detector cuando recibe luz?',15:'El reto de LinkedIn · ¿Por qué los dos detectores marcan 200?',16:'Reto de Facebook · Descubre qué prueba pedir antes de pagar una reparación.'})[i]
 $('original').href=url;$('original').textContent='Ver publicación en '+red+' ↗'
 ver.hidden=false;ver.querySelector('b').textContent='Ver el corto · '+Math.round(duraciones[i-1])+' s'
 $('trasCorto').textContent='';$('alternos').open=false
 $('proyector').scrollIntoView({block:'center'});ver.click()
}
function choose(v,focus){
 if(!['igual','giro'].includes(v))return
 idea=v;write('ctc-idea-1',v)
 for(const b of $('decidir').children)b.setAttribute('aria-pressed',String(b.dataset.idea===v))
 $('respuesta').textContent=v==='igual'?'Quieres saber si se repite el empate. Si las dos explicaciones predicen lo mismo a 90°, ¿qué aprenderías al repetirlo?':'Quieres ver qué cambia al girar. Si el aparato siempre reparte por igual, ¿qué deberían marcar los contadores con otro ajuste?'
 $('aClase').hidden=false
 if(focus)$('aClase').scrollIntoView({block:'nearest'})
}
$('decidir').onclick=e=>choose(e.target.dataset.idea,true)
choose(idea,false)
const params=new URLSearchParams(location.search)
const red=({facebook:'Facebook',tiktok:'TikTok',linkedin:'LinkedIn'})[params.get('utm_source')]
function contexto(n,cap){
 const id='d0'+n+'c'+String(cap).padStart(2,'0')
 const fuente=red&&params.get('utm_content')===id?red:'Corto'
 const link=$('redEntrada')
 link.hidden=!cap
 if(cap){
  link.href='#dia-'+n+'-c-'+cap
  link.textContent=fuente+' · '+cap+' de 24  /  Ver el corto'
 }
 const el=$('pruebaInicial')
 el.hidden=n!==1||cap!==16||!!idea
 if(!el.hidden){
  el.replaceChildren()
  const opciones=$('decidir').cloneNode(true)
  opciones.id='prediccion'
  opciones.onclick=e=>{
   if(!e.target.dataset.idea)return
   choose(e.target.dataset.idea,false)
   el.replaceChildren()
   const resp=document.createElement('p')
   resp.textContent=$('respuesta').textContent
   el.append(resp)
  }
  el.append(opciones)
 }
}
const video=$('video'),classArea=$('clase'),lab=$('lab')
const episode=/^#clase-([12])-c-([1-9]|1\d|2[0-4])$/
let limit=null,stop=false
function updateClass(n,cap){
 const info=cap&&capitulos[cap-1]
 const first=n===1
 const label='Clase '+n+' de 7 · '+dias[n-1].t
 contexto(n,cap)
 $('nombre').textContent=info?info.title:dias[n-1].t
 $('posicion').textContent=info?label+' / '+reloj(info.t):'Día '+n+' de 7 · Edgar Valdés'
 $('pregunta').textContent=first?'¿Basta un empate para mandar el aparato a reparar?':dias[n-1].q
 $('rol').textContent=first&&cap===16?
   (idea?(idea==='igual'?'Elegiste repetir el ajuste. ':'Elegiste girar el mando. '):'Tú decides si pagas la reparación. ')+
   'Las barras del corto son dos predicciones para el detector A. Una dice que siempre marcará 200. La otra dice que depende del ángulo. A 90° empatan. ¿Cómo las distinguirías?':
   info?dias[n-1].clips[cap-1].s+' '+roles[n-1]:roles[n-1]
 const equipo=$('lab')
 if(first&&cap===16){
   $('verclase').after(equipo)
   equipo.querySelector('h3').textContent='Prueba los dos mandos de la clase'
   equipo.querySelector('p').textContent='La fase es el ángulo que giras. Ponla en 0°. Sube el contraste al máximo y bájalo a cero. ¿Cuánto cambia D0? En el juego D0 se llama A y D1 se llama B.'
   equipo.querySelector('a').hidden=true
 }else if(first){
   $('ejemplo').after(equipo)
   equipo.querySelector('h3').textContent='Ensaya con los dos detectores'
   equipo.querySelector('p').textContent='Simulación de 400 intentos. Prueba 90° y después 0°. Cambia el contraste y repite.'
   equipo.querySelector('a').hidden=false
   equipo.querySelector('a').href='#juego-1'
   equipo.querySelector('a').textContent=nombreAccion(1)+' →'
 }else $('ejemplo').after(equipo)
 $('recursos').hidden=n>2
 $('recursos').open=false
 $('juegoClase').textContent=nombreAccion(n)+' →'
 $('finJuego').textContent=nombreAccion(n)+' →'
 $('condiciones').textContent=progresoDe(n)===3?'Tu logro está guardado en este navegador.':'Gana el juego del día y acierta dos preguntas. Descarga al instante tu microcredencial personal de autoevaluación. Puedes reintentar.'
 const start=info?.t||0,end=info?(capitulos[cap]?.t??2160):2160
 limit=info&&cap<24?end:null;stop=false
 $('enCurso').innerHTML='<div id="repro"><button id="escuchar">'+(info?'Ver este fragmento · '+Math.round(end-start)+' s':'Reproducir clase · 36 min')+'</button>'+(info?'<a href="#dia-'+n+'">Desde el inicio · 36 min</a>':'')+'</div><div id="puente" role="status"></div>'
 $('escuchar').onclick=()=>{
   if(!video.paused){video.pause();return}
   if(video.ended){video.currentTime=0}
   video.play().catch(()=>{$('puente').textContent='Pulsa reproducir en el video. También puedes abrir la transcripción.'})
 }
 $('irJuego').querySelectorAll('.practicaCurso').forEach(a=>a.remove())
 $('juegoClase').insertAdjacentHTML('afterend','<a class="practicaCurso" href="#practica-'+n+'">Práctica opcional · 15 min</a>')
 if(first&&cap===16)equipo.after($('irJuego'))
 else if(n<=2)$('verclase').after($('irJuego'))
 else classArea.append($('irJuego'))
}
function fin(){
 if(stop)return
 stop=true;limit=null
 const n=day.n
 $('puente').textContent=n===1?'Ahora prueba el aparato. En el juego cambiarás el ángulo y verás adónde va la luz.':roles[n-1]
 $('escuchar').textContent=video.ended?'Repetir la clase':'Seguir viendo la clase'
 if(location.hash==='#clase-1-c-16'){
  $('puente').innerHTML='En el juego usarás el contraste máximo. D0 y D1 son los detectores A y B. <a class="btn" href="#juego-1">'+nombreAccion(1)+' →</a>'
  $('puente').scrollIntoView({block:'nearest'})
 }else $('juegoClase').scrollIntoView({block:'nearest'})
}
video.addEventListener('timeupdate',()=>{
 if(limit&&!video.paused&&!video.seeking&&video.currentTime>=limit){video.pause();fin()}
})
video.addEventListener('ended',fin)
video.addEventListener('playing',()=>{
 if($('escuchar'))$('escuchar').textContent='Pausar'
 if(stop){stop=false;$('puente').textContent=''}
})
video.addEventListener('pause',()=>{
 if(!stop&&$('escuchar'))$('escuchar').textContent='Continuar la clase'
})
const navs=['bienvenida','caso','jugar','coleccion','mapa','ayuda','clase','repaso','taller']
function route(){
 const h=location.hash
 const hit=h.match(episode)
 let section='bienvenida',target=null
 if(/^#(?:juego|pista)-[1-7]$/.test(h)||h==='#jugar')section='jugar'
 else if(h==='#coleccion')section='coleccion'
 else if(h==='#mapa'||h==='#ruta')section='mapa'
 else if(h==='#reglas'||h==='#ayuda')section='ayuda'
 else if(h==='#caso')section='caso'
 else if(/^#(?:taller|practica-[1-7])$/.test(h))section='taller'
 else if(/^#dia-[1-7]-c-\d+$/.test(h)){section='repaso';target=$('concepto-'+Number(h.split('-').pop()))}
 else if(h==='#repaso')section='repaso'
 else if(hit||/^#(dia-[1-7]|clase|simulador-[125]|mandos-2|lab)$/.test(h)){
   section='clase'
   if(h.includes('simulador')||h.includes('mandos'))target=h==='#mandos-2'?$('mandos'):day.n===2?$('laboratorioParejas'):lab
 }
 // Los enlaces originales al capítulo siempre conservan su minuto.
 if(section!=='clase')video.pause()
 if(section!=='bienvenida'){clip.pause();clip.parentElement.classList.remove('enPlay')}
 document.querySelectorAll('video.corto').forEach(v=>v.pause())
 for(const id of navs)$(id).hidden=id!==section
 document.body.dataset.vista=section
 if(section==='clase'){
  updateClass(day.n,hit?+hit[2]:0)
  $('clase').after($('repaso'))
  $('repaso').hidden=false
 }
 if(section==='repaso'&&target)target.open=true
 if(section==='bienvenida'){
  const n=Math.min(7,Math.max(1,parseInt(read('ctc-dia-actual','1'),10)||1))
  $('retomar').hidden=!progresoDe(n)
  $('retomar').href='#juego-'+n;$('retomar').textContent='Día '+n+' · '+nombreAccion(n)
 }
 if(section==='jugar'){
   $('otros').open=false
   write('ctc-dia-actual',$('sel').querySelector('[aria-current]')?.textContent||'1')
 }
 if(section==='taller')$('finJuego').textContent=nombreAccion(day.n)+' →'
 if(section==='caso')choose(idea,false)
 if(target)target.scrollIntoView({block:'start'})
 else scrollTo(0,0)
}
addEventListener('hashchange',route)
if('scrollRestoration' in history)history.scrollRestoration='manual'
route()
})()

