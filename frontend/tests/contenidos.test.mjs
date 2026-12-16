import test from 'node:test';
import assert from 'node:assert/strict';
import faq from '../src/data/faq.json' with { type: 'json' };
import ejemplos from '../src/data/deficiencias.json' with { type: 'json' };
import { existsSync } from 'node:fs';

test('La portada y la guía de resultado desfavorable contienen ocho preguntas cada una', () => {
  for (const page of ['inicio', 'ite-desfavorable']) {
    assert.equal(faq.filter((q) => q.pages.includes(page)).length, 8);
  }
  assert.equal(new Set(faq.map((q) => q.group)).size, 6);
  assert.equal(new Set(faq.map((q) => q.id)).size, faq.length);
  for (const q of faq) {
    assert.equal(new Set(q.pages).size, q.pages.length, q.id);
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
