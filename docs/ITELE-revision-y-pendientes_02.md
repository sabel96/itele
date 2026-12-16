# ITELE · Revisión de contenidos y próximos desarrollos

**León · Acuerdos del 15 de diciembre de 2026 · Revisión del 16 de diciembre de 2026**

Este informe reúne las decisiones editoriales y las contrasta con las 11 páginas del proyecto Astro entregado el día 16. Sirve para aplicar las correcciones y preparar la revisión con el arquitecto técnico.

**Estado actual.** El proyecto compila y se ha probado en local. El ZIP contiene tres guías y 41 preguntas distintas, repartidas en seis categorías. Quedan diferencias entre la web y lo acordado, sobre todo en la guía de obligatoriedad, las preguntas frecuentes y el cierre de varias páginas. La publicación y el envío real de consultas siguen pendientes.

**Para trabajar con este documento**

- **Desarrollo.** Empezar por las correcciones de Astro. Los anexos reproducen las preguntas y los metadatos de la versión entregada para poder compararlos.
- **Arquitecto técnico.** Ir directamente a las [consultas pendientes](#consultas-para-el-arquitecto-técnico). Las notas **REVISAR** son internas y deben quedar fuera de la web pública.
- **Responsable de la web.** Repasar las [comprobaciones previas a la publicación](#antes-de-publicar). Las mejoras futuras pueden planificarse después.

Las secciones recogen las decisiones recuperadas. Cuando faltaba la redacción literal, se ha propuesto un texto acorde con lo decidido.

## Índice

1. [Cambios pendientes en Astro](#cambios-pendientes-en-astro)
2. [Decisiones por página](#decisiones-por-página)
3. [Contacto y formulario](#contacto-y-formulario)
4. [Aviso legal, privacidad, cookies y error 404](#información-legal-y-error-404)
5. [Consultas para el arquitecto técnico](#consultas-para-el-arquitecto-técnico)
6. [Comprobaciones y publicación](#comprobaciones-y-publicación)
7. [Desarrollos futuros](#desarrollos-futuros)
8. [Fuentes oficiales](#fuentes-oficiales)
9. [Anexo de preguntas y respuestas del ZIP](#preguntas-y-respuestas-del-zip)
10. [Anexo de títulos y descripciones](#títulos-y-descripciones-del-zip)

## Cambios pendientes en Astro

### Contenidos que debe encontrar el cliente

- [ ] **Entrega de la ITE.** Indicar expresamente que el cliente recibe la copia digital y el justificante de registro. La web actual aconseja conservarlos, pero no explica con claridad quién los entrega. Añadir la autorización para la presentación en el apartado del proceso y detallar el reparto de tareas en la [guía de obligatoriedad](#obligatoriedad-de-la-ite).
- [ ] **Padrón de León.** Incorporar accesos directos por año de inspección para 2026 y 2027, además del enlace general a otros años. La guía actual remite al apartado de normativa. Los enlaces comprobados figuran [más abajo](#padrones-y-ámbito-provincial).
- [ ] **Ámbito provincial.** Presentar las reglas en una tabla y añadir dos desplegables con los municipios de las áreas funcionales estables de León y Ponferrada. El ZIP contiene una lista de criterios sin los desplegables.
- [ ] **Tipos de edificio.** Ampliar la respuesta genérica «edificios de otros usos» con los ejemplos acordados. Aclarar por separado qué edificios puede atender el servicio y cuáles tienen obligación de inspeccionarse.
- [ ] **Visitas y administradores.** Incorporar al buscador la respuesta ante una negativa de acceso y las consultas sobre presupuestos para juntas y para varios edificios. La pregunta actual sobre un vecino ausente cubre otro supuesto. Los [textos propuestos](#preguntas-que-faltan-en-el-buscador) están preparados para integrarlos.
- [ ] **ITE desfavorable.** En el apartado 15.2, distinguir qué indica el certificado y qué recoge el informe. En el 15.7 sustituir «¿Cómo podemos ayudarte con una ITE desfavorable?» por el título aprobado **«Te ayudamos a resolver una ITE desfavorable»**. Mantener el diseño a dos columnas, los seis servicios y el botón «Consultar mi caso».

### Preguntas, navegación y cierres

- [ ] **Obligatoriedad, apartado 14.11.** El ZIP muestra ocho preguntas. Utilizar las [seis acordadas y en su orden](#las-seis-preguntas-de-obligatoriedad). Conservar las demás en el buscador cuando sigan siendo útiles.
- [ ] **ITE desfavorable, apartado 15.9.** Mantener ocho preguntas. Mover la de proyecto de reparación al quinto lugar, antes de la revisión por otro profesional y de la libre elección de empresa.
- [ ] **Contenidos relacionados.** Usar tres tarjetas completas, clicables y alineadas por página. En IEE retirar el enlace al precio de la ITE de este bloque. En el ZIP se muestran cuatro enlaces en IEE y enlaces de texto en las demás páginas. Seguir la [selección de destinos](#contenidos-relacionados-y-cierres).
- [ ] **Precio y obligatoriedad.** Adaptar el cierre a cada consulta. En precio, mencionar la ayuda para reunir los datos y la gratuidad del presupuesto. En obligatoriedad, permitir elegir entre «Solicitar presupuesto» y «Consultar mi caso». El cierre actual reutiliza la introducción de la portada.
- [ ] **Mantenimiento de las preguntas.** Para conservar las selecciones acordadas, permitir que cada página seleccione y ordene sus preguntas sin cambiar el orden de las demás. Mantener una única respuesta por tema. La selección actual se basa en el orden compartido del archivo de preguntas. Como solución técnica se propone guardar una lista de identificadores ordenada para cada página.

Estas correcciones están documentadas en este Markdown. El ZIP conserva la versión que se entregó el día 16.

## Decisiones por página

[Inicio](#inicio-e-inspección-técnica) · [IEE](#informe-de-evaluación-de-edificios) · [Precio](#precio-de-la-ite) · [Guías](#guías-y-buscador) · [Obligatoriedad](#obligatoriedad-de-la-ite) · [ITE desfavorable](#ite-desfavorable) · [Cierres](#contenidos-relacionados-y-cierres)

### Estilo común

- ITELE se presenta como marca respaldada por un arquitecto técnico identificable. Usar la primera persona del plural en los servicios y la primera del singular en el perfil profesional.
- Escribir con un tono cercano, claro y profesional. Explicar qué debe hacer la persona, qué recibirá y qué puede dejar en manos de ITELE. Evitar frases comerciales forzadas, historias inventadas y mensajes alarmistas.
- Mantener la estética de ITELE, la cabecera oscura, el fondo arquitectónico y la misma jerarquía tipográfica. Solo el bloque inicial de portada ocupa la altura de la pantalla.
- Alinear por fila los bordes de las tarjetas, las imágenes, los títulos, el comienzo de los párrafos y los enlaces. Conservar todo el texto aunque un título ocupe dos líneas. En móvil, apilar cuando falte espacio.
- Hacer clicable la tarjeta completa. Dejar los títulos de las guías sin subrayado, con foco de teclado visible. Evitar flechas decorativas, sombras llamativas y estilos de servicios que afecten a otras tarjetas.
- Utilizar numeración sencilla. Retirar los puntos al final de los párrafos comerciales y conservar la puntuación entre frases y en las páginas legales.
- Mantener un H1 por página y encabezados descriptivos. En las preguntas frecuentes, usar un H2 específico del tema. Retirar «¿Tienes alguna duda?» y «antes de contratar la inspección» de esos encabezados.

### Inicio e inspección técnica

**Ruta** `/` · **H1** «Inspección Técnica de Edificios en León»

La portada es la página principal del servicio de ITE. Mantener una sola URL para esa búsqueda. El IEE tiene página propia porque responde a otra necesidad.

**Bloque inicial.** Hablar exclusivamente de la ITE. Mantener el año de inicio profesional en la biografía.

> Realizamos la ITE de tu edificio en León capital y provincia. Nos encargamos de la visita, la elaboración del informe y su presentación ante el Ayuntamiento
>
> Trabajamos con propietarios, comunidades de vecinos y administradores de fincas

Botones «Solicitar presupuesto» y «¿Tengo que pasar la ITE?». El primero abre Contacto con ITE seleccionada. El segundo lleva a la guía de obligatoriedad. Debajo se ofrece contacto directo con Abel.

**Servicios.** Resaltar «¿Qué podemos hacer por ti?» y conservar el H2 «Servicios de inspección de edificios en León». La tarjeta ITE lleva al proceso de la portada y la tarjeta IEE abre su página.

| Servicio | Descripción del ZIP | Enlace |
| --- | --- | --- |
| Inspección Técnica de Edificios | Revisamos el estado de tu edificio y te explicamos qué necesita. Nos encargamos de la visita, el informe y su presentación en el Ayuntamiento | Cómo realizamos la ITE |
| Informe de Evaluación de Edificios | Si te han pedido un IEE, evaluamos la conservación, la accesibilidad y la eficiencia energética del edificio y preparamos la documentación para el trámite | Qué incluye el IEE |

**¿A quién ayudamos?** Mantener los tres destinatarios y adaptar la explicación a cada uno.

| Destinatario | Mensaje de la tarjeta |
| --- | --- |
| Propietarios | Te ayudamos a saber si tu edificio tiene que pasar la inspección y qué documentación necesitas |
| Comunidades de vecinos | Acordamos con la comunidad cómo organizar la visita a las zonas comunes y a las viviendas que sea necesario revisar |
| Administradores de fincas | Revisamos contigo los plazos y la documentación de cada edificio para que puedas organizar la inspección con los vecinos |

**¿Cómo se realiza la Inspección Técnica de Edificios?** Conservar «¿Cómo trabajamos?» como texto de apoyo. Numerar del 1 al 3, con el primer paso «Nos cuentas», sin el formato «Paso 01».

1. **Nos cuentas.** Nos cuentas dónde se encuentra tu edificio y cuáles son sus características. Preparamos un presupuesto personalizado en el que detallamos los trabajos y las visitas previstas
2. **Visitamos el inmueble.** Acordamos la fecha de la visita y coordinamos los accesos. Revisamos el estado de la estructura, las fachadas, la cubierta y las instalaciones, entre otros elementos
3. **Te explicamos el resultado.** Elaboramos el informe, te explicamos el resultado y resolvemos tus dudas. Si detectamos deficiencias, te indicamos cómo corregirlas. Presentamos la documentación en el Ayuntamiento

En el último paso, completar «Presentamos la documentación en el Ayuntamiento» con la autorización de la propiedad. Detallar la entrega al cliente en el apartado de [documentación](#documentación-y-resultado).

**Precio en portada.** Dar una idea rápida mediante la comparación entre una vivienda unifamiliar pequeña y un bloque con varios portales y garajes. Mantener «resulta más económico». El detalle de conceptos, visitas y pago corresponde a la guía de precio.

**Profesional.** El año definitivo es **1990**. El recorrido empieza en Dragados, en Asturias, continúa con proyectos por cuenta propia en León y llega a Los Álamos, en la dirección de obras de grandes superficies. El año se refiere al ejercicio profesional. Evitar atribuir toda la trayectoria a inspecciones ITE.

> Ejerzo como arquitecto técnico desde 1990 y he dedicado gran parte de mi trayectoria profesional a la dirección de obra
>
> Empecé en Dragados, en Asturias. Después desarrollé distintos proyectos por cuenta propia en León y, más adelante, en Los Álamos, me encargué de la dirección de obras de grandes superficies
>
> En ITELE me encargo personalmente de visitar tu edificio, realizar la inspección y elaborar el informe. Desde la primera consulta puedes hablar directamente conmigo, plantearme tus dudas y conocer qué pasos debes seguir

Como referencia interna se mencionaron trabajos en Asturias, Granada, Málaga, Palencia, Madrid, Cartagena y León. La zona de servicio de esta web sigue siendo León capital y provincia.

**Preguntas y cierre.** Mantener ocho preguntas. Explicar cuándo corresponde la ITE con palabras sencillas, cómo influye el tamaño en el precio, si hay que entrar en todas las viviendas, qué significa un resultado desfavorable, cómo actuar, la diferencia entre ITE e IEE, la cobertura provincial y la ayuda documental. Terminar con «Hablemos de tu edificio», el botón de presupuesto y los canales directos.

> Cuéntanos dónde se encuentra tu edificio y qué necesitas. Si tienes dudas sobre la inspección o has recibido una notificación del Ayuntamiento, te ayudamos a entender qué pasos debes seguir

### Informe de Evaluación de Edificios

**Ruta** `/iee-leon/` · **H1** «Informe de Evaluación de Edificios (IEE) en León»

- Abrir con «Solicitar presupuesto» y «¿Necesito un IEE?». La primera acción selecciona IEE y la segunda permite comprobar en qué casos se pide.
- Explicar en tres tarjetas la conservación del edificio, la accesibilidad de los espacios comunes y la eficiencia energética.
- Aclarar que pueden pedir un IEE para un trámite o una ayuda a la rehabilitación. Revisar la notificación y la fecha límite con el cliente.
- Explicar por qué una ITE puede servir como IEE en León capital. Cuando la inspección cumple las condiciones de la ordenanza y cubre los tres aspectos, conviene comprobar su validez para el trámite antes de encargar otro documento. Ver la [nota de revisión normativa](#fuentes-oficiales).
- Incluir las visitas previstas, la evaluación, el certificado energético cuando proceda, su registro y tasas, la elaboración del informe, la explicación de deficiencias y actuaciones, y la presentación administrativa autorizada.
- Si se admite el certificado energético vigente del edificio, descontar su elaboración. Presupuestar aparte el proyecto de reparación y la dirección de obra.
- La gestión de subvenciones queda fuera del servicio. Se retiraron tanto el aviso comercial de exclusión como la pregunta «¿Tramitáis ayudas?» del listado y del buscador. Sí se puede ofrecer ayuda para reunir la documentación técnica.
- El precio depende de las características del edificio. Evitar presentar la documentación disponible como criterio de precio. Conservar «¿Cuánto se tarda en realizar un IEE?» sin comprometer un número de días pendiente de validar.

### Precio de la ITE

**Ruta** `/precio-ite-leon/` · **H1** «¿Cuánto cuesta pasar la ITE en León?»

Se eligió ofrecer un presupuesto gratuito, personalizado y sin compromiso. Las cifras orientativas y los casos de ejemplo se aplazaron hasta disponer de datos fiables.

| Concepto | Acuerdo |
| --- | --- |
| Unidad de cálculo | Conjunto del edificio. Para una comunidad se valora el inmueble completo |
| Primer contacto | Se puede consultar con los datos disponibles. La dirección es opcional en el formulario |
| Presupuesto | La dirección por sí sola resulta insuficiente. Solicitar municipio, dirección, plantas, viviendas, locales y características del inmueble. Ayudar a reunir lo que falte |
| Factores del precio | **REVISAR 10.2.** Superficie, usos, distribución, portales, sótanos, cubierta, ubicación y accesos son criterios a contrastar con el técnico |
| Visitas | Número de visitas según el edificio. Incluir desplazamientos y visitas previstos. Detallar el importe de una visita adicional por causas ajenas al técnico, por ejemplo si falta acceso |
| Entrega y trámites | Inspección, certificado, informe, explicación del resultado y presentación municipal con autorización. Detallar las tasas municipales cuando procedan |
| Energía | Certificación energética cuando corresponda, registro y tasas. Descontar la elaboración si es válido y aprovechable el certificado del edificio |
| Impuestos y total | Mostrar honorarios, IVA del 21 % desglosado, tasas e importe total |
| Validez | Seis meses desde la emisión del presupuesto |
| Forma de pago | 50 % tras la visita y 50 % al entregar el informe |
| Trabajos posteriores | Las reparaciones, el proyecto, la dirección de obra y los servicios posteriores de subsanación se valoran aparte según el encargo |

Mantener un único H2 «Preguntas frecuentes sobre el precio de la ITE». Explicar que el cliente puede elegir libremente la empresa de reparaciones y contratar con ITELE únicamente los servicios técnicos que quiera.

### Guías y buscador

**Ruta** `/guias/` · **H1** «Guías y preguntas frecuentes sobre la ITE en León»

Las tres guías destacadas son obligatoriedad, precio e ITE desfavorable. Cada tarjeta se abre desde toda su superficie. Debajo se muestran seis categorías con enlaces internos y preguntas desplegables.

- La búsqueda funciona mientras se escribe. Sustituye temporalmente la vista inicial por las guías y preguntas relacionadas. «Limpiar» recupera las tres tarjetas, el índice y todas las preguntas.
- Mantener los ejemplos «Precio», «Plazos», «Documentación» e «ITE desfavorable». Admitir tildes, sinónimos y erratas sencillas. Diferenciar las siglas ITE e IEE.
- Si no hay coincidencias, invitar a probar otras palabras o consultar el caso. Al entrar sin JavaScript, las respuestas deben seguir siendo legibles.
- Reutilizar las respuestas del buscador en las páginas de servicio y guías. El [anexo](#preguntas-y-respuestas-del-zip) identifica qué preguntas aparecen en cada página del ZIP.

El cierre «¿Sigues teniendo dudas?» ofrece «Necesito ayuda» y lleva a Contacto con la orientación seleccionada.

### Preguntas que faltan en el buscador

Los siguientes temas se acordaron durante la revisión. Las respuestas son propuestas de redacción para completar el contenido. Se pueden incorporar sin aumentar las ocho preguntas de portada.

**¿Qué pasa si un vecino no quiere que se acceda a su vivienda?**

> Primero intentamos aclarar sus dudas y acordar una forma de hacer la visita. El técnico valora si puede realizar las comprobaciones necesarias desde otros espacios. Si falta revisar alguna zona, deja constancia de ello y explica a la comunidad cómo proceder

**¿Podemos pedir un presupuesto para presentarlo en una junta de propietarios?**

> Sí. Te preparamos un presupuesto gratuito y sin compromiso para que la comunidad pueda consultar los trabajos incluidos, las visitas previstas y el importe total antes de decidir

**¿Puedo solicitar presupuesto para varios edificios?**

> Sí. Puedes enviarnos los datos de cada edificio en una misma consulta. Preparamos un presupuesto independiente para cada inmueble

**¿Qué documentación recibiremos después de la inspección?**

> Te entregamos una copia digital del certificado y del informe. Si nos autorizas a presentarlos en el Ayuntamiento, también te facilitamos el justificante de registro

**Dos respuestas que conviene ampliar**

- **Quién puede encargar la inspección.** La propiedad o la comunidad pueden contratarla. El administrador puede gestionarla en su nombre con la autorización correspondiente.
- **Tipos de edificio.** «Realizamos informes para todo tipo de edificios en León capital y provincia, desde viviendas unifamiliares y bloques de viviendas hasta oficinas, edificios comerciales, naves industriales y edificios públicos». Comprobar la competencia profesional para cada encargo concreto.

### Obligatoriedad de la ITE

**Ruta** `/ite-leon-obligatoria/` · **H1** «¿Cuándo es obligatoria la ITE en León?»

**León capital.** Explicar primero la regla con palabras sencillas. La primera inspección se realiza el año siguiente a cumplir 40 años desde la terminación. Para las siguientes se cuentan diez años desde la última inspección y se dispone del año natural siguiente. La rehabilitación integral o total que cumpla los requisitos puede cambiar la fecha de referencia.

| Ejemplo sin otras circunstancias que alteren el cálculo | Año en que se cumple el plazo de referencia | Año de inspección |
| --- | --- | --- |
| Edificio terminado en 1986 | 2026, al cumplir 40 años | 2027 |
| Última ITE realizada en 2016 | 2026, al cumplirse diez años | 2027 |

Para identificar la fecha de terminación, acudir primero al certificado final de obra. En su defecto, consultar el acta de recepción, la fecha de notificación de la licencia de primera ocupación y los demás datos que admita el Ayuntamiento, en ese orden.

#### Padrones y ámbito provincial

**Aplicar en la guía.** Mostrar el año en que toca inspeccionar el inmueble en el texto del enlace. El Ayuntamiento identifica el PDF por el año anterior. Mantener el enlace general para consultar rectificaciones y otros ejercicios.

| Enlace para la web | Fuente municipal |
| --- | --- |
| [Edificios que deben pasar la ITE en 2026](https://www.aytoleon.es/es/necesito/Documents/ITE/padron_2025.pdf) | Padrón de 2025 |
| [Edificios que deben pasar la ITE en 2027](https://www.aytoleon.es/es/necesito/Documents/ITE/padron_2026.pdf) | Padrón de 2026 |
| [Otros años, trámites y modelos](https://www.aytoleon.es/es/necesito/Paginas/ite.aspx) | Ayuntamiento de León |

La publicación del padrón tiene efectos de notificación. Si el inmueble no aparece o los datos no coinciden, aconsejar la consulta municipal antes de descartar la obligación. Evitar dar por hecho que llegará una carta.

**Otros municipios.** La población por sí sola no determina la obligación en toda España. En Castilla y León se aplica el ámbito del artículo 315 bis del Reglamento de Urbanismo. Comprobar además el planeamiento, las ordenanzas locales y los requerimientos del expediente. No trasladar automáticamente el calendario de León capital al resto de la provincia.

| Población del municipio | Condición adicional | Edificios comprendidos en la regla autonómica |
| --- | --- | --- |
| 20.000 habitantes o más | Ninguna por pertenencia a un área funcional | Todos |
| De 5.000 a 19.999 | En un área funcional estable | Todos |
| De 5.000 a 19.999 | Fuera de esas áreas | Los que albergan uso residencial de tipología no unifamiliar |
| De 2.000 a 4.999 | Con Plan General de Ordenación Urbana o dentro de un área funcional estable | Los que albergan uso residencial de tipología no unifamiliar |
| Resto de supuestos | Comprobar la situación local | No se deduce una obligación general de ese artículo. Consultar el caso con el ayuntamiento |

**Contenido de los dos desplegables del apartado 14.9.** La pertenencia al área se consulta junto con el número de habitantes y el uso del inmueble.

- **Área funcional estable de León.** Chozas de Abajo, Cuadros, Garrafe de Torío, León, Mansilla Mayor, Onzonilla, San Andrés del Rabanedo, Santovenia de la Valdoncina, Sariegos, Valdefresno, Valverde de la Virgen, Vega de Infanzones, Villadangos del Páramo, Villaquilambre, Villasabariego y Villaturiel.
- **Área funcional estable de Ponferrada.** Arganza, Benuza, Borrenes, Cabañas Raras, Cacabelos, Camponaraya, Carracedelo, Carucedo, Castropodame, Congosto, Cubillos del Sil, Molinaseca, Ponferrada, Priaranza del Bierzo, Sancedo y Toral de los Vados.

#### Documentación y resultado

**Visita.** La inspección es visual. El técnico revisa, entre otros elementos, la estructura, las fachadas, las cubiertas y las instalaciones. Explicar también la accesibilidad y la eficiencia energética. En León capital el mínimo del 50 % se calcula sobre la superficie construida total y se comprueba por separado en planta baja, bajo cubierta y cada planta bajo rasante. Justificar en el informe la imposibilidad de alcanzar esos mínimos cuando corresponda.

**Acceso.** Mantener «No es necesario entrar en todas las viviendas». El técnico determina los espacios que necesita visitar. Acordar los accesos con la propiedad, los residentes y el administrador. Evitar traducir el porcentaje de superficie a un porcentaje fijo de pisos o presentar la coordinación como una advertencia a los vecinos.

| Quién interviene | Qué aporta o recibe |
| --- | --- |
| Propiedad o comunidad | Datos del inmueble y de su representante, informes anteriores, documentación de rehabilitaciones y notificaciones disponibles. Acreditación de la representación cuando proceda |
| ITELE | Certificado e informe, solicitud, formularios, archivos técnicos y declaraciones que correspondan. Presentación electrónica en nombre del cliente con autorización |
| Cliente | Copia digital de la documentación y, tras la presentación, justificante de registro |

**Texto propuesto para la guía**

> Si tienes una inspección anterior, una notificación del Ayuntamiento o documentación de una rehabilitación, podemos revisarla contigo. Te ayudamos a localizar lo que falte
>
> Preparamos el certificado, el informe y la documentación del trámite. Si nos autorizas, la presentamos por vía electrónica en el Ayuntamiento. Te entregamos una copia digital y el justificante de registro

En León capital, el plazo de presentación del certificado y del informe es de un mes desde su emisión. Distinguir este trámite de la acreditación de las reparaciones.

- **Favorable.** Explicar la inscripción municipal, la conservación de la documentación y la fecha de la próxima revisión.
- **Desfavorable.** Revisar medidas urgentes, organizar las reparaciones, atender los plazos del informe y acreditar los trabajos. Enlazar la guía específica.
- **Plazo vencido.** Orientar sobre la revisión de avisos y del expediente, las fechas que fija el requerimiento y el contacto con el Ayuntamiento. Evitar cifras de sanciones o consecuencias automáticas.

#### Las seis preguntas de obligatoriedad

La selección del apartado 14.11 es la siguiente. La columna de respuesta recoge el criterio que debe transmitirse, con lenguaje sencillo.

| Orden y pregunta | Qué debe explicar la respuesta |
| --- | --- |
| 1. ¿Tengo que pasar la ITE aunque no haya recibido una carta del Ayuntamiento? | Puede corresponderte. Comprueba el padrón y el plazo, aunque no hayas recibido una carta |
| 2. ¿Las viviendas unifamiliares también tienen que pasar la ITE? | En León capital están incluidas. En otros municipios hay que revisar la regla aplicable |
| 3. ¿Qué ocurre si desconozco el año de construcción de mi edificio? | Buscar la documentación de terminación, revisar posibles rehabilitaciones integrales y ofrecer ayuda para comprobar la fecha |
| 4. ¿Qué ocurre si mi edificio no aparece en el padrón municipal? | Consultarlo con el Ayuntamiento y comprobar los datos del inmueble antes de dar por hecho que queda exento |
| 5. ¿Tengo que pasar la ITE si he reformado recientemente mi vivienda? | Una reforma parcial de una vivienda no reinicia por sí sola el cómputo del edificio. Distinguirla de una rehabilitación integral |
| 6. ¿Quién presenta el informe en el Ayuntamiento? | La responsabilidad corresponde a la propiedad. Con autorización, ITELE prepara y presenta la documentación y entrega el justificante |

### ITE desfavorable

**Ruta** `/ite-desfavorable/` · **H1 del ZIP** «ITE desfavorable en León: qué significa y qué hacer»

**15.1 y 15.2 · Entender el resultado.** Explicar qué se debe corregir y dónde encontrarlo, con un enfoque orientado a soluciones. Evitar referencias alarmistas a demoliciones o a tener que abandonar la vivienda.

> El certificado indica si la ITE es favorable o desfavorable. El informe explica el estado del edificio, qué deficiencias se han detectado, qué actuaciones hacen falta y en qué plazo. Si hay medidas urgentes, se detallan por separado

**15.3 · Ejemplos de deficiencias.** Conservar la versión con seis imágenes realistas en WebP, con texto alternativo y una descripción comprensible. En escritorio se muestran tres por fila, en tableta dos y en móvil una.

| Tarjeta | Ejemplo descrito | Texto alternativo |
| --- | --- | --- |
| Fachadas y balcones | Grietas, desprendimientos de revestimientos, deterioro de cornisas o problemas en las barandillas de los balcones | Revestimiento agrietado y desprendido en el frente de un balcón |
| Tejados y cubiertas | Tejas deterioradas, filtraciones de agua, problemas de impermeabilización o canalones en mal estado | Teja de cerámica con una parte del borde rota |
| Estructura y cimentación | Fisuras, deformaciones o deterioro de elementos estructurales como pilares, vigas y forjados | Armadura expuesta en la esquina de un pilar de hormigón de un garaje |
| Humedades y filtraciones | Manchas de humedad en paredes y techos, entradas de agua en sótanos o problemas de condensación | Mancha de humedad y pintura levantada junto al techo de una habitación |
| Instalaciones y saneamiento | Fugas de agua, bajantes deterioradas o problemas en las redes de evacuación de aguas | Depósitos y marcas de goteo en la unión de una bajante |
| Elementos comunes | Escaleras deterioradas, pavimentos en mal estado, deficiencias en las barandillas o dificultades de acceso al edificio | Borde roto de un peldaño de terrazo en una escalera comunitaria |

> Imágenes generadas con IA con fines ilustrativos. No corresponden a inspecciones realizadas por ITELE

Aclarar que un desperfecto aislado no determina por sí solo el resultado de la inspección. El técnico valora el alcance y la gravedad dentro del conjunto del edificio.

**15.4 · Qué hacer.** Mantener el aviso sobre peligro inminente antes de los pasos. Remitir de inmediato a las indicaciones del técnico y a las medidas que correspondan. En León capital, la guía recoge la dirección técnica y la declaración responsable previa para las obras urgentes de eliminación del riesgo y el certificado técnico al finalizar.

1. **Revisa el informe.** Localiza los daños que ha detectado el técnico y pregúntale qué hay que reparar y por dónde conviene empezar
2. **Comprueba los plazos.** Anota cuándo se presentaron el informe y el certificado en el Ayuntamiento. Revisa también el calendario de obras del informe y las notificaciones que hayas recibido
3. **Planifica las reparaciones.** Pide presupuestos para los trabajos que indica el informe. Consulta con el técnico si necesitas un proyecto o dirección de obra
4. **Tramita los permisos.** Antes de empezar, comprueba si debes presentar una declaración responsable o solicitar una licencia. Si necesitas licencia, espera a que el Ayuntamiento la conceda
5. **Realiza las reparaciones.** Acuerda con la empresa un calendario que permita terminar los trabajos dentro del plazo indicado en el informe
6. **Acredita las reparaciones.** Cuando terminen las obras, pide a un técnico competente que compruebe los trabajos y emita el certificado. Después, preséntalo en el Ayuntamiento

**15.5 · Plazos para subsanar una ITE desfavorable en León.** Conservar este H2 y las tres tarjetas diferenciadas para León capital.

| Plazo | Qué hay que hacer | Desde cuándo se cuenta |
| --- | --- | --- |
| 3 meses como máximo | Solicitar licencia de obras o presentar la declaración responsable que corresponda | Desde la presentación del certificado y del informe de la ITE en el registro municipal |
| Según el informe | Ejecutar las reparaciones | Seguir el calendario de actuaciones, la urgencia indicada y los requerimientos del expediente |
| 1 mes | Presentar en el Ayuntamiento el certificado que acredita la correcta ejecución de las reparaciones | Desde la emisión de ese certificado |

**Mensaje destacado.** «Tienes tres meses para tramitar los permisos. Para saber cuándo deben terminar las obras, consulta el plazo de ejecución que figura en el informe».

**15.6 · Acreditación.** Explicar la comprobación de los trabajos por un técnico competente y la emisión del certificado. Si el informe inicial procede de otro profesional, distinguir entre revisarlo y poder certificar la subsanación. Confirmar con el técnico cuándo haría falta una nueva inspección.

**15.7 · Te ayudamos a resolver una ITE desfavorable.** Este es el título afirmativo elegido. La primera columna explica que se pueden revisar informes propios o de otros técnicos, ofrece presupuesto adaptado y contiene «Consultar mi caso». La segunda recoge revisión del informe, proyecto de reparación, dirección de obra, certificado de subsanación, gestiones administrativas y asesoramiento técnico. La oferta efectiva se ajustará a las atribuciones del profesional.

**15.8 · Normativa sobre la ITE en León.** Mantener enlaces oficiales y fecha de revisión en la ficha central. La fecha corresponde a la revisión del contenido y no debe cambiarse automáticamente con cada compilación.

**15.9 · Ocho preguntas en el orden acordado**

1. ¿Cuánto cuesta solucionar una ITE desfavorable?
2. ¿Quién paga las reparaciones de una ITE desfavorable?
3. ¿Qué pasa si no se realizan las reparaciones?
4. ¿Se puede vender un piso con la ITE desfavorable?
5. ¿Es necesario realizar un proyecto para las reparaciones?
6. ¿Podéis revisar una ITE realizada por otro técnico?
7. ¿Tengo que contratar las reparaciones con ITELE?
8. ¿Podéis encargaros de los trámites con el Ayuntamiento?

Conservar la libertad de elección con la frase «Puedes elegir libremente la empresa que realizará las reparaciones y contratar con nosotros únicamente los servicios técnicos que quieras».

**15.10 a 15.12.** Tras las preguntas, incluir contenidos relacionados, cierre específico y metadatos de la guía. El enlace de ayuda lleva a Contacto con «Necesito ayuda» y la pista sobre las deficiencias detectadas.

### Contenidos relacionados y cierres

| Página | Tres destinos de «También te puede interesar» | Cierre |
| --- | --- | --- |
| IEE | ITE en León, obligatoriedad, ITE desfavorable | Revisar el trámite y la documentación. «Solicitar presupuesto» con IEE seleccionado |
| Precio | ITE en León, obligatoriedad, ITE desfavorable | Ayuda para reunir datos y presupuesto gratuito. «Solicitar presupuesto» |
| Obligatoriedad | ITE en León, precio, ITE desfavorable | «Solicitar presupuesto» para ITE y «Consultar mi caso» para orientación |
| ITE desfavorable | ITE en León, obligatoriedad, precio | «¿Necesitas ayuda?» y «Hablemos de tu edificio». Acción «Consultar mi caso» |

Evitar enlaces a la propia página. El acceso a todas las preguntas se mantiene al final del bloque de preguntas frecuentes, separado de las tarjetas. Los canales directos continúan disponibles.

**Texto propuesto para el cierre de precio**

> Cuéntanos dónde se encuentra el edificio y qué características tiene. Si te falta algún dato, te ayudamos a conseguirlo. Preparamos un presupuesto gratuito y sin compromiso

**Texto propuesto para el cierre de obligatoriedad**

> Si tienes dudas sobre cuándo le toca pasar la ITE a tu edificio o has recibido una notificación del Ayuntamiento, podemos revisarla contigo y explicarte qué pasos debes seguir

**Texto de cierre de ITE desfavorable**

> Si has recibido una ITE desfavorable y tienes dudas sobre cómo proceder, podemos revisar tu informe y orientarte sobre los siguientes pasos

## Contacto y formulario

**Ruta** `/contacto/` · **H1** «Solicita información o presupuesto para tu ITE o IEE en León»

Comenzar con «Cuéntanos qué necesitas y te ayudaremos a resolver tus dudas o a preparar un presupuesto personalizado». Antes del formulario, mostrar «¿Prefieres hablar directamente con nosotros?» y, por este orden, **Llamar, WhatsApp y Enviar correo**. LinkedIn se mantiene en la cabecera, el pie y la ficha profesional.

### Entrada según procedencia

| Desde dónde llega | Selección inicial | Comportamiento |
| --- | --- | --- |
| Menú, pie o entrada directa | Ninguna | El usuario elige libremente el motivo |
| Presupuesto desde Inicio, Precio u Obligatoriedad | ITE | Pedir datos básicos del edificio |
| Presupuesto desde IEE | IEE | Pedir datos básicos y permitir explicar el trámite |
| «Necesito ayuda», consulta al profesional o consulta general | Necesito ayuda | Mostrar una ayuda abierta |
| «Consultar mi caso» desde ITE desfavorable | Necesito ayuda | «Cuéntanos qué deficiencias se han detectado o qué dudas tienes sobre el informe» |

Las opciones se pueden cambiar. La pista se adapta sin escribir sobre el mensaje del usuario. Mantener una única dirección canónica de Contacto, sin parámetros. En la guía de obligatoriedad queda por añadir la segunda acción diferenciada que se indicó en el cierre.

### Campos y aviso

| Campo | Tratamiento |
| --- | --- |
| ¿En qué podemos ayudarte? | Obligatorio. ITE, IEE o Necesito ayuda |
| Nombre y municipio | Obligatorios |
| Dirección del edificio | Opcional en el primer contacto |
| Teléfono y correo electrónico | Basta con uno válido. Si el usuario rellena ambos, se comprueban los dos |
| Cuéntanos tu caso | Opcional. Ayuda contextual, sin adjuntos en esta versión |
| Privacidad | Una sola casilla obligatoria y un aviso breve |
| Envío | «Enviar consulta» |

Conservar la disposición en una sola columna, las tres opciones de servicio y la alternativa de contacto directo. La política de privacidad se abre en una pestaña nueva para conservar los datos introducidos.

> Autorizo el tratamiento de mis datos para atender mi consulta

> Responsable: Abel Saña Reñones · Consulta tus derechos en la política de privacidad

El responsable se obtiene de la ficha común. La casilla se limita a atender la consulta.

### Respuestas al enviar

- **En curso.** Mostrar «Enviando consulta…» y bloquear el doble clic.
- **Recepción confirmada.** Sustituir el formulario por «Gracias por contactar con nosotros» y «Hemos recibido tu consulta y nos pondremos en contacto contigo lo antes posible».
- **Fallo confirmado.** «No hemos podido enviar tu consulta. Inténtalo de nuevo más tarde o contacta directamente con nosotros». Conservar los datos.
- **Sin confirmación.** «No hemos podido confirmar el envío. Es posible que hayamos recibido tu consulta. Si tienes dudas, puedes contactar directamente con nosotros». Evitar sugerir un reenvío automático.
- **Prueba.** «Modo de prueba. No se ha enviado ningún correo». Diferenciar este estado de una consulta real.

## Información legal y error 404

### Aviso legal y condiciones de uso

**Ruta** `/aviso-legal/` · **Bloque 17**

Se mantienen la identificación del titular y la información profesional, la finalidad de la página, las condiciones de uso, la seguridad y la protección de datos, el alcance orientativo de los contenidos, las cookies, los enlaces externos, la propiedad intelectual, la disponibilidad del sitio, la legislación aplicable, la jurisdicción y el contacto.

Las tres páginas legales comparten plantilla. La fecha de actualización se edita por separado para cada página. La cabecera de estas páginas prescinde del botón comercial. Mantener el NIF y el domicilio del titular únicamente en el aviso legal de la web compilada.

**Párrafo de descargas ya incorporado**

> Se permite la descarga, impresión y distribución gratuita de las guías publicadas por ITELE para uso informativo, siempre que se conserve su contenido íntegro y se respete su autoría.

El permiso ya está recogido. La generación de archivos PDF y sus botones de descarga son un desarrollo posterior.

### Privacidad

**Ruta** `/privacidad/` · **Bloque 18**

| Apartado | Contenido que debe conservarse |
| --- | --- |
| 18.1 · Responsable | Identidad, correo y enlace a los datos del aviso legal |
| 18.2 · Datos y procedencia | Contacto, inmueble, consulta, facturación, documentación técnica, datos de terceros, fotografías y navegación. Mencionar el formulario solo cuando esté disponible |
| 18.3 · Finalidades y bases | Distinguir consulta, presupuesto, contrato, facturación, coordinación de visitas y protección de la web. Sin publicidad sin autorización |
| 18.4 · Conservación | Tabla por tratamiento. Separar conservación de datos y vigencia comercial de la oferta |
| 18.5 · Destinatarios | Administraciones y profesionales que intervienen en el encargo. Identificar proveedores y diferencias de alojamiento entre producción y pruebas |
| 18.6 · Derechos | Acceso, rectificación, supresión, oposición, limitación, portabilidad, retirada del consentimiento, canal de ejercicio y reclamación ante la AEPD |
| 18.7 · Protección | Seguridad, acceso restringido a fotografías y documentos y confidencialidad |
| 18.8 · Actualizaciones | Informar de los cambios cuando corresponda y mostrar la fecha al final de la página |

**18.7 · ¿Cómo protegemos tus datos?**

> En ITELE aplicamos medidas de seguridad para proteger tus datos personales frente a pérdidas, alteraciones, accesos no autorizados y usos indebidos.
>
> Solo pueden acceder a la documentación técnica y a las fotografías de los inmuebles las personas autorizadas que las necesiten para realizar su trabajo. Todas ellas están sujetas al deber de confidencialidad.

**18.8 · Actualizaciones de esta política**

> Si cambia la forma en que tratamos tus datos o la normativa aplicable, actualizaremos esta política. Cuando corresponda, te informaremos de los cambios antes de aplicarlos.
>
> Puedes consultar la fecha de la última actualización al final de esta página.

**Lo confirmado.** Alojamiento previsto en un VPS Linux de OVHcloud. Se permite aportar documentación por correo electrónico y WhatsApp. La administración de la finca puede facilitar datos de contacto para coordinar accesos. Las fotografías del interior de las viviendas se reservan al encargo y quedan excluidas de la publicidad y la publicación.

**Lo pendiente.** Verificar región del VPS y copias, modalidad de Gmail y WhatsApp, ubicación y condiciones de almacenamiento, asesoría externa, programa de facturación y colaboradores. Para cada proveedor identificar datos, servicio, relación contractual y posibles transferencias internacionales. Que un proveedor aparezca en la plantilla no acredita que se hayan revisado sus condiciones.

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

### Cookies

**Ruta** `/cookies/` · **Bloque 19**

> Esta web no utiliza cookies de análisis ni de publicidad.
>
> Si abres un enlace a WhatsApp, LinkedIn u otro sitio externo, se aplicará la política de cookies de ese servicio.

Se mantiene un aviso breve. En las pruebas de navegación locales no se detectaron peticiones automáticas a servidores externos, cookies de la página ni datos en el almacenamiento local o de sesión del navegador. La decisión sobre el aviso de consentimiento se revisará en el dominio final y al incorporar cualquier herramienta nueva.

### Error 404

**Ruta** `/404.html` · **Bloque 20**

- Antetítulo «Error 404».
- Título «No encontramos esta página».
- Descripción «Puede que el enlace haya cambiado o que la página ya no esté disponible».
- Acciones «Volver al inicio», «Consultar guías» y «Contactar». Se apilan cuando hace falta en móvil.

Se comprobó la respuesta HTTP 404 en el servidor local de previsualización. Falta repetir la prueba con una ruta inexistente en el dominio definitivo.

## Consultas para el arquitecto técnico

Las siguientes anotaciones son internas. Mantener **REVISAR** al inicio de cada cuestión pendiente y trasladar únicamente la respuesta validada a la web.

### Visita, documentación y plazos

REVISAR · **¿Cuánto se tarda en realizar un IEE?** Confirmar el tiempo de visita, el de elaboración posterior y desde qué momento se cuenta. Borrador para contrastar con el técnico.

> La duración de la visita depende del tamaño del edificio, de las viviendas y locales que haya que inspeccionar y de los accesos. Después de la visita necesitamos unos días para preparar el informe. Antes de empezar te indicaremos una fecha estimada de entrega. Si tienes una fecha límite, dínoslo para comprobar si podemos ajustarnos a ella

REVISAR · **¿Cuánto dura la visita de la ITE?** Confirmar si puede darse una duración aproximada antes de concertarla y en qué casos hacen falta varias visitas.

REVISAR · **¿Cuánto se tarda en entregar el informe de ITE?** Confirmar si el plazo comienza al terminar la última visita o al recibir la documentación necesaria. Precisar qué se puede prometer si existe un requerimiento.

REVISAR · **¿Cómo se eligen las viviendas que hay que visitar?** Aclarar cómo se coordinan los accesos, qué alternativas admite el técnico y qué deja documentado cuando no puede revisar alguna zona.

REVISAR · **¿Puedo dejar las llaves o encargar el acceso a una persona de confianza?** Confirmar si hace falta que esté presente la propiedad, en qué condiciones puede delegar y qué autorización se requiere.

REVISAR · **¿Debe acompañar al técnico el presidente o el administrador?** Confirmar si basta con organizar previamente el acceso a los espacios comunes y a las viviendas seleccionadas.

### Presupuestos y alcance de los servicios

REVISAR · **10.2. ¿Qué factores determinan realmente el precio?** Validar el cálculo, los datos imprescindibles para presupuestar y las circunstancias que encarecen una inspección. Distinguir la información de primer contacto de la necesaria para calcular el importe.

REVISAR · **¿Cómo se detallan visitas, tasas y registro energético?** Comparar la web con una plantilla de presupuesto anonimizada. Verificar los conceptos incluidos, el coste adicional por causas ajenas al técnico, el IVA y los hitos de pago. Distinguir las tasas de la inspección de los costes de permisos de obras posteriores.

REVISAR · **¿Cuándo se puede reutilizar un certificado energético?** Confirmar vigencia, alcance del edificio, registro, aceptación para el trámite y aplicación del descuento. Comprobar la habilitación y el reparto de responsabilidades si interviene otro certificador.

REVISAR · **¿Qué servicios se ofrecen para cada tipo de inmueble?** Confirmar el alcance de las atribuciones y las posibles colaboraciones en edificios con usos distintos del residencial.

### Resultado desfavorable y obras

REVISAR · **15.6. ¿Hay que repetir la ITE tras las reparaciones?** Precisar cuándo basta con acreditar los trabajos, cuándo hay que volver al inmueble y cuándo se necesita otra inspección o documentación complementaria.

REVISAR · **¿Se puede certificar la subsanación si otro técnico hizo la ITE?** Está aceptado revisar el informe, orientar y ayudar con las gestiones. Confirmar por separado si cabe firmar el certificado y qué comprobaciones previas hacen falta.

REVISAR · **¿Qué reparaciones requieren proyecto?** Validar ejemplos, permisos y alcance profesional para redactar proyectos, asumir direcciones de obra o emitir certificados.

REVISAR · **¿Son representativas las seis imágenes?** Revisar daños, descripciones, textos alternativos y coherencia constructiva. Mantener su identificación como imágenes ilustrativas generadas con IA.

REVISAR · **¿Se puede ofrecer asistencia a juntas o valorar presupuestos de constructoras?** Son posibilidades futuras. Preparar un presupuesto para una junta sí está acordado. Asistir a ella o comparar ofertas de obra son servicios diferentes.

## Comprobaciones y publicación

### Mantenimiento y SEO

- La ficha común `src/data/itele.json` concentra marca, dominio, titular, profesión, año de inicio, colegiación, teléfono, correo, WhatsApp, LinkedIn, referencias oficiales y fechas. Un cambio debe reflejarse en navegación, textos, enlaces y metadatos. Los datos del envío real de correo se configuran aparte.
- Las preguntas se mantienen en `src/data/faq.json`, las tarjetas de guía en `src/data/navigation.ts` y los ejemplos ilustrados en `src/data/deficiencias.json`. La redacción de las guías está en `src/content/guias/`. El componente `src/components/Desfavorable.astro` contiene los plazos, los pasos y el título de ayuda que hay que corregir.
- Las siete páginas públicas del dominio propio son Inicio, IEE, Precio, Guías, Obligatoriedad, ITE desfavorable y Contacto. El mapa del sitio excluye las tres legales y la 404.
- La versión de GitHub Pages utiliza la base `/itele/`, lleva `noindex` y prescinde del sitemap. La marca `noindex` no restringe el acceso. Revisar la visibilidad de los datos del aviso legal antes de compartir el prototipo.
- El dominio propio utiliza la raíz `/`. Mantener una URL canónica por página, títulos y descripciones propios, migas de pan, metadatos sociales en español y datos estructurados acordes con el contenido visible. La guía desfavorable usa una imagen de las deficiencias al compartirla.

### Verificado con el proyecto entregado

- [x] Instalación limpia del ZIP con el archivo de dependencias y ocho pruebas automatizadas superadas.
- [x] Compilaciones de dominio propio y de GitHub Pages, con 11 páginas por destino y 7 URL en el sitemap de producción.
- [x] Enlaces internos, identificadores, anclas, imágenes, títulos, descripciones, URL canónicas y datos estructurados. NIF y domicilio visibles únicamente en el aviso legal de la web compilada.
- [x] Chromium a 320, 390, 575, 768, 820, 992, 1024 y 1366 píxeles de ancho. Sin desplazamiento horizontal y con los títulos, los comienzos de párrafo y los bordes de las tarjetas alineados en cada fila.
- [x] Menú móvil, navegación de tarjetas, búsqueda, resultados vacíos, borrado del filtro y apertura de preguntas.
- [x] Inicio, precio y obligatoriedad seleccionan ITE. El servicio IEE selecciona IEE. La guía desfavorable y el botón de ayuda seleccionan orientación. El menú y el acceso directo permiten elegir desde cero.
- [x] Solo teléfono, solo correo, validaciones, dirección opcional incluida en la petición, bloqueo del doble clic y conservación del contenido tras un error. Se simularon éxito, fallo, respuesta incierta y modo de prueba.
- [x] Una URL inexistente devuelve el estado 404 con el servidor local de previsualización. En Pages sin API siguen disponibles los tres canales directos.

### Antes de publicar

Repetir las pruebas después de integrar los cambios. En especial, revisar la selección de seis preguntas en Obligatoriedad, el orden de las ocho de ITE desfavorable, las dos acciones de contacto de Obligatoriedad y los enlaces a ambos padrones.

| Responsable | Cómo cerrar la comprobación |
| --- | --- |
| Arquitecto técnico | Resolver las cuestiones marcadas, contrastar el presupuesto y revisar la terminología de la visita, los servicios y la subsanación |
| Contenidos | Aplicar la primera lista y repetir la comparación contra el informe. Revisar las preguntas compartidas, su orden por página, la visibilidad de los contactos y las tarjetas en móvil |
| Responsable de ITELE | Confirmar titular, colegiación, dominio, teléfono, WhatsApp, correo, LinkedIn y titularidad de los perfiles. Revisar que no se publican notas internas |
| Asesoría y responsable de privacidad | Contrastar finalidades, bases, proveedores, información a vecinos, conservación, medidas de seguridad, textos legales y aviso del formulario |
| Desarrollo | Conectar el formulario a la API, validar en servidor, evitar duplicados, limitar abuso y verificar correos reales. Comprobar la dirección opcional y el caso de teléfono sin correo |
| Servidor | Verificar HTTPS, redirecciones, raíz, enlaces, estado 404, registros del VPS, copias, restauración, cookies y peticiones externas reales |
| SEO | Revisar las siete URL canónicas, robots, sitemap, indexación y resultados compartidos. Confirmar que el entorno de pruebas continúa separado de producción |
| Seguimiento | Revisar el padrón anual, las referencias municipales, las posibles rectificaciones y la normativa. Actualizar las fechas editoriales solo después de comprobar el contenido |

**Envío de consultas.** El proyecto Astro incluye la interfaz y la petición a `/api/contact`. En local se reenvía al servicio del puerto 3001. En GitHub Pages, sin una API HTTPS configurada, se muestran los tres canales directos. El envío al buzón, la protección del servidor y la configuración del VPS no se han probado en producción.

## Desarrollos futuros

### Herramientas para clientes

1. **Guías descargables en PDF.** Generar los PDF a partir del mismo contenido que la web, con diseño de ITELE, fecha de revisión, fuentes, contacto y código QR a la página correspondiente. Actualizar ambas versiones juntas. Permitir descarga gratuita, impresión y distribución sin pedir datos.
2. **Buscador del padrón.** Comenzar por León capital. Permitir buscar calle y número, mostrar el ejercicio y la fuente municipal y orientar sobre posibles errores o direcciones no encontradas. Prever actualizaciones anuales.
3. **Consulta de obligatoriedad.** Combinar los datos del inmueble, la última inspección, posibles rehabilitaciones y la normativa local. Indicar cuándo la información es insuficiente. Diferenciar la orientación inicial de la consulta del padrón oficial.
4. **Ejemplos reales de presupuestos, opción C.** Se aplazaron por falta de datos. Recopilar casos anonimizados que representen distintos edificios y mostrar qué incluyen, visitas, impuestos y exclusiones.
5. **Calculadora orientativa.** Validar primero la fórmula y los supuestos con el profesional. Mantener el presupuesto personalizado para los casos que requieran una valoración específica.
6. **Control de fuentes.** Automatizar la detección de enlaces rotos, revisar los cambios normativos y mantener sincronizadas fuentes y fechas en las páginas y en los futuros PDF.

### Comunidades y administradores

- Valorar una página específica para administradores de fincas, con solicitud conjunta de varios edificios y presupuestos separados. El servicio de solicitar varios presupuestos puede ofrecerse ya por los canales actuales.
- Probar el seguimiento de vencimientos con administradores antes de desarrollar un área de gestión de edificios, presupuestos, visitas e informes.
- Estudiar una vía segura para aportar informes, con límites de acceso, tamaño, formato y conservación. El formulario inicial sigue sin adjuntos.
- Valorar contenidos o páginas propias de asesoramiento técnico, revisión de ITE desfavorables, proyectos de reparación, dirección de obra y certificados de subsanación, únicamente con servicios y atribuciones confirmados.
- Explorar la asistencia a juntas y la valoración de presupuestos de constructoras tras confirmarlo con el técnico.

### Contenidos y posicionamiento

- Preparación de la visita y elementos que se revisan.
- Diferencias entre ITE, IEE y certificado de eficiencia energética.
- Qué ocurre si no se pasa la ITE o si no se subsanan las deficiencias.
- Compraventa de una vivienda con una ITE desfavorable.
- Derramas y reparto de gastos en una comunidad de propietarios.
- Estudiar otras páginas municipales según demanda, cobertura efectiva y normativa propia. Mantener la portada como referencia de ITE en León.
- Medir consultas de búsqueda y rendimiento en Search Console tras publicar. Revisar la arquitectura según los datos. Mantener separada la decisión sobre analítica web y cookies.
- Incorporar casos reales solo con material adecuado y autorización para el uso previsto. Las fotografías del interior de las viviendas tomadas para un encargo no se utilizarán en publicidad.

## Fuentes oficiales

Los padrones de los dos ejercicios están vinculados en [Padrones y ámbito provincial](#padrones-y-ámbito-provincial). El resto de referencias se agrupa por tema para facilitar revisiones futuras.

**Edificios, ámbito territorial e impuestos**

- [Ayuntamiento de León · Ordenanza de ITE, artículos 5, 6, 10, 12, 14, 15, 17 y 18](https://www.aytoleon.es/es/tu-ayuntamiento/corporaci%C3%B3n/secretaria/Ordenanzas%20Generales/20251201%20Ordenanza%20de%20la%20Inspecci%C3%B3n%20T%C3%A9cnica%20de%20Edificos.pdf)
- [Ayuntamiento de León · Padrones y trámites de ITE](https://www.aytoleon.es/es/necesito/Paginas/ite.aspx)
- [Ley de Urbanismo de Castilla y León · Artículo 110](https://www.boe.es/buscar/act.php?id=BOE-A-1999-12599#a110)
- [Reglamento de Urbanismo de Castilla y León · Artículo 315 bis](https://www.boe.es/biblioteca_juridica/codigos/pdf/075_Codigo_de_Urbanismo_de_Castilla_y_Leon.pdf#page=262)
- [Ley 9/2014 de Castilla y León · Anexo, áreas funcionales estables de León y Ponferrada](https://www.boe.es/buscar/act.php?id=BOE-A-2014-13305)
- [Ley de Suelo y Rehabilitación Urbana · Artículo 29](https://www.boe.es/buscar/act.php?id=BOE-A-2015-11723#a29)
- [Agencia Tributaria · Tipos de IVA](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-04-sujetos-pasivos-repercusion-impositivo/tipo-impositivo.html)

**Privacidad, seguridad y cookies**

- [RGPD · Artículos 5, 6, 12 a 14 y 32](https://www.boe.es/doue/2016/119/L00001-00088.pdf)
- [Ley Orgánica 3/2018 · Confidencialidad, información y bloqueo](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [Ley 34/2002 · Artículo 22.2](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [AEPD · Guía sobre el uso de las cookies](https://www.aepd.es/guias/guia-cookies.pdf)
- [AEPD · Seguridad de los tratamientos](https://www.aepd.es/derechos-y-deberes/medidas-de-cumplimiento/seguridad-de-los-tratamientos)

REVISAR · **Aplicación de la ITE como IEE.** El artículo 17 de la ordenanza municipal recoge los efectos de la ITE realizada conforme a su título II y remite al artículo 29.2 del texto refundido estatal. El texto consolidado del BOE identifica como anulados los apartados 2 a 6. Fundamentar la explicación local en la ordenanza, verificar el contenido del informe y comprobar los requisitos del trámite concreto. Evitar prometer una equivalencia universal.

## Preguntas y respuestas del ZIP

**Anexo de contraste.** Estas son las 41 preguntas distintas de la compilación revisada, agrupadas como en el buscador. Las respuestas reflejan lo que figura en el ZIP, incluidas las que aún requieren validación. Para implementar las decisiones finales, prevalecen las correcciones y el orden de los apartados anteriores.

Todas aparecen en Guías. En cada entrada se indican las páginas adicionales donde se reutiliza. Al editar una respuesta compartida, comprobar todas sus apariciones.

| Categoría del buscador | Preguntas |
| --- | --- |
| [Obligaciones y plazos](#obligaciones-y-plazos-en-el-buscador) | 6 |
| [La inspección y el informe](#la-inspección-y-el-informe-en-el-buscador) | 7 |
| [Preparación de la visita](#preparación-de-la-visita-en-el-buscador) | 3 |
| [Precios y contratación](#precios-y-contratación-en-el-buscador) | 8 |
| [Resultados y reparaciones](#resultados-y-reparaciones-en-el-buscador) | 11 |
| [Informe de Evaluación de Edificios](#informe-de-evaluación-de-edificios-en-el-buscador) | 6 |
| **Total** | **41** |

### Obligaciones y plazos en el buscador

**1. ¿Cómo sé si mi edificio tiene que pasar la ITE?**  
*También en Inicio, Obligatoriedad*

En León capital, si tu edificio cumple 40 años este año, le toca pasar la primera ITE el año que viene. Después, cuando se cumplan diez años desde la última inspección, tendrás el año siguiente para volver a pasarla. Puedes comprobarlo en el padrón del Ayuntamiento

**2. ¿Es obligatoria la ITE en todos los municipios de León?**  
*También en Obligatoriedad*

La ley estatal no fija un número de habitantes que, por sí solo, obligue a pasar la ITE en toda España. En Castilla y León cuentan la población, la pertenencia a un área funcional estable, el planeamiento urbanístico y el uso del inmueble. Comprueba también la ordenanza y los posibles requerimientos de tu ayuntamiento

**3. ¿Debo esperar a recibir una carta del Ayuntamiento?**  
*También en Obligatoriedad*

En León capital, la publicación del padrón tiene efectos de notificación. Comprueba el año de inspección que indica el padrón aunque no hayas recibido una carta

**4. ¿Una reforma cambia la fecha de la primera ITE?**  
*También en Obligatoriedad*

Una rehabilitación integral o total que cumpla los requisitos puede reiniciar el cómputo desde la fecha en que terminó. Una reforma parcial de una vivienda no cambia por sí sola el calendario del edificio

**5. ¿Quién se encarga de contratar la ITE?**  
*También en Obligatoriedad*

La obligación corresponde a los propietarios. En un edificio con varias viviendas, la comunidad puede encargar la inspección y coordinar la visita a través de la presidencia o la administración de la finca

**6. ¿Qué hago si ya ha pasado el plazo?**  
*También en Obligatoriedad*

Consulta el estado del expediente municipal y comprueba si hay algún requerimiento con una fecha límite. Podemos revisar contigo la notificación para organizar la inspección

### La inspección y el informe en el buscador

**7. ¿Realizáis inspecciones fuera de León capital?**  
*También en Inicio*

Sí. Trabajamos en León capital y en toda la provincia. Indícanos el municipio y el tipo de edificio para comprobar qué requisitos se aplican en tu caso

**8. ¿Cuánto dura la inspección?**  
*Solo en Guías*

Depende del tamaño y la distribución del edificio y de los accesos que haya que coordinar. Al preparar el presupuesto te indicamos las visitas previstas y acordamos contigo las fechas

**9. ¿Puede servir una ITE como IEE?**  
*También en IEE*

En León capital, la ITE que cumple el título II de la ordenanza municipal tiene efectos de IEE porque también aborda la accesibilidad y la eficiencia energética. Si ya tienes una ITE, revisamos contigo si sirve para el trámite que te han pedido

**10. ¿Presentáis el informe en el Ayuntamiento?**  
*También en Obligatoriedad*

Sí. Preparamos la documentación y, con tu autorización, la presentamos en tu nombre. En León capital el certificado y el informe se presentan por vía electrónica dentro del mes siguiente a su emisión

**11. ¿Qué parte del edificio se revisa en León capital?**  
*Solo en Guías*

La inspección es visual. En León capital hay que revisar al menos el 50 % de la superficie construida total. Ese mínimo se aplica también por separado a la planta baja, a la planta bajo cubierta y a cada planta bajo rasante. Si no se puede alcanzar, el técnico debe justificarlo en el informe. Se mide la superficie inspeccionada, no la cantidad de viviendas

**12. ¿Realizáis informes para todo tipo de edificios?**  
*Solo en Guías*

Sí. Trabajamos con viviendas unifamiliares, bloques de viviendas y edificios de otros usos en León capital y provincia

**13. ¿Cuánto se tarda en entregar el informe de la ITE?**  
*Solo en Guías*

Antes de organizar las visitas te indicamos el plazo estimado de entrega. Si tienes una fecha límite, avísanos al pedir presupuesto para comprobar si podemos ajustarnos a ella

### Preparación de la visita en el buscador

**14. ¿Es necesario entrar en todas las viviendas?**  
*También en Inicio, Obligatoriedad*

No es necesario entrar en todas las viviendas. El técnico determina qué zonas hay que revisar para valorar el estado del edificio. Antes de la visita acordamos los accesos con la comunidad

**15. ¿Qué documentación necesito para solicitar un presupuesto de ITE?**  
*También en Inicio*

Para empezar, indícanos la dirección, el municipio y cuántas plantas, viviendas y locales tiene el edificio. Si tienes una notificación del Ayuntamiento o un informe anterior, puede ser útil. Te ayudamos a reunir la información que te falte

**16. ¿Qué pasa si un vecino no puede estar durante la visita?**  
*También en Precio*

Avísanos con antelación para buscar otra forma de organizar el acceso. Si por causas ajenas al técnico hace falta una visita adicional, se aplica el importe indicado en el presupuesto

### Precios y contratación en el buscador

**17. ¿Cuánto cuesta pasar la ITE en León?**  
*También en Inicio, Precio*

El precio depende principalmente del tamaño y del tipo de edificio. Por ejemplo, inspeccionar una vivienda unifamiliar de pequeñas dimensiones resulta más económico que inspeccionar un bloque de viviendas con varios portales y garajes

**18. ¿Pedir presupuesto tiene algún coste?**  
*También en Precio*

El presupuesto es gratuito y sin compromiso. Antes de decidir, podrás consultar los trabajos incluidos y el importe total

**19. ¿Basta con la dirección para pedir presupuesto?**  
*También en Precio*

Puedes escribirnos con los datos que tengas. Para calcular el importe también necesitamos conocer las características del edificio, como el número de plantas, viviendas y locales

**20. ¿Cuántas visitas incluye el presupuesto?**  
*También en Precio*

Depende del edificio. Antes de empezar te indicamos las visitas incluidas y cuánto costaría una visita adicional si fuera necesaria por causas ajenas al técnico

**21. ¿Cuánto tiempo es válido el presupuesto?**  
*También en Precio*

El presupuesto tiene una validez de seis meses desde su emisión

**22. ¿El presupuesto incluye el IVA y las tasas?**  
*También en Precio*

Sí. El presupuesto detalla los honorarios, el IVA del 21 % desglosado, las tasas municipales que correspondan a la ITE, las del registro energético y el importe total

**23. ¿Cuándo se paga la inspección?**  
*También en Precio*

La mitad tras la visita y la otra mitad al entregar el informe

**24. Si la ITE resulta desfavorable, ¿qué gastos puedo tener?**  
*También en Precio*

El presupuesto de la inspección cubre la visita, el informe y los trámites acordados. Las reparaciones y los servicios técnicos posteriores se valoran por separado según las deficiencias detectadas

### Resultados y reparaciones en el buscador

**25. ¿Qué ocurre si la ITE es desfavorable?**  
*También en Inicio*

El técnico ha encontrado deficiencias que hay que corregir. En el informe verás dónde están, qué actuaciones recomienda y qué plazo tienes para llevarlas a cabo

**26. ¿Qué tengo que hacer si mi ITE es desfavorable?**  
*También en Inicio*

Comprueba si el informe indica alguna medida urgente. Después, revisa las reparaciones necesarias y los plazos. Cuando terminen los trabajos, habrá que acreditar que se han corregido las deficiencias

**27. ¿Qué hago si la ITE es favorable?**  
*Solo en Guías*

Conserva el certificado, el informe y el justificante de presentación. Anota la fecha de la inspección para calcular cuándo corresponde la siguiente revisión

**28. ¿Cuánto cuesta solucionar una ITE desfavorable?**  
*También en ITE desfavorable*

El coste depende de las deficiencias detectadas, las reparaciones necesarias y los servicios técnicos que requiera la intervención. Podemos revisar tu informe y orientarte sobre los trabajos que necesitas

**29. ¿Quién paga las reparaciones de una ITE desfavorable?**  
*También en ITE desfavorable*

Si afectan a elementos comunes, como la fachada o la cubierta, los propietarios suelen asumir el coste según su cuota de participación o el reparto establecido. Si afectan a elementos privativos, el coste puede corresponder al propietario de la vivienda o local

**30. ¿Qué pasa si no se realizan las reparaciones?**  
*También en ITE desfavorable*

El Ayuntamiento puede requerir a los propietarios que realicen las reparaciones. Si se incumple la orden, puede ejecutar los trabajos por cuenta de los propietarios. También pueden aplicarse sanciones según el incumplimiento

**31. ¿Se puede vender un piso con la ITE desfavorable?**  
*También en ITE desfavorable*

Sí. Una ITE desfavorable no impide por sí sola la compraventa. Informa al comprador sobre las deficiencias, las reparaciones pendientes y las posibles derramas de la comunidad y entrégale la documentación correspondiente

**32. ¿Podéis revisar una ITE realizada por otro técnico?**  
*También en ITE desfavorable*

Sí. Revisamos informes de otros profesionales, te explicamos las deficiencias y valoramos los siguientes pasos

**33. ¿Tengo que contratar las reparaciones con ITELE?**  
*También en ITE desfavorable, Precio*

No. Puedes elegir libremente la empresa que realizará las reparaciones y contratar con nosotros únicamente los servicios técnicos que quieras

**34. ¿Es necesario realizar un proyecto para las reparaciones?**  
*También en ITE desfavorable*

Depende de la intervención. Antes de contratar las obras, consulta con el técnico qué documentación y permisos corresponden a los trabajos previstos

**35. ¿Podéis encargaros de los trámites con el Ayuntamiento?**  
*También en ITE desfavorable*

Sí. Podemos ayudarte a preparar la documentación y realizar las gestiones administrativas relacionadas con la subsanación de las deficiencias

### Informe de Evaluación de Edificios en el buscador

**36. ¿Qué diferencia hay entre una ITE y un IEE?**  
*También en Inicio, IEE*

La ITE es una inspección periódica del edificio. El IEE recoge su estado de conservación, la accesibilidad y la eficiencia energética. En León capital, la ITE realizada conforme a la ordenanza municipal también evalúa esos tres aspectos y puede servir como IEE

**37. ¿Cuánto cuesta un IEE?**  
*También en IEE*

Valoramos la superficie, los usos, la distribución y los accesos. Te entregamos un presupuesto personalizado con el detalle de los trabajos y el importe total

**38. ¿Cuánto se tarda en realizar un IEE?**  
*También en IEE*

El plazo depende del edificio y de los accesos que haya que coordinar. Al preparar el presupuesto te indicaremos cuándo podemos visitar el inmueble y entregar el informe. Si tienes una fecha límite, dínoslo al contactar

**39. ¿Incluye la certificación energética?**  
*También en IEE, Precio*

Sí. Incluimos la certificación energética, su registro y las tasas correspondientes. Si ya tienes un certificado vigente de todo el edificio y podemos utilizarlo, descontamos el coste de elaborarlo

**40. ¿Os encargáis de presentar el IEE?**  
*También en IEE*

Sí. Preparamos la documentación y, con tu autorización, la presentamos ante la administración correspondiente

**41. ¿Qué documentación necesito para solicitar un IEE?**  
*También en IEE*

Si tienes una notificación, un certificado energético o un informe anterior, podemos revisarlos contigo. Te ayudamos a identificar qué documentación necesitas para tu trámite y dónde conseguirla

## Títulos y descripciones del ZIP

Se recogen los metadatos de la compilación para el dominio propio. La versión de pruebas sin formulario adapta la descripción de Contacto a los canales disponibles.

| Ruta | Título de la página | Descripción |
| --- | --- | --- |
| `/` | ITE en León \| Inspección Técnica de Edificios · ITELE | Realizamos la ITE en León capital y provincia. Visitamos el edificio, te explicamos el informe y lo presentamos en el Ayuntamiento. Solicita presupuesto. |
| `/iee-leon/` | IEE en León \| Informe de Evaluación de Edificios · ITELE | Solicita un IEE en León. Evaluamos la conservación, la accesibilidad y la eficiencia energética del edificio y nos encargamos de presentar el informe. |
| `/precio-ite-leon/` | Precio de la ITE en León \| Presupuesto personalizado · ITELE | Consulta qué influye en el precio de una ITE en León, qué visitas y trámites incluye el presupuesto, cómo se paga y qué datos necesitas para solicitarlo. |
| `/guias/` | Guías y preguntas frecuentes sobre la ITE en León \| ITELE | Busca tu duda sobre plazos, precios, visitas, documentación y resultados de la ITE o el IEE en León. |
| `/ite-leon-obligatoria/` | ¿Cuándo es obligatoria la ITE en León? \| Plazos y normativa | Comprueba cuándo corresponde la primera ITE en León capital, cada cuánto se repite y dónde consultar el padrón municipal. |
| `/ite-desfavorable/` | ITE desfavorable en León \| Qué hacer y cómo solucionarlo | ¿Has recibido una ITE desfavorable en León? Descubre qué pasos debes seguir, qué plazos tienes y cómo acreditar las reparaciones ante el Ayuntamiento. |
| `/contacto/` | Contacto y presupuesto de ITE e IEE en León \| ITELE | Solicita información o presupuesto para tu ITE o IEE en León capital y provincia. Contacta con nosotros por teléfono, WhatsApp, correo electrónico o formulario. |
| `/aviso-legal/` | Aviso legal \| ITELE | Identificación del titular y condiciones de uso de ITELE. |
| `/privacidad/` | Política de privacidad \| ITELE | Conoce cómo trata ITELE tus datos personales, con quién los comparte y cómo ejercer tus derechos. |
| `/cookies/` | Política de cookies \| ITELE | Información sobre el uso de cookies en ITELE y los enlaces a servicios externos. |
| `/404.html` | Página no encontrada \| ITELE | La página solicitada no existe. |

[Volver al índice](#índice)
