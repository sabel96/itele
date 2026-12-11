# ITELE · Astro + Express

Nueva versión multipágina. El frontend produce HTML estático; Express solo gestiona `/api`.
Dominio: https://www.itele.es · Contacto: contacta.itele@gmail.com

## Arranque en Windows / PowerShell

Requisito: Node 24.14 o superior de la rama 24 LTS (probado con 24.24).
Descomprime el ZIP en una carpeta nueva. No sobrescribas tu `.env` existente.

Primera terminal, desde la raíz de `itele-astro`:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
npm run dev
```

Segunda terminal, desde la raíz de `itele-astro`:

```powershell
cd frontend
npm ci
npm run dev
```

Abre http://localhost:4321 (usa localhost, no 127.0.0.1: el origen se valida).
El proxy de Astro envía `/api` al backend en 127.0.0.1:3001.
En modo preview el formulario valida, pero NO envía ni guarda mensajes: lo indica al usuario.

## Compilar

Desde `frontend`:

```powershell
npm run build
npm run preview -- --host localhost --port 4321
```

Detén primero el servidor de desarrollo de Astro para liberar el puerto.
`astro preview` sirve para revisar el sitio compilado; prueba el formulario con `npm run dev`. En producción `/api/` lo conecta Nginx. El resultado publicable está en `frontend/dist`.

## Organización

- `src/layouts/Base.astro`: documento, SEO, cabecera, pie y recursos compartidos.
- `src/components/`: cabecera, pie, presentación del profesional, FAQ, formulario y llamada a contacto.
- `src/pages/`: inicio, ITE, IEE, contacto, aviso legal, privacidad, cookies y 404.
- `src/styles/`: estilos de referencia y adaptación a páginas independientes.
- `src/scripts/main.js`: validación, envío y preselección de servicio.
- `public/img/`: imágenes propias, retrato optimizado y favicon.
- `astro.config.mjs`: dominio, generación estática y sitemap.
- `src/middleware.js`: proxy de API solo en desarrollo.

No se incluyen guías vacías, calculadora ni reseñas ficticias. Para una futura guía crea una página en `src/pages/guias/` con un título y una descripción propios, usando Base y enlaces al servicio relacionado. El sitemap se actualiza al compilar.

## Antes de publicar

1. El arquitecto debe validar los textos técnicos. La presentación incluye los 35 años de experiencia confirmados en conversación y la colegiación que figura en el original.
2. Revisar los datos del aviso legal (heredados del ZIP). Privacidad es una base para revisar con los proveedores definitivos de alojamiento y correo, sus condiciones, transferencias y conservación; no constituye una auditoría legal.
3. Configurar el backend: `MAIL_MODE=smtp`, `PUBLIC_ORIGIN=https://www.itele.es`, `CONTACT_TO=contacta.itele@gmail.com`, SMTP y credenciales en `.env`. En Gmail se necesita una credencial admitida para SMTP, normalmente contraseña de aplicación cuando la cuenta lo permite. Nunca guardar secretos en Git.
4. Con Nginx en el mismo servidor, usar `TRUST_PROXY=loopback`, `NODE_ENV=production` y publicar `/api/` mediante proxy a 127.0.0.1:3001. Servir `frontend/dist` como raíz estática. Configurar HTTPS y redirección al dominio www.
5. No aplicar el fallback de una SPA: usar `try_files $uri $uri/ =404;` y `error_page 404 /404.html;`. Los archivos de Astro ya corresponden a páginas reales.
6. Verificar un envío real y recepción en Gmail después de configurar SMTP. En esta entrega se prueba preview y un transporte simulado, no el envío real.
7. Los HTML públicos están preparados para indexar. Cualquier entorno de pruebas público debe protegerse o configurarse para no indexar. Al publicar, revisar que Nginx no añada un `X-Robots-Tag: noindex` heredado.

No se ha publicado el sitio ni creado la ficha de Google Business Profile.

## Referencias

- Astro: https://docs.astro.build/en/reference/configuration-reference/
- Sitemap: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- Información de privacidad a revisar: https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos/derecho-de-informacion

## Comprobaciones de esta entrega

Compilación estática correcta (8 páginas), comprobación de enlaces a archivos internos, API con validación y transporte SMTP simulado, y petición al formulario a través de Astro en modo preview de correo. Retrato convertido a WebP de unos 83 KB. No se pudo ejecutar la revisión visual automatizada porque el navegador de pruebas no estaba disponible. Revisar móvil y escritorio en el equipo local antes de publicar.

Para repetir las pruebas del backend, desde la raíz:

```powershell
node --test backend/test/contact.test.js
```
