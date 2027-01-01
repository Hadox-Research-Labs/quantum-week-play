/* Práctica y desafío de la clase 3. Datos didácticos. */
;(()=>{
'use strict'
const series=[
 {nombre:'Espera corta',fallos:[5,7],lectura:'Aquí gana la individual por 2 fallos menos. Las operaciones de protección también pueden fallar.'},
 {nombre:'Espera larga',fallos:[20,8],lectura:'Ahora gana la protegida por 12 fallos menos. En esta espera, la reducción de errores compensó el costo de corregir.'}
]
const tipos=['Individual','Protegida']
const boton=(titulo,atributos='')=>'<button type="button" '+atributos+'>'+titulo+'</button>'
function tabla(i){
 const serie=series[i]
 return '<div class="m3barras"><div class="m3titulo">'+serie.nombre+' · Fallos por mil</div>'+serie.fallos.map((v,k)=>
  '<div class="m3cuenta"><span>'+tipos[k]+'</span><strong>'+v+'</strong></div><div class="m3escala" aria-hidden="true"><i style="--largo:'+v*5+'%"></i></div>'
 ).join('')+'<div class="m3pie" aria-hidden="true"><span>0</span><span>10</span><span>20</span></div></div>'
}
// El controlador comprueba la reproducción de la clase y conserva la exploración en su espacio por navegador.
window.compararMemorias=({host,leer,guardar,finalizar,abierto})=>{
 const panel=document.createElement('div')
 const previo=document.getElementById('previo')
 panel.className='m3'
 host.prepend(panel)
 const saved=leer('decisiones-3',[])
 let pasos=Array.isArray(saved)&&saved.length<=2&&saved.every(v=>v===0||v===1)?saved.slice():[]
 const etiqueta='<div class="m3marca">PRÁCTICA · 15 MIN · SIMULACIÓN</div>'
 function foco(){
  const h=panel.querySelector('h3')
  h.focus({preventScroll:true});h.scrollIntoView({block:'nearest'})
 }
 function resumen(){
  previo.textContent='Ya comparaste las dos esperas.'
  panel.innerHTML=etiqueta+'<h3 tabindex="-1">¿Cambiarías de memoria?</h3>'+
   '<table class="m3par"><caption>Fallos por cada 1 000 ensayos</caption><thead><tr><th>Memoria</th><th>Corta</th><th>Larga</th></tr></thead><tbody>'+
   tipos.map((t,k)=>'<tr><th scope="row">'+t+'</th>'+series.map(s=>'<td>'+(s.fallos[k]<s.fallos[1-k]?'<strong>'+s.fallos[k]+'</strong>':s.fallos[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+
   '<p>Gana la individual en la espera corta y la protegida en la larga. Para localizar el cambio, mediríamos más duraciones.</p>'+
   '<details><summary>Revisar mis predicciones</summary>'+series.map((s,i)=>'<p><b>'+s.nombre+'</b> · '+(pasos[i]==null?'':('Elegiste la '+tipos[pasos[i]].toLowerCase()+'. '))+s.lectura+'</p>').join('')+'</details>'
 }
 function predecir(i){
  const corta=i===0
  if(!corta)previo.textContent='Segunda prueba · Solo cambia la duración.'
  panel.innerHTML=etiqueta+'<h3 tabindex="-1">'+(corta?'¿Activarías la protección?':'¿Y si esperas más?')+'</h3><p>'+
   (corta?'El laboratorio te pide guardar un estado por poco tiempo. La memoria protegida usa más componentes para corregir errores. Cada operación extra puede introducir un fallo.':'Repite la prueba con el mismo estado. Esta vez las dos memorias deben conservarlo durante más tiempo.')+
   '</p><div class="m3marca">PRUEBA '+(i+1)+' DE 2 · '+series[i].nombre.toUpperCase()+'</div>'+
   '<p>¿Cuál crees que fallará menos en 1 000 ensayos por memoria?</p><div class="m3eleccion">'+
   tipos.map((t,k)=>boton(t,'data-opcion="'+k+'"')).join('')+'</div><small>Haz tu predicción para ver los resultados. Puedes equivocarte.</small>'
 }
 function resultado(i){
  previo.textContent=i===0?'Primera prueba · Espera corta':'Segunda prueba · Espera larga'
  const pred=pasos[i],s=series[i],acierto=s.fallos[pred]<s.fallos[1-pred]
  panel.innerHTML=etiqueta+'<h3 tabindex="-1">'+(acierto?'Tu predicción acertó':'Ganó la otra memoria')+'</h3>'+tabla(i)+
   '<p>Elegiste la '+tipos[pred].toLowerCase()+'. '+s.lectura+'</p>'+boton(i===0?'Probar una espera larga →':'Comparar las dos pruebas →','data-aparte')
 }
 panel.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b||!panel.contains(b)||abierto)return
  if(b.hasAttribute('data-opcion')&&pasos.length<2){
   pasos.push(+b.dataset.opcion)
   guardar('decisiones-3',pasos.slice())
   resultado(pasos.length-1)
  }else if(b.hasAttribute('data-aparte')&&pasos.length===1)predecir(1)
  else if(b.hasAttribute('data-aparte')&&pasos.length===2){
   abierto=true;resumen();finalizar()
  }else return
  foco()
 })
 if(abierto)resumen()
 else if(pasos.length)resultado(pasos.length-1)
 else predecir(0)
}
// Giro de la casilla y señal en la fila cuando sus tres cifras vuelven a coincidir.
window.animarCorreccion=(host,mov)=>{
 const celda=host.querySelector('.bits [data-move="'+mov+'"]')
 if(!celda)return
 const fila=celda.parentElement
 if(fila.lastElementChild.textContent==='✓')fila.classList.add('m3restaurada')
 celda.classList.add('m3cambio')
}
// El juego base recupera una palabra clásica. El premio permite romper su supuesto de un fallo por fila.
window.premioMayoria=host=>{
 const zona=document.createElement('div')
 zona.id='eco3';zona.className='m3'
 const vector=[0,0,0]
 let usado=false
 zona.innerHTML='<div class="m3marca">PREMIO DEL DÍA 3 · HADOX GAMES</div><h3>Engaña a la mayoría</h3>'+
  '<p>Guardé un 0 en tres casillas. Consigue que el lector anuncie un 1 aunque todavía quede un 0. Toca una casilla para invertirla.</p>'+
  '<div class="m3bits">'+vector.map((v,i)=>boton('0','data-celda="'+i+'"')).join('')+'</div>'+
  '<div class="m3lector" role="status"></div>'+boton('Restaurar 000','data-reinicio')+
  '<p class="m3nota">Modelo clásico de tres bits. Una mayoría puede corregir una sola inversión. La simulación no representa errores de fase de un cúbit.</p>'
 host.append(zona)
 const celdas=zona.querySelectorAll('[data-celda]')
 function pintar(){
  const total=vector.reduce((a,b)=>a+b,0)
  celdas.forEach((el,i)=>{
   el.textContent=vector[i];el.setAttribute('aria-label','Casilla '+(i+1)+', valor '+vector[i]+'. Invertir')
   el.setAttribute('aria-pressed',String(vector[i]===1))
  })
  const informe=zona.querySelector('.m3lector')
  informe.dataset.gana=String(total===2)
  informe.innerHTML='<b>El lector anuncia '+Number(total>=2)+'</b><br>'+[
   'Las tres casillas coinciden. Haz tu primer cambio.',
   'Un solo fallo. Los otros dos ceros conservan el mensaje.',
   '¡Lo engañaste! Queda un cero, pero dos fallos bastan para cambiar la mayoría.',
   'Cambiaste las tres casillas. Recupera un cero sin cambiar la lectura.'
  ][total]
 }
 zona.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||!zona.contains(b))return
  if(!usado){window.ctcPaso?.('premio',3);usado=true}
  if(b.hasAttribute('data-reinicio'))vector.fill(0)
  else if(b.hasAttribute('data-celda'))vector[+b.dataset.celda]^=1
  pintar()
 }
 pintar()
 return ()=>{zona.onclick=null;zona.remove()}
}
})()
