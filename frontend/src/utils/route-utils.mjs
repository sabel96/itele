export function withBase(path = '/', base = '/') {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(path)) return path;
  const prefix = '/' + base.replace(/^\/+|\/+$/g, '');
  const normalized = '/' + path.replace(/^\/+/, '');
  if (prefix === '/') return normalized;
  // También admite una ruta que ya contiene la base, sin duplicarla.
  if (normalized === prefix) return prefix + '/';
  if (
    normalized.startsWith(prefix + '/') ||
    normalized.startsWith(prefix + '?') ||
    normalized.startsWith(prefix + '#')
  )
    return normalized;
  return prefix + normalized;
}
