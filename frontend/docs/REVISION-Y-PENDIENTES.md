# ITELE · Revisión y pendientes

**León · 16 de diciembre de 2026 · Documento interno**

El proyecto está preparado para revisar la web en local. Los apartados que llevan la marca **REVISAR** requieren confirmación antes de dar los textos por definitivos. Las anotaciones de este documento quedan fuera de las páginas públicas.

## 1. Qué se ha integrado

| Área | Resultado |
| --- | --- |
| Portada | La portada concentra la intención de búsqueda de ITE en León. Servicios, destinatarios, proceso, precio, perfil profesional, ocho preguntas y contacto |
| Profesional | Inicio en 1990 en Dragados en Asturias, etapa por cuenta propia en León y dirección de obras en Los Álamos. La experiencia se vincula a la trayectoria profesional |
| IEE | Conservación, accesibilidad, eficiencia energética, presupuesto y presentación. La pregunta sobre gestión de subvenciones se ha retirado también del buscador |
| Precio | Presupuesto gratuito y personalizado, seis meses de validez, visitas, certificado energético, tasas, IVA desglosado y pago por mitades tras la visita y al entregar el informe |
| Obligatoriedad | Calendario y padrón de León capital, criterios autonómicos, acceso a las viviendas y explicación diferenciada de los resultados favorable y desfavorable |
| ITE desfavorable | Seis imágenes identificadas como ilustraciones generadas con IA. Aviso urgente, pasos, tres plazos, servicios técnicos, ocho preguntas, enlaces y contacto contextual |
| Guías y preguntas | Tres guías y 41 preguntas en seis grupos. La búsqueda local admite tildes, sinónimos y errores sencillos. Al limpiar se recupera la vista inicial |
| Contacto | Canales directos antes del formulario. Preselección editable según procedencia. Dirección y mensaje opcionales. Se admite teléfono o correo electrónico |
| Información legal | Fechas independientes, permiso de distribución de las guías, privacidad con tablas, cookies y página 404 con tres opciones de navegación |
| Mantenimiento | Ficha común para enlaces y datos profesionales. La configuración de contacto se reutiliza en el menú, el pie, las secciones y los metadatos |

La redacción se ha integrado a partir de los textos recuperados y los acuerdos de revisión. En apartados sin una versión literal completa se ha redactado una versión coherente con esos acuerdos. No se han publicado importes orientativos ni plazos de entrega sin confirmar.

## 2. Pruebas y puesta en marcha

### Comprobado en local

- [x] Compilaciones de dominio propio y de GitHub Pages, con 11 páginas por destino y 7 URL en el sitemap de producción.
- [x] Enlaces internos, identificadores, anclas, imágenes, títulos, descripciones, URL canónicas y datos estructurados. NIF y domicilio visibles únicamente en el aviso legal de la web compilada.
- [x] Chromium a 320, 390, 575, 768, 820, 992, 1024 y 1366 píxeles de ancho. Sin desplazamiento horizontal y con los títulos, los comienzos de párrafo y los bordes de las tarjetas alineados en cada fila.
- [x] Menú móvil, navegación de tarjetas, búsqueda, resultados vacíos, borrado del filtro y apertura de preguntas.
- [x] Inicio, precio y obligatoriedad seleccionan ITE. El servicio IEE selecciona IEE. La guía desfavorable y el botón de ayuda seleccionan orientación. El menú y el acceso directo permiten elegir desde cero.
- [x] Solo teléfono, solo correo, validaciones, dirección opcional incluida en la petición, bloqueo del doble clic y conservación del contenido tras un error. Se simularon éxito, fallo, respuesta incierta y modo de prueba.
- [x] Una URL inexistente devuelve el estado 404 con el servidor local de previsualización. En Pages sin API siguen disponibles los tres canales directos.

### Antes de publicar

- [ ] **Técnico.** Resolver las preguntas del apartado siguiente y contrastar el texto comercial con un presupuesto real anonimizado.
- [ ] **Responsable de la web.** Revisar los datos del titular, correo, teléfono, enlaces de contacto y visibilidad del repositorio y del sitio de pruebas.
- [ ] **Privacidad.** Confirmar los proveedores y el tratamiento efectivo de los datos. Revisar la información del formulario y las páginas legales con asesoría.
- [ ] **Servidor.** Validar los campos también en la API, controlar envíos duplicados y abusivos y probar la recepción real, incluido el caso de teléfono sin correo y el campo de dirección del edificio.
- [ ] **Despliegue.** Verificar HTTPS, dominio canónico, redirecciones, indexación y sitemap del destino. Probar una ruta inexistente, los canales directos y los enlaces oficiales desde el dominio final.
- [ ] **Seguimiento.** Verificar el padrón, las condiciones de la ordenanza y las fuentes antes de publicar y al actualizar los ejemplos por año.

## 3. Consultas para el arquitecto técnico

REVISAR · **¿Cuánto se tarda en realizar un IEE?** La duración de la visita depende del tamaño del edificio, las viviendas y locales que haya que inspeccionar y la facilidad para coordinar los accesos. Después de la visita necesitamos unos días para preparar el informe. Antes de empezar te indicaremos una fecha estimada de entrega. Si tienes una fecha límite, dínoslo para comprobar si podemos ajustarnos a ella.

REVISAR · **¿Cuánto dura la visita de la ITE?** Confirmar cómo se calcula su duración, cuándo se comunica al cliente y en qué casos se requieren varias visitas.

REVISAR · **¿Cuándo se entrega el informe de la ITE?** Confirmar un intervalo orientativo, desde qué momento se cuenta y qué condiciones pueden modificarlo.

REVISAR · **¿De qué depende el precio?** Validar la sección 10.2. Contrastar superficie, uso, distribución, plantas, viviendas, locales, sótanos, ubicación y accesos con el cálculo real. Distinguir entre los datos necesarios para calcular el presupuesto y los que se piden en el primer contacto. La documentación disponible no se presenta como un factor de precio.

| Tema | Pregunta que hay que resolver | Aplicación |
| --- | --- | --- |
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

Durante las pruebas de navegación locales no se detectaron peticiones automáticas a servidores externos, cookies de la página ni datos en el almacenamiento local o de sesión del navegador. Queda por comprobar el entorno de producción real.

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
- [Ley de Urbanismo de Castilla y León · Artículo 110](https://www.boe.es/buscar/act.php?id=BOE-A-1999-12599#a110)
- [Reglamento de Urbanismo de Castilla y León · Artículo 315 bis](https://www.boe.es/biblioteca_juridica/codigos/pdf/075_Codigo_de_Urbanismo_de_Castilla_y_Leon.pdf#page=262)
- [Ley de Suelo y Rehabilitación Urbana · Artículo 29](https://www.boe.es/buscar/act.php?id=BOE-A-2015-11723#a29)
- [Agencia Tributaria · Tipos de IVA](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-04-sujetos-pasivos-repercusion-impositivo/tipo-impositivo.html)

**Nota para la revisión normativa.** El artículo 17 de la ordenanza de León recoge los efectos de la ITE como IEE y remite al artículo 29.2 del texto refundido estatal. El BOE indica que los apartados 2 a 6 están anulados. La web atribuye la previsión a la norma municipal. Conviene comprobar la aceptación del informe en cada procedimiento concreto.
