import test from 'node:test';
import assert from 'node:assert/strict';
import faq from '../src/data/faq.json' with { type: 'json' };
import porPagina from '../src/data/faq-por-pagina.json' with { type: 'json' };
import ficha from '../src/data/itele.json' with { type: 'json' };
import provincia from '../src/data/provincia.json' with { type: 'json' };
import ejemplos from '../src/data/deficiencias.json' with { type: 'json' };
import { existsSync } from 'node:fs';

test('Cada página reutiliza respuestas válidas y admite su propio orden', () => {
  for (const [page, ids] of Object.entries(porPagina)) {
    assert.equal(new Set(ids).size, ids.length, page);
    for (const id of ids)
      assert.ok(
        faq.some((q) => q.id === id),
        page + ' / ' + id,
      );
  }
  assert.equal(porPagina.inicio.length, 8);
  assert.equal(porPagina.iee.length, 7);
  assert.equal(porPagina['precio-ite-leon'].length, 11);
  assert.deepEqual(porPagina['ite-leon-obligatoria'], [
    'carta',
    'unifamiliares',
    'fecha-desconocida',
    'fuera-padron',
    'reforma',
    'entrega',
  ]);
  assert.deepEqual(porPagina['ite-desfavorable'], [
    'coste-subsanar',
    'quien-paga',
    'sin-reparar',
    'venta',
    'proyecto',
    'otro-tecnico',
    'contratar',
    'gestiones',
  ]);
});

test('El buscador incluye tanto las preguntas compartidas como las propias', () => {
  for (const id of [
    'ausencia',
    'negativa-acceso',
    'presupuesto-junta',
    'varios-edificios',
    'documentacion-entregada',
    'tipos',
  ]) {
    assert.ok(
      faq.some((q) => q.id === id),
      id,
    );
  }
  assert.ok(faq.length >= 48);
  assert.equal(new Set(faq.map((q) => q.group)).size, 6);
  assert.equal(new Set(faq.map((q) => q.id)).size, faq.length);
  for (const q of faq) {
    assert.ok(q.question && q.answer && q.tags);
    assert.doesNotMatch(q.question + q.answer, /REVISAR|subvenciones|→/);
    assert.ok(!q.answer.endsWith('.'), q.id);
  }
});

test('Se conservan los ejemplos de la guía y los textos alternativos', () => {
  assert.equal(ejemplos.length, 6);
  assert.equal(new Set(ejemplos.map((e) => e.imagen)).size, ejemplos.length);
  for (const e of ejemplos) {
    assert.ok(e.alt && e.titulo && e.texto);
    assert.ok(existsSync('public/img/deficiencias/' + e.imagen), e.imagen);
  }
});

test('Los padrones corresponden al año de inspección y las dos áreas incluyen sus municipios', () => {
  const { padrones } = ficha.fuentesITE;
  assert.ok(padrones.length >= 2);
  assert.equal(padrones.length, new Set(padrones.map(({ inspeccion }) => inspeccion)).size);
  for (const { inspeccion, url } of padrones) {
    assert.equal(new URL(url).hostname, 'www.aytoleon.es');
    assert.ok(url.endsWith('/padron_' + (inspeccion - 1) + '.pdf'));
  }
  assert.equal(provincia.supuestos.length, 5);
  assert.equal(provincia.areas.length, 2);
  for (const area of provincia.areas) assert.equal(new Set(area.municipios).size, 16);
});

test('Las tres variantes del fondo se incluyen en el código fuente', () => {
  for (const size of ['movil', 'tablet', 'escritorio']) {
    assert.ok(existsSync('src/styles/fondos/edificios-referencia-tenue-' + size + '.svg'));
  }
});
