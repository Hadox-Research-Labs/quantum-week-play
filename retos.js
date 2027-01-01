/* Cuántica, tecnología y ciencia · Pruebas y microcredenciales personales */
;(()=>{
'use strict'
const {iniciar,pinta,mover,mix}=window.juegosLuz
const el=id=>document.getElementById(id)
const misiones=[
 ['Apaga la salida B','Tu colega cree que las salidas siempre empatan. Mueve el ángulo y pulsa «Enviar luz». Tienes tres intentos para dejar a B en cero.',
 'Un fotón es un paquete de luz. Un detector suma un clic cuando registra uno. En nuestro modelo hay dos caminos para llegar a cada detector. El ángulo, llamado fase relativa, cambia cómo se combinan las dos señales. Los contadores indican promedios simulados después de cada envío.',
 'Interferencia de la luz',15,
 'En el ejemplo de 400 intentos, ¿cuántos clics marca cada detector cuando empatan?',['200','400','100'],'Busca la cifra de una sola salida. Entre ambas reúnen 400.',
 'Dos detectores empatan una vez. ¿Qué prueba te permite saber si el ángulo cambia el reparto?',['Comparar las cuentas a 0° y 90°','Repetir solo a 90°','Sumar las cuentas de los dos detectores'],'Con un solo ajuste, dos explicaciones distintas pueden dar el mismo empate. Cambia algo y compara.','Un empate aislado admite varias explicaciones. Cambiar el ángulo revela si el reparto depende de él.'],
 ['Borra la marca','Cada camino lleva una marca, como la aguja de un reloj. Gira la de abajo hasta hacerlas iguales y recupera los 400 clics en A. Tres envíos.',
 'Las agujas representan dos orientaciones de la luz llamadas polarizaciones. Fíjate en la dirección de la aguja superior. Al separarlas 90° se distinguen por completo los caminos y los contadores empatan en este modelo. Aquí dejamos fija la fase en cero.',
 'Marcas de camino',5,
 '¿Qué conservamos si ambas marcas son idénticas?',['El contraste','La pista del camino','La certeza de dos clics'],'Busca qué ocurre con el contraste cuando las dos marcas se ven iguales.',
 'La marca distingue perfectamente cada ruta. Si ignoras esa marca, ¿qué predice este montaje equilibrado?',['Un reparto igual en promedio','Toda la luz en A','La desaparición de la luz'],'Una marca distinta impide que las señales se cancelen por completo en B.','Las marcas distinguibles eliminan el contraste en este montaje aunque nadie las lea.'],
 ['Rescata el mensaje','Cada fila repetía el mismo número tres veces. Un fallo cambió una casilla de cada fila. Toca las tres dañadas para restaurar el mensaje.',
 'Un bit guarda 0 o 1. Si tenías 111 y recibes 101, el único 0 desentona. Invertirlo recupera 111. Este juego ilustra una corrección clásica por mayoría.',
 'Corrección por mayoría',17,
 'Además de las inversiones de bits, ¿qué debe corregir una memoria cuántica?',['Errores de fase','Pérdidas de conexión','Redondeos de pantalla'],'Las fases indican cómo se combinan las alternativas cuánticas.',
 'Guardaste 000. Dos fallos lo dejaron en 110. ¿Qué pasa al elegir la mayoría?',['Recuperas un 1 equivocado','Recuperas el 0 original','Siempre se detectan dos fallos'],'Cuenta cuántos unos y cuántos ceros quedan. La mayoría decide aunque sea incorrecta.','Dos fallos pueden engañar a una mayoría de tres. Por eso hay que conocer los límites de la protección.'],
 ['Busca el mínimo','Nueve distancias posibles separan dos átomos. Busca la de menor energía en cuatro mediciones. Toca un número y sigue las pistas.',
 'La altura de cada punto representa energía calculada. En esta simulación la curva tiene un solo valle. Después de cada medida recibirás una dirección para acotar la búsqueda. Empieza cerca del centro.',
 'Energía y geometría',4,
 '¿Qué parte de la curva indica una geometría favorable en este modelo?',['El mínimo','El extremo derecho','El máximo'],'Busca el punto más bajo que alcanzaste.',
 'Dos energías calculadas son 10 y 11. Ambas tienen un margen de ±2. ¿Qué harías antes de elegir la menor?',['Pedir más precisión','Elegir 10 con certeza','Elegir 11 con certeza'],'Los intervalos van de 8 a 12 y de 9 a 13. ¿Comparten valores?','Los intervalos se solapan. Una diferencia tan pequeña exige más precisión para ordenar esos candidatos con confianza.'],
 ['Lee el diamante','Un imán cambia las frecuencias a las que se atenúa el brillo de un diamante especial. Desliza la sonda y marca el fondo de las dos caídas rojas. Tienes cuatro intentos.',
 'Al variar la frecuencia de las microondas, el brillo disminuye en dos puntos. La distancia entre ellos permite estimar el campo magnético a lo largo de un eje. MHz significa megahercios, una unidad de frecuencia.',
 'Lectura de un sensor',19,
 'La ficha de la clase muestra dos valles a 2842 y 2898 MHz. ¿Qué distancia los separa?',['56 MHz','28 MHz','112 MHz'],'Resta el valor más bajo del más alto.',
 'Los dos valles se desplazan 3 MHz hacia la derecha. ¿Cómo cambia la separación?',['Se mantiene igual','Crece 6 MHz','Se reduce a la mitad'],'Mueve ambos extremos de una regla la misma distancia. ¿Se alarga?','El desplazamiento común mantiene la separación y, con esta calibración, la estimación del campo.'],
 ['Cruza la fibra','Haz que lleguen al menos 70 de cada 100 fotones en promedio. Toca cada tramo para cambiar de fibra. Tienes tres envíos.',
 'Cada tramo deja pasar una parte de la luz que recibe. Por ejemplo, dos tramos al 50 % dejan pasar primero 50 de 100 y después 25 de 50. Elige una ruta en cada tramo antes de enviar.',
 'Transmisión en fibra',12,
 '¿Qué operación combina las transmisiones de dos tramos consecutivos?',['Multiplicar','Sumar','Restar'],'Cada porcentaje se aplica a lo que salió del tramo anterior.',
 'Llegan 80 fotones al detector y este registra la mitad. ¿Cuántos clics esperas?',['40','50','80'],'Toma la mitad de los que llegan al detector.','La eficiencia actúa sobre la luz que llega. La mitad de 80 da 40 clics esperados.'],
 ['Siete horas de campo','Visita tres sitios en siete horas. El hospital C es obligatorio. Toca las letras para formar la ruta. Cada visita incluye su traslado.',
 'Una brigada evalúa un sensor. Antes de comparar aparatos, acuerda los sitios que deben cubrirse. El tiempo que aparece en cada punto ya incluye viaje y medición. El orden no modifica el costo.',
 'Cobertura de una prueba',4,
 '¿Cuándo debe la brigada acordar qué sitios son indispensables?',['Antes de salir','Al publicar resultados','Después de ver qué sitios faltan'],'Fijar las prioridades al final permitiría ocultar una ausencia importante.',
 'Un sensor acierta en los tres sitios visitados de cinco previstos. ¿Qué cobertura obtuvo?',['60 %','100 %','40 %'],'Divide los sitios visitados entre todos los previstos, incluidos los dos que faltan.','Tres de cinco equivalen al 60 %. Acertar en las tres visitas no cambia la cobertura.']
]
const keyGame=claveCurso('ctc-hallazgos-1'),temp={},earned={},steps=['Juego','Pregunta 1','Pregunta 2','Descarga']
const recogidas=new Set()
const pistasSociales=[
 'Dos detectores empatan a 200 clics cada uno. ¿Puedes dejar a uno a oscuras en tres intentos?',
 'Si las marcas de los dos caminos son iguales, conservas el contraste. ¿Dónde pondrías la segunda aguja?',
 'Tres de los nueve bits cambiaron. ¿Cuáles rescatarías? Una memoria cuántica también tendría que protegerse de errores de fase.',
 'Dos átomos, nueve distancias y cuatro mediciones. ¿Dónde está el mínimo de energía? Empieza por la posición central.',
 'Un diamante puede delatar un imán. En la clase hay dos caídas de brillo a 2842 y 2898 MHz, separadas por 56 MHz. ¿Qué separación te tocará en el juego?',
 '¿Cómo llevarías 70 de cada 100 fotones hasta el final de la fibra? Multiplica las fracciones de luz que dejan pasar los dos tramos.',
 'Tienes siete horas y cinco destinos. El equipo decidió antes de salir que debe pasar por el hospital. ¿Qué otros dos sitios caben en tu ruta?'
]
function retoSocial(i){
 const texto=pistasSociales[i-1]+'\n\nAbre la clase '+i+' de «Cuántica, tecnología y ciencia», el curso gratuito de Edgar Valdés en Neurolitiks Advanced Studies. Ve la clase completa, resuelve la práctica, gana el juego y acierta dos preguntas para descargar tu microcredencial personal de autoevaluación.'
 const url='https://hadox-research-labs.github.io/quantum-week-play/?utm_source=reto&utm_campaign=ctc1#dia-'+i
 return {texto,url}
}
async function compartir(k){
 const {texto,url}=retoSocial(n),msg=el('estadoReto')
 try{
  if(k==='mandar')await navigator.share({title:'Cuántica, tecnología y ciencia',text:texto,url})
  else{await navigator.clipboard.writeText(texto+'\n'+url);msg.textContent='Reto y enlace copiados.'}
 }catch(e){
  if(e.name!=='AbortError')msg.textContent='Selecciona el texto y el enlace de arriba para copiarlos.'
 }
}
let persistent=true,n=1,stage=0,state,notice='',variant=[],wonNow=false
try{
 let history=JSON.parse(localStorage.getItem(keyGame)||'{}')
 for(let i=1;i<=7;i++)if(history?.[i]?.level>=1&&[1,2,3].includes(history[i].level)&&Number.isFinite(history[i].time))earned[i]=history[i]
 localStorage.setItem(keyGame,JSON.stringify(earned))
}catch{persistent=false}
function sincronizar(){
 try{
  const a=JSON.parse(localStorage.getItem(keyGame)||'{}')
  for(let i=1;i<=7;i++)if([1,2,3].includes(a[i]?.level)&&a[i].level>(earned[i]?.level||0)&&Number.isFinite(a[i].time))earned[i]=a[i]
 }catch{}
}
function keep(l){
 if(!curso.juego(n))return
 sincronizar()
 if(l>(earned[n]?.level||0)){
  earned[n]={level:l,time:Date.now()}
  if(l===1)window.ctcPaso?.('ganado',n)
  if(l===3){
   window.ctcPaso?.('ganada',n)
   window.ctcPaso?.('primera')
   if(count()===7)window.ctcPaso?.('siete')
  }
 }
 try{localStorage.setItem(keyGame,JSON.stringify(earned))}catch{persistent=false}
}
const medal=i=>earned[i]?.level===3, count=()=>misiones.filter((_,i)=>medal(i+1)).length
function gem(i,on){
 const col=on?'#74fae1':'#446175',mid=on?'#ffca8b':'#53697a'
 return '<svg viewBox="0 0 110 110" aria-hidden="true" class="gema"><circle cx="55" cy="55" r="50" fill="#081e2b" stroke="'+col+'" stroke-width="1.5"/>'+Array.from({length:4+i},(_,j)=>'<ellipse cx="55" cy="55" rx="18" ry="40" transform="rotate('+180*j/(4+i)+' 55 55)" stroke="'+(j%2?col:mid)+'" stroke-width="1.6" fill="none"/>').join('')+'<circle cx="55" cy="55" r="8" fill="'+mid+'"/></svg>'
}
function index(){
 el('contador').textContent=count()+' / 7'
 const meta=document.querySelector('#jugar .objetivo')
 meta.textContent='Día '+n+' · '+(stage===3?'Microcredencial obtenida':stage?'Pregunta '+stage+' de 2 · Puedes reintentar':'Para tu microcredencial, gana y acierta dos preguntas.')
 el('sel').innerHTML=misiones.map((a,i)=>'<a class="'+(medal(i+1)?'win':'')+'" href="#juego-'+(i+1)+'" aria-label="Día '+(i+1)+' · '+a[0]+(medal(i+1)?' · logrado':'')+'" '+(i+1===n?'aria-current="step"':'')+'>'+(i+1)+'</a>').join('')
 el('coleccion').querySelector('h2').textContent=count()?count()+' de 7 microcredenciales':'Gana tu primera microcredencial'
 el('vitrina').innerHTML=misiones.map(([t,,,skill],i)=>'<a href="#juego-'+(i+1)+'" aria-label="Día '+(i+1)+' · '+skill+' · '+(medal(i+1)?'Descargar':'Jugar')+'">'+gem(i+1,medal(i+1))+'<span>'+(medal(i+1)?'✓ ':'')+'Día '+(i+1)+'</span></a>').join('')
 el('registro').innerHTML='<div class="listaLogros">'+misiones.map(([title,,,skill],i)=>'<a href="#juego-'+(i+1)+'"><span>'+(i+1)+' · '+title+'</span><b>'+(medal(i+1)?'Descargar':earned[i+1]?'Continuar':'Jugar')+' →</b></a>').join('')+'</div>'+(count()===7?'<button data-action="serie">Descargar resumen de los siete juegos</button>':'')
 el('aviso').textContent=persistent?'':'Tu navegador bloquea el guardado. Descarga tus logros antes de cerrar la página.'
}
const cmd=(k,v,c='')=>'<button type="button" class="'+c+'" data-action="'+k+'">'+v+'</button>'
const learn=()=>'<details class="ayuda"><summary>¿Cómo funciona?</summary><p>'+misiones[n-1][2]+'</p><a href="#dia-'+n+'">Abrir la clase '+n+'</a></details>'
let releaseReward
function board(focus=false){
 releaseReward?.();releaseReward=null
 index()
 let [title,description,how,skill,clue,q1,one,h1,q2,two,h2,closure]=misiones[n-1]
 let left='<div class="letra">DÍA '+String(n).padStart(2,'0')+' &nbsp; / &nbsp; '+dias[n-1].t+'</div>',right=''
 const action=el('otra')
 action.href='#dia-'+n;action.textContent='Abrir clase '+n+' →'
 el('camino').innerHTML=steps.map((s,i)=>'<span class="'+(stage===i?'active':'')+'">'+(stage>i?'✓ ':i+1+' ')+s+'</span>').join('')
 el('mesa').className='paso'+stage+(!stage&&state.won?' acertado':'')
 if(!stage){
  const {world,tools}=pinta(state)
  left+='<h2>'+(state.won?'¡Reto superado!':title)+'</h2>'
  if(!state.won)left+='<p>'+description+'</p>'+learn()
  if(n===1&&!state.won)left+='<button type="button" class="botonSonido" data-action="audio" aria-pressed="'+window.juegosLuz.conSonido()+'">'+(window.juegosLuz.conSonido()?'Silenciar detectores':'Activar sonido')+'</button>'
  if(n===1&&state.won)left+='<p>Ya tienes un dato nuevo para responderle a tu colega. ¿El empate bastaba para mandar el aparato a reparar?</p>'
  right='<div id="universo">'+world+'</div>'
  if(n===1){
   const medidas=[{v:90,a:200},...state.serie]
   right+='<div class="historial" aria-label="Comparación de promedios simulados">'+medidas.map((m,i)=>'<span>'+(i?m.v+'°':'Inicio 90°')+' · <i>A '+m.a+'</i> <b>B '+(400-m.a)+'</b></span>').join('')+'</div>'
   if(!state.won&&!state.fail)right+='<div id="avisoTurno">Envío '+(state.serie.length+1)+' de 3 · Promedios simulados</div>'
  }
  if(state.msg)right+='<div class="informe" role="status">'+state.msg+'</div>'
  if(state.won)right+=cmd('pista','Responder la pregunta 1 de 2 →','lanzar')
  else if(state.fail)right+=cmd('repetir','Volver a jugar','lanzar')
  else right+='<div class="herramientas">'+tools+'</div>'
 }else if(stage<=2){
  const pista=stage===1
  left+='<h2>'+(pista?'¿Qué observaste?':'¿Qué harías ahora?')+'</h2>'
  if(pista){
   left+='<p>Elige una respuesta. Si tienes dudas, puedes consultar la pista aquí mismo.</p>'
   left+='<details id="pistaLocal"><summary>Ver pista · '+dias[n-1].clips[clue-1].t+'</summary><p>'+dias[n-1].clips[clue-1].s+'</p><a class="buscar" href="#dia-'+n+'-c-'+clue+'">Abrir la ficha completa →</a></details>'
   if(recogidas.has(n))left+='<p class="hallada">Pista recuperada · '+dias[n-1].clips[clue-1].s+'</p>'
  }else left+='<p>Usa lo que descubriste en el juego para resolver un caso distinto. Al acertar podrás guardar tu microcredencial.</p>'+learn()
  let responses=pista?one:two
  if(!variant.length)variant=mix([0,1,2])
  right='<h3>'+ (pista?q1:q2)+'</h3><div class="opcionesLuz">'+variant.map((v,j)=>cmd('op-'+v,'<b>'+'ABC'[j]+'</b>'+responses[v],'elegir')).join('')+'</div><div class="informe" role="status">'+notice+'</div>'
 }else{
  left+='<h2>'+ (wonNow?'¡Lo lograste!':'Tu microcredencial')+'</h2><p>'+closure+'</p>'
  if(n===1)left+='<p class="resultadoCaso">Tu informe al equipo · El empate por sí solo no justifica una reparación. En la simulación, al cambiar el ángulo cambió el reparto. En el laboratorio también comprobarías la calibración.</p>'
  right='<div class="obtenida">'+gem(n,true)+'<div><span>MICROCREDENCIAL PERSONAL</span><h3>'+skill+'</h3></div></div><p>Juego ganado · 2 de 2 respuestas correctas. Autoevaluación personal sin validez oficial.</p><label for="jugador">Nombre opcional para la imagen</label><input id="jugador" autocomplete="off" type="text" maxlength="48">'+cmd('png','Descargar microcredencial','lanzar')+(count()===7?cmd('serie','Descargar resumen de los siete juegos','suave'):'')+'<div id="enlaceLogro" role="status"></div><a href="#coleccion">Ver mi colección</a> · <a href="#practica-'+n+'">Ir a la práctica</a>'
 }
 if(stage===3){
  const {texto,url}=retoSocial(n)
  right+='<details class="retoAmigos"><summary>Reta a alguien con esta pista</summary><p>'+texto+'\n'+url+'</p><div>'+cmd('copiar','Copiar reto','suave')+(navigator.share?cmd('mandar','Compartir…','suave'):'')+'</div><span id="estadoReto" role="status"></span></details>'
 }
 el('panel').innerHTML=left
 el('escena').innerHTML=right
 if(stage===3&&n===1&&medal(1))releaseReward=window.premioLuz(el('escena'))
 if(stage===3&&n===2&&medal(2))releaseReward=window.premioMarca(el('escena'))
 if(stage===3&&n===3&&medal(3))releaseReward=window.premioMayoria(el('escena'))
 if(stage===3)el('escena').insertAdjacentHTML('beforeend','<div class="piePremio"><a href="'+(n>=2?'#mapa':'#dia-'+(n+1))+'">'+(n>=2?'Ver el programa':'Siguiente clase · '+dias[n].t)+' →</a>'+(curso.juego(n)?cmd('repetir','Volver a jugar','suave'):'')+'</div>')
 if(el('pistaLocal'))el('pistaLocal').ontoggle=e=>{if(e.target.open)window.ctcPaso?.('pista_leida',n)}
 if(!stage&&state.n===5&&el('mando'))el('mando').setAttribute('aria-valuetext',el('universo').firstElementChild.getAttribute('aria-label')||el('mando').value+' MHz')
 if(focus){
  const dest=el('panel').querySelector('h2');dest.tabIndex=-1;dest.focus({preventScroll:true})
  el('jugar').scrollIntoView({block:'start'})
 }
}
function select(i,scroll=false,reset=false){
 n=i;stage=reset?0:earned[n]?.level||0
 state=temp[n]=reset?iniciar(n):temp[n]||iniciar(n)
 notice='';variant=[];wonNow=false;board(scroll)
}
function route(){
 const h=location.hash.match(/^#(?:juego|pista)-([1-7])$/)
 if(h&&(curso.juego(+h[1])||medal(+h[1]))){document.querySelectorAll('video').forEach(v=>v.pause());select(+h[1],true)}
 colocarPista()
}
function colocarPista(){
 const j=day?.n
 if(!j)return
 const section=el('concepto-'+misiones[j-1][4])
 if(!section)return
 const p=section.querySelector('p:not(.tag)')
 if(!p)return
 let a=section.querySelector('.volverPista')
 if(!a){
  a=document.createElement('a');a.className='volverPista';a.href='#juego-'+j
  a.addEventListener('click',()=>{recogidas.add(j);window.ctcPaso?.('pista_leida',j)})
  p.after(a)
 }
 a.innerHTML=gem(j,true)+'<span>Pista del juego '+j+' · '+(earned[j]?.level===1?'Volver con la pista':'Ir al juego')+' →</span>'
}
function setStage(l){
 stage=l;keep(l);variant=[];notice='';board(true)
}
el('escena').addEventListener('input',e=>{
 const id=e.target.dataset.knob
 if(!id||!curso.juego(n))return
 window.ctcPaso?.('juego',n)
 state[id]=id==='sweep'?(+e.target.value-2820)/10:+e.target.value
 el('grado').textContent=e.target.value+(id==='input'?'°':'')
 el('universo').innerHTML=pinta(state).world
 if(id==='sweep')e.target.setAttribute('aria-valuetext',el('universo').firstElementChild.getAttribute('aria-label'))
})
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action],[data-move]')
 if(!button)return
 let {action,move}=button.dataset
 if(action!=='serie'&&!(stage===3&&medal(n)&&action!=='repetir')&&!curso.juego(n))return
 if(action==='audio'){
   const activo=window.juegosLuz.activar()
   button.setAttribute('aria-pressed',String(activo))
   button.textContent=activo?'Silenciar detectores':'Activar sonido'
   return
 }
 if(move!=null&&!stage&&!state.fail&&!state.won){
  window.ctcPaso?.('juego',n)
  const antes=state.a
  if(mover(state,move)==='reset'){select(n,false,true);return}
  if(state.won)keep(1)
  board()
  if(n===3)window.animarCorreccion(el('universo'),move)
  if(n===1)window.juegosLuz.respuesta(el('universo'),antes,state.a)
  const b=el('escena').querySelector('[data-move="'+move+'"]:not([disabled])')||el('escena').querySelector('button:not([disabled])')
  if(b){b.focus({preventScroll:true});if(b.getBoundingClientRect().bottom>innerHeight-10)b.scrollIntoView({block:'center'})}
  return
 }
 if(action==='repetir'){select(n,true,true);return}
 if(action==='pista'&&state.won){window.ctcPaso?.('pista',n);setStage(1);return}
 if(action?.startsWith('op-')&&(stage===1||stage===2)){
  if(stage===1)window.ctcPaso?.('pista',n)
  window.ctcPaso?.(stage===1?'pregunta1':'test',n)
  window.ctcPaso?.((action==='op-0'?'acierto':'error')+stage,n)
  if(action==='op-0'){wonNow=stage===2;setStage(stage+1)}
  else{
   button.classList.add('fallo')
   notice='Prueba otra vez. '+misiones[n-1][stage===1?7:10]
   el('escena').querySelector('.informe').textContent=notice
  }
 }
 if(action==='png'&&medal(n))diploma(n)
 if(action==='serie'&&count()===7)diploma(0,button)
 if(stage===3&&(action==='copiar'||action==='mandar')){window.ctcPaso?.('reto',n);compartir(action)}
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a?.hash===location.hash&&a.hash.match(/^#juego-[1-7]$/)){e.preventDefault();route()}
})
function diploma(i,b){
 if(i?!medal(i):count()!==7)return
 const canvas=document.createElement('canvas');canvas.width=1400;canvas.height=1050
 const c=canvas.getContext('2d'),mint='#86f4dc',gold='#ffc28c',white='#f0faff'
 c.fillStyle='#071a29';c.fillRect(0,0,1400,1050)
 function t(x,y,s,size,color=white,bold=false){
  c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px system-ui,sans-serif'
  while(c.measureText(s).width>1240){size--;c.font=(bold?'bold ':'')+size+'px system-ui,sans-serif'}
  c.fillText(s,x,y)
 }
 c.lineWidth=2;c.strokeStyle='#3b6875';c.strokeRect(26,26,1348,998)
 const name=el('jugador')?.value.trim().replace(/[\u202a-\u202e\u2066-\u2069]/gi,'')
 const date=new Date(i?earned[i].time:Math.max(...Object.values(earned).map(e=>e.time))).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'})
 const petalos=i?4+i:14
 for(let j=0;j<petalos;j++){c.beginPath();c.strokeStyle=j%2?mint:gold;c.ellipse(1160,218,133,57,Math.PI*j/petalos,0,2*Math.PI);c.stroke()}
 t(82,106,'NEUROLITIKS ADVANCED STUDIES     /     HADOX GAMES',25,mint,true)
 t(82,214,'Cuántica, tecnología y ciencia',49,white,true)
 t(82,271,'Curso de Edgar Valdés',33)
 t(82,372,i?'MICROCREDENCIAL PERSONAL     /     DÍA 0'+i:'RECORRIDO COMPLETO     /     7 DE 7',29,gold,true)
 t(82,467,i?misiones[i-1][3]:'Siete juegos de ciencia cuántica',62,white,true)
 t(82,550,name||'Aprendizaje individual',41,mint)
 if(i){
  t(82,645,'Reto superado   ·   '+misiones[i-1][0],34,white,true)
  t(82,710,'Partida resuelta y dos preguntas respondidas correctamente.',31)
  t(82,771,'Clase '+i+'   ·   '+dias[i-1].t,31)
 }else{
  t(82,636,'Siete partidas y catorce preguntas resueltas.',30)
  t(82,701,'Luz y medición   ·   Entorno   ·   Errores   ·   Química y materiales',30)
  t(82,759,'Sensores   ·   Fotónica   ·   Decisiones en campo',30)
 }
 t(82,862,'Autoevaluación realizada en el dispositivo   ·   '+date,29,mint)
 t(82,935,'Sin verificación de identidad, firma institucional ni validez oficial.',27,gold)
 const u=canvas.toDataURL('image/png'),a=document.createElement('a')
 a.href=u;a.download='cuantica-'+(i?'juego-'+i:'siete-juegos')+'.png'
 a.textContent='Guardar imagen de nuevo'
 const box=b?.closest('#registro')?el('registro'):el('enlaceLogro')
 if(!box)return
 box.querySelector('.imagenGuardada')?.remove()
 const d=document.createElement('details');d.className='imagenGuardada'
 const img=new Image();img.src=u;img.alt='Logro personal de autoevaluación. '+(i?misiones[i-1][3]:'Siete juegos completados')
 d.innerHTML='<summary>Ver imagen o guardarla en el móvil</summary><p>Mantén presionada la imagen para guardarla.</p>'
 d.append(img,a);box.append(d);a.click()
 window.ctcPaso?.(i?'descarga':'serie',i)
}
Object.assign(curso,{nivel:i=>{sincronizar();return earned[i]?.level||0},tablero:route,coleccion:index})
})()
