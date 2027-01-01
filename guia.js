/* Cuántica, tecnología y ciencia · avance por reproducción continua en este navegador */
;(()=>{
'use strict'
const v=$('video'),body=document.body, lead=$('leccionPaso'), tail=$('salidaPaso')
const secs=2160, labels=['Clase completa','Práctica','Juego','Dos preguntas','Microcredencial']
const memory=new Map(),states={},lessons=[1,2,3]
let n=1,view='',canSave=saved,start=0,lastWhole=-1,sourceReady=false
const stamp=k=>claveCurso('ctc-completa-v1-'+k)
function get(k,fallback){
 try{return JSON.parse(localStorage.getItem(stamp(k)))??memory.get(k)??fallback}
 catch{canSave=false;return memory.get(k)??fallback}
}
function set(k,value){
 memory.set(k,value)
 try{localStorage.setItem(stamp(k),JSON.stringify(value))}catch{canSave=false}
}
function read(i){
 const a=get(i,{})
 return {at:Number.isFinite(a.at)&&a.at>=0&&a.at<=secs?a.at:0,ok:a.ok===true&&a.at===secs}
}
for(const i of lessons)states[i]=read(i)
function persist(){
 if(!states[n])return
 const other=read(n),s=states[n]
 s.at=Math.max(s.at,other.at);s.ok ||= other.ok
 set(n,s)
}
function mergeBadges(){
 try{for(const id of JSON.parse(localStorage.getItem(key)||'[]'))if(Number.isInteger(id)&&id>0&&id<8)done.add(id)}catch{}
}
const available=i=>lessons.includes(i)
const seen=i=>available(i)&&states[i].ok
const ready=i=>seen(i)&&done.has(i)
const explored=i=>ready(i)||seen(i)&&get('lab-'+i,false)===true
const medal=i=>curso.nivel(i)===3
const next=i=>!seen(i)?'#dia-'+i:!ready(i)?'#practica-'+i:'#juego-'+i
const gameName=()=>n===3?'Rescata el mensaje':n===1?'Apaga la salida B':'Borra la marca'
Object.assign(curso,{vista:seen,ejercicio:i=>curso.practica(i)&&explored(i),practica:i=>view==='taller'&&i===n&&seen(i),juego:ready,resuelta:i=>{
 if(!curso.practica(i))return
 showGameLink()
}})
const last=()=>{const d=get('ultima',1);return available(d)?d:1}
function meter(step){
 body.dataset.paso=step
 $('trayecto').innerHTML='<div class="avanceG"><span>Clase '+n+' de 7</span><strong>Paso '+step+' de 5</strong></div><div class="marcasG" aria-hidden="true">'+labels.map((_,i)=>'<i class="'+(step===i+1?'actual':step>i+1?'hecho':'')+'"></i>').join('')+'</div><div class="ahoraG">'+labels[step-1]+(step===1?' · 36 min · Edgar Valdés':'')+'</div>'
}
function menu(){
 const i=available(n)?n:last()
 $('menuCurso').innerHTML='<a href="'+next(i)+'">Continuar la clase '+i+'</a>'+
 (seen(i)?'<a href="#dia-'+i+'">Volver al video</a><a href="#practica-'+i+'">Práctica</a><a href="#repaso-'+i+'">Repasar los 24 conceptos</a>':'')+
 '<a href="#mapa">Programa del curso</a><a href="#reglas">Cómo avanzar</a><a href="#coleccion">Mis logros</a>'
 $('regreso').href=next(i)
}
$('salirGuia').addEventListener('click',e=>{if(e.target.closest('a'))$('salirGuia').open=false})
document.addEventListener('click',e=>{if(!$('salirGuia').contains(e.target))$('salirGuia').open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('salirGuia').open){$('salirGuia').open=false;$('salirGuia').querySelector('summary').focus()}})
function steps(){
 const level=curso.nivel(n)
 return ['Termina los 36 minutos para abrir la práctica.','Resuelve la práctica para abrir el juego.','Gana para abrir las dos preguntas.','Acierta las dos para descargar tu microcredencial.']
 .map((txt,j)=>'<li class="'+([seen(n),ready(n),level>0,level===3][j]?'listo':'')+'">'+txt+'</li>').join('')
}
function status(message){if($('mensajeVideo'))$('mensajeVideo').textContent=message}
function advance(){
 if(view!=='clase')return
 const s=states[n]
 $('minutos').textContent=reloj(Math.floor(s.at))+' de 36:00'
 $('linea').value=s.at
 const b=$('escuchar')
 b.textContent=!v.paused?'Pausar la clase':s.ok&&v.ended?'Volver a ver la clase':s.at>0&&!s.ok?'Continuar desde '+reloj(v.currentTime>0?v.currentTime:s.at):'Reproducir clase completa · 36 min'
}
function unlock(){
 if(!seen(n)||view!=='clase')return
 menu()
 $('fases').innerHTML=steps()
 $('siguiente').hidden=false
 $('siguiente').href=next(n)
 $('siguiente').textContent=!ready(n)?'Abrir práctica · 15 min →':medal(n)?'Recuperar microcredencial →':curso.nivel(n)?'Continuar las preguntas →':'Jugar · '+gameName()+' →'
 $('avisoPaso').textContent='Clase completa · '+(ready(n)?'Práctica resuelta':'Práctica desbloqueada')
 $('repro').classList.add('repetir')
}
function progress(force=false){
 if(!sourceReady||view!=='clase'||!states[n]||seen(n)||!Number.isFinite(v.duration)||v.duration<secs-1||v.seeking)return
 // La posición del mando y el evento ended por sí solos nunca acreditan lo visto.
 // Solo se incorpora el intervalo reproducido que toca el avance anterior.
 const s=states[n],ranges=v.played
 let end=s.at
 for(let k=0;k<ranges.length;k++){
  if(ranges.start(k)<=end+0.075)end=Math.max(end,ranges.end(k))
 }
 s.at=Math.min(secs-.01,end)
 const whole=Math.floor(s.at)
 if(whole!==lastWhole||force){
  for(const p of [25,50,75,90])if(lastWhole<secs*p/100&&s.at>=secs*p/100)window.ctcPaso?.('clase'+p,n)
  if(force||whole%3===0||whole-lastWhole>=3)persist()
  lastWhole=whole
  advance()
 }
 if(v.ended&&end>=v.duration-.15){
  s.at=secs;s.ok=true
  persist();advance();unlock()
  status('Ya puedes continuar. Tu avance queda guardado '+(canSave?'en este navegador.':'durante esta sesión.'))
  if(!document.fullscreenElement&&!v.webkitDisplayingFullscreen)$('siguiente').scrollIntoView({block:'nearest'})
 }
}
function guard(){
 if(view!=='clase'||!sourceReady||seen(n))return
 const at=states[n].at
 if(v.currentTime>at+.08){
  v.currentTime=Math.max(0,at)
  status('Falta una parte de la clase. Retomamos en '+reloj(at)+'. Puedes volver a ver lo anterior.')
 }
}
function loaded(){
 if(view!=='clase'||!v.readyState)return
 sourceReady=true
 if(start>0&&Math.abs(v.currentTime-start)>.1)v.currentTime=start
 advance()
}
v.addEventListener('loadedmetadata',loaded)
v.addEventListener('seeking',guard)
v.addEventListener('seeked',()=>{guard();if(view==='clase')advance()})
for(const ev of ['pause','timeupdate','ended','playing'])v.addEventListener(ev,()=>{
 progress(ev==='pause'||ev==='ended')
 if(ev!=='timeupdate'&&view==='clase')advance()
})
v.addEventListener('error',()=>{if(view==='clase'){
 status('No se pudo cargar el video. Revisa tu conexión y vuelve a intentarlo. Se conserva lo que ya viste.')
 $('escuchar').textContent='Volver a cargar la clase'
}})
addEventListener('pagehide',()=>progress(true))
document.addEventListener('visibilitychange',()=>{if(document.hidden)progress(true)})
function lesson(c,blocked){
 meter(1)
 const s=states[n],prior=seen(n)
 start=prior?(c?capitulos[c-1].t:0):Math.max(0,s.at-.2)
 const clue=c&&dias[n-1].clips[c-1]
 const mission=n===3?'Guardaste un cero y ahora lees uno. ¿Qué pista te ayudaría a detectar el error?':n===1?'Dos detectores marcan lo mismo. ¿Se rompió el equipo? Aprende qué es un fotón y cómo poner a prueba esa sospecha.':'¿Por qué deja de cambiar el reparto de luz? Descubre qué pistas deja cada camino y qué podemos concluir al comparar dos mediciones.'
 lead.innerHTML='<h2>'+dias[n-1].t+'</h2><p>'+mission+'</p>'+
 (blocked?'<p class="bloqueo" role="status">Primero termina esta clase. Después se abrirá la práctica.</p>':'')
 $('enCurso').hidden=false
 $('enCurso').innerHTML='<div id="repro"><button type="button" id="escuchar">Reproducir clase completa · 36 min</button></div>'+
 '<div class="datos"><span id="avisoPaso">Tu avance</span><b id="minutos"></b></div><progress id="linea" max="2160" value="0" aria-label="Tiempo de la clase reproducido"></progress>'+
 '<div id="mensajeVideo" role="status"></div><a hidden class="avanzar" id="siguiente"></a>'
 tail.innerHTML='<ol id="fases">'+steps()+'</ol>'+
 (clue?'<p class="origenReel">Del corto «'+clue.t+'» a la clase '+n+'. Encontrarás esa idea en el minuto '+reloj(capitulos[c-1].t)+'.</p>':'')+
 '<p class="notaCurso">'+(canSave?'Puedes pausar y volver en este navegador.':'El guardado está bloqueado. Termina en esta pestaña antes de cerrarla.')+' Microcredencial personal de autoevaluación, sin validez oficial.</p>'
 $('escuchar').onclick=()=>{
  if(!v.paused){v.pause();return}
  if(v.error){start=seen(n)?0:Math.max(0,s.at-.2);sourceReady=false;v.load()}
  if(v.ended||(!prior&&seen(n)&&v.currentTime>=v.duration-.1)){start=0;v.currentTime=0}
  status('')
  v.play().catch(()=>status('Toca el botón de reproducción del video. Si no carga, vuelve a intentarlo.'))
 }
 v.preload='metadata'
 if(v.readyState){v.currentTime=start;loaded()}
 advance();unlock()
}
function showGameLink(){
 $('finJuego').hidden=!ready(n)
 $('finJuego').textContent=medal(n)?'Abrir mi microcredencial →':curso.nivel(n)?'Continuar el test →':'Jugar · '+gameName()+' →'
 $('finJuego').href='#juego-'+n
 menu()
}
function practice(warn){
 meter(2)
 $('taller').querySelector('.tag').textContent='PRÁCTICA · 15 MINUTOS · DATOS SIMULADOS'
 $('previo').textContent=done.has(n)?'Ya resolviste esta práctica. Puedes volver a probar los controles o continuar.':n===3?'Elige una memoria para cada espera. Después resolverás un caso nuevo para abrir «Rescata el mensaje».':n===1?'Compara 90° y 0° en el simulador. Después resuelve el caso para abrir el juego.':'Descarta la última pareja y recupérala. Después resuelve el caso para abrir el juego.'
 $('lab').hidden=false
 if(warn&&!done.has(n))$('previo').prepend('Primero resuelve la práctica. ')
 laboratorio(n)
 const extra=$('mandos')
 if(extra){
  const block=document.createElement('details')
  block.innerHTML='<summary>Exploración adicional · Dos mandos y dos caminos</summary>'
  block.append(extra)
  $('lab').append(block)
 }
 const button=document.createElement('button')
 button.id='alCaso';button.type='button'
 const describe=document.createElement('p')
 describe.id='datoCaso';describe.setAttribute('role','status')
 $('lab').append(describe,button)
 function practiceForm(){
  const open=explored(n)
  $('casoNuevo').hidden=!open
  $('ejercicio').querySelectorAll('input,button').forEach(b=>b.disabled=!open)
  if(open){
   button.hidden=false
   describe.textContent=n===3?'Calcula ahora cuántos fallos se evitaron en una prueba nueva.':n===1?'Con contraste 0,8, el primer detector pasa de 200 a 360 al girar de 90° a 0°. Ahora calcula qué ocurriría a 60°.':'Con las cuatro parejas, el promedio es 0,5. Al quitar la única diferencia sube a 1. Ahora trabajarás con cuatro grupos de datos.'
   button.textContent=done.has(n)?'Revisar la práctica':'Resolver el caso →'
   button.onclick=()=>$('casoNuevo').scrollIntoView({block:'start'})
  }else if(n===3){button.hidden=true
  }else if(n===1){
   button.textContent='Comparar 90° y 0° →'
   button.onclick=()=>{
    $('vis').value=80;$('fase').value=0;$('fase').dispatchEvent(new Event('input',{bubbles:true}))
    finish()
   }
   $('fase').addEventListener('input',()=>{if(+$('fase').value===0&&+$('vis').value===80)finish()})
  }else{
   button.hidden=true
   let removed=false
   $('omitir').addEventListener('click',()=>{
    if(removed){button.hidden=false;finish()}
    else{removed=true;describe.textContent='Ahora recupera la pareja para abrir el cálculo.'}
   })
  }
 }
 function finish(){
  if(!curso.practica(n))return
  set('lab-'+n,true)
  practiceForm()
 }
 if(n===3)window.compararMemorias({host:$('lab'),leer:get,guardar:set,finalizar:finish,abierto:explored(n)})
 practiceForm()
 if(done.has(n))$('previo').after($('finJuego'))
 else $('feedback').after($('finJuego'))
 showGameLink()
 verLogros()
}
function playStep(){
 if(view!=='jugar')return
 const stage=$('mesa').className.match(/paso([0-3])/)
 if(!stage)return
 meter(stage[1]==='3'?5:stage[1]==='0'?3:4)
 if(stage[1]!=='0')scrollTo(0,0)
}
new MutationObserver(playStep).observe($('mesa'),{attributeFilter:['class']})
function syllabus(message){
 $('mapa').querySelector('h2').textContent='Las siete clases'
 $('avisoMapa').textContent=message||'Cada tema comienza con su video completo. La práctica, el juego y las preguntas se abren en orden.'
 $('ruta').innerHTML=dias.map(d=>{
  const i=d.n,a=available(i)
  const label=!a?'Video en preparación':medal(i)?'Microcredencial obtenida':ready(i)?'Práctica resuelta':seen(i)?'Práctica disponible':reloj(states[i].at)+' de 36:00'
  return '<a href="'+(a?next(i):'#lectura-'+i)+'"><b>0'+i+'</b><span>'+d.t+'<span class="mini">'+label+'</span></span><em>'+(a?'Abrir':'Lectura previa')+'</em></a>'
 }).join('')
 $('avance').textContent='Tu avance se guarda en este navegador cuando permite guardar datos.'
}
function collection(){
 curso.coleccion()
 for(const id of ['vitrina','registro']){
  for(const link of $(id).querySelectorAll('a')){
   const i=+link.hash.slice(-1)
   if(medal(i))continue
   const label=available(i)?ready(i)?'Continuar':'Ir al curso':'En preparación'
   link.href=available(i)?next(i):'#mapa'
   link.setAttribute('aria-label',dias[i-1].t+' · '+label)
   if(id==='registro')link.querySelector('b').textContent=label+' →'
  }
 }
 $('anteriores').replaceChildren()
 for(const i of done){
  const b=document.createElement('button')
  b.textContent='Descargar insignia de práctica '+i;b.onclick=()=>lograr(i)
  $('anteriores').append(b)
 }
}

const insert=(host,id,tag='div')=>{
 const el=document.createElement(tag);el.id=id;$(host).prepend(el);return el
}
insert('taller','previo','p')
$('ruta').before(insert('mapa','avisoMapa','p'))
$('registro').after(insert('coleccion','anteriores'))
insert('repaso','introRepaso')
const panels=['clase','taller','jugar','mapa','repaso','coleccion','ayuda']
function route(){
 progress(true);sourceReady=false
 v.pause()
 document.querySelectorAll('video.corto').forEach(t=>t.pause())
 mergeBadges()
 const h=location.hash
 const match=h.match(/^#(dia|clase|juego|pista|practica|simulador|repaso|lectura|mandos)-([1-7])(?:-c-([1-9]|1\d|2[0-4]))?$/)
 const social=new URLSearchParams(location.search).get('utm_content')?.match(/^d0([123])c(\d\d)$/)
 const kind=match?.[1]||h.slice(1)
 n=match?Number(match[2]):!h&&social?Number(social[1]):last()
 let c=match?.[3]?Number(match[3]):!h&&social&&Number(social[1])===n?Number(social[2]):0
 if(c>24)c=0
 if(available(n)){
  const old=read(n)
  if(old.at>states[n].at||old.ok)states[n]=old
 }
 const game=['jugar','juego','pista'].includes(kind),task=['practica','taller','simulador','mandos','lab'].includes(kind)
 const study=kind==='repaso'||kind==='lectura'||kind==='dia'&&c&&seen(n)
 let msg=''
 if(['mapa','ruta'].includes(kind))view='mapa'
 else if(['reglas','ayuda'].includes(kind))view='ayuda'
 else if(kind==='coleccion')view='coleccion'
 else if(game&&medal(n))view='jugar'
 else if(!available(n)){
  view=study||kind==='dia'?'repaso':'mapa'
  msg='La clase '+n+' está en preparación. Su práctica y su juego se abrirán cuando completes el video.'
 }else if(game&&ready(n))view='jugar'
 else if((game||task)&&seen(n))view='taller'
 else if(study&&seen(n))view='repaso'
 else if((!h&&!social||kind==='bienvenida')&&seen(n))view=ready(n)?'jugar':'taller'
 else view='clase'
 if(view==='jugar'&&!/^#(?:juego|pista)-[1-7]$/.test(h))history.replaceState(null,'','#juego-'+n)
 if(view==='clase'&&(game||task||kind==='repaso'))history.replaceState(null,'','#dia-'+n)
 if(view==='taller'&&h!=='#practica-'+n)history.replaceState(null,'','#practica-'+n)
 if(view==='taller')window.ctcPaso?.('practica',n)
 if(view==='clase'&&c)window.ctcPaso?.('capitulo',n,c)
 body.dataset.vista=view
 body.dataset.guia=view==='jugar'?'juego':view==='clase'?'aula':'otros'
 delete body.dataset.paso
 for(const id of panels)$(id).hidden=id!==view
 $('trayecto').replaceChildren()
 $('salirGuia').open=false
 if(['clase','taller','jugar','repaso'].includes(view)){
   if(available(n))set('ultima',n)
   if(day?.n!==n)mostrar(n)
 }
 $('ejercicio').querySelectorAll('button,input').forEach(b=>b.disabled=!curso.practica(n))
 menu()
 if(view==='clase'){lastWhole=-1;lesson(c,game||task)}
 if(view==='taller')practice(game&&!ready(n))
 if(view==='jugar'){curso.tablero();playStep()}
 if(view==='mapa')syllabus(msg)
 if(view==='coleccion')collection()
 if(view==='ayuda')$('reglas').open=true
 if(view==='repaso'){
  $('repaso').querySelector('.control').hidden=!seen(n)
  $('repaso').querySelector('.sub').textContent=seen(n)?'Elige un concepto para repasar su explicación y volver al video.':'Elige un concepto para conocer el tema. Estas lecturas todavía no dan una microcredencial.'
  $('introRepaso').textContent=available(n)?'Clase '+n+' · '+dias[n-1].t:'Lectura previa · '+dias[n-1].t+'. Las actividades se abrirán cuando se publique la clase y termines el video.'
  for(const link of $('conceptos').querySelectorAll('a'))if(link.hash.match(/^#(practica|juego|dia)-\d$/)&&!seen(n)||link.hash.startsWith('#juego')&&!ready(n))link.hidden=true
  if(c)$('concepto-'+c).open=true
 }
 body.classList.remove('iniciando')
 scrollTo(0,0)
 if(view==='repaso'&&c)$('concepto-'+c).scrollIntoView()
}
if('scrollRestoration'in history)history.scrollRestoration='manual'
addEventListener('hashchange',route,true)
addEventListener('pageshow',e=>{if(e.persisted)route()})
route()
})()

