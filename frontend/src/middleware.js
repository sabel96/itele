import { defineMiddleware } from 'astro:middleware';
export const onRequest = defineMiddleware(async ({request, url}, next) => {
  if (!import.meta.env.DEV || !url.pathname.startsWith('/api/')) return next();
  try {
    const headers = new Headers(request.headers);
    headers.delete('host'); headers.delete('connection'); headers.delete('content-length');
    const body = ['GET','HEAD'].includes(request.method) ? undefined : await request.arrayBuffer();
    return await fetch(new URL(url.pathname + url.search, 'http://127.0.0.1:3001'), {method:request.method,headers,body});
  } catch {
    return Response.json({ok:false,error:'Inicia el backend de ITELE para enviar la consulta.'},{status:502});
  }
});
