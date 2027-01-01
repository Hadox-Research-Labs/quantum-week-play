// Curso de Neurolitiks. Los contadores no intervienen en el juego ni en los logros.
;(()=>{
'use strict'
const home='https://hadox-research-labs.github.io'
const endpoint='https://hadox.org/lab/ctc-2027/registro.php'
const query=new URLSearchParams(location.search)
const qa=query.get('ctc_qa')==='1'||!!navigator.webdriver
const key=qa?'ctc-conteo-prueba-1':'ctc-conteo-1'
const pref='ctc-sin-conteo'
const veto=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'
const control=document.getElementById('contar')
const status=document.getElementById('conteoEstado')
const sources=['facebook','linkedin','tiktok','whatsapp','instagram','youtube','x','telegram','correo','qr','aula']
function origen(){
 let s=(query.get('utm_source')||'').toLowerCase()
 s=({fb:'facebook',ig:'instagram',wa:'whatsapp',twitter:'x',email:'correo'})[s]||s
 if(!s&&document.referrer){
  try{
   const host=new URL(document.referrer).hostname
   if(host!==location.hostname){
    s=sources.find(x=>host===x+'.com'||host.endsWith('.'+x+'.com'))||'otro'
    if(host==='youtu.be')s='youtube'
    if(host==='t.co')s='x'
   }
  }catch{}
 }
 const item=(query.get('utm_content')||'').toLowerCase()
 return [sources.includes(s)?s:s?'otro':'directo',/^d0[1-7]c(0[1-9]|1[0-9]|2[0-4])$/.test(item)?item:'general']
}
const landing=origen()
let active=false, busy=false, timer, delay=1000
function allowed(){return active&&!veto&&localStorage.getItem(pref)!=='1'}
function read(){
 const m=JSON.parse(localStorage.getItem(key)||'null')
 if(m&&Array.isArray(m.q)&&m.seen&&Array.isArray(m.first))return m
 return {first:landing,seen:{},q:[]}
}
function save(m){
 m.q=m.q.filter(x=>Date.now()-x.t<3*86400000).slice(-240)
 localStorage.setItem(key,JSON.stringify(m))
}
function plan(ms=180){
 if(!busy&&!timer&&active)timer=setTimeout(flush,ms)
}
async function flush(){
 clearTimeout(timer);timer=0
 if(busy||!active)return
 busy=true
 let again=false
 try{
  if(!allowed())return
  const m=read();if(m.q.length)save(m)
  if(!m.q.length)return
  const lote=m.q.slice(0,24).map(x=>x.e)
  const res=await fetch(endpoint,{method:'POST',body:JSON.stringify({qa,lote}),
   credentials:'omit',keepalive:true,referrerPolicy:'no-referrer',cache:'no-store',
   headers:{'Content-Type':'text/plain;charset=UTF-8'}})
  if(!res.ok||(await res.text())!==(qa?'ensayo':'ok'))throw Error()
  if(!allowed())return
  const ids=new Set(lote.map(e=>e[0])),now=read()
  now.q=now.q.filter(x=>!ids.has(x.e[0]));save(now)
  again=now.q.length>0;delay=1000
 }catch{again=true;delay=Math.min(delay*2,60000)}
 finally{busy=false;if(again)plan(delay)}
}
function record(name,d=0,c=0){
 try{
  if(!allowed())return
  const m=read(),k=[name,d,c].join('-')
  if(name!=='visita'&&m.seen[k])return
  const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
  m.q.push({e:[id,...(name==='visita'?landing:m.first),name,d,c],t:Date.now()})
  if(name!=='visita')m.seen[k]=true
  save(m);plan()
 }catch{}
}
function begin(){
 try{
  active=location.origin===home&&location.pathname.startsWith('/quantum-week-play/')&&!veto&&localStorage.getItem(pref)!=='1'
  if(active){
   const initial=!read().seen['entrada-0-0']
   record('entrada')
   if(initial&&[1,2,3,4,5,6,7].some(d=>JSON.parse(localStorage.getItem('ctc-hallazgos-1')||'{}')?.[d]?.level))record('previo')
   const v=key+'-visita',prev=JSON.parse(sessionStorage.getItem(v)||'{}'),ref=landing.join('/')
   if(initial||prev.ref!==ref||Date.now()-prev.t>=1800000)record('visita')
   sessionStorage.setItem(v,JSON.stringify({t:Date.now(),ref}))
   plan()
  }
 }catch{active=false}
 if(control){control.checked=active;control.disabled=veto}
 if(status)status.textContent=veto?'Desactivado por tu navegador.':active?'Conteo activo.':'Conteo desactivado.'
}
control?.addEventListener('change',()=>{
 try{
  if(control.checked)localStorage.removeItem(pref)
  else{
   active=false;clearTimeout(timer);timer=0
   localStorage.setItem(pref,'1')
   for(const k of ['ctc-conteo-1','ctc-conteo-prueba-1']){
    localStorage.removeItem(k);sessionStorage.removeItem(k+'-visita')
   }
  }
 }catch{}
 begin()
})
begin()
window.ctcPaso=record
window.addEventListener('online',flush)
window.addEventListener('pagehide',flush)
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
const clip=url=>String(url||'').match(/d0([1-7])c(\d\d)(?:\.mp4)?/)
const dia=()=>typeof day!=='undefined'&&day?.n||0
function route(){
 const h=location.hash
 const m=h.match(/^#clase-([1-7])-c-(\d+)$/)
 if(m)record('capitulo',+m[1],+m[2])
 const p=h.match(/^#practica-([1-7])$/)
 if(p)record('practica',+p[1])
}
addEventListener('hashchange',route)
document.addEventListener('DOMContentLoaded',route)
document.addEventListener('toggle',e=>{
 const m=e.target.id?.match(/^concepto-(\d+)$/)
 if(m&&e.target.open)record('ficha',dia(),+m[1])
},true)
document.addEventListener('playing',e=>{
 const v=e.target,m=clip(v.dataset?.archivo)
 if(v.id==='video')record('clase',dia())
 else if(v.id==='inicio')record('presentacion')
 else if(m)record('corto',+m[1],+m[2])
},true)
const reached=new WeakMap()
function played(e){
 const v=e.target,m=clip(v.dataset?.archivo)
 if(!m&&v.id!=='video'||!Number.isFinite(v.duration)||v.duration<=0)return
 const d=m?+m[1]:dia(),c=m?+m[2]:0
 let steps=reached.get(v)
 if(!steps||steps.d!==d||steps.src!==v.currentSrc){
  steps={d,src:v.currentSrc,spans:[],last:null};reached.set(v,steps)
 }
 // Un salto antes de cargar metadatos puede hacer que played incluya minutos sin ver.
 // Sumar la unión de intervalos contiguos entre muestras reales de reproducción.
 const now=performance.now(),end=v.currentTime
 if(v.seeking||e.type==='seeking'||e.type==='emptied'){steps.last=null;return}
 if(e.type==='playing'||e.type==='seeked'){
  steps.last=v.paused?null:end;steps.at=now;return
 }
 if(steps.last===null)return
 const start=steps.last,max=(now-steps.at)*Math.max(1,v.playbackRate)/1000+.35
 steps.last=v.paused||v.ended?null:end;steps.at=now
 if(end<=start||end-start>max)return
 const all=steps.spans.concat([[start,end]]).sort((a,b)=>a[0]-b[0])
 steps.spans=[]
 for(const part of all){
  const tail=steps.spans[steps.spans.length-1]
  if(tail&&tail[1]>=part[0])tail[1]=Math.max(tail[1],part[1])
  else steps.spans.push(part)
 }
 const t=steps.spans.reduce((v,[a,b])=>v+b-a,0),p=t/v.duration
 const marks=m?{corto3:t>=3,corto50:p>=.50,corto90:p>=.90}:{clase25:p>=.25,clase50:p>=.50,clase75:p>=.75,clase90:p>=.90}
 for(const [k,ok] of Object.entries(marks))if(ok&&!steps[k]){record(k,d,c);steps[k]=true}
}
for(const ev of ['playing','seeking','seeked','timeupdate','pause','ended','emptied'])document.addEventListener(ev,played,true)
function action(e){
 const el=e.target
 if(el.closest('#lab,#laboratorioParejas,#mandos'))record('simulador',dia())
 if(el.closest('#ejercicio'))record('practica',dia())
 if(el.closest('#escena .premiosLuz'))record('premio',1)
 if(el.closest('#escena #grabado'))record('premio',2)
 if(e.type==='click'){
  const a=el.closest('a[href]')
  if(a&&a.pathname.endsWith('.mp4')){
   const m=clip(a.pathname)
   record('salida_video',m?+m[1]:a.pathname.endsWith('/inicio.mp4')?0:dia(),m?+m[2]:0)
  }
 }
}
for(const ev of ['input','click'])document.addEventListener(ev,action,true)
})()

