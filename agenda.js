'use strict';
(() => {
  const calendar = document.querySelector('#inicio-personal');
  const fields = [...document.querySelectorAll('[data-paso]')];
  const key = 'tca-modulo-1-agenda-v1';
  const feedback = document.querySelector('#memoria');
  const progress = document.querySelector('#avance');
  const links = ['#bienvenida','clase.html','clase.html#prueba','#modulo2'];
  const labels = ['Ver la bienvenida y la clase','Resolver el caso de los pozos','Hacer la prueba de salida','Revisar lo que sigue en el mapa'];
  const dates = [...document.querySelectorAll('.fecha')];
  const dayFormat = new Intl.DateTimeFormat('es-MX',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  function show() {
    const start = calendar.value ? new Date(calendar.value+'T12:00:00') : null;
    for (const date of dates) {
      date.textContent = start ? dayFormat.format(start) : '';
      if (start) start.setDate(start.getDate()+1);
    }
    const count = fields.filter(box=>box.checked).length;
    const first = fields.findIndex(box=>!box.checked);
    const next = first < 0 ? 3 : first;
    const message = count+' de 3 pasos marcados. ';
    progress.textContent = message;
    const link = document.createElement('a');
    link.href = links[next];
    link.textContent = labels[next]+' →';
    progress.append(link);
    const resume = document.querySelector('#continuar');
    resume.hidden = !count;
    resume.textContent = message;
    resume.append(link.cloneNode(true));
  }
  function write() {
    show();
    try {
      localStorage.setItem(key,JSON.stringify({start:calendar.value,ticks:fields.map(box=>box.checked)}));
      feedback.textContent = 'Tu agenda se guardó solo en este navegador.';
    } catch {
      feedback.textContent = 'Este navegador no pudo guardar tu agenda. Anota las fechas antes de cerrar.';
    }
  }
  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(key)) || {};
      calendar.value = typeof data.start === 'string' ? data.start : '';
      fields.forEach((box,i)=>box.checked=data.ticks?.[i]===true);
    } catch {
      feedback.textContent = 'Tu agenda funcionará durante esta visita.';
    }
    show();
  }
  [calendar,...fields].forEach(input=>input.addEventListener('change',write));
  window.addEventListener('storage',e=>{if(e.key===key)load()});
  window.addEventListener('pageshow',e=>{if(e.persisted)load()});
  load();
})();