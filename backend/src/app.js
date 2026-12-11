import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';

const oneLine = (max) => z.string().trim().min(1).max(max).refine(v => !/[\r\n\x00]/.test(v));
export const contactSchema = z.object({
  servicio: z.enum(['ite', 'iee', 'orientacion']),
  nombre: oneLine(120),
  email: z.string().trim().max(254).pipe(z.email()),
  telefono: z.string().trim().max(30).regex(/^[0-9+().\s-]*$/).default(''),
  municipio: oneLine(120),
  mensaje: z.string().trim().max(3000).default(''),
  consent: z.literal(true),
  website: z.string().max(200).default(''),
}).strict();
const services = { ite: 'ITE', iee: 'IEE', orientacion: 'Necesito orientación' };

export function createApp(env, transporter = null) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', env.TRUST_PROXY === 'loopback' ? 'loopback' : false);
  app.use(helmet());
  app.use('/api', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
  app.get('/api/health', (req, res) => res.json({ ok: true }));
  const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5,
    standardHeaders: 'draft-8', legacyHeaders: false,
    message: { ok: false, error: 'Demasiadas solicitudes. Inténtalo dentro de quince minutos.' },
  });
  app.post('/api/contact', limiter, (req, res, next) => {
    // No se habilita CORS. El navegador debe usar el mismo origen.
    if (req.get('origin') && req.get('origin') !== env.PUBLIC_ORIGIN) {
      return res.status(403).json({ ok: false, error: 'Origen no permitido.' });
    }
    if (!req.is('application/json')) {
      return res.status(415).json({ ok: false, error: 'Se requiere application/json.' });
    }
    next();
  }, express.json({ limit: '24kb' }), async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ ok: false, error: 'Revisa los campos y la aceptación de privacidad.' });
    const data = parsed.data;
    if (data.website !== '') return res.status(400).json({ ok: false, error: 'Solicitud no válida.' });
    if (env.MAIL_MODE === 'preview') {
      console.info('ITELE: solicitud validada en preview; sin envío ni almacenamiento.');
      return res.json({ ok: false, preview: true });
    }
    try {
      const result = await transporter.sendMail({
        from: { name: 'ITELE · Formulario web', address: env.SMTP_USER },
        to: env.CONTACT_TO,
        replyTo: { name: data.nombre, address: data.email },
        subject: `Nueva consulta ITELE · ${services[data.servicio]}`,
        text: [
          'Nueva consulta desde ITELE', '',
          `Servicio: ${services[data.servicio]}`, `Nombre: ${data.nombre}`,
          `Correo: ${data.email}`, `Teléfono: ${data.telefono || 'No indicado'}`,
          `Municipio: ${data.municipio}`, '', 'Mensaje:', data.mensaje || 'Sin mensaje adicional', '',
          'Casilla de privacidad y autorización para atender la consulta: marcada.',
          `Fecha UTC: ${new Date().toISOString()}`,
        ].join('\n'),
        disableFileAccess: true, disableUrlAccess: true,
      });
      if (!result.accepted?.length) throw new Error('recipient_not_accepted');
      console.info('ITELE: mensaje aceptado por SMTP.');
      return res.json({ ok: true });
    } catch {
      // Nunca registrar credenciales ni datos del formulario.
      console.error('ITELE: no se pudo confirmar la aceptación por SMTP.');
      return res.status(502).json({ ok: false, error: 'No hemos podido confirmar el envío. Contacta por teléfono o correo; evita repetirlo inmediatamente.' });
    }
  });
  app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Ruta no encontrada.' }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.type === 'entity.too.large') return res.status(413).json({ ok: false, error: 'Solicitud demasiado grande.' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, error: 'JSON no válido.' });
    if (err.status === 415) return res.status(415).json({ ok: false, error: 'Formato no admitido.' });
    console.error('ITELE: error interno del servicio.');
    res.status(500).json({ ok: false, error: 'Error interno. Inténtalo más tarde.' });
  });
  return app;
}
