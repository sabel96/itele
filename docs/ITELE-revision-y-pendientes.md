# ITELE · Revisión de contenidos y próximos desarrollos

**León · 15 de diciembre de 2026**

## Estado de la revisión

La última copia de Astro incluye los datos centralizados, el aviso legal revisado y una plantilla común para las tres páginas legales. La plantilla permite cambiar sus fechas por separado. El resto del trabajo editorial se ha acordado en la conversación y requiere integración. La vista privada de la guía de ITE desfavorable es independiente de esta copia.

Este informe distingue el texto propuesto, las decisiones que faltan y las comprobaciones previas a publicar. El equipo puede trabajar en la integración sin esperar a conocer todos los proveedores. Las notas internas marcadas como **REVISAR** quedan fuera de la web pública.

## 1. Textos para aprobar en bloque

### 18.7 · ¿Cómo protegemos tus datos?

En ITELE aplicamos medidas de seguridad para proteger tus datos personales frente a pérdidas, alteraciones, accesos no autorizados y usos indebidos.

Solo pueden acceder a la documentación técnica y a las fotografías de los inmuebles las personas autorizadas que las necesiten para realizar su trabajo. Todas ellas están sujetas al deber de confidencialidad.

### 18.8 · Actualizaciones de esta política

Si cambia la forma en que tratamos tus datos o la normativa aplicable, actualizaremos esta política. Cuando corresponda, te informaremos de los cambios antes de aplicarlos.

Puedes consultar la fecha de la última actualización al final de esta página.

### 19 · Política de cookies

Esta web no utiliza cookies de análisis ni de publicidad.

Si abres un enlace a WhatsApp, LinkedIn u otro sitio externo, se aplicará la política de cookies de ese servicio.

### 20 · Página no encontrada

**Antetítulo**  
Error 404

**Título**  
No encontramos esta página

**Descripción**  
Puede que el enlace haya cambiado o que la página ya no esté disponible

**Acciones**  
Volver al inicio · Consultar guías · Contactar

Las acciones llevan a la portada, al índice de guías y a la página de contacto. En móvil se apilarán si necesitan más espacio.

## 2. Revisión de coherencia del proyecto

| Página | Hallazgo en la copia de Astro | Qué debe quedar en la siguiente versión |
| --- | --- | --- |
| Inicio | El componente del proceso conserva «Paso 01» y «Consulta y presupuesto» | Numeración sencilla y «Nos cuentas». Mantener el tono cercano, sin vender los años de experiencia como argumento comercial |
| Profesional | La ficha central ya indica 1990 | Incorporar el inicio en Dragados en Asturias, la etapa como autónomo en León y la dirección de obras en Los Álamos. Evitar confundir experiencia profesional con años realizando ITE |
| IEE | El listado compartido de preguntas conserva la de gestión de subvenciones | Eliminarla también del buscador. Incorporar el plazo de elaboración solo cuando lo confirme el técnico |
| Precio | La copia distingue visitas previstas y adicionales, pero falta la forma de pago acordada | Reflejar el 50 % tras la visita y el 50 % al entregar el informe, seis meses de validez e IVA desglosado. Explicar que el número de visitas depende del edificio y aclarar los supuestos de visitas adicionales por causas ajenas al técnico |
| Solicitud de precio | La dirección es opcional en el primer contacto. Para calcular el importe se precisan más datos | No exigir toda la información al primer contacto. Pedir para presupuestar municipio, dirección, plantas, viviendas, locales y demás características pertinentes. La documentación disponible no determina el precio |
| Obligatoriedad | La guía contiene datos y ejemplos de León capital | Identificar expresamente el ámbito municipal. Revisar la respuesta general según legislación estatal, autonómica y municipal. Conservar las fuentes y explicar los accesos sin lenguaje intimidatorio |
| ITE desfavorable | La vista privada con imágenes y pasos aún no forma parte del proyecto principal | Integrar las seis imágenes con textos alternativos y aviso de IA. Mantener el aviso urgente antes de los pasos, los plazos en tres tarjetas, la ayuda en dos columnas y las ocho preguntas aprobadas |
| Plazos | Puede confundirse la tramitación de permisos con el final de las obras | Diferenciar el plazo para tramitar, el que establece el informe para ejecutar las obras y el de presentación del certificado. Comprobar la ordenanza de León antes de publicar |
| Contacto | La plantilla conserva el título antiguo y solo reconoce la preselección de ITE e IEE | Incluir «Solicita información o presupuesto para tu ITE o IEE en León». Situar Llamar, WhatsApp y Enviar correo antes del formulario. Añadir la dirección opcional y el mensaje de ayuda contextual |
| Formulario | El código anterior mantiene mensajes y campos de la primera versión | Exigir servicio, nombre, municipio, un teléfono o un correo y la casilla acordada. Ajustar el aviso a la finalidad. Validar también en el servidor. No borrar datos al fallar, evitar duplicados y distinguir envío confirmado, fallido e incierto |
| Privacidad | La página conserva su texto anterior | Incorporar los apartados 18.1 a 18.8, las tablas y los canales reales. Distinguir la versión con formulario de la de pruebas sin formulario |
| Cookies | Se menciona «frontend» en el texto para visitantes | Sustituirlo por el texto del apartado 19 tras verificar el servidor. Revisar cualquier herramienta nueva antes de activarla |
| Error 404 | El texto invita a contactar, pero solo se ofrecen dos botones | Añadir «Contactar». Probar una dirección inexistente y verificar que el servidor devuelve HTTP 404 |
| Diseño y SEO | Las revisiones afectan a componentes compartidos y a varias páginas | Comprobar alineación de imágenes, títulos y comienzos de párrafo por fila, tamaños móviles, botones sin flechas y ausencia de puntos finales salvo textos legales. Revisar títulos, descripciones, URL canónicas, navegación y datos estructurados |

### Pruebas de contacto

- [ ] Inicio, precio y obligatoriedad preseleccionan ITE. El servicio IEE preselecciona IEE.
- [ ] «Necesito ayuda» y la guía de ITE desfavorable preseleccionan ayuda. La guía ofrece un mensaje específico sobre las deficiencias. La selección se puede cambiar.
- [ ] Al entrar directamente o desde el menú no hay una opción impuesta. Todos los parámetros usan la misma URL canónica de contacto.
- [ ] Se puede enviar con solo teléfono o solo correo. Se conserva el contenido si la red falla. La confirmación sustituye al formulario únicamente cuando la recepción está confirmada.
- [ ] La dirección opcional llega al servidor y al correo. Si no hay servicio de envío, los canales directos siguen disponibles.
- [ ] Los cambios en la ficha central se reflejan en la navegación, los textos, los enlaces y los metadatos. El NIF y el domicilio continúan únicamente en el aviso legal.

## 3. Consultas para el arquitecto técnico

| Tema | Pregunta que hay que resolver | Aplicación |
| --- | --- | --- |
| IEE | ¿Qué plazo orientativo puede darse y desde qué momento se cuenta? | FAQ «¿Cuánto se tarda?» |
| Precio | ¿Qué factores intervienen en el cálculo y qué circunstancias aumentan el importe? | Revisar el texto del precio y la futura calculadora |
| Presupuesto | ¿Cómo se reflejan las visitas adicionales, las tasas de cada trámite y el registro energético en el documento real? | Contrastar el desglose con una plantilla sin datos personales. Distinguir los costes incluidos de los que se presupuestan aparte |
| Certificado energético | ¿Cuándo se puede aprovechar un certificado vigente y qué alcance debe tener? | Alinear ITE, IEE, precio y preguntas frecuentes |
| Accesos | ¿Cómo se seleccionan y coordinan las viviendas necesarias en cada caso? | Revisar explicaciones de la visita y de los accesos. Evitar prometer un porcentaje fijo de viviendas |
| ITE desfavorable | ¿Cuándo es necesaria otra inspección tras las obras y qué documentación acredita la subsanación? | Validar la respuesta de la sección 15.6 |
| Informe de otro profesional | ¿En qué condiciones se puede emitir un certificado de subsanación sobre una ITE realizada por otro técnico? | Distinguir la revisión de informes, ya aceptada, de la certificación posterior |
| Obras | ¿Qué reparaciones requieren proyecto y qué proyectos y direcciones de obra se pueden asumir? | Ajustar alcance profesional y pregunta sobre proyecto de reparación |
| Imágenes | ¿Son técnicamente representativas las seis ilustraciones de daños y sus descripciones? | Mantenerlas identificadas como ilustrativas. No presentarlas como trabajos propios |

## 4. Privacidad, seguridad y proveedores

**Confirmado.** Alojamiento previsto en un VPS Linux de OVHcloud. Se admitirá documentación por correo y WhatsApp. La administración de la finca podrá facilitar datos de contacto para coordinar accesos. Las fotografías del interior de viviendas se utilizarán exclusivamente para el encargo y no se publicarán.

**Por concretar.** Región del VPS y copias de seguridad, modalidad de Gmail, modalidad de WhatsApp, almacenamiento, asesoría externa, programa de facturación y colaboradores. Para cada proveedor hay que determinar el servicio, los datos necesarios, la relación contractual y las transferencias internacionales y garantías que correspondan.

| Actuación | Criterio de cierre |
| --- | --- |
| Información al contactar | Confirmar la base jurídica de cada finalidad y canal, incluidos teléfono, correo y WhatsApp. Hacer coherentes el formulario, el aviso breve, la política completa y la validación del servidor |
| Datos de vecinos | Determinar el papel de cada interviniente y documentar la base que corresponda. Si se usa interés legítimo, documentar la ponderación. Preparar una comunicación breve con origen, finalidad, identificación y enlace a derechos |
| Aviso a vecinos | Cuando ITELE sea responsable y proceda informar, hacerlo como máximo al primer contacto y dentro del mes siguiente a obtener los datos, o antes si se comunican a otro destinatario. Documentar las excepciones aplicables |
| Consultas y presupuestos | Aplicar el máximo acordado de 12 meses desde la última comunicación para consultas y desde la emisión para presupuestos sin aceptar. La validez comercial de seis meses es independiente |
| Archivo profesional | Definir un calendario por tipo de expediente con el técnico y contrastarlo con sus obligaciones y cobertura profesional. Incluir plazos, responsable de revisión, bloqueo y eliminación en equipos, correo, mensajería y copias |
| Imágenes de viviendas | Evitar personas, documentos y objetos privados innecesarios. Definir dónde se guardan, quién puede verlas y cómo retirar copias sobrantes de teléfonos y nubes personales |
| Seguridad | Verificar HTTPS, actualizaciones, accesos restringidos, doble factor cuando esté disponible, protección de dispositivos, copias, prueba de restauración y actuación ante incidentes |
| Derechos | Comprobar el buzón de contacto. Registrar solicitudes y plazos, habilitar un procedimiento de respuesta y validar el enlace a la AEPD |
| Cookies y registros | Revisar las respuestas HTTP, cookies, almacenamiento y solicitudes externas en el dominio final. Revisar los registros de acceso del VPS y el tratamiento de direcciones IP por separado. Si se añaden tecnologías sujetas a consentimiento, configurar el mecanismo antes de activarlas |

La inspección de la compilación revisada abarcó 11 páginas, su JavaScript y su CSS. No se detectaron etiquetas de seguimiento, almacenamiento local, cookies escritas por el código revisado ni recursos externos incrustados. Queda por comprobar el entorno de producción real.

## 5. Propuestas de desarrollo futuro

### Primera prioridad · Utilidad para comunidades y administradores

1. **Guías descargables en PDF.** Generarlas desde el mismo contenido que la web. Incluir fecha de revisión, fuentes, contacto y código QR a la página correspondiente. Descarga gratuita sin formulario. El permiso de impresión y distribución ya figura en el aviso legal.
2. **Comprobador de obligatoriedad.** Empezar por León capital y una fuente municipal verificable. Mostrar el ejercicio consultado y remitir a la administración si el inmueble no se identifica con certeza.
3. **Calculadora orientativa y ejemplos reales.** Esperar a validar la fórmula y contar con casos anonimizados y representativos. Reflejar supuestos, visitas, impuestos y exclusiones.
4. **Control de referencias oficiales.** Automatizar la detección de enlaces rotos y programar la revisión humana de cambios normativos. Cambiar las fechas editoriales solo después de revisar el contenido.

### Nuevas guías

- Qué elementos se revisan en una ITE y cómo preparar la visita.
- Diferencias entre ITE, IEE y certificado de eficiencia energética.
- Qué ocurre si no se pasa la ITE o si no se subsanan las deficiencias.
- Compraventa de una vivienda con una ITE desfavorable.
- Derramas y reparto de gastos en una comunidad de propietarios.

### Segunda fase · Validar la demanda

- Probar con administradores un seguimiento sencillo de vencimientos y valorar después un área de gestión de presupuestos, visitas e informes.
- Estudiar una vía segura para aportar informes, con límites de acceso, tamaño, formato y conservación. El formulario inicial continuará sin adjuntos.
- Valorar contenidos específicos para otros municipios según normativa, demanda y cobertura real. Evitar duplicar la portada con una página de ITE que responda a la misma búsqueda.
- Medir consultas y rendimiento en Search Console tras la publicación. Revisar la arquitectura según los datos. Mantener separada la decisión sobre analítica web y cookies.
- Incorporar casos reales solo si se cuenta con material adecuado y autorización para el uso previsto. Conservar la exclusión de las fotografías privadas de inspección para publicidad.

## 6. Fuentes para las comprobaciones

- [Ayuntamiento de León · Ordenanza de ITE, artículos 14, 17 y 18](https://www.aytoleon.es/es/tu-ayuntamiento/corporaci%C3%B3n/secretaria/Ordenanzas%20Generales/20251201%20Ordenanza%20de%20la%20Inspecci%C3%B3n%20T%C3%A9cnica%20de%20Edificos.pdf)
- [Ayuntamiento de León · Padrones y trámites de ITE](https://www.aytoleon.es/es/necesito/Paginas/ite.aspx)
- [RGPD · Artículos 5, 6, 12 a 14 y 32](https://www.boe.es/doue/2016/119/L00001-00088.pdf)
- [Ley Orgánica 3/2018 · Confidencialidad, información y bloqueo](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [Ley 34/2002 · Artículo 22.2](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [AEPD · Guía sobre el uso de las cookies](https://www.aepd.es/guias/guia-cookies.pdf)
- [AEPD · Seguridad de los tratamientos](https://www.aepd.es/derechos-y-deberes/medidas-de-cumplimiento/seguridad-de-los-tratamientos)
