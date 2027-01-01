/* Hadox Games · Hadox Research Labs 2026 · MIT · Simulaciones didácticas. */
'use strict';
window.juegosLuz=(()=>{
 const teal='#79f9e2',sun='#ffb877',milk='#f4f8ff',dim='#a2bfd2'
 const text=(x,y,s,color=milk,size=20,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="'+a+'">'+s+'</text>'
 const path=(d,c,w=3,attr='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+attr+'/>'
 const dot=(x,y,r,c,attr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+attr+'/>'
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const glass=(x,y)=>'<g transform="translate('+x+' '+y+') rotate(-45)"><rect x="-31" y="-6" width="62" height="12" rx="3" fill="url(#acero)" stroke="#d9fdff"/>'+path('M-28 -4H28',teal,3)+'</g>'
 function lens(x,y,r,c,lit=true){
  return '<g transform="translate('+x+' '+y+')">'+dot(0,3,r+4,'#020e19')+dot(0,0,r,'url(#acero)')+dot(0,0,r*.84,'#081724')+dot(0,0,r*.67,'#0b2936','stroke="'+c+'" stroke-width="2"')+seq(24,j=>path('M0 '+(-r*.89)+'v-3','#1c3848',2,'transform="rotate('+15*j+')"'))+(lit?dot(0,0,r*.54,c,'opacity=".75" filter="url(#vel)"')+dot(0,0,r*.32,c)+dot(-3,-4,3,milk):'')+'</g>'
 }
 const ray=(d,c,intensity=1)=>path(d,'#2e4c5c',3)+(intensity>0?'<g opacity="'+(.25+.75*intensity)+'">'+path(d,c,11,'filter="url(#vel)"')+path(d,c,4)+path(d,milk,1.5,'class="trazo"')+'</g>':'')
 const defs='<defs><filter id="vel" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6"/></filter><linearGradient id="acero" x2=".8" y2="1"><stop stop-color="#435767"/><stop offset=".24" stop-color="#e6f3fb"/><stop offset=".52" stop-color="#48657a"/><stop offset=".73" stop-color="#99b0c1"/><stop offset="1" stop-color="#2a495c"/></linearGradient><pattern id="mesaOpt" width="24" height="24" patternUnits="userSpaceOnUse">'+dot(12,12,1.3,'#274353')+'</pattern></defs>'
 const svg=(alt,stuff)=>'<svg class="mundo" role="img" aria-label="'+alt+'" viewBox="0 0 600 314" xmlns="http://www.w3.org/2000/svg">'+defs+'<rect width="600" height="314" fill="url(#mesaOpt)"/>'+stuff+'</svg>'
 const btn=(a,t,css='',other='')=>'<button type="button" class="'+css+'" data-move="'+a+'" '+other+'>'+t+'</button>'
 function disco(x,y,ang){
  let r=ang*Math.PI/180
  return dot(x,y,43,'#071824','stroke="#345061" stroke-width="2"')+seq(24,i=>path('M'+x+' '+(y-39)+'v'+(i%3?3:6),dim,1.5,'transform="rotate('+15*i+' '+x+' '+y+')"'))+path('M'+x+' '+y+'l'+(29*Math.cos(r))+' '+(-29*Math.sin(r)),teal,5)+dot(x,y,5,milk)
 }
 function optica(a,v,marca=false,referencia=0){
  let b=400-a
  const laser=ray('M70 239H167',sun)+ray('M167 239V139H396',teal)+ray('M167 239H396V139',teal)
  return svg('Media esperada en 400 intentos. '+(marca?'Aguja superior a '+referencia+' grados. ':'')+'A registra '+a+' y B registra '+b+'.',laser+ray('M396 139V52',teal,a/400)+ray('M396 139H529',sun,b/400)+
   glass(167,239)+glass(167,139)+glass(396,239)+glass(396,139)+lens(67,239,28,sun)+lens(396,51,30,teal,a>0)+lens(530,139,30,sun,b>0)+
   text(68,296,'Luz',dim,23)+text(448,62,'A',teal,25)+'<g data-lectura="A">'+text(511,65,a,teal,46).replace('<text ','<text data-out="a" ')+'</g>'+text(486,220,'B',sun,25)+text(541,224,b,sun,44).replace('<text ','<text data-out="b" ')+
   (marca?disco(281,139,referencia)+disco(281,239,v):disco(280,239,v)+text(277,103,'Dos caminos',dim,21))+
   text(24,40,'400 intentos',milk,23,'start')+text(24,72,'Modelo ideal',dim,21,'start'))
 }
 function red(s){
  let p=100
  const lines=seq(2,i=>seq(2,j=>{
   const x=52+i*244,y=75+160*j,sel=s.link[i]===j
   return ray('M'+x+' 155L'+(x+122)+' '+y+'L'+(x+244)+' 155',teal,sel?1:0)+lens(x+122,y,19,sel?teal:dim,sel)+text(x+122,y+(j?49:-31),s.net[i][j]+' %',sel?teal:dim,29)
  }))
  for(let i=0;i<2;i++)p=p*s.net[i][s.link[i]]/100
  return {p:Math.round(p),image:svg('Dos tramos consecutivos. Entrada de cien fotones.',lines+lens(52,155,21,sun)+lens(296,155,23,teal)+lens(540,155,22,teal)+text(54,110,'100',sun,29)+text(542,110,s.out??'?',teal,31)+text(295,213,'Unión',dim,20))}
 }
 const mix=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function iniciar(n){
  const corrupt=mix([0,1,2]),referencia=n===2?mix([30,45,60])[0]:0
  const net=[mix([60,90]),mix([50,80])]
  if(net[0][0]===90&&net[1][0]===80)net[Math.floor(Math.random()*2)].reverse()
  return {n,referencia,serie:[],a:Math.round(200*(1+Math.cos((90-referencia)*Math.PI/180))),used:0,input:90,mem:[1,0,1].map((x,i)=>[x,x,x].map((a,j)=>corrupt[i]===j?1-a:a)),tries:0,read:[],well:2+Math.floor(Math.random()*5),sweep:5,valleys:[1+Math.floor(Math.random()*3),7+Math.floor(Math.random()*3)],link:[0,0],net,visits:[],msg:''}
 }
 const range=(id,v,min,max,step,txt,unit)=>'<label class="luz-label" for="mando">'+txt+' <output id="grado">'+v+unit+'</output></label><div class="mando"><span>'+min+unit+'</span><input type="range" id="mando" data-knob="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" aria-label="'+txt+'"><span>'+max+unit+'</span></div>'
 function pinta(s){
  let world='',tools='',a=s.n
  const action=t=>btn('probar',t,'lanzar')
  if(a<=2){
   world=optica(s.a,s.input,a===2,s.referencia)
   tools=range('input',s.input,0,a===1?180:90,a===1?30:15,a===1?'Ángulo entre las dos señales':'Giro de la marca inferior','°')+action('Enviar luz')
  }else if(a===3){
   world='<div class="bits">'+s.mem.map((r,i)=>'<div><span>'+['A','B','C'][i]+'</span>'+r.map((x,j)=>btn(3*i+j,String(x),'bit b'+x,'aria-label="Fila '+('ABC'[i])+', posición '+(j+1)+', valor '+x+'"')).join('')+'<span>'+(r.every(k=>k===r[0])?'✓':'·')+'</span></div>').join('')+'</div>'
   tools='<p class="dosis">Cambios disponibles &nbsp; '+('● '.repeat(3-s.tries))+'</p>'+btn('reset','Reiniciar tablero','suave')
  }else if(a===4){
   let prev=s.read.at(-1),plot=seq(9,i=>{
    let y=227-4*(i-s.well)**2,x=63+59*i
    return path('M'+x+' 48V245','#2d495b',1)+text(x,281,i+1,prev===i?teal:milk,24)+(s.read.includes(i)?dot(x,y,10,teal)+text(x,y-18,2+(i-s.well)**2,teal,23):dot(x,245,5,dim))
   })
   world=svg('Energías medidas. '+s.read.map(i=>'Posición '+(i+1)+', energía '+(2+(i-s.well)**2)).join('. '),text(36,30,'Energía · unidades del modelo',dim,21,'start')+path('M36 47V245H567',dim,2)+plot)
   tools='<div class="posiciones">'+seq(9,i=>btn(i,i+1,'suave',s.read.includes(i)?'disabled':''))+'</div><p class="dosis">'+(4-s.read.length)+(s.read.length===3?' medición disponible':' mediciones disponibles')+'</p>'
  }else if(a===5){
   const x=i=>52+i*50,y=i=>69+s.valleys.reduce((a,b)=>a+152/(1+9*(i-b)**2),0)
   let curve=seq(201,j=>(j?'L':'M')+x(j/20)+' '+y(j/20))
   world=svg('Brillo simulado. La sonda está en '+(2820+s.sweep*10)+' MHz. '+(s.valleys.includes(s.sweep)?'Brillo mínimo.':'Brillo alto.'),text(35,32,'Brillo del diamante',dim,22,'start')+path('M38 49V248H567',dim,2)+path(curve,'#ff9077',4)+seq(11,i=>path('M'+x(i)+' 246v10',dim,2))+
    text(64,290,'2820',dim,22)+text(300,290,'Frecuencia · MHz',dim,21)+text(539,290,'2920',dim,22)+path('M'+x(s.sweep)+' 48V247',teal,2)+dot(x(s.sweep),y(s.sweep),8,teal)+s.read.map(i=>dot(x(i),y(i),17,'none','stroke="'+sun+'" stroke-width="4"')).join(''))
   tools=range('sweep',2820+10*s.sweep,2820,2920,10,'Sonda · MHz','')+action('Marcar valle')+'<div class="dosis">'+s.read.length+' de 2 valles · '+(4-s.tries)+(s.tries===3?' intento':' intentos')+'</div>'
  }else if(a===6){
   world=red(s).image
   tools='<div class="enrutador">'+[0,1].map(i=>btn(i,'Tramo '+(i+1)+' · '+s.net[i][s.link[i]]+' % ⇅','suave')).join('')+'</div>'+action('Enviar 100 fotones')
  }else{
   const pts=[[98,79],[306,54],[492,118],[367,242],[114,216]]
   let trail='M234 153'+s.visits.map(i=>'L'+pts[i].join(' ')).join('')
   world=svg('Ruta de visitas. '+s.visits.map(i=>'ABCDE'[i]).join(', '),seq(8,i=>path('M2 '+(70+i*25)+'Q190 '+(115+i*21)+' 243 '+(72+i*20)+'T620 '+(79+i*22),'#213e4c',2))+ray(trail,teal)+dot(234,153,8,milk)+text(234,186,'Base',dim,20)+pts.map(([x,y],i)=>lens(x,y,21,i===2?sun:teal,s.visits.includes(i))+text(x,y+52,'ABCDE'[i]+' · '+cost[i]+' h',i===2?sun:milk,23)).join(''))
   tools='<div class="paradas">'+seq(5,i=>btn(i,'ABCDE'[i],'suave',s.visits.includes(i)?'disabled':''))+'</div><div class="dosis">Quedan '+(7-s.visits.reduce((v,i)=>v+cost[i],0))+' h · '+s.visits.length+' de 3 sitios</div>'+btn('reset','Borrar ruta','suave')
  }
  return {world,tools}
 }
 const cost=[4,2,3,3,2]
 function mover(s,k){
  if(k==='reset')return 'reset'
  let i=Number(k)
  const fail=(limit,res)=>{s.msg=res;if(++s.used>=limit){s.fail=true;s.msg+=' Puedes probar otra vez.'}}
  if(s.n===1||s.n===2){
   const v=s.input
   s.a=Math.round(200*(1+Math.cos((v-s.referencia)*Math.PI/180)))
   if(s.n===1)s.serie.push({v,a:s.a})
   if(s.a===400){s.won=true;s.msg=s.n===1?'¡B quedó a oscuras! Las dos señales se cancelan en B y se refuerzan en A. Eso es interferencia. En este modelo esperamos los 400 clics en A.':'¡Marcas alineadas! Con marcas iguales ya no se distingue el camino por esa señal. En este montaje se recupera la interferencia y B queda a oscuras.'}
   else if(s.n===1){
    const tip=v===90?'Volvió el empate. Cambia el ángulo para distinguir las dos explicaciones.':s.a===0?'Se apagó A. ¿Qué extremo del mando apagará B?':s.a>200?'B recibe menos luz que al inicio. Prueba un ángulo aún menor.':'B recibe más luz que al inicio. Prueba al otro lado de 90°.'
    fail(3,tip+(s.used===2?' Se acabaron los tres intentos.':''))
   }
   else fail(3,'A recibe '+s.a+' y B recibe '+(400-s.a)+'. Prueba con un giro '+(v>s.referencia?'menor. ':'mayor. ')+(s.used===0?'Te quedan dos envíos.':s.used===1?'Te queda un envío.':'El objetivo era '+s.referencia+'°.'))
  }else if(s.n===3){
   const r=Math.floor(i/3),j=i%3
   s.mem[r][j]=1-s.mem[r][j];s.tries++
   if(s.mem.every(a=>a.every(x=>x===a[0]))){s.won=true;s.msg='¡Recuperaste 101! Con un único cambio por fila, la mayoría conserva el dato original. Este ejemplo clásico no protege por sí solo una memoria cuántica.'}
   else if(s.tries===3){s.fail=true;s.msg='Se agotaron los cambios. Busca el número solitario de cada fila.'}
   else s.msg='Fila '+'ABC'[r]+(s.mem[r].every(x=>x===s.mem[r][0])?' recuperada.':' aún tiene un número distinto.')
  }else if(s.n===4){
   if(s.read.includes(i))return
   s.read.push(i)
   if(i===s.well){s.won=true;s.msg='¡Mínimo encontrado en la posición '+(i+1)+'! La energía vale 2. Las demás distancias del modelo tienen mayor energía. Un cálculo así orienta una prueba de laboratorio.'}
   else fail(4,'Posición '+(i+1)+' · Energía '+(2+(i-s.well)**2)+'. Para bajarla, prueba más a la '+(i<s.well?'derecha.':'izquierda.'))
  }else if(s.n===5){
   const v=s.sweep
   if(s.read.includes(v)){s.msg='Ya marcaste ese mínimo. Busca el otro.';return}
   s.tries++
   if(s.valleys.includes(v))s.read.push(v)
   if(s.read.length===2){let d=(s.valleys[1]-s.valleys[0])*10;s.won=true;s.msg='¡Encontraste los dos mínimos! Los separan '+d+' MHz. La calibración del modelo es 56 MHz por militesla. El campo estimado es '+d+' ÷ 56 ≈ '+(d/56).toLocaleString('es-MX',{maximumFractionDigits:2})+' mT.'}
   else if(s.tries===4){s.fail=true;s.msg='Se acabaron los intentos. Desliza la sonda hasta el fondo de cada caída roja.'}
   else s.msg=s.read.includes(v)?'Primer mínimo guardado. Busca el otro.':'El brillo todavía puede bajar. Busca la parte más baja de una caída.'
  }else if(s.n===6){
   if(k!=='probar'){s.link[i]=1-s.link[i];s.out=null;s.msg='Ruta ajustada. Cada tramo deja pasar el porcentaje que indica.';return}
   let p=red(s).p;s.out=p
   if(p===72){s.won=true;s.msg='¡Llegaste al objetivo! De 100 fotones esperamos 90 después del primer tramo y el 80 % de esos 90 al final. Son 72 en promedio.'}
   else fail(3,'Esperamos '+p+' en la salida. Cambia un tramo por otro que deje pasar más luz. '+(s.used===0?'Quedan dos envíos.':s.used===1?'Queda un envío.':''))
  }else{
   if(s.visits.includes(i))return
   const rest=7-s.visits.reduce((v,j)=>v+cost[j],0)
   if(cost[i]>rest){s.msg='Esa visita excede el tiempo disponible. Cambia de destino o borra la ruta.';return}
   s.visits.push(i)
   if(s.visits.length===3&&s.visits.includes(2)){s.won=true;s.msg='¡Ruta viable! B, C y E cuestan 7 horas y cubren el sitio crítico. Los dos sitios sin visitar siguen contando al informar la cobertura. Es 3 de 5.'}
   else if(!cost.some((c,j)=>!s.visits.includes(j)&&c<=rest-cost[i])){s.fail=true;s.msg='Ya no caben las visitas necesarias. Reserva 3 horas para C y busca dos visitas cortas.'}
   else s.msg='Visita añadida. '+(s.visits.includes(2)?'Ya cubriste el sitio crítico.':'Falta cubrir C.')
  }
 }
// Respuesta de la mesa óptica. Los trazos representan amplitudes en el modelo.
 let audio,sonido=false
 function activar(){
   if(sonido){sonido=false;return false}
   try{
     audio=audio||new (window.AudioContext||window.webkitAudioContext)()
     audio.resume().catch(()=>{sonido=false})
     sonido=true
     clic(810,0,.032)
   }catch{sonido=false}
   return sonido
 }
 function clic(hz,offset,gain){
   if(!audio||!sonido||!gain)return
   const start=audio.currentTime+offset,osc=audio.createOscillator(),g=audio.createGain()
   osc.type='sine';osc.frequency.value=hz
   osc.frequency.exponentialRampToValueAtTime(hz*.48,start+.032)
   g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(gain,start+.002)
   g.gain.exponentialRampToValueAtTime(.0001,start+.045)
   osc.connect(g).connect(audio.destination);osc.start(start);osc.stop(start+.05)
 }
 function respuesta(box,antes,a){
   if(sonido)for(let i=0;i<7;i++){
     clic(1220,.26+i*.085,.052*Math.sqrt(a/400))
     clic(590,.30+i*.085,.052*Math.sqrt((400-a)/400))
   }
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const svg=box.querySelector('.mundo')
   if(!svg)return
   const ca=svg.querySelector('[data-out="a"]'),cb=svg.querySelector('[data-out="b"]')
   const paths=['M70 239H167','M167 239V139H396','M167 239H396V139','M396 139V52','M396 139H529']
   const rays=paths.map((d,i)=>{
    let ray=document.createElementNS('http://www.w3.org/2000/svg','path')
    const w=i===3?a/400:i===4?1-a/400:1
    const attrs={d,stroke:i===4?'#ffbe7f':'#dbfff9','stroke-width':7,'stroke-linecap':'round',fill:'none',pathLength:100,'stroke-dasharray':'19 130',opacity:w**.5}
    for(const k in attrs)ray.setAttribute(k,attrs[k])
    svg.appendChild(ray);return ray
   })
   box.classList.add('midiendo')
   const start=performance.now()
   function frame(t){
    if(!svg.isConnected)return
    const u=Math.max(0,Math.min(1,(t-start)/1050))
    const k=Math.min(1,Math.max(0,(u-.40)/.6))
    const value=Math.round(antes+(a-antes)*(1-(1-k)**3))
    ca.textContent=value;cb.textContent=400-value
    rays.forEach((line,i)=>{
      const progress=i===0?u/.14:i<3?(u-.14)/.29:(u-.43)/.30
      line.setAttribute('stroke-dashoffset',19-Math.max(0,Math.min(1,progress))*139)
      line.style.visibility=progress>=0&&progress<=1?'visible':'hidden'
    })
    if(u<1)requestAnimationFrame(frame)
    else{box.classList.remove('midiendo');rays.forEach(x=>x.remove())}
   }
   frame(start)
 }
 return {iniciar,pinta,mover,mix,activar,respuesta,conSonido:()=>sonido}
})()

