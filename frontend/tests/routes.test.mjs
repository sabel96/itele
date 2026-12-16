import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withBase } from '../src/utils/route-utils.mjs';
for (const base of ['/', '/itele', '/itele/']) {
  test(`URLs con base ${base}`, () => {
    const prefix = base === '/' ? '' : '/itele';
    assert.equal(withBase('/', base), `${prefix}/`);
    assert.equal(withBase('img/profesional.webp', base), `${prefix}/img/profesional.webp`);
    assert.equal(withBase('/contacto/?servicio=ite', base), `${prefix}/contacto/?servicio=ite`);
    assert.equal(withBase('/#profesional', base), `${prefix}/#profesional`);
    for (const value of [
      '#contenido',
      '?servicio=ite',
      'tel:+34600000000',
      'mailto:a@b.es',
      'https://wa.me/34600000000',
      '//example.org/file',
    ])
      assert.equal(withBase(value, base), value);
    if (prefix) assert.equal(withBase('/itele/ite/', base), '/itele/ite/');
  });
}
