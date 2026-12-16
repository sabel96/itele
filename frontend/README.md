# ITELE · Proyecto Astro

La portada reúne la información principal sobre la ITE. La página del IEE, las tres guías, el buscador y el formulario tienen rutas propias. El proyecto genera 11 páginas estáticas, incluidas las tres páginas legales y el error 404.

## Abrir el proyecto

Descomprime el ZIP. Entra en la carpeta `frontend`, donde está `package.json`. Usa Node.js 24.14 o posterior de la rama 24 y npm.

```sh
npm ci
npm run dev
```

Abre [la web local](http://localhost:4321/). El servidor de desarrollo también permite revisar la versión de pruebas con `npm run dev:github` en [la ruta de GitHub Pages](http://localhost:4321/itele/).

Los textos de inicio, IEE, las guías, las preguntas, el contacto, el aviso legal, la privacidad, las cookies y el error 404 se han integrado en el código. Las propuestas y las consultas para el arquitecto técnico están en [Revisión y pendientes](docs/REVISION-Y-PENDIENTES.md). La carpeta `docs` queda fuera de la web compilada.

## Editar contenidos

| Cambio | Archivo dentro de frontend |
| --- | --- |
| Nombre, dominio, titular, colegio, año de inicio, teléfono, correo, WhatsApp y LinkedIn | `src/data/itele.json` |
| Normativa, fuentes, fechas legales por página y plazos de conservación | `src/data/itele.json` |
| Menú y tarjetas de guías | `src/data/navigation.ts` |
| Preguntas, respuestas, temas y páginas donde aparecen | `src/data/faq.json` |
| Textos de las guías | `src/content/guias/` |
| Imágenes de deficiencias, títulos, descripciones y textos alternativos | `public/img/deficiencias/` y `src/data/deficiencias.json` |
| Bloques visuales de la guía de resultado desfavorable | `src/components/Desfavorable.astro` |
| Páginas individuales y secciones compartidas | `src/pages/` y `src/components/` |
| Estilos generales, contenidos, formulario y tablas legales | `src/styles/` |
| Búsqueda y formulario | `src/utils/buscador.mjs`, `src/scripts/faq-search.js` y `src/scripts/main.js` |

Los datos de contacto se editan una vez y se reutilizan en toda la web. Indica los teléfonos con prefijo internacional. Con `whatsapp` a `null` se reutiliza el teléfono. Mantén las fechas legales en formato AAAA-MM. Cambia la fecha de cada página solo al revisar su contenido. Reinicia Astro si modificas el dominio y recompila después de actualizar el contenido.

Cada pregunta tiene un identificador estable, un grupo, etiquetas para la búsqueda y una lista de páginas. Una lista vacía reserva la pregunta al buscador general. Puedes usar `{{marca}}` en preguntas y respuestas y en los campos `title` e `intro` de las guías.

La ficha contiene datos personales que se publican en el aviso legal. Comprueba quién puede acceder al repositorio y a la versión de pruebas. Guarda las claves del correo fuera del proyecto Astro.

## Generar la web

| Destino | Compilar | Previsualizar | Comportamiento predeterminado |
| --- | --- | --- | --- |
| Dominio propio | `npm run build` | `npm run preview` | Raíz del dominio, 7 URL en el sitemap y formulario en contacto |
| GitHub Pages | `npm run build:github` | `npm run preview:github` | Base `/itele/`, noindex, sin sitemap y con contacto directo |

Cada compilación sustituye el contenido de `dist`. Elige el comando del destino que quieras previsualizar. La copia de pruebas está preparada para [GitHub Pages](https://sabel96.github.io/itele/). La directiva noindex permite que cualquiera que conozca el enlace abra la web.

La plantilla `deploy/github-pages.yml` usa la rama `version-astro` y la carpeta `frontend`. Se incluye como referencia para el repositorio. La entrega del proyecto no activa ningún despliegue.

En producción, sirve el contenido de `dist` desde la raíz del dominio. Configura la búsqueda del archivo `index.html` de cada ruta, el error `404.html` con estado HTTP 404 y la API bajo `/api/`. La variable opcional `SITE_URL` permite sustituir el dominio configurado en la ficha.

## Formulario y correo

La web incluye el formulario del navegador. La recepción, las validaciones del servidor y el envío de correo requieren un backend independiente.

- En desarrollo, Vite reenvía `/api/contact` a `http://127.0.0.1:3001/api/contact`.
- En el dominio propio, el servidor web debe dirigir esa ruta a la API. Se puede desactivar el formulario definiendo `PUBLIC_CONTACT_ENDPOINT=` antes de compilar.
- En Pages, solo se muestran los canales directos salvo que configures `PUBLIC_CONTACT_ENDPOINT` con una URL HTTPS absoluta en `.env.github.local`. La API debe admitir las solicitudes desde el origen de la web.
- La variable del endpoint es pública. Nunca incluyas en ella una clave de acceso. Consulta `.env.example`.

El navegador envía un POST en JSON. El servidor debe validar los siguientes campos antes de aceptar la solicitud.

| Campo | Condición |
| --- | --- |
| servicio | Obligatorio, con valor `ite`, `iee` u `orientacion` |
| nombre y municipio | Ambos obligatorios, hasta 120 caracteres por campo |
| email y telefono | Al menos uno válido. Correo de hasta 254 caracteres y teléfono de 7 a 15 dígitos, hasta 30 caracteres con separadores |
| direccion | Opcional, hasta 180 caracteres |
| mensaje | Opcional, hasta 3000 caracteres |
| consent | Booleano verdadero |
| website | Campo antispam, debe llegar vacío |

Los campos opcionales sin completar se envían como cadenas vacías. Si el usuario solo indica teléfono, la API debe omitir el encabezado Reply-To. Verifica que el cuerpo del correo incluya la dirección del edificio si se ha facilitado. Si el navegador no ejecuta JavaScript, el envío usa la codificación convencional de formularios y requiere soporte del servidor.

El formulario muestra la confirmación únicamente si la API devuelve un estado HTTP satisfactorio y `{"ok":true}` sin modo de prueba. `{"preview":true}` identifica una simulación. Una respuesta negativa explícita indica un fallo. La ausencia de confirmación, por ejemplo tras 45 segundos, conserva lo escrito y muestra alternativas de contacto. El botón queda bloqueado mientras se envía la consulta.

## Comprobar la entrega

Las pruebas de Node se ejecutan con npm. Las comprobaciones adicionales de la salida estática usan Python 3 con su biblioteca estándar. Ejecuta las órdenes desde `frontend` con las variables de entorno predeterminadas.

```sh
npm test
npm run build:github
python scripts/check-build.py github
python scripts/check-datos.py
npm run build
python scripts/check-build.py production
python scripts/check-datos.py
```

Se comprueban las rutas, los enlaces internos, las imágenes, las anclas, las referencias de accesibilidad, las preguntas, el formulario, las URL canónicas, los metadatos, los datos estructurados y la separación de los datos fiscales. Los puntos que requieren revisión en el servidor real están recogidos en el informe interno.
