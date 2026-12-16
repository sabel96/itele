# ITELE · Manual interno de mantenimiento web

**Proyecto Astro · 16 de diciembre de 2026**

Este manual corresponde al proyecto de Astro con la actualización del 16 de diciembre aplicada. Todas las rutas parten de la carpeta **`frontend/`**, donde está `package.json`. Guarda el manual junto a la documentación interna del proyecto, fuera de `public/`.

**Si solo vas a cambiar el teléfono o el correo**, edita `src/data/itele.json`, guarda y comprueba los enlaces en local. Antes de publicar, [compila para el destino elegido y ejecuta los dos scripts](#compilar-y-revisar). Si es la primera vez que abres el proyecto, empieza por [preparar el entorno](#preparar-el-proyecto).

## Consulta rápida

| Necesito… | Dónde ir |
| --- | --- |
| Cambiar teléfono, WhatsApp, correo o LinkedIn | [Datos de contacto](#datos-de-contacto) |
| Configurar la primera instalación o ver la web en local | [Preparar el proyecto](#preparar-el-proyecto) |
| Actualizar el perfil del técnico, el dominio o una fecha legal | [Otros datos de ITELE](#otros-datos-de-itele) |
| Editar una pregunta, guía, tarjeta o imagen | [Contenidos de la web](#contenidos-de-la-web) |
| Ejecutar los dos archivos Python | [Comprobaciones con Python](#comprobaciones-con-python) |
| Elegir la versión para el VPS o GitHub Pages | [Compilar y revisar](#compilar-y-revisar) |
| Entender un error o un cambio que no aparece | [Resolver incidencias](#resolver-incidencias) |

## Datos de contacto

**Abre `src/data/itele.json` y busca el bloque `"contacto"`.** Puedes localizarlo en VS Code con `Ctrl + F`. Cambia únicamente los valores que correspondan y guarda el archivo en UTF-8.

Este ejemplo usa datos ficticios. El archivo real contiene más apartados. Conserva el resto del documento y las comas que separan los bloques.

```json
{
  "contacto": {
    "correo": "consultas@example.com",
    "telefono": "+34 000 00 00 00",
    "whatsapp": null,
    "linkedin": "https://www.linkedin.com/in/perfil-de-ejemplo/"
  }
}
```

| Campo | Qué escribir | Dónde comprobar el cambio |
| --- | --- | --- |
| `contacto.telefono` | Número con prefijo internacional, entre comillas. Se admiten espacios, guiones y paréntesis | «Llamar», aviso legal y datos estructurados de la web |
| `contacto.whatsapp` | `null` sin comillas si comparte teléfono. Si es distinto, escribe el número completo con prefijo y entre comillas | Botones de WhatsApp en la cabecera, el pie y Contacto |
| `contacto.correo` | Solo la dirección, sin añadir `mailto:` | «Enviar correo», aviso legal, privacidad y datos estructurados |
| `contacto.linkedin` | Dirección completa del perfil, con `https://` | Cabecera, pie y ficha profesional de Inicio |

### Si cambia el número de teléfono

- **Llamadas y WhatsApp usan el mismo número.** Actualiza `telefono` y deja `whatsapp` en `null`. Ambos botones utilizarán el nuevo número.
- **Solo cambian las llamadas y quieres conservar el WhatsApp anterior.** Si `whatsapp` está en `null`, copia primero el número antiguo en ese campo. Después cambia `telefono`.
- **Solo cambia WhatsApp.** Mantén `telefono` y escribe el nuevo número en `whatsapp`, por ejemplo `"+34 000 00 00 01"`.

El archivo `src/data/business.ts` genera los enlaces de llamada, WhatsApp y correo. En la web local, haz clic derecho sobre cada botón y selecciona **Copiar dirección de enlace**. Pégala en un editor para comprobarla sin iniciar una llamada ni enviar mensajes.

Con el ejemplo anterior y WhatsApp compartido deberías obtener `tel:+34000000000`, `https://wa.me/34000000000` y `mailto:consultas@example.com`. El enlace de WhatsApp prescinde del signo `+`. Si usas el segundo número, el enlace será `https://wa.me/34000000001`.

> **Hay dos campos llamados WhatsApp.** `contacto.whatsapp` controla el número. `privacidad.whatsapp` contiene el enlace a la política de privacidad del proveedor.

### Si cambia el correo

1. Cambia `contacto.correo` para actualizar la dirección pública de la web.
2. Si también deben llegar a ese buzón los mensajes de «Enviar consulta», actualiza el destinatario en el servidor que procesa el formulario. Esa configuración está fuera del ZIP de Astro.
3. Comprueba por separado el enlace «Enviar correo» y la recepción de una consulta de prueba en el buzón cuando esté conectado el servidor.

La variable `PUBLIC_CONTACT_ENDPOINT` indica la dirección de la API. No contiene el correo del destinatario. Mantén las contraseñas y las credenciales SMTP fuera de los archivos del frontend.

## Preparar el proyecto

Para trabajar con esta versión utiliza Node.js 24.14 o posterior de la rama 24 y npm. Python solo interviene si decides ejecutar las comprobaciones adicionales.

1. Abre en VS Code la carpeta `frontend` del proyecto base. Si recibes una actualización parcial, copia sus archivos dentro de `frontend` respetando las rutas. Combina las carpetas para conservar los archivos que no se han actualizado.
2. Abre una terminal en esa carpeta. Si estás en la carpeta que contiene `frontend`, ejecuta primero `cd frontend`.
3. Comprueba las versiones e instala las dependencias.

```powershell
node --version
npm --version
npm ci
```

Ejecuta `npm ci` en la primera instalación y cuando cambie el archivo de dependencias `package-lock.json`. Para revisar una modificación de texto o contacto con las dependencias ya instaladas, basta con iniciar el servidor local.

```powershell
npm run dev
```

Abre [Inicio en local](http://localhost:4321/) y [Contacto en local](http://localhost:4321/contacto/). Al guardar cambios, comprueba el resultado en el navegador. Si cambias el dominio o las variables de entorno, reinicia el servidor de desarrollo. Para ejecutar las pruebas puedes abrir una segunda terminal en `frontend`.

**Trabaja sobre `src/` y `public/`.** La carpeta `dist/` contiene la última web compilada y se regenera en cada compilación. Los cambios hechos directamente en ella se perderán.

## Otros datos de ITELE

Estos apartados también están en `src/data/itele.json`.

| Apartado | Qué mantiene | Qué revisar después |
| --- | --- | --- |
| `marca`, `dominio`, `zona` | Nombre comercial, dominio de producción y cobertura indicada en los datos estructurados | Títulos, enlaces canónicos y sitemap. Si existe `SITE_URL`, tiene prioridad sobre `dominio` |
| `titular` | Nombre, NIF y domicilio | Identificación en Aviso legal. El NIF y el domicilio solo deben aparecer en esa página de la web compilada |
| `profesional` | Título, país de expedición, colegio, número de colegiado, web del colegio y año de inicio | Perfil de Inicio y Aviso legal. Mantén `numeroColegiado` entre comillas e `inicioActividad` como número, por ejemplo `1990` |
| `normativaProfesional` | Textos y direcciones de las referencias profesionales | Abrir los enlaces del aviso legal |
| `fuentesITE` | Enlaces oficiales y fecha de revisión normativa | Revisar los destinos y actualizar `ultimaRevision` solo cuando se haya revisado la información |
| `actualizacionLegal` | Fecha independiente de `avisoLegal`, `privacidad` y `cookies` | Modificar solo la página revisada, en formato `AAAA-MM`. Por ejemplo, `"2026-12"` se muestra como «diciembre de 2026» |
| `privacidad` | Alojamiento, enlaces de proveedores y autoridad, meses de conservación de consultas y presupuestos | Comprobar la política y sus tablas. Los meses de conservación y la validez comercial del presupuesto son datos distintos |

**Antes de guardar un JSON**, comprueba que las claves y los textos llevan comillas dobles, que cada dato está separado del siguiente por una coma y que el último no tiene coma final. Evita comentarios dentro del JSON. Puedes verificar la sintaxis sin mostrar el contenido del fichero en pantalla.

```powershell
node -e "JSON.parse(require('node:fs').readFileSync('src/data/itele.json', 'utf8'))"
```

Si vuelve al terminal sin mensaje de error, la sintaxis es válida. La comprobación de los valores se realiza al compilar y al ejecutar los scripts.

## Contenidos de la web

| Quiero actualizar | Archivo o carpeta |
| --- | --- |
| Texto inicial de la portada y página del IEE | `src/pages/index.astro` y `src/pages/iee-leon.astro` |
| Servicios, destinatarios, proceso y perfil profesional | En `src/components/`, los archivos `ServiceCards.astro`, `Audience.astro`, `Process.astro` y `Professional.astro` |
| Preguntas y respuestas comunes a toda la web | `src/data/faq.json` |
| Selección y orden de preguntas por página | `src/data/faq-por-pagina.json` |
| Padrones de León | `src/data/itele.json` en `fuentesITE.padrones` y `fuentesITE.enlaces`. Se muestran en `src/components/Padrones.astro` |
| Tabla provincial y desplegables de municipios | `src/data/provincia.json` y `src/components/Obligatoriedad.astro` |
| Tarjetas relacionadas y acciones de cierre | `src/components/RelatedContent.astro`, `GuideCards.astro`, `CTA.astro` y `src/pages/[slug].astro` |
| Fondo de edificios | `src/styles/global.css` y `src/styles/fondos/` |
| Márgenes de las seis tarjetas de deficiencias | `src/styles/contenidos.css`, regla de una columna para anchos inferiores a 680 px |
| Menú y textos de las tarjetas de guías | `src/data/navigation.ts` |
| Texto y metadatos de las tres guías | `src/content/guias/` |
| Pasos, plazos y ayuda de ITE desfavorable | `src/components/Desfavorable.astro` |
| Fotos de deficiencias y sus descripciones | `public/img/deficiencias/` y `src/data/deficiencias.json` |
| Formulario y mensajes de envío | `src/components/ContactForm.astro` y `src/scripts/main.js` |
| Aviso legal, privacidad y cookies | En `src/pages/`, los archivos `aviso-legal.astro`, `privacidad.astro` y `cookies.astro` |
| Estilos generales, tarjetas, formularios y tablas | `src/styles/` |

**Para corregir una respuesta**, localiza la pregunta en `src/data/faq.json` y edita `answer`. Conserva su `id`. Todas las preguntas se muestran en Guías. Si cambias una respuesta compartida, revísala en todas las páginas afectadas.

**Para cambiar el orden**, abre `src/data/faq-por-pagina.json` y mueve el identificador dentro de la lista de la página correspondiente. Para añadir una pregunta, escríbela una vez en `faq.json` con un identificador nuevo. Si debe aparecer en una página concreta, incorpora ahí su identificador. Para retirarla de una sola página, elimina únicamente ese identificador de su lista.

**Para renovar los padrones**, comprueba el PDF municipal. En `fuentesITE.padrones` escribe en `inspeccion` el año en que toca inspeccionar y en `url` el enlace que has comprobado. El nombre del PDF puede mostrar el año anterior. Mantén en `fuentesITE.enlaces` la entrada con `id` igual a `tramites` para otros ejercicios y rectificaciones.

**Para cambiar el fondo**, conserva los nombres de las variantes de escritorio, tableta y móvil y revisa sus proporciones. Astro procesa estos archivos al compilar. Evita definir `--architecture-image` directamente en el atributo `style` del cuerpo de la página, ya que anularía las reglas adaptables.

**Para cambiar una guía**, revisa el bloque situado entre las líneas `---` del archivo Markdown. `heading` es el H1 visible, `title` es el título de la página y `description` es la descripción para buscadores. La tarjeta del índice se edita por separado en `navigation.ts`. Mantén el nombre del archivo si quieres conservar la dirección de la guía.

## Comprobaciones con Python

Los dos scripts de `scripts/` leen la última compilación de `dist/`. Ejecútalos desde `frontend/`, después de compilar. Solo necesitan Python 3 y su biblioteca estándar. Se han probado con Python 3.12. No hace falta instalar paquetes con `pip`.

**Los visitantes no ejecutan estos scripts.** Los archivos Python no se copian a `dist/`. Puedes servir la web estática en el VPS sin instalar Python para estas comprobaciones.

### Qué comprueba cada uno

| Comando | Para qué sirve |
| --- | --- |
| `npm test` | Ejecuta las pruebas de Node sobre rutas, búsqueda, preguntas e imágenes. Puede ejecutarse antes de compilar |
| `python scripts/check-build.py production` | Revisa la versión del dominio propio. Comprueba páginas, enlaces internos, anclas, imágenes, H1, títulos, descripciones, URL canónicas, datos estructurados, preguntas, formulario y sitemap |
| `python scripts/check-build.py github` | Revisa la versión de GitHub Pages con la base `/itele/`, `noindex`, sin sitemap y con el formulario según la configuración |
| `python scripts/check-datos.py` | Compara los datos de la ficha con el HTML generado. Revisa enlaces de contacto, perfil, información legal, fechas y que el NIF y el domicilio no se propaguen al resto de páginas ni a los recursos que analiza |

En Windows, comprueba `python --version`. Si tu instalación utiliza el lanzador `py`, sustituye `python` por `py -3`. En Linux puedes utilizar `python3`. Ejecuta los scripts sin la opción `-O`, que desactiva las comprobaciones escritas con `assert`.

## Compilar y revisar

Escoge **una** de las secuencias según el destino. Ejecuta las órdenes de arriba abajo. Si alguna falla, detente y revisa el error antes de continuar.

### Dominio propio y VPS

```powershell
npm test
npm run build
python scripts/check-build.py production
python scripts/check-datos.py
npm run preview
```

Abre la dirección que indique el terminal. Para publicar esta versión en el VPS se utiliza el contenido de `dist/`. En producción el formulario se dirige por defecto a `/api/contact`. El servidor debe atender esa ruta. Durante el desarrollo con `npm run dev`, la petición se reenvía a `http://127.0.0.1:3001/api/contact`. Para recibir mensajes necesitas el servicio de envío en funcionamiento.

### GitHub Pages

```powershell
npm test
npm run build:github
python scripts/check-build.py github
python scripts/check-datos.py
npm run preview:github
```

Abre la dirección de previsualización bajo `/itele/`. Prueba `/itele/contacto/?servicio=ite` y comprueba que la opción ITE aparece marcada. El teléfono, WhatsApp y correo están encima del formulario. Si el navegador no ejecuta JavaScript, siguen disponibles los enlaces directos.

**Sin API**, GitHub Pages presenta el formulario en modo de prueba. Avisa antes de rellenar los campos, valida en el navegador y muestra «Modo de prueba. No se ha enviado ningún correo». El botón no transmite información ni simula una recepción. También se activa este modo si defines explícitamente `PUBLIC_CONTACT_ENDPOINT=` vacío en el dominio propio.

**Con API**, para GitHub Pages define `PUBLIC_CONTACT_ENDPOINT` con una URL HTTPS absoluta en el entorno de compilación y vuelve a compilar. Para ensayar esta variante en local puedes usar `.env.github.local`. En GitHub Actions la variable debe llegar al paso que ejecuta la compilación. El servidor deberá permitir el origen de la web y responder al envío. No incluyas contraseñas en una variable pública.

En la copia inicial del proyecto, el README y el comentario del archivo de ejemplo de variables describen el comportamiento anterior. Se aplica el de este manual.

> **La última compilación sustituye a la anterior.** Si acabas de probar GitHub Pages y vas a publicar en el VPS, repite la secuencia del dominio propio. Ninguno de estos comandos publica cambios por sí solo.

### Cómo saber si ha ido bien

Con la actualización aplicada, `npm test` supera once pruebas. Tras compilar para el dominio propio, las dos comprobaciones de Python terminan con estos mensajes.

```text
production · 11 páginas y 48 preguntas verificadas
Datos, enlaces y separación de datos fiscales verificados en 11 páginas
Aviso legal, fechas y botones de presupuesto verificados
```

En GitHub Pages la primera línea empieza por `github`. Las cifras corresponden a esta versión y pueden cambiar al ampliar el proyecto.

**Límites de las pruebas.** Los scripts comprueban archivos locales. La recepción de correos, el funcionamiento de enlaces externos, el diseño en dispositivos reales y la configuración del VPS requieren comprobaciones independientes.

## Resolver incidencias

| Síntoma | Qué revisar |
| --- | --- |
| Aparece `Cannot find module …node_modules/astro/bin/astro.mjs` | Comprueba que estás en la carpeta completa de `frontend` y ejecuta `npm ci`. Si la instalación falla, revisa su primer error y la versión de Node antes de repetir `npm run dev` |
| El formulario no aparece en GitHub Pages | Comprueba que has integrado los archivos de la actualización, ejecutado `npm run build:github` y publicado ese resultado. La falta de API activa el modo de prueba |
| Falta `package.json` o el terminal no encuentra `scripts/` | Abre la terminal en `frontend/`, junto a `package.json` |
| Falta `dist/`, aparece `KeyError` sobre el aviso legal o falla la lista de páginas | Compila antes de ejecutar los scripts. Iniciar `npm run dev` por sí solo no genera la carpeta que leen |
| «Revisa el teléfono en itele.json» | Comprueba el prefijo `+`, el país y el número. Para compartir el teléfono escribe `null` sin comillas |
| `AssertionError` tras cambiar un dato | Guarda el JSON, vuelve a compilar y repite ambos scripts. Observa en las últimas líneas del error qué archivo o condición ha fallado |
| El fallo menciona URL, sitemap o formulario | Verifica que el destino de `check-build.py` coincide con la última compilación y revisa las variables de entorno |
| Se ve el correo nuevo pero los mensajes llegan al buzón anterior | Revisa el destinatario configurado en la API que procesa el formulario |
| El cambio aparece en local pero no en la web pública | Comprueba qué compilación se desplegó. Después, revisa la caché del navegador o del servidor |

**Ejemplo de diagnóstico.** Si acabas de ejecutar `npm run build:github` y la comprobación `production` falla, ejecuta `python scripts/check-build.py github`. Si querías preparar la web para el VPS, empieza de nuevo con `npm run build` y comprueba esa compilación con `production`.

**Si utilizas archivos `.env`.** Astro puede leerlos al compilar. El script `check-build.py` consulta las variables de la terminal. Si has personalizado `SITE_URL` o `PUBLIC_CONTACT_ENDPOINT`, asegúrate de que el script recibe los mismos valores que la compilación.

**Si añades páginas o cambias el número de tarjetas o preguntas**, revisa las reglas en `scripts/check-build.py` y `tests/contenidos.test.mjs`. Esta versión espera, entre otras cosas, ocho preguntas en Inicio, seis en Obligatoriedad, ocho en ITE desfavorable, seis categorías y seis imágenes de ejemplo.

## Lista de publicación

- [ ] He revisado los cambios en los archivos originales y he retirado los datos de ejemplo.
- [ ] He compilado para el destino correcto y han pasado las pruebas de Node y los dos scripts de Python.
- [ ] He comprobado los destinos de los botones en móvil y escritorio.
- [ ] Si ha cambiado el correo, he verificado la dirección visible y el buzón de recepción por separado.
- [ ] Si he actualizado textos legales o normativa, he revisado sus referencias y fechas.
- [ ] Tras publicar, he revisado la página pública y los canales de contacto afectados.

[Volver a la consulta rápida](#consulta-rápida)
