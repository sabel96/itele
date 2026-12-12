const search = document.querySelector('#buscar');
if (search) {
  const clean = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const items = [...document.querySelectorAll('#preguntas .accordion-item')].map(node =>
    [node, clean(node.textContent+' '+node.dataset.tags)]);
  const groups = document.querySelectorAll('#preguntas [data-group]');
  function filter() {
    const words = clean(search.value).split(' ').filter(w=>w.length>1 && !['de','en','la','el','un','que','mi','los','las','una','es','se','por','para','del','al'].includes(w));
    let count=0;
    for (const [node,text] of items) {
      node.hidden = !words.every(w=>text.includes(w));
      if (!node.hidden) count++;
    }
    for (const group of groups) group.hidden=!group.querySelector('.accordion-item:not([hidden])');
    document.querySelector('#resultados').textContent = count ? count+' de '+items.length+' preguntas' : 'Sin resultados. Prueba otras palabras o consulta tu caso con el técnico.';
    document.querySelector('#guias-destacadas').hidden=words.length>0;
  }
  search.addEventListener('input', filter);
  document.querySelector('#limpiar').addEventListener('click',()=>{search.value='';filter();search.focus()});
  document.querySelector('#buscador').hidden=false;
  filter();
}
