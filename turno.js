'use strict';
const {puzzle,counts,fringe,phase,route}=Lab;
const $=s=>document.querySelector(s);
const keys=['fase','rastro','reloj'], names=['Fase','Rastro','Relevo'];
const green='#71f4c9',orange='#ffb05d',paper='#fff0cb',grey='#325969';
const date=new Intl.DateTimeFormat('es-MX',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const parts=Object.fromEntries(date.map(t=>[t.type,t.value]));
const day=parts.year+parts.month+parts.day;
let game,p,variant=0,picks=[],done=false,won=false;
const titles=['Enciende el puerto','¿Qué borró las franjas?','La última entrega'];
const sci=[
'En un interferómetro equilibrado y calibrado, la media en D0 es 200 × (1 + 0.8 cos φ). D1 completa los 400 ensayos. Redondeamos las medias. Dos ángulos distintos pueden dar el mismo reparto. En el laboratorio los conteos fluctúan.',
'Cada causa activa multiplica la visibilidad por 0.5 en este modelo ideal. Cada control actúa por separado sobre una copia del caso inicial. Si ambas causas actúan, un solo control recupera parte del contraste. En datos reales hacen falta controles de pérdidas e incertidumbre.',
'Por lote sumamos preparación, espera externa, cálculo y lectura. Los dos servicios trabajan en paralelo. Cada servicio recibe un lote a la vez. El turno acaba cuando termina el más lento. Los datos son ficticios, con igual calidad y sin solapamiento dentro de cada servicio.'
];
function get(k){try{return localStorage.getItem('qn1:'+k)}catch{return null}}
function save(k,v){try{localStorage.setItem('qn1:'+k,v)}catch{}}
// Algunas redes separan #reloj del enlace al copiarlo como texto.
function juegoInicial(){
 const anchor=location.hash.slice(1);
 if(keys.includes(anchor))return keys.indexOf(anchor);
 const query=new URLSearchParams(location.search);
 if(query.get('utm_campaign')==='qw_aplicadas_01' &&
    /^relevo_(tt|ig|fb|li)_01$/.test(query.get('utm_content')))return keys.indexOf('reloj');
 return 0;
}
function start(fresh=true){
 if(fresh)variant=0;
 game=juegoInicial();
 p=puzzle(+day+variant*1000003);picks=[];done=won=false;
 $('h1').textContent=titles[game];
 $('#science').textContent=sci[game];$('#learn').open=false;
 document.querySelectorAll('nav a').forEach((e,i)=>{
 e.setAttribute('aria-current',String(i===game));
 e.textContent='0'+(i+1)+' '+names[i]+(get(day+i)?' ✓':'');
 });
 $('#date').textContent=variant?'PRÁCTICA '+variant:parts.day+' / '+parts.month+' · MX';
 $('#after').replaceChildren();$('#result').textContent='';render();scrollTo(0,0)
}
function btn(parent,label,fn,disabled=false){
 const el=document.createElement('button');el.textContent=label;el.onclick=fn;el.disabled=disabled;
 parent.appendChild(el);return el
}
function line(x,y,X,Y,c,w=1,style=''){return '<path d="M'+x+' '+y+'L'+X+' '+Y+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+style+'/>'}
function label(x,y,t,c=paper,cl='',anchor='start'){return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" class="'+cl+'" style="fill:'+c+'">'+t+'</text>'}
function dot(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
function bar(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+c+'"/>'}
function scene(svg,alt,h=232){$('#board').innerHTML='<svg class="scene" role="img" aria-label="'+alt+'" viewBox="0 0 440 '+h+'">'+svg+'</svg>'}
function row(cl=''){let el=document.createElement('div');el.className='choices '+cl;$('#controls').appendChild(el);return el}
function tape(a,b){$('#controls').innerHTML='<div class="tape"><span>'+a+'</span><strong>'+b+'</strong></div>'}
function result(ok,txt){
 done=true;won=ok;
 $('#result').innerHTML=(ok?'<b>Resuelto. </b>':'<strong>Vuelve a probar. </strong>')+txt;
 if(ok&&!variant){save(day+game,'1');let a=document.querySelectorAll('nav a')[game];a.textContent=a.textContent.replace(' ✓','')+' ✓'}
 let box=$('#after');
 if(ok){
  let a=document.createElement('a');a.href='#'+keys[(game+1)%3];a.className='next';a.textContent=names[(game+1)%3]+' →';box.appendChild(a);
  let share=btn(box,'Copiar reto',async()=>{
   let s='Turno de noche · '+names[game]+' '+(variant?'(práctica)':parts.day+'/'+parts.month+' MX')+' ✓ ¿Lo resuelves tú?';
   if(/^https?:$/.test(location.protocol)&&!variant)s+=' '+location.origin+location.pathname+'#'+keys[game];
   try{await navigator.clipboard.writeText(s);share.textContent='Copiado ✓'}catch{window.prompt('Copia el texto del reto',s)}
  })
 }else btn(box,'Reintentar',()=>start(false));
}
function choose(i){if(done||picks.includes(i)&&game!==2)return;picks.push(i);render()}
function playPhase(){
 const goal=counts(p.goal),a=phase(picks.reduce((s,i)=>s+p.moves[i],p.start)),now=counts(a);
 $('#intro').textContent='Elige dos fichas para llevar la media a '+goal[0]+' en D0 y '+goal[1]+' en D1. Cada ficha se usa una vez.';
 let s=dot(112,116,88,grey)+dot(112,116,86,'#102f40');
 function xy(d,l){return [112+l*Math.cos(d*Math.PI/180),116-l*Math.sin(d*Math.PI/180)]}
 for(let i=0;i<360;i+=15)s+=line(...xy(i,i%45?80:74),...xy(i,86),i%45?grey:paper,2);
 s+=line(112,116,...xy(a,68),green,4)+dot(...xy(a,68),7,green)+dot(112,116,32,'#091e2b')+label(112,123,a+'°',green,'','middle');
 s+=label(112,22,'90°',paper,'','middle')+label(112,223,'270°',paper,'','middle')+label(204,122,'0°');
 now.forEach((v,i)=>{let c=i?orange:green,y=60+96*i;
 s+=label(249,y,'D'+i,c)+label(405,y,v,c,'number','end')+bar(245,y+16,160,15,grey)+bar(245,y+16,v*.4,15,c)+line(245+goal[i]*.4,y+9,245+goal[i]*.4,y+38,paper,3)});
 scene(s,'Fase '+a+' grados. D0 '+now[0]+', D1 '+now[1]);
 tape('Inicio '+p.start+'° · Meta │',picks.length+' / 2 fichas');
 let el=row('chips');p.moves.forEach((v,i)=>btn(el,(v>0?'+':'')+v+'°',()=>choose(i),picks.includes(i)||picks.length===2));
 if(picks.length===2)result(now[0]===goal[0],'Con '+a+'° salen '+now[0]+' y '+now[1]+'. '+(now[0]===goal[0]?'El coseno fija el reparto.':'Prueba un ángulo más cerca de '+(goal[0]>now[0]?'0':'180')+'°.'))
 else $('#result').textContent=picks.length?'¿Qué giro completa el reparto?':'Hacia 0° sube D0. Hacia 180° sube D1.'
}
function playTrace(){
 $('#intro').textContent='Prueba dos controles independientes. ¿Qué causa reduce el contraste de la luz?';
 let s='',alt='';
 [[],[0],[1]].forEach((t,i)=>{
  let see=!i||picks.includes(t[0]),v=fringe(p.mystery,t),c=[paper,green,orange][i],y=46+74*i;
  let title=['Original','Sin marca','Fase fija'][i],value=see?Math.round(100*v)+' %':'¿?';
  s+=label(17,y-5,title,c)+label(17,y+17,value,c);alt+=title+' '+value+'. ';
  s+=line(131,y,418,y,grey,2);
  if(see){
   for(let j=0;j<=70;j++){
    const k=Math.cos(j*Math.PI*6/70);
    s+=bar(131+j*4,y-27,3.8,54,'rgba(110,200,238,'+(.12+.12*v*k)+')')+dot(133+j*4,y-v*26*k,2.6,c)
   }
  }
 });
 scene(s,alt);
 tape('Visibilidad',picks.length+' / 2 controles');
 let el=row('secondary');
 ['Retirar marca','Fijar fase'].forEach((n,i)=>btn(el,n,()=>choose(i),picks.includes(i)));
 const labels=['Marca','Deriva','Ambas'];el=row();
 labels.forEach((n,i)=>btn(el,n,()=>{
 if(done)return;
 el.querySelectorAll('button').forEach(b=>b.disabled=true);
 result(i+1===p.mystery,['Solo retirar la marca recupera el contraste.','Solo estabilizar la fase recupera el contraste.','Cada control mejora el contraste a medias. En este modelo actúan las dos causas.'][p.mystery-1])
 },picks.length<2));
 $('#result').textContent=picks.length<2?'Cada prueba empieza con la misma señal original.':'¿Qué intervención hizo subir la visibilidad?'
}
function playClock(){
 $('#intro').textContent='Reparte tres lotes entre dos servicios en paralelo. Termina todo en '+p.best+' s. La calidad es la misma.';
 let f=route(p.jobs,picks),s='',max=Math.max(...f.end,p.best)*1.12;
 for(let i=0;i<2;i++){
  let c=i?orange:green,y=42+86*i;
  s+=label(24,y,i?'CUÁNTICO':'CLÁSICO',c)+label(410,y,f.end[i]+' s',paper,'number','end')+bar(24,y+14,383,31,grey);
  let pos=24;
  picks.forEach((x,j)=>{if(x!==i)return;
   let w=383*p.jobs[j][i].reduce((a,b)=>a+b)/max;
   s+=bar(pos,y+14,w-2,31,c)+label(pos+w/2,y+35,'L'+(j+1),'#062232','','middle');pos+=w
  });
  let mark=24+383*p.best/max;s+=line(mark,y+9,mark,y+51,paper,3)
 }
 scene(s,'Clásico '+f.end[0]+' s. Cuántico '+f.end[1]+' s.',198);
 tape(picks.length<3?'Lote '+(picks.length+1)+' de 3':'Turno cerrado','Meta │ '+p.best+' s');
 if(picks.length===3){result(f.time===p.best,'Tu turno duró '+f.time+' s. '+(f.time===p.best?'Los servicios avanzan a la vez.':'El último servicio en acabar decide. Prueba a cambiar un lote.'));return}
 let j=p.jobs[picks.length];
 $('#controls').insertAdjacentHTML('beforeend','<div class="job">'+['Preparar','Esperar','Calcular','Leer'].map((t,i)=>'<span>'+t+'<br><b>'+j[0][i]+'</b> / <span style="color:#ffb05d;padding:0">'+j[1][i]+'</span></span>').join('')+'</div>');
 let el=row();
 j.forEach((a,i)=>{let b=btn(el,(i?'Cuántico':'Clásico')+' +'+a.reduce((u,v)=>u+v)+' s',()=>choose(i));if(i)b.style.background=orange});
 $('#result').textContent=['El cálculo de 2 s es tentador. ¿Cuánto tarda el lote completo?','Cada servicio tiene su propia fila.','Elige dónde terminará antes el último lote.'][picks.length]
}
function render(){[playPhase,playTrace,playClock][game]()}
$('#again').onclick=()=>start(false);
$('#new').onclick=()=>{variant++;start(false)};
window.addEventListener('hashchange',()=>start());start();
