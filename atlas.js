/* Hadox Games · MIT · Hadox Research Labs */
window.premioMarca=function(panel){
 const art=document.createElement('section')
 art.id='grabado'
 art.innerHTML='<small>PREMIO DEL DÍA 2 · HADOX GAMES</small><h3>Taller de franjas</h3><p>Diseña una postal de luz. Cada columna representa una fase distinta. Separa las marcas hasta 90° para borrar las franjas y vuelve a juntarlas para recuperarlas.</p><canvas width="1080" height="1350" aria-label="Postal de interferencia simulada"></canvas><label for="separa">Ángulo entre marcas <output id="valorMarca"></output></label><input id="separa" type="range" min="0" max="90" value="30"><label for="desliza">Desplazar la fase <output id="valorFase"></output></label><input id="desliza" type="range" min="0" max="360" value="120"><p id="contraste" aria-live="polite"></p><button type="button" id="guardarMarca">Descargar mi postal</button><details><summary>Ver la postal en grande</summary><p>También puedes mantener presionada la imagen para guardarla.</p><img alt="Postal personalizada con franjas de interferencia"></details><p>Simulación de dos rutas equilibradas con polarizaciones lineales puras. El dibujo representa probabilidades, no detecciones de laboratorio.</p>'
 panel.append(art)
 const get=s=>art.querySelector(s),cv=get('canvas'),ctx=cv.getContext('2d'),a=get('#separa'),b=get('#desliza')
 const text=(x,y,s,size,c='#fff8e6',font='system-ui',weight=600)=>{ctx.fillStyle=c;ctx.font=weight+' '+size+'px '+font;ctx.fillText(s,x,y,940)}
 const redraw=()=>{
  const angle=+a.value,phi=+b.value,V=Math.cos(angle*Math.PI/180),percent=Math.round(100*V)
  get('#valorMarca').textContent=angle+'°';get('#valorFase').textContent=phi+'°'
  get('#contraste').textContent='Visibilidad del modelo · '+percent+' %'+(angle===90?' · Sin franjas.':angle===0?' · Contraste máximo.':'')
  ctx.fillStyle='#081d30';ctx.fillRect(0,0,1080,1350)
  text(74,95,'HADOX GAMES     /     CUÁNTICA, TECNOLOGÍA Y CIENCIA',29,'#8be3d6')
  text(70,214,'Dos caminos',92,'#fff6df','Georgia',400)
  text(70,277,'Una postal de interferencia',33,'#c0dce9')
  for(let r=0;r<2;r++){
   const y=384+r*328
   text(72,y-16,r?'SALIDA B':'SALIDA A',26,r?'#ffb171':'#6be8d9')
   ctx.save();ctx.beginPath();ctx.roundRect(70,y,940,268,28);ctx.clip()
   for(let x=0;x<940;x++){
    const q=.5*(1+(r?-1:1)*V*Math.cos(8*Math.PI*x/940+phi*Math.PI/180))
    const color=r?[255,149,84]:[79,239,216]
    ctx.fillStyle='rgb('+color.map((h,k)=>Math.round([6,24,39][k]+(h-[6,24,39][k])*q)).join(',')+')'
    ctx.fillRect(70+x,y,1,268)
   }
   ctx.restore()
  }
  text(70,1090,'Marcas  '+angle+'°        Fase inicial  '+phi+'°',41)
  text(70,1165,'Visibilidad   '+percent+' %',44,'#8be3d6')
  text(70,1274,'DÍA 02     /     SIMULACIÓN     ·     NEUROLITIKS ADVANCED STUDIES',25,'#c0dce9')
  cv.setAttribute('aria-label','Franjas simuladas en dos salidas complementarias con visibilidad del '+percent+' por ciento.')
  if(get('details').open)get('img').src=cv.toDataURL('image/png')
 }
 get('details').ontoggle=()=>{if(get('details').open)get('img').src=cv.toDataURL('image/png')}
 get('#guardarMarca').onclick=()=>{
   const link=document.createElement('a');link.download='Dos-caminos-'+a.value+'-'+b.value+'.png'
   link.href=cv.toDataURL('image/png');link.click()
 }
 a.oninput=b.oninput=redraw;redraw()
 return ()=>art.remove()
}
