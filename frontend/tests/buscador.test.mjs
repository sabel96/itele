import test from 'node:test';
import assert from 'node:assert/strict';
import { indexWords, queryWords, matches } from '../src/utils/buscador.mjs';
const busca = (input, content) => matches(queryWords(input), indexWords(content));
test('Búsqueda sin tildes, con abreviaturas y sinónimos', () => {
  assert.ok(busca('¿Qué papeles necesito?', 'Documentación del edificio'));
  assert.ok(busca('¿Cuánto vale la I.T.E.?', 'Presupuesto de la ITE'));
  assert.ok(busca('ITE negativa', 'ITE desfavorable'));
  assert.ok(busca('leon', 'León'));
});
test('Coincidencia parcial y tolerancia a erratas', () => {
  for (const typo of ['preico', 'precios', 'preco', 'precxio', 'prezio', 'prec'])
    assert.ok(busca(typo, 'Precio'));
});
test('No confunde IEE con ITE ni descarta el segundo término', () => {
  assert.equal(busca('iee', 'ITE en León'), false);
  assert.equal(busca('ITE', 'Los trámites del IEE'), false);
  assert.equal(busca('precio IEE', 'Precio de la ITE'), false);
  assert.equal(busca('', 'Consulta'), true);
});
