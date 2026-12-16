# ITELE · 16 de diciembre de 2026

## Integración editorial

- Inicio centrado en la ITE, página de IEE, tres guías y 41 preguntas frecuentes en una fuente común.
- Seis ilustraciones WebP en la guía de ITE desfavorable, con textos alternativos y aviso sobre su origen. Tarjetas alineadas con CSS Grid.
- Ficha central para contacto, datos del profesional, referencias y fechas. Integración de los canales de contacto en la cabecera y el pie.
- Búsqueda local de guías y preguntas con filtros por texto, ejemplos, sinónimos y tolerancia a erratas.
- Formulario con preselección, dirección opcional y validación del teléfono o correo. Conservación de la consulta si falla el envío.
- Aviso legal, privacidad, cookies y página 404. Pruebas de contenido, navegación y salida estática para ambos destinos.
- [Revisión y pendientes](docs/REVISION-Y-PENDIENTES.md) incluye prioridades de publicación, cuestiones para el técnico y propuestas futuras.

---

# ITELE · 12 de diciembre de 2026

## Arquitectura y contenido

- Seis secciones en inicio con hero a pantalla completa, tarjetas existentes, perfiles, proceso, profesional, FAQ y contacto. La antigua /ite/ queda integrada en /. Se sustituye /iee/ por /iee-leon/. Sin redirecciones porque aún no hay publicación en producción.
- Nuevas guías de precio, obligatoriedad y resultado desfavorable. Frente al informe original se agrupan secciones para facilitar la contratación y se añade /guias/ con buscador, 21 preguntas y seis categorías. Se conserva /cookies/. Obligatoriedad accesible desde servicios, FAQ, guías y pie.
- Contacto admite teléfono o email. Se mantiene la casilla de privacidad hasta revisión. Ajustes en privacidad y 404. Aviso legal y cookies conservados.
- Incorporados alcance del IEE, exclusión de subvenciones, servicios posteriores, visitas, impuestos y vigencia. Calculadora aplazada.

## Código y SEO

- Cambios en Base, Header, Footer, CTA, ContactForm y FAQ. Professional conserva su presentación. Nuevos ServiceCards, Audience, Process, FAQSearch, GuideCards, RelatedContent, OfficialSources, Breadcrumbs y StructuredData. Encabezados con las clases existentes para evitar una abstracción innecesaria.
- Colección Markdown y plantilla de guías. H1 y metadatos individualizados. Datos estructurados de organización, profesional, servicios, artículos, migas y preguntas. Sitemap de siete páginas. Sin nuevas dependencias del proyecto ni cambios en el workflow.
- Pruebas de rutas y validación de builds adaptadas. Para ejecutar, usar Node 24.14 o superior de la rama 24, npm ci y npm run dev. Ver README para los demás comandos.

## Verificación y límites

- Tres pruebas de rutas superadas. Se comprobaron 11 HTML por destino, enlaces internos, anclas, metadatos, sitemap, FAQ y disponibilidad del formulario.
- Chromium local a 320, 360 y 1366 px sin desbordamiento horizontal en las 11 páginas. Búsqueda, limpieza, acordeón, preselección IEE, falta de contacto y envíos con solo correo o solo teléfono comprobados con respuesta simulada.
- No se ha desplegado ni enviado correo. Pendientes de validación técnica, legal, enlaces externos, dispositivos reales y servidor enumerados en README.

## Ajustes de Guías y puntuación

- Enlaces de tarjeta completa, títulos sin subrayado y filas de texto alineadas mediante CSS Grid. Comprobados en Chromium de 320 a 1600 px con clic y teclado.
- Retiradas las flechas de texto y los puntos finales de párrafos, listas y mensajes. Se conserva la puntuación entre frases.
