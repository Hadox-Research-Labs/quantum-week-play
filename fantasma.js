/* MIT · 2026 Hadox Research Labs · Hadox Games */
(() => {
'use strict'
const rad = Math.PI / 180
function dibujo(canvas, phase, full) {
  const size = full ? 1080 : 324
  canvas.width=size
  canvas.height=size*16/9
  const g=canvas.getContext('2d',{alpha:false})
  g.scale(size/1080,size/1080)
  const p=phase*rad
  const cielo=g.createLinearGradient(0,0,1080,1920)
  cielo.addColorStop(0,'#030817')
  cielo.addColorStop(.6,'#062137')
  cielo.addColorStop(1,'#060916')
  g.fillStyle=cielo; g.fillRect(0,0,1080,1920)
  g.globalCompositeOperation='lighter'
  let seed=8473
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<1150;i++){
    g.fillStyle='rgba(170,227,251,'+(.1+rand()*.46)+')'
    g.beginPath();g.arc(rand()*1080,rand()*1920,rand()**4*2+.25,0,Math.PI*2);g.fill()
  }
  g.save()
  g.translate(540,989);g.rotate(-.64)
  for(let h of [-1,1]){
    const col=h>0?'51,225,205':'255,137,65'
    const glow=g.createRadialGradient(h*215,0,0,h*215,0,635)
    glow.addColorStop(0,'rgba('+col+',.17)');glow.addColorStop(1,'rgba('+col+',0)')
    g.fillStyle=glow;g.fillRect(-1200,-1000,2400,2000)
    for(let j=0;j<110;j++){
      const v=j/109, a=p*h*.5+v*2.25, b=.74+v*.48
      g.beginPath()
      for(let x=-1300;x<=1300;x+=5){
        const envelope=1/(1+(x/630)**4)
        const y=h*(286*b*Math.sin(x/154+a)*envelope+100*Math.sin(x/350-v*3)+Math.cos(a)*66)+x*.1
        if(x===-1300)g.moveTo(x,y);else g.lineTo(x,y)
      }
      g.strokeStyle='rgba('+col+','+(j%14===0?.66:.11)+')';g.lineWidth=j%14===0?2.4:1.45;g.stroke()
    }
    for(let j=1;j<=49;j++){
      g.beginPath();g.ellipse(h*112,0,180+j*5.7,221+j*6.2,h*.43*Math.sin(p+j*.029),0,Math.PI*2)
      g.strokeStyle='rgba('+col+','+(j%12===0?.52:.078)+')';g.lineWidth=j%12===0?2:1;g.stroke()
    }
  }
  g.restore()
  g.fillStyle='#88bcce';g.font='25px monospace';g.textAlign='center'
  g.fillText('L U Z    /    0 1      ·      φ  '+phase+'°',540,1580)
  g.globalCompositeOperation='source-over'
}
function premioLuz(host){
  const box=document.createElement('div')
  box.className='premiosLuz'
  host.append(box)
  box.innerHTML='<strong>Dos premios desbloqueados</strong>'+
    '<details><summary>Jugar a La fase fantasma</summary>'+
    '<p>Alguien movió el ajuste del laboratorio un cuarto de vuelta. ¿Fue +90° o −90°? El contador marca 200 en A y 200 en B. Tienes dos pulsos para descubrirlo.</p>'+
    '<small>Simulación ideal · Cuentas esperadas en 400 ensayos. Tu giro se suma al oculto. Si el total es 0° o 360°, toda la luz sale por A. A 180°, toda sale por B.</small>'+
    '<div class="lecturas" aria-hidden="true"><i></i><i></i></div><div class="datos" aria-live="polite"></div>'+
    '<div class="giros">'+[0,90,180,270].map(x=>'<button type="button" data-giro="'+x+'">'+x+'°</button>').join('')+'</div>'+
    '<p class="retoPista"></p><div class="signosF"><button type="button" data-signo="-90">Fue −90°</button><button type="button" data-signo="90">Fue +90°</button></div>'+
    '<p class="conclusion" role="status"></p><button type="button" class="otraF">Nueva partida</button></details>'+
    '<details><summary>Diseñar mi fondo de luz</summary><p>Mueve el ángulo para trazar tu propia figura de luz. Es una ilustración inspirada en las ondas.</p>'+
    '<div class="tallerF"><canvas aria-label="Vista previa del fondo de pantalla"></canvas><div><label for="faseArte">Fase <output>90°</output></label>'+
    '<input type="range" id="faseArte" min="0" max="360" step="5" value="90"><button type="button" class="guardarF lanzar">Guardar fondo</button><small>PNG · 1080 × 1920</small><div class="rescateF"></div></div></div></details>'
  const one=s=>box.querySelector(s)
  const many=s=>[...box.querySelectorAll(s)]
  let secret,left,logs
  function show(a){
    one('i:first-child').style.width=a/4+'%'
    one('i:last-child').style.width=(400-a)/4+'%'
    one('.datos').textContent=logs.join(' · ')+' · '+(left===1?'Queda 1 pulso':'Quedan '+left+' pulsos')
  }
  function reset(){
    secret=Math.random()<.5?-90:90;left=2;logs=['Inicio → A 200 / B 200']
    show(200);one('.conclusion').textContent='';one('.retoPista').textContent='Elige un giro para medir.'
    many('button[data-giro],button[data-signo]').forEach(b=>b.disabled=b.hasAttribute('data-signo'))
  }
  reset()
  many('[data-giro]').forEach(b=>b.onclick=()=>{
    if(!left)return
    let x=Number(b.dataset.giro)
    const a=Math.round(200*(1+Math.cos(rad*(x+secret))))
    left--;logs.push(x+'° → A '+a+' / B '+(400-a));show(a)
    many('[data-giro]').forEach(k=>k.disabled=!left||k===b)
    const evidence=logs.some(line=>line.includes('400'))
    many('[data-signo]').forEach(k=>k.disabled=!evidence)
    one('.retoPista').textContent=evidence?'¿Con qué signo se explica la medición en la que los 400 clics fueron a una sola salida?':(left?'Otro empate. Prueba un cuarto de vuelta.':'Dos empates. Los dos signos siguen siendo posibles. Juega de nuevo y prueba con 90°.')
  })
  many('[data-signo]').forEach(b=>b.onclick=()=>{
    many('[data-signo],[data-giro]').forEach(k=>k.disabled=true)
    let t=Number(b.dataset.signo)===secret?'¡Acertaste! ':'Era el otro signo. '
    const info=secret===90?'Con +90° ocultos y un giro de 90° sumas 180°. Los 400 van a B.':'Con −90° ocultos y un giro de 90° sumas 0°. Los 400 van a A.'
    one('.retoPista').textContent=''
    const other=secret===90?'Con +90° ocultos y un giro de 270° sumas 360°. Los 400 van a A.':'Con −90° ocultos y un giro de 270° sumas 180°. Los 400 van a B.'
    one('.conclusion').textContent=t+(logs.some(row=>row.startsWith('90°'))?info:other)+' Un empate por sí solo admitía ambos signos.'
  })
  one('.otraF').onclick=reset
  const range=one('#faseArte')
  function preview(){
    one('output').textContent=range.value+'°'
    one('.rescateF').replaceChildren()
    dibujo(one('canvas'),Number(range.value),false)
  }
  range.oninput=preview
  one('details:last-child').ontoggle=e=>{if(e.target.open)preview()}
  let url
  one('.guardarF').onclick=()=>{
    const c=document.createElement('canvas'),val=Number(range.value)
    dibujo(c,val,true)
    c.toBlob(blob=>{
      if(url)URL.revokeObjectURL(url)
      url=URL.createObjectURL(blob)
      const a=document.createElement('a')
      a.download='Luz-01-'+val+'-grados.png';a.href=url;a.click()
      const ver=document.createElement('a');ver.href=url;ver.target='_blank';ver.rel='noopener';ver.textContent='Abrir imagen para guardar'
      one('.rescateF').replaceChildren(ver)
    },'image/png')
  }
  return ()=>{if(url)URL.revokeObjectURL(url)}
}
window.premioLuz=premioLuz
})()

