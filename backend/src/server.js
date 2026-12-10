import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { createApp } from './app.js';
const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  MAIL_MODE: z.enum(['preview', 'smtp']).default('preview'),
  PUBLIC_ORIGIN: z.url().refine(v => { const u = new URL(v); return ['http:', 'https:'].includes(u.protocol) && u.origin === v; }, 'Usa el origen sin ruta ni barra final'),
  TRUST_PROXY: z.enum(['false', 'loopback']).default('false'),
  SMTP_HOST: z.string().trim().default('smtp.gmail.com'),
  SMTP_PORT: z.coerce.number().pipe(z.union([z.literal(465), z.literal(587)])).default(465),
  SMTP_USER: z.string().default(''), SMTP_PASS: z.string().default(''),
  CONTACT_TO: z.string().default(''),
}).superRefine((env, ctx) => {
  if (env.MAIL_MODE !== 'smtp') return;
  for (const key of ['SMTP_USER', 'CONTACT_TO']) {
    if (!z.email().safeParse(env[key]).success) ctx.addIssue({ code: 'custom', path: [key], message: 'Correo inválido' });
  }
  for (const key of ['SMTP_HOST', 'SMTP_PASS']) {
    if (!env[key].trim()) ctx.addIssue({ code: 'custom', path: [key], message: 'Campo obligatorio' });
  }
});
const config = schema.safeParse(process.env);
if (!config.success) {
  console.error('Revisa estas variables de .env:', [...new Set(config.error.issues.map(i => i.path.join('.')))].join(', '));
  process.exit(1);
}
const env = config.data;
const transporter = env.MAIL_MODE === 'smtp' ? nodemailer.createTransport({
  host: env.SMTP_HOST, port: env.SMTP_PORT, secure: env.SMTP_PORT === 465,
  requireTLS: true,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10000,
  disableFileAccess: true, disableUrlAccess: true,
}) : null;
const app = createApp(env, transporter);
// Solo desarrollo local: sirve el formulario y permite probar fetch sin CORS.
if (process.env.NODE_ENV !== 'production') {
  const { default: express } = await import('express');

  app.use(
    express.static(
      fileURLToPath(new URL('../../frontend/', import.meta.url))
    )
  );
}
const server = app.listen(env.PORT, '127.0.0.1', () => {
  console.info(`ITELE: http://127.0.0.1:${env.PORT} · correo: ${env.MAIL_MODE}`);
});
server.on('error', () => { console.error('No se pudo iniciar la API; comprueba el puerto.'); process.exit(1); });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
  server.close(() => { transporter?.close(); process.exit(0); });
  setTimeout(() => process.exit(1), 15000).unref();
});
