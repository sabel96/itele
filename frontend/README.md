# ITELE — frontend Astro

Sustituye la carpeta frontend completa (puedes renombrar la anterior como copia). No superpongas únicamente archivos: se han eliminado `src/middleware.js` y `public/robots.txt`, sustituidos por el proxy de desarrollo y un robots generado. Conserva tus archivos .env personales si los utilizabas.

## Instalar y arrancar

Requiere Node 24.14 o superior (rama 24 LTS). Desde esta carpeta:

```powershell
npm ci
npm run dev
```

Abre http://localhost:4321/ . No necesitas cambiar enlaces ni editar la configuración para cambiar de destino.

| Destino | Comando | Base |
| --- | --- | --- |
| Desarrollo local | `npm run dev` | `/` |
| Desarrollo simulando Pages | `npm run dev:github` | `/itele/` |
| Construcción para producción | `npm run build` | `/` |
| Construcción para GitHub Pages | `npm run build:github` | `/itele/` |
| Revisar la construcción de producción | `npm run preview` | `/` |
| Revisar la construcción de Pages | `npm run preview:github` | `/itele/` |

Cada build reemplaza `dist`. Compila para el destino correcto antes de usar preview o publicar. En modo GitHub abre http://localhost:4321/itele/ . Estos comandos también funcionan en PowerShell sin configurar variables manualmente.

## Producción

`npm run build` genera `dist` para https://www.itele.es/. Publica el contenido de `dist` en la raíz web de Nginx. Mantén el proxy del servidor `/api/` hacia Express y la búsqueda de archivos `index.html` para las rutas de directorio. No se necesita un servidor Astro en producción.

Para cambiar el dominio, copia `.env.example` a `.env` y ajusta `SITE_URL`. Los metadatos y el sitemap se regeneran en el siguiente build. El enlace identificativo al dominio en el aviso legal es contenido editorial: actualízalo también si cambia el dominio real del negocio.

## GitHub Pages

`npm run build:github` genera la web para https://sabel96.github.io/itele/ . Publica **el contenido de dist**, no la carpeta fuente ni una subcarpeta dist/itele: la ruta /itele/ la aporta GitHub Pages.

Se incluye `deploy/github-pages.yml` como plantilla. Cópiala a `.github/workflows/github-pages.yml` en la raíz del repositorio (al mismo nivel que frontend y backend). Si ya tienes un workflow de Pages, actualízalo en lugar de mantener dos despliegues simultáneos. Selecciona Settings → Pages → Source → GitHub Actions. La plantilla construye la rama `version-astro` y utiliza `npm run build:github`. Si tu repositorio contiene el frontend directamente en la raíz, cambia `path: ./frontend` a `path: .`.

El archivo incluido es una plantilla: no se ha publicado ni modificado el repositorio remoto. La documentación oficial de referencia: https://docs.astro.build/en/guides/deploy/github/

La copia de Pages está marcada como `noindex, follow`, no genera sitemap y no bloquea el rastreo para que los buscadores puedan leer noindex. Se considera una copia de pruebas. Producción sí genera sitemap; excluye legales, 404 y la página provisional de Guías. Al desarrollar las guías definitivas, retira su noindex y actualiza el filtro del sitemap.

## Formulario y API

La base de las páginas NO es la ruta de la API:

- Local: `/api/contact` se reenvía desde Vite a `http://127.0.0.1:3001/api/contact`. Arranca tu backend por separado. Se ha sustituido el middleware anterior por este proxy.
- Producción: `/api/contact` lo atiende el proxy Nginx y tu backend Express.
- GitHub Pages: solo aloja archivos estáticos. Por defecto muestra teléfono, correo y WhatsApp en lugar de un formulario que no puede enviar.

Para activar el formulario en Pages, crea `.env.github.local` con una API real:

```dotenv
PUBLIC_CONTACT_ENDPOINT=https://www.itele.es/api/contact
```

Si construyes en GitHub Actions, añade esa variable al entorno del paso de construcción. El backend debe aceptar el origen `https://sabel96.github.io`, el preflight CORS y POST con JSON; revisa además sus controles de Origin. Esto NO se puede resolver solo desde frontend. No se ha modificado el backend ni enviado correos en las pruebas.

`PUBLIC_CONTACT_ENDPOINT` es pública y se incorpora al HTML; nunca pongas credenciales en variables PUBLIC_. No uses `url()` para la API: `/itele/api/contact` no existe en Pages.

## Cómo añadir rutas sin romper los destinos

En un archivo Astro:

```astro
---
import { url } from '@/utils/paths';
---
<a href={url('/ite/')}>Servicio de ITE</a>
<a href={url('/contacto/?servicio=ite')}>Pedir presupuesto</a>
<a href={url('/#profesional')}>El profesional</a>
<img src={url('/img/profesional.webp')} alt="Abel Saña Reñones" />
```

`url()` añade la base automáticamente, conserva parámetros/anclas y evita duplicar /itele/. Los enlaces externos, `mailto:`, `tel:` y las anclas de la página (`#contenido`) no necesitan esa función. `site` representa el dominio público para metadatos; `base` representa el prefijo de navegación. La configuración de destino vive en `astro.config.mjs`, y `scripts/astro.mjs` permite elegirlo de forma compatible con Windows y Linux.

El fondo está definido mediante una variable CSS en Base.astro para que su URL también pase por `url()`. Las fuentes, Bootstrap y los recursos de compilación los gestiona Astro.

## Preguntas frecuentes

- Texto en `src/data/faq.json`: las diez preguntas de la versión anterior más documentación y ámbito provincial.
- Presentación en `src/components/FAQ.astro`: acordeón Bootstrap, navegación por teclado nativa de botones, IDs únicos y respuestas visibles si JavaScript está deshabilitado.
- `/ite/`: 12 preguntas; `/iee/`: 9, priorizando la relación ITE/IEE.
- Fuente municipal enlazada en la sección; requisitos locales diferenciados de otros municipios.
- El campo `html` es contenido editorial local revisado; no debe contener entradas de visitantes ni HTML externo no fiable.

## Comprobaciones

```powershell
npm test
npm run build
python scripts/check-build.py production
npm run build:github
python scripts/check-build.py github
```

El comprobador de los builds utiliza Python 3 (solo para verificación, no para ejecutar ni desplegar la web). Verifica los enlaces locales, anclas, imágenes, canonical, Open Graph, noindex, preguntas y disponibilidad del formulario. No se incluyen node_modules, dist ni .astro: se regeneran con los comandos anteriores.
