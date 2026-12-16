// Se normaliza tanto la consulta como el contenido. Los acrónimos ITE e IEE son exactos.
const stop = new Set(
  'a al ante con cual cuando como cuanto cuantos cuesta el en es esta ha hay la las lo los me mi mis para por que se si su un una y de del tengo necesito hacer saber sobre son puedo debo pasar'.split(
    ' ',
  ),
);
const alias = new Map();
for (const family of [
  'precio precios coste costes cuesta cuestan presupuesto presupuestos tarifa tarifas cobra cobran vale valor importe honorarios',
  'documentacion documento documentos papeles papel',
  'plazos plazo vencimiento fecha fechas',
  'defecto defectos deficiencia deficiencias desperfectos desperfecto danos',
  'reparar arreglar arreglos subsanar arreglo reparacion reparaciones',
  'desfavorable negativa negativo desfavorables suspenso',
  'vivienda viviendas pisos piso',
  'inspeccion inspecciones',
  'visitas visita',
  'obligacion obligatoria obligatorio obligatorias',
  'certificado certificados certificacion',
  'duracion tarda tiempo tardan',
  'comunidad comunidades',
  'ayuntamiento consistorio',
  'registro registrar',
]) {
  const values = family.split(' ');
  for (const word of values) alias.set(word, values[0]);
}
function tokenize(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\bi[. ]+t[. ]+e\b/g, 'ite')
    .replace(/\bi[. ]+e[. ]+e\b/g, 'iee')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => alias.get(w) ?? w);
}
export function indexWords(value) {
  return [...new Set(tokenize(value))];
}
export function queryWords(value) {
  return indexWords(value).filter((word) => !stop.has(word));
}

// Una inserción, supresión, sustitución o intercambio de dos letras contiguas.
function similar(a, b) {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}
export function matches(terms, words) {
  return terms.every((term) =>
    words.some(
      (word) => word === term || (term.length >= 4 && word.startsWith(term)) || similar(term, word),
    ),
  );
}
