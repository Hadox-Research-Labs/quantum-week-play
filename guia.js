/* Cuántica, tecnología y ciencia · Aprendizaje guiado */
;(()=>{
'use strict'
// Situación, decisión, alternativas y explicación. Las predicciones no dan puntos.
const casos=[
[
['Enviamos luz hacia dos detectores. Cada uno registra la mitad de las veces, en promedio.','¿Qué puedes predecir?','El próximo detector con certeza','La proporción tras muchos envíos',1,'La física cuántica permite calcular probabilidades. Un resultado individual puede sorprenderte aunque conozcas esas probabilidades.'],
['La luz de una lámpara es tan tenue que el detector registra destellos separados.','¿Cómo se entrega la energía de la luz?','En unidades llamadas fotones','En cualquier fracción de un fotón',0,'Al absorber luz de una frecuencia fija, el detector puede recibir un paquete entero de energía. Eso es un fotón.'],
['El detector está a oscuras y aun así registra un clic. Puede haber ruido.','¿Qué sabes con seguridad?','Que llegó un fotón','Que hubo un registro',1,'Un clic es una señal del instrumento. Para atribuirlo a la luz, primero comprueba el ruido de fondo.'],
['Preparas la luz una vez y lees 400 veces la misma pantalla.','¿Cuántos ensayos hiciste?','Uno','Cuatrocientos',0,'Un ensayo empieza con una preparación nueva. Leer muchas veces el mismo número conserva un único resultado.'],
['Hay dos rutas para la luz. Al cerrar una, un detector que estaba a oscuras empieza a contar.','¿Cómo pudo aumentar la cuenta?','Al abrir ambas rutas las señales podían cancelarse','Cerrar una ruta crea más luz',0,'Cuando las alternativas vuelven a reunirse, sus contribuciones se pueden cancelar en una salida. Es interferencia.'],
['Dos caminos se reúnen antes de llegar a los detectores A y B. Escuchas un clic en B.','¿Qué identifica ese clic?','El camino que tomó la luz','La salida donde se detectó',1,'La salida se mide después de reunir los caminos. Identificar el camino requiere información adicional.'],
['Preparas la misma luz dos veces. En la segunda cambias la orientación del aparato de medida.','¿Pueden cambiar las probabilidades?','Sí, depende de cómo mides','Siempre son iguales',0,'El estado cuántico permite hacer predicciones para distintas mediciones. Cambiar la medición puede cambiar la respuesta.'],
['Dos caminos vuelven a unirse. Giras un mando que retrasa una señal sin tapar ningún camino.','¿Qué buscarías como señal de interferencia?','Un cambio en el reparto de luz','La misma cuenta para cualquier retraso',0,'Cuando las alternativas conservan una relación de fase, al reunirlas importa cuánto se retrasa una respecto de la otra.'],
['Las dos manecillas de un reloj están separadas 90°. Giras ambas 30° en el mismo sentido.','¿Qué ángulo queda entre ellas?','120°','90°',1,'El ángulo entre las dos sigue igual. En este modelo esa diferencia se llama fase relativa.'],
['En el montaje ideal cada envío termina en A o en B. Las señales se cancelan en B.','¿Adónde van los 400 clics?','A la salida A','Se pierden los 400',0,'En este aparato sin pérdidas las señales se refuerzan en A cuando se cancelan en B.'],
['Dos flechas de igual longitud apuntan en sentidos opuestos. Representan aportes coherentes a la misma salida.','¿Qué pasa al sumarlas?','Se duplica la longitud','Se cancelan',1,'La suma de las amplitudes da cero. Esa salida queda oscura aunque cada ruta por separado aporte luz.'],
['La flecha que representa la amplitud de una salida mide 0,5. La probabilidad es su longitud al cuadrado.','¿De cada 100, cuántos esperas allí?','25','50',0,'Multiplica 0,5 por 0,5. La regla de Born da 0,25, es decir, 25 de cada 100 en promedio.'],
['Mides la orientación de la luz con un filtro que separa horizontal y vertical. Lo giras 45°.','¿Qué cambiaste?','El número de salidas','Las direcciones que distingues',1,'Las dos orientaciones perpendiculares definen una base de medición. Al girarla, cambias qué distingues.'],
['Imagina una flecha y su sombra sobre una línea. La flecha gira hasta quedar perpendicular a la línea.','¿Cuánto mide la sombra sobre esa línea?','Cero','Lo mismo que la flecha',0,'Esa sombra es una proyección. Cuando la amplitud en la dirección de un resultado es cero, su probabilidad también lo es.'],
['Los dos detectores empatan al poner el mando a 90°. El técnico quiere dar por terminada la prueba.','¿Basta para descartar la interferencia?','Sí, el empate la descarta','Falta probar otro ángulo',1,'A 90° incluso un equipo con interferencia perfecta puede empatar. Prueba otra posición antes de concluir.'],
null,
['El máximo de una salida es 300 y el mínimo es 100. El contraste es la diferencia dividida entre la suma.','¿Qué contraste obtuviste?','0,5','2',0,'La diferencia es 200 y la suma es 400. El contraste mide cuánto cambia la cuenta al recorrer los ángulos.'],
['Sin pérdidas, 400 envíos dan un clic cada uno. A recibe 320.','¿Cuántos quedan en B?','120','80',1,'Las dos salidas reparten el total. Si A recibe el 80 %, a B le toca el otro 20 %.'],
['El modelo predice 300 clics en promedio. En una serie de 400 pruebas obtienes 296.','¿Qué harías antes de descartar el modelo?','Repetir la serie y medir la variación','Exigir exactamente 300',0,'Un promedio admite fluctuaciones. Una sola serie no muestra cuánto suelen variar las cuentas.'],
['De 400 intentos, 200 terminan en A y 100 en B.','¿Qué falta anotar?','Nada, ya están ambas salidas','100 intentos sin clic',1,'Si solo cuentas detecciones, cambias el denominador de 400 a 300. Eso puede sesgar tu conclusión.'],
['Dos explicaciones de la realidad predicen exactamente la misma curva de luz.','¿Esa curva permite elegir una?','Sí, basta con verla una vez','Hace falta una predicción distinta',1,'La curva sirve para comprobar una predicción compartida. Para distinguir las explicaciones necesitas algo en lo que discrepen.'],
['Llegan 200 señales a cada detector. A registra todas y B solo la mitad.','¿Cuántos clics leerás en B?','100','200',0,'La diferencia puede venir del detector. Antes de culpar a la luz, compara las eficiencias.'],
['Una fuente produce franjas de luz y sombra. También la luz clásica puede producirlas.','¿Eso demuestra que emite fotones de uno en uno?','Sí, basta ver franjas','Hace falta otra prueba',1,'Para examinar la emisión individual puedes estudiar cuántas veces coinciden las detecciones después de dividir la luz.'],
['En el modelo ideal, A pasa de 400 a 0 al girar de 0° a 180°. A 60° el coseno vale 0,5.','¿Cuánto da 200 × (1 + 0,5)?','300 clics','200 clics',0,'A recibe 300 clics en promedio. De los 400, quedan 100 en B. Ahora comprueba qué pasa en los extremos.']
],[
['El mando antes enviaba toda la luz a una salida. Ahora marca 200 y 200, gires como gires.','¿Se perdieron clics de los 400?','Sí, faltan 200','La suma sigue siendo 400',1,'Lo que desapareció fue el control del reparto. Averigua si alguna señal permite distinguir las dos rutas.'],
['Mides la luz y dejas fuera al material con el que interactúa.','¿Qué papel juega el material?','Es parte del entorno','Queda fuera de toda influencia',0,'Llamamos entorno a lo que interactúa con el sistema y dejamos fuera de la lectura. Puede conservar información.'],
['Una partícula deja una pista de su ruta en el entorno. No ves que pierda energía.','¿Pudo cambiar su interferencia?','Solo si pierde energía','Sí, basta que deje una marca distinguible',1,'La interacción puede dejar información del camino y reducir la interferencia incluso sin un intercambio neto de energía.'],
['Dos rutas dejan la luz con orientaciones perpendiculares. Puedes leer esa orientación a la salida.','¿Qué pista quedó?','El camino seguido en esa preparación','La hora del envío',0,'La orientación de la oscilación del campo de luz se llama polarización. Aquí actúa como marca de camino.'],
['Cada ruta imprime una flecha idéntica en la luz. Solo puedes mirar la flecha.','¿Puedes distinguir las rutas?','Sí, siempre','Las dos dejan la misma pista',1,'Las marcas idénticas conservan el contraste en el modelo ideal. La pista no distingue por dónde pasó la luz.'],
['Dos marcas distinguen perfectamente las rutas. Las ignoras y solo cuentas las salidas.','¿Qué esperas en el montaje equilibrado?','Un empate en promedio','Que desaparezca toda la luz',0,'Las marcas distinguibles eliminan el contraste de estas cuentas. La luz sigue llegando.'],
['Un mando cambia el retraso de una ruta respecto a la otra. El reparto se repite al volver al mismo ángulo y varía al girar.','¿Qué permite esa regularidad?','Una fase relativa estable','Una fase totalmente aleatoria',0,'La coherencia permite controlar el reparto a través de la fase. Con fases aleatorias uniformes, el efecto se promedia.'],
['Un aparato deja una marca distinta en cada camino. Nadie mira su pantalla.','¿Puede desaparecer la interferencia visible?','Hace falta que alguien mire','Sí, basta la interacción',1,'El entorno puede conservar información del camino aunque ninguna persona lea la marca.'],
['Dos estaciones producen signos impredecibles. Al comparar las listas, los signos siempre coinciden.','¿Qué puedes anticipar a partir de un signo?','El signo de su pareja','El signo del siguiente ensayo',0,'Conocer la pareja y predecir el siguiente ensayo son tareas distintas. La coincidencia por sí sola tampoco prueba entrelazamiento.'],
['Dos sobres contienen siempre el mismo color, elegido al azar antes del reparto.','¿Basta la coincidencia para demostrar entrelazamiento?','Sí, porque siempre coinciden','También lo explican instrucciones comunes',1,'El entrelazamiento requiere una descripción conjunta que no se reduce a una mezcla de estados individuales preparados por pares.'],
['De 400 intentos, 120 terminan en A con una marca y otros 80 en A con la otra.','Si ignoras la marca, ¿cuántos cuentas en A?','200','120',0,'Agrupa todos los resultados que terminan en A. Al ignorar la marca se suman las probabilidades de resultados distinguibles.'],
['Dos flechas representan marcas de polarización. Se separan cada vez más hasta quedar perpendiculares.','¿Qué ocurre con el contraste en este modelo?','Sube al máximo','Baja hasta cero',1,'Cuanto menos se parecen las marcas, mejor distinguen los caminos y menos contraste ves.'],
['Con contraste 0,6 y fase cero, A recibe el 80 % de los 400 clics esperados.','¿Cuántos registra A en promedio?','320','240',0,'El 80 % de 400 es 320. Los 80 restantes van a B. El contraste parcial permite un reparto desigual.'],
['Cada estación puede usar un ajuste u otro. Ambos se eligen por separado.','¿Cuántas combinaciones debes comparar?','Dos','Cuatro',1,'Con dos ajustes por lado hay cuatro pares posibles. Guarda las coincidencias de cada grupo por separado.'],
['Una estación marca +1 y la otra marca −1.','¿Qué signo tiene el producto?','Negativo','Positivo',0,'Los signos distintos dan −1. Los signos iguales dan +1. El promedio cuenta el balance entre acuerdos y desacuerdos.'],
['En cuatro parejas, tres coinciden y una difiere. Cada acuerdo vale +1 y cada diferencia −1.','¿Cuánto da el promedio?','0,75','0,5',1,'Suma 1 + 1 + 1 − 1. Al dividir el resultado entre cuatro queda 0,5.'],
['Tienes los datos de cuatro combinaciones de ajustes. Quieres calcular una prueba de Bell.','¿Cómo guardas los resultados?','Un promedio por combinación','Un solo promedio de todo',0,'Las cuatro correlaciones entran con signos específicos. Mezclarlas de entrada borra esa información.'],
['Tu regla suma los tres primeros promedios y resta el último. El último vale −0,5.','¿Cuánto aporta ese último término?','−0,5','+0,5',1,'Restar una cantidad negativa suma. Fija la convención de signos antes de mirar los datos.'],
['Obtienes 2,1 en una muestra pequeña. El límite esperado de un modelo local con ajustes independientes es 2.','¿Qué compruebas primero?','La incertidumbre y el protocolo','Solo que 2,1 sea mayor que 2',0,'El límite se refiere al valor esperado. Hay que examinar fluctuaciones, detecciones y elecciones antes de interpretar una muestra.'],
['Dos listas muestran correlaciones cuando las reúnes. Cada estación ve resultados aleatorios.','¿Puedes enviar un mensaje eligiendo el signo remoto?','Sí, basta con medir','No puedes elegir ese resultado',1,'La correlación aparece al comparar las listas. Para hacerlo, las estaciones tienen que intercambiar datos por un canal ordinario.'],
['Tres pares coinciden y uno difiere. Alguien borra el único desacuerdo.','¿Qué cambió?','La muestra que estás analizando','La preparación original',0,'Eliminar un par cambia el promedio de 0,5 a 1. Debes justificar qué datos faltan y por qué.'],
['La fuente conoce de antemano qué ajustes usarán las estaciones.','¿Qué supuesto debes revisar?','El tamaño de la muestra por sí solo','La independencia de las elecciones',1,'Si preparación y ajustes están relacionados, la interpretación habitual de la desigualdad requiere revisar esa dependencia.'],
['Encuentras varias copias de una marca en el entorno.','¿Eso demuestra que la información regresó al sistema?','Hace falta observar la evolución','Cada copia prueba un regreso',0,'Copiar una marca y devolver información son procesos distintos. Para investigar memoria hay que comparar momentos sucesivos.'],
['Las cuatro correlaciones valen 0,6, 0,6, 0,6 y −0,6. Sumas las tres primeras y restas la cuarta.','¿Qué valor obtienes?','1,2','2,4',1,'El cálculo da 2,4. Es un ejemplo aritmético. Una prueba experimental exige controles y una estimación de la incertidumbre.']
]]


const labels=['Tu decisión','La explicación','Tu prueba','El juego','Dos preguntas','Microcredencial']
const v=$('video'),body=document.body
const shell=document.createElement('div')
shell.id='trayecto'
$('cabina').after(shell)
const lead=document.createElement('div'),tail=document.createElement('div')
lead.id='leccionPaso';tail.id='salidaPaso'
$('clase').prepend(lead);$('clase').append(tail)
const door=document.createElement('details')
door.id='salirGuia'
door.innerHTML='<summary>Menú</summary><div></div>'
$('cabina').querySelector('.origen').append(door)
function close(){door.open=false}
document.addEventListener('click',e=>{if(!door.contains(e.target))close()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&door.open){close();door.firstElementChild.focus()}})
const temp=new Map()
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(claveCurso(k)))??temp.get(k)??d}catch{return temp.get(k)??d}}
const write=(k,x)=>{temp.set(k,x);try{localStorage.setItem(claveCurso(k),JSON.stringify(x))}catch{}}
const valid=/^#(?:clase-([12])-c-([1-9]|1\d|2[0-4])|dia-([12]))$/
const current=/^#(?:juego|pista)-([12])$/
const item='ctc-guia-activa-1'
let key,n,c,stage,model,kind='',epoch=0,desdeCaso=false
const button=(id,text,attr='')=>'<button type="button" data-g="'+id+'" '+attr+'>'+text+'</button>'
const act=(id,text)=>button(id,text+' <span aria-hidden="true">→</span>','class="avanzar"')
const title=t=>'<h2 tabindex="-1">'+t+'</h2>'
const copy=t=>'<p>'+t+'</p>'
const appName=()=>n===1?'Apaga la salida B':'Borra la marca'
const eq=()=>n===1&&(!c||c===16)
const segment=()=>c?'el fragmento de '+Math.round((capitulos[c]?.t??2160)-capitulos[c-1].t)+' s':'la clase de 36 min'
const gameLink=()=> '#juego-'+n
const cleanState=()=>({stage:1,pick:null,test:0,reveal:false,wrong:false})
function save(){
 write(key,model)
 write(item,{url:location.hash,from:key.slice(9),n,stage})
}
function scrollFocus(id){
 const dest=$(id)||lead.querySelector('h2')
 if(dest){dest.tabIndex=-1;dest.focus({preventScroll:true})}
 scrollTo({left:0,top:0,behavior:'instant'})
}
function menu(){
 const links=door.lastElementChild
 links.innerHTML='<b>Clase '+n+' · '+dias[n-1].t+'</b>'+
   (kind==='aula'?(stage>1?button('prev','Volver al paso anterior'):'')+
    (c?'<a href="#dia-'+n+'">Clase completa · 36 minutos</a><a href="#dia-'+n+'-c-'+c+'">Volver al corto</a>':'')+
    button('reset','Repetir la decisión')+
    '<details id="extrasG"><summary>Materiales de esta clase</summary><div>'+$('accesos').innerHTML+'</div></details>':'<a href="'+key.slice(9)+'">Repasar la explicación</a>')+
   '<a href="#reglas">Cómo ganar la microcredencial</a><a href="#mapa">Consultar el programa</a><a href="#coleccion">Mis logros</a>'
}
function meter(extra=''){
 shell.innerHTML='<div class="avanceG"><span>Clase '+n+' · '+dias[n-1].t+'</span><strong>Paso '+stage+' de 6</strong></div>'+
 '<div class="marcasG" aria-hidden="true">'+labels.map((_,i)=>'<i class="'+(i<stage-1?'hecho':i===stage-1?'actual':'')+'"></i>').join('')+'</div>'+
 '<div class="ahoraG" aria-live="polite">'+labels[stage-1]+(extra?' · '+extra:'')+'</div>'
 menu()
}
function band(a,b,head,caption){
 return '<div class="banco"><div class="anotacion">'+head+'</div>'+
 [[a,'A'],[b,'B']].map(([x,t])=>'<div class="canal"><span>'+t+'</span><div><i style="width:'+x/4+'%"></i></div><b>'+x+'</b></div>').join('')+
 '<small>'+caption+'</small></div>'
}
function compare(a,b,head){
 return band(a,b,head,'Simulación · Clics esperados en A de 400 envíos').replace('<span>A</span>','<span>Reparto fijo</span>').replace('<span>B</span>','<span>Depende del giro</span>').replace('class="banco"','class="banco modelos"')
}
function intro(){
 const p=model.pick
 if(eq()){
  const r=p===0
  if(p===null){
   lead.innerHTML=title('¿Mandarías el equipo a reparar?')+
    copy('Tú diriges la prueba de luz. Tu colega cree que el mando se rompió y que el detector A siempre contará 200 de 400. Tú sospechas que la cuenta cambia al girar.')+
    compare(200,200,'Dos predicciones para A a 90°')+
    '<h3>¿Qué harías ahora?</h3><div class="eleccion">'+button('0','Repetir a 90°')+button('1','Girar a 0°')+'</div>'+
    '<p class="notaG">Después de elegir, verás '+segment()+' y probarás el mando. Para ganar tu microcredencial, supera el juego y acierta dos preguntas.</p>'
   return
  }
  lead.innerHTML=title(r?'El empate se repite':'Una prueba que rompe el empate')+
   copy(r?'Volviste a medir a 90°. Tu colega predice que A siempre marcará 200. Tú sospechas que depende del ángulo. A 90° los dos esperan lo mismo.':'Giraste a 0°. Si el aparato siempre reparte por igual, A recibe 200 clics. Si el giro controla todo el reparto, A recibe los 400.')+
   compare(200,r?200:400,'Dos predicciones para A a '+(r?'90°':'0°'))+
   copy(r?'Repetir ayuda a estimar el promedio, pero aquí deja la duda intacta. Prueba un ángulo en el que las dos ideas predigan cosas distintas.':'Un solo empate no basta para diagnosticar una falla. Ahora verás cómo hacer la prueba y por qué importa calibrar el mando.')+
   (r?act('1','Probar a 0°'):act('learn','Ver '+segment()))
  return
 }
 const [scene,q,a,b,ok,note]=casos[n-1][(c||1)-1]
 lead.innerHTML=(p===null?title(c?capitulos[c-1].title:dias[n-1].t):title(p===ok?'Tu predicción coincide':'Mira qué cambia'))+
  (p===null?copy(scene)+'<h3>'+q+'</h3><div class="eleccion texto">'+button('0',a)+button('1',b)+'</div>'+
   '<p class="notaG">Haz una predicción. Después verás '+segment()+' y podrás comprobar lo aprendido en el laboratorio. Puedes equivocarte.</p>':
   '<p class="elegida">Elegiste «'+[a,b][p]+'».</p>'+copy(note)+
   (p!==ok?copy('La respuesta es «'+[a,b][ok]+'».'):'')+act('learn','Ver '+segment()))
}
function lesson(){
 const cap=capitulos[(c||1)-1]
 lead.innerHTML=title(c?cap.title:dias[n-1].t)+
  copy(c?(eq()?'El mando ajusta un ángulo llamado fase. El contraste indica cuánto cambia el reparto al girar. En el video, D0 es el detector A y D1 es el B. Sigue la cuenta de A.':dias[n-1].clips[c-1].s):'Vas a ver la clase completa de Edgar Valdés. Al terminar, pondrás a prueba el modelo con los controles del laboratorio.')
 $('escuchar').textContent='Reproducir '+segment()
 tail.innerHTML='<div id="turnoG" role="status"></div><details id="textoG"><summary>'+(c?'Prefiero leer este fragmento':'Prefiero leer la clase')+'</summary>'+
  (c?[cap]:capitulos).map(z=>'<h3>'+reloj(z.t)+' · '+z.title+'</h3>'+copy(z.text)).join('')+
  act('lab','Terminé de leer · Hacer la prueba')+'</details>'
 const from=cap.t,until=c?(capitulos[c]?.t??2160):2160
 if(v.currentTime<from-.2||v.currentTime>=until-.05)v.currentTime=from
 if(model.reveal)finished()
}
function finished(){
 if(kind!=='aula'||stage!==2||!$('turnoG')||$('turnoG').childElementCount)return
 model.reveal=true;save()
 $('turnoG').innerHTML=act('lab',n===1?'Probar el mando':pares()?'Comparar las parejas':'Probar las marcas')
 $('escuchar').textContent='Volver a ver '+segment()
 if(!v.paused)v.pause()
 if(!v.webkitDisplayingFullscreen&&!document.fullscreenElement)
   $('turnoG').scrollIntoView({block:'nearest'})
}
function pares(){return n===2&&(c===9||c>=14&&c!==23)}
function muestra(t){
 const corta=t===1
 const q=['¿Qué hacen los pares que faltan?','La correlación subió','¿Qué cambió realmente?']
 const info=['Dos estaciones anotan + o −. Si coinciden, el par vale +1. Si discrepan, vale −1. Calcula el promedio antes y después de ocultar una fila.',
 'Ahora todos los pares visibles coinciden. Recupera la fila que falta para comparar con la lista original.',
 'Con los cuatro pares dio 0,5. Con solo los tres primeros dio 1. ¿A qué atribuyes la diferencia?']
 lead.innerHTML=title(q[t])+copy(info[t])+
 '<table class="registroG"><caption>Ejemplo simulado · Mismos ajustes</caption><thead><tr><th>Par</th><th>Este</th><th>Oeste</th><th>Producto</th></tr></thead><tbody>'+
 [1,2,3,4].map(i=>'<tr><th>'+i+'</th>'+(corta&&i===4?'<td colspan="3">Oculto</td>':'<td>+</td><td>'+(i===4?'−':'+')+'</td><td>'+(i===4?'−1':'+1')+'</td>')+'</tr>').join('')+
 '</tbody></table><p><strong>Promedio · '+(corta?'3 ÷ 3 = 1':'2 ÷ 4 = 0,5')+'</strong></p>'+
 (t<2?act('turn',t?'Recuperar el cuarto par':'Ocultar el cuarto par'):'<div class="eleccion">'+button('check0','Cambió la muestra')+button('check1','Cambió el aparato')+'</div><div id="intentoG" role="status"></div>')
}
function lab(){
 const one=n===1,t=model.test
 if(pares()&&t<3){muestra(t);return}
 const total=one?(t===1?400:200):(t===1?200:400)
 const setting=one?(t===0?'90° · Contraste máximo':t===1?'0° · Contraste máximo':'0° · Sin contraste'):(t===1?'Marcas perpendiculares · 90°':'Marcas idénticas · 0°')
 const txt=one?[
  (c&&c<=6?'Cada envío ideal termina con un clic en A o en B. ':c>=7&&c<=14?'La fase es el ángulo entre las dos contribuciones a una salida. ':c>=19?'Aquí verás promedios ideales. Una serie real puede variar o perder detecciones. ':'Empiezas en el empate. ')+'Gira la fase a cero. Con contraste máximo, el mando puede cambiar por completo el reparto. Mira la cuenta de A.',
  'Ahora los 400 clics van a A. Mantén la fase en 0° y quita el contraste. Fíjate en cuánto pierde A.',
  'A pasó de 400 a 200 al quitar el contraste. En ambos casos sumaste 400.'
 ]:[
  'La luz sigue dos rutas que vuelven a reunirse. Cada ruta deja una marca, como una flecha. Empiezan alineadas. Separa las marcas sin mover la fase.',
  'El total sigue siendo 400, pero ahora las marcas permiten distinguir las rutas. Vuelve a alinearlas.',
  'Con marcas idénticas se recupera el contraste. La fase se mantuvo en cero durante la prueba.'
 ]
 const table='<table class="registroG"><caption>Clics esperados en '+(one?'el detector A':'cada salida')+'</caption><thead><tr>'+
  (one?'<th>Fase</th><th>Contraste máximo</th><th>Sin contraste</th>':'<th>Marcas</th><th>A</th><th>B</th>')+'</tr></thead><tbody>'+
  (one?'<tr><th>90°</th><td>200</td><td>200</td></tr><tr><th>0°</th><td>400</td><td>200</td></tr>':
    '<tr><th>Distintas</th><td>200</td><td>200</td></tr><tr><th>Iguales</th><td>400</td><td>0</td></tr>')+'</tbody></table>'
 const issue=one?'¿Qué ajuste distingue los dos modelos?':'¿Qué cambió al alinear las marcas?'
 const opts=one?['La fase a 90°','La fase a 0°']:['El reparto entre A y B','El total de clics']
 const prompt=one?['Girar la fase a 0°','Quitar el contraste']:['Separar las marcas a 90°','Volver a alinear las marcas']
 lead.innerHTML=title(t<2?(one?'Controla la luz':'Deja una pista en la luz'):t===2?issue:'Ya puedes dirigir la prueba')+
  copy(t===3?(one?'A 90° los dos modelos empatan. A 0° predicen 400 o 200 en A. Ya sabes dónde medir para distinguirlos.':'Conservaste los 400 clics y cambiaste su reparto. Si las pistas de ambos caminos son iguales, puedes recuperar toda la luz en A.'):txt[t])+
  (t<2?band(total,400-total,setting,'Simulación ideal · Promedios para 400 envíos'):table)+
  (t<2?act('turn',prompt[t]):t===2?'<div class="eleccion">'+button('check0',opts[0])+button('check1',opts[1])+'</div><div id="intentoG" role="status">'+(model.wrong?(one?'Mira la fila de 90°. Los dos números son iguales. Busca la fila donde cambian.':'Suma A y B en cada medición. ¿Qué se mantuvo igual?'):'')+'</div>':
  copy(one?'Ahora tienes tres envíos para dejar la salida B en cero. El contraste queda al máximo.':'Ahora tendrás tres envíos para recuperar 400 clics en A. Busca la orientación de la primera aguja.')+
  '<a class="avanzar" id="entrarJuego" href="'+gameLink()+'">Jugar · '+appName()+' <span>→</span></a><p class="notaG">Gana y acierta dos preguntas para descargar al instante tu microcredencial personal de autoevaluación. Puedes reintentar.</p>')
 if(t===3){
  if(pares()){
   lead.querySelector('h2').textContent='Cambiaste la lista de datos'
   lead.querySelector('p').textContent='Quitar un desacuerdo aumentó el promedio sin tocar el aparato. Una sola combinación de ajustes tampoco basta para una prueba de Bell.'
   lead.querySelector('table').remove()
   $('entrarJuego').previousElementSibling.textContent='En el juego sí cambiarás el aparato. Dos agujas marcan los caminos de la luz. Alinéalas para que los caminos dejen la misma pista y recuperes los 400 clics en A.'
  }
  const level=read('ctc-hallazgos-1',{})?.[n]?.level
  if(level){
    $('entrarJuego').textContent=level===3?'Abrir mi microcredencial':'Continuar · Pregunta '+level+' de 2'
    $('entrarJuego').previousElementSibling.textContent=level===3?'Ya ganaste el juego y acertaste las dos preguntas de esta clase.':'Ya superaste el juego de esta clase. Puedes retomar el test.'
    lead.querySelector('.notaG').textContent=level===3?'Tu microcredencial personal está disponible en este navegador.':'Con dos aciertos podrás descargar tu microcredencial personal de autoevaluación.'
  }
 }
}
function show(st,focus=true){
 if(kind!=='aula')return
 v.pause()
 epoch++;stage=model.stage=st
 body.dataset.paso=String(stage);tail.replaceChildren()
 meter()
 if(stage===1)intro()
 if(stage===2)lesson()
 if(stage===3)lab()
 if(focus)scrollFocus()
}
function input(e){
 const b=e.target.closest('[data-g]')
 if(!b)return
 close()
 const id=b.dataset.g
 const prev=[...lead.querySelectorAll('.canal i')].map(i=>i.style.width)
 if(id==='reset'){model=cleanState();show(1)}
 else if(id==='prev'){if(stage===2)model.pick=null;show(stage-1)}
 else if(id==='0'||id==='1'){model.pick=Number(id);show(1)}
 else if(id==='learn'){show(2)}
 else if(id==='lab'){show(3)}
 else if(id==='turn'&&model.test<2){model.test++;window.ctcPaso?.('simulador',n);show(3)}
 else if(id.startsWith('check')){
   model.wrong=id!==(n===1?'check1':'check0')
   if(model.wrong){$('intentoG').textContent=pares()?'Nadie tocó el equipo. Compara cuántos pares usaste en cada promedio.':n===1?'A 90° las dos cifras coinciden. Busca el ángulo en que difieren.':'Suma A y B en cada medición. ¿Qué se mantuvo igual?';save();return}
   model.test=3;show(3)
 }
 if((id==='turn'||id==='1')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   lead.querySelectorAll('.canal i').forEach((i,j)=>{if(prev[j])i.animate?.([{width:prev[j]},{width:i.style.width}],{duration:520,easing:'ease-out'})})
 }
 save()
}
for(const box of [door,lead,tail])box.addEventListener('click',input)


function gameStep(){
 if(kind!=='juego')return
 const m=$('mesa')
 const step=m.classList.contains('paso3')?6:m.matches('.paso1,.paso2')?5:4
 if(step>4)scrollTo(0,0)
 stage=step
 body.dataset.paso=String(step)
 meter(step===5?(m.classList.contains('paso1')?'1 de 2':'2 de 2'):'')
 write(item,{url:gameLink(),from:key.slice(9),stage,n})
}
new MutationObserver(gameStep).observe($('mesa'),{attributeFilter:['class']})
new MutationObserver(()=>{
 if(stage===2&&kind==='aula'&&$('puente')?.textContent&&v.paused&&
   (v.ended||(c&&v.currentTime>=(capitulos[c]?.t??2160)-.4)))finished()
}).observe($('enCurso'),{childList:true,subtree:true})
v.addEventListener('ended',finished)
v.addEventListener('error',()=>{
 if(kind==='aula'&&stage===2&&$('textoG')){
  $('textoG').open=true
  $('turnoG').textContent='El video no cargó. Puedes seguir con la lectura y hacer la misma prueba.'
 }
})
v.addEventListener('timeupdate',()=>{
 if(kind!=='aula'||stage!==2||v.seeking||v.paused)return
 if(c&&v.currentTime>=(capitulos[c]?.t??2160)){v.pause();finished();return}
 const at=Math.floor(v.currentTime)
 if(at>0&&at%5===0&&model.at!==at){model.at=at;save()}
})
function readIdea(){return document.querySelector('#decidir [aria-pressed=true]')?.dataset.idea==='igual'?0:1}
function route(){
 epoch++
 const token=epoch
 const h=location.hash,link=h.match(valid),play=h.match(current),last=read(item,null)
 close()
 kind=''
 delete body.dataset.guia;delete body.dataset.paso
 shell.replaceChildren();lead.replaceChildren();tail.replaceChildren()
 $('retomar').classList.remove('volverG')
 $('aceptar').href='#clase-1-c-16'
 if(link){
  n=Number(link[1]||link[3]);c=Number(link[2]||0)
  key='ctc-ruta-'+h
  kind=body.dataset.guia='aula'
  const s=read(key,null)
  model=s&&[1,2,3].includes(s.stage)&&[0,1,2,3].includes(s.test)&&[null,0,1].includes(s.pick)?s:cleanState()
  const start=c?capitulos[c-1].t:0,end=c?(capitulos[c]?.t??2160):2160
  if(h==='#clase-1-c-16'&&desdeCaso){model.pick=readIdea();model.stage=1}
  desdeCaso=false
  show(model.stage,false)
  if(stage===2&&model.at>start&&model.at<end-1&&!model.reveal){v.currentTime=model.at}
  $('escuchar').onclick=()=>{
    if(!v.paused){v.pause();return}
    if(v.currentTime<start-.1||v.currentTime>=end-.5)v.currentTime=start
    v.play().catch(()=>{if(token===epoch&&$('textoG')){$('textoG').open=true;$('turnoG').textContent='También puedes seguir con la lectura.'}})
  }
  if(!v.paused)v.pause()
  if(stage===1&&last?.url===gameLink()&&last.from===h&&read('ctc-hallazgos-1',{})?.[n]?.level){
    const l=read('ctc-hallazgos-1',{})[n].level
    tail.innerHTML='<a class="reanudaG" href="'+gameLink()+'">'+(l===3?'Abrir mi microcredencial':'Retomar la pregunta '+l+' de 2')+' →</a>'
  }
  scrollTo(0,0)
 }else if(play&&last&&typeof last.from==='string'&&valid.test(last.from)&&Number(play[1])===last.n){
  kind=body.dataset.guia='juego';key='ctc-ruta-'+last.from
  n=+play[1];gameStep();scrollTo(0,0)
 }else if(!h||h==='#bienvenida'){
  if(last&&(valid.test(last.url)||current.test(last.url))&&[1,2].includes(last.n)&&labels[last.stage-1]){
    const a=$('retomar');a.hidden=false;a.href=last.url;a.classList.add('volverG')
    a.textContent='Clase '+last.n+' · '+(last.stage===6?'Abrir mi microcredencial':'Retomar · '+labels[last.stage-1])+' →'
    $('aceptar').before(a)
  }
 }
}
$('verCaso').addEventListener('click',()=>{desdeCaso=true})
$('verclase').addEventListener('click',e=>{
 if(kind==='aula'&&stage===2&&e.target.id==='escuchar')save()
})
$('clase').addEventListener('click',e=>{
 if(e.target.closest('#entrarJuego'))save()
})
addEventListener('hashchange',route)
route()
})()

