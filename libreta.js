'use strict';
(() => {
  const entry = document.getElementById('decision');
  const save = document.getElementById('guardar');
  const hint = document.getElementById('estado');
  save.addEventListener('click', () => {
    const note = entry.value.trim();
    if (!note) {
      hint.textContent = 'Escribe primero tu decisión sobre los pozos.';
      entry.focus();
      return;
    }
    const text = [
      'Tecnologías cuánticas aplicadas con Edgar Valdés',
      'Neurolitiks Advanced Studies · Módulo 1 · Mi dictamen',
      'Caso simulado de los doce pozos', '',
      note, '',
      'Pregunta para el módulo 2',
      'Dos detectores marcan 200 y 200. ¿Qué cambiaría para saber si hay interferencia?', '',
      'Para continuar, revisa tu respuesta y marca tus pasos en la agenda.',
      'https://hadox-research-labs.github.io/quantum-week-play/#semana',
      'https://hadox-research-labs.github.io/quantum-week-play/clase.html#prueba'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));
    const file = document.createElement('a');
    file.href = url;
    file.download = 'Mi dictamen - Sensores y agua.txt';
    document.body.append(file);
    file.click();
    file.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    hint.textContent = 'Comprueba que tengas el archivo en Descargas antes de salir. También puedes copiar el texto a tus notas.';
  });
  entry.addEventListener('input',()=>hint.textContent='');
})();