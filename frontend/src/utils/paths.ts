import { withBase } from './route-utils.mjs';

/** Rutas internas y archivos de public. No modifica anclas ni URLs externas. */
export function url(path = '/') {
  return withBase(path, import.meta.env.BASE_URL);
}
