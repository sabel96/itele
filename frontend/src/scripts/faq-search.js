import { indexWords, queryWords, matches } from '../utils/buscador.mjs';

const search = document.querySelector('#buscar');
if (search) {
  const index = (selector) =>
    [...document.querySelectorAll(selector)].map((node) => ({
      node,
      words: indexWords(
        [...node.querySelectorAll('h3,p')].map((e) => e.textContent).join(' ') +
          ' ' +
          (node.dataset.tags || ''),
      ),
    }));
  const items = index('#preguntas .accordion-item');
  const guides = index('#guias-destacadas .guide-card');
  const groups = document.querySelectorAll('#preguntas [data-group]');
  const container = document.getElementById('guias-destacadas');
  const heading = container.querySelector('h2');
  const original = heading.textContent;
  const clear = document.getElementById('limpiar');
  const counter = document.getElementById('resultados');
  function filter() {
    const terms = queryWords(search.value);
    const active = terms.length > 0;
    function showResults(list) {
      let count = 0;
      for (const { node, words } of list) {
        node.hidden = !matches(terms, words);
        if (!node.hidden) count++;
      }
      return count;
    }
    const nGuides = showResults(guides);
    const nFaq = showResults(items);
    for (const group of groups) group.hidden = !group.querySelector('.accordion-item:not([hidden])');
    document.getElementById('preguntas').hidden = !nFaq;
    document.getElementById('categorias').hidden = active;
    container.hidden = !nGuides;
    heading.textContent = active ? 'Guías relacionadas' : original;
    counter.textContent = !active
      ? ''
      : nFaq + nGuides === 0
        ? 'No encontramos resultados. Prueba con otras palabras o cuéntanos tu caso'
        : nGuides +
          (nGuides === 1 ? ' guía y ' : ' guías y ') +
          nFaq +
          (nFaq === 1 ? ' pregunta' : ' preguntas');
    clear.disabled = !search.value;
  }
  function setQuery(value) {
    search.value = value;
    filter();
    search.focus();
  }
  search.addEventListener('input', filter);
  clear.addEventListener('click', () => setQuery(''));
  for (const btn of document.querySelectorAll('#buscador [data-buscar]')) {
    btn.addEventListener('click', () => setQuery(btn.textContent));
  }
  document.getElementById('buscador').hidden = false;
  filter();
}
