# Plan de Google Ads

**Web:** https://tantraparaparejas.com
**Fecha:** 2 de diciembre de 2026
**Estado:** planificación. No hay cuenta creada ni campaña activa; nada de este documento se ha ejecutado.

**Objetivo del piloto:** llenar las 8 plazas del taller mensual de parejas y abrir conversaciones para terapia de vínculo online, sabiendo cuánto cuesta cada conversación y cada reserva.

---

## 1. Punto de partida

Quedan dos frentes abiertos en el plan general: las fotos reales del espacio y Google Ads. Ads es el siguiente porque es el único que depende de decisiones tuyas y no del calendario.

Lo que ya juega a favor:

| Pieza | Estado |
|---|---|
| Páginas de destino (`/talleres`, `/sesiones`, `/reservar`) | Publicadas, con precio, fechas, dirección y consentimiento. |
| Páginas legales | Publicadas. Google las exige para aprobar la cuenta. |
| GA4 con banner de consentimiento | Activo, con eventos `click_whatsapp` y `generate_lead` en el código. |
| Ficha de Google con categorías, servicios y eventos | Publicada. Permite activar los recursos de ubicación en Ads. |
| Crédito promocional de 400 € | **Sin reclamar.** Es el primer paso y solo puedes hacerlo tú. |

---

## 2. Antes de gastar un euro

| # | Requisito | Estado | Quién | Tiempo |
|---|---|---|---|---|
| 1 | Reclamar el crédito de 400 € desde la ficha de Google | Pendiente | Tú | 2 min |
| 2 | Leer las condiciones de la promoción (gasto mínimo, plazo, caducidad) | Pendiente | Tú | 5 min |
| 3 | Facturación: tarjeta, moneda EUR, país España, zona horaria Madrid | Pendiente | Tú | 5 min |
| 4 | Vincular GA4 con Google Ads | Pendiente | Yo, con tu sesión | 5 min |
| 5 | Marcar `generate_lead` y `click_whatsapp` como eventos clave en GA4 e importarlos | Pendiente | Yo | 10 min |
| 6 | Vincular la ficha de Google a la cuenta de Ads (recursos de ubicación) | Pendiente | Yo | 5 min |
| 7 | Número de teléfono y horario para el recurso de llamada | Decisión tuya | Tú | — |
| 8 | Consent Mode v2 antes de lanzar | Decisión tuya (ver §8) | Yo | 1 h |

**Sobre el crédito:** las condiciones cambian con cada promoción y solo se ven al reclamarlo. En la práctica suelen pedir gastar un importe equivalente en 60 días desde la creación de la cuenta y el crédito caduca a los pocos meses. Antes de aceptar, apunta tres datos: importe a gastar, plazo y fecha de caducidad del saldo. Todo el calendario de §6 se ajusta a esos tres números.

---

## 3. Configuración de la cuenta

- **Modo experto**, no campañas inteligentes. Las campañas automáticas gastan el presupuesto en redes que no interesan y no dejan ver los términos de búsqueda.
- Una sola cuenta, con dos campañas activas al principio y una tercera de marca a partir de la semana 3.
- **Ubicación: presencia física**, no «presencia o interés». Sin esto, el presupuesto de Barcelona se gasta en gente de fuera que busca «tantra en Barcelona» para un viaje.
- **Idioma: español.** La web no tiene versión en catalán, así que anunciarse en catalán manda a la gente a una página en castellano.
- **Autoetiquetado activado** (parámetro `gclid`), para que GA4 sepa qué visitas vienen del anuncio.
- **Seguimiento de conversiones mejorado**: usar el correo del formulario, cifrado por Google, para atribuir conversiones que el consentimiento recorta. Requiere aceptar la cláusula de datos del cliente en la cuenta.
- Sin socios ni red de display en la fase 1. Solo búsqueda.

---

## 4. Estructura de campañas

### Fase 1 (semanas 1 a 3)

| Campaña | Red | Ubicación | Presupuesto | Destino | Grupos de anuncios |
|---|---|---|---|---|---|
| Talleres Barcelona | Búsqueda | Barcelona + 25 km | 6 €/día | `/talleres` | Taller para parejas · Clase de tantra |
| Vínculo online | Búsqueda | España | 5 €/día | `/sesiones` | Terapia de pareja online |

### Fase 2 (a partir de la semana 3, solo si la fase 1 tiene conversiones)

| Campaña | Red | Ubicación | Presupuesto | Destino |
|---|---|---|---|---|
| Marca | Búsqueda | España | 1 €/día | `/` |
| Taller · genérico | Búsqueda | España | 4 €/día | `/talleres` |

La campaña de marca existe para no perder a quien busca «tantra para parejas barcelona» o «ado melera» y acaba en otra web. Con 1 €/día basta: casi siempre gana el resultado orgánico y el anuncio cuesta céntimos.

**«Masaje tántrico» no entra en el piloto.** Es la palabra que más riesgo tiene de rechazo por política y la que peor encaja con el objetivo de llenar talleres de pareja. Se prueba más adelante, con la cuenta ya con historial.

---

## 5. Palabras clave

Borrador de partida. Los volúmenes se leen en el Planificador de palabras clave en cuanto exista la cuenta: si una palabra tiene menos de 30 búsquedas al mes en España, no aguanta una campaña propia.

### Talleres Barcelona

| Palabra | Concordancia | Nota |
|---|---|---|
| taller de tantra para parejas barcelona | Exacta | La más específica; debe ser la que mejor convierta. |
| clases de tantra para parejas barcelona | Exacta | Variante natural de búsqueda. |
| taller para parejas barcelona | Frase | Más amplia, compite con planes de ocio. |
| talleres para parejas barcelona | Frase | Plural, mismo grupo. |
| clase de tantra barcelona | Frase | Sin «parejas»: puede traer gente sola. |

### Vínculo online

| Palabra | Concordancia | Nota |
|---|---|---|
| terapia de pareja online | Exacta | Alta competencia con clínicas de psicología. |
| terapia de vinculo pareja | Frase | Coincide con el nombre que usas en la web. |
| terapia de pareja barcelona | Frase | Aquí compites con despachos con muchos más recursos. |

### Negativas desde el día uno

`gratis`, `gratuito`, `curso`, `formación`, `certificado`, `titulación`, `profesor`, `pdf`, `libro`, `descargar`, `vídeo`, `youtube`, `opiniones`, `empleo`, `trabajo`, `qué es`, `significado`, `historia`, `swinger`, `orgía`, `intercambio de parejas`, `escort`, `prostitución`, `masaje erótico`, `relax`, `final feliz`, `tantra masaje`, `masajista barcelona`.

Las de intención informacional («qué es», «significado», «historia») van a negativas porque para eso están los artículos, que no cuestan dinero. El artículo 1 ya ocupa esa búsqueda.

---

## 6. Presupuesto y calendario

Diciembre es mal mes para vender un taller de pareja: la gente cierra el año, no abre un plan nuevo. La propuesta es usar diciembre como prueba real y escalar en enero.

| Tramo | Fechas | Presupuesto | Gasto acumulado | Qué se hace |
|---|---|---|---|---|
| Montaje | 3-8 dic | 0 € | 0 € | Cuenta, conversiones, palabras clave, anuncios en borrador. |
| Prueba | 9-15 dic | 8 €/día | ~50 € | Lanzar las dos campañas. Objetivo: que la clase del 16 dic reciba alguna reserva y ver los términos reales. |
| Ajuste | 16-31 dic | 10 €/día | ~210 € | Depurar negativas, pausar grupos sin conversión, escribir los anuncios definitivos. |
| Enero | 1-15 ene | 10 €/día | ~360 € | Empujar la clase del 20 de enero, que sí tiene mercado. |
| Crédito | mediados ene - feb | 10 €/día | 400 € propios + 400 € de crédito | El crédito cubre unas seis semanas más al mismo ritmo. |

Con 10 €/día salen unos 300 € al mes. Si el clic medio está en 0,70-1,00 €, son entre 10 y 14 clics al día. Es poco: no da para optimizar por machine learning, así que la primera fase se gestiona a mano, mirando términos de búsqueda y ajustando pujas.

**Techo de gasto:** 400 € propios. El crédito no cambia la decisión de seguir o parar; solo alarga la prueba.

---

## 7. Anuncios: qué decir y qué no

Los textos se escriben más adelante, con tu documento de estilo y tu visto bueno. Lo que sí queda fijado ahora son los ángulos y los límites:

- **Ángulos que funcionan con esta oferta:** dos horas, un miércoles al mes, Casa Lazar a dos minutos de Bogatell, ocho parejas como máximo, 40 € por pareja, no hace falta experiencia, sin desnudez, espacio LGTBIQ+ afirmativo.
- **Lo que no puede aparecer:** cualquier término sexual explícito, promesas de resultados («mejora tu vida sexual»), lenguaje sanitario («cura», «trata», «trastorno») y precio en el nombre o la descripción del anuncio según las reglas de la ficha.
- **Formato:** tres anuncios responsive por grupo, con quince títulos y cuatro descripciones cada uno. Solo se fija un título cuando el mensaje lo exige; fijar demasiados títulos hunde la puntuación del anuncio.
- **Fechas:** los anuncios dicen «clase mensual, tercer miércoles» y no una fecha concreta; la fecha viva está en `/talleres`. Así no hay que reescribir anuncios cada mes.
- **Recursos:** enlaces de sitio a `/talleres`, `/sesiones`, `/espacio` y al artículo 5; textos destacados («máx. 8 parejas», «2 h», «sin experiencia previa»); fragmentos estructurados con el tipo de taller; ubicación y llamada si aceptas el número.

---

## 8. Medición

**Conversiones**

- Principal: `generate_lead` (envío del formulario de `/reservar`).
- Secundarias: `click_whatsapp` y, si se activa, `click_tel`.
- Una reserva confirmada no la ve Google: el formulario pide datos y la confirmación se cierra por WhatsApp. Por eso el número que manda es **coste por conversación**, no coste por conversión.

**El problema del consentimiento**

Hoy la etiqueta de GA4 no se carga hasta que la persona acepta cookies. Es lo correcto legalmente, pero significa que las visitas de quien rechaza no existen para Ads. Dos consecuencias:

1. Google Ads mostrará más clics que sesiones en GA4. No es un error de medición, es el consentimiento.
2. Las conversiones de esa gente no se atribuyen, así que el coste real por conversación es más alto que el que enseña la plataforma.

La solución es **Consent Mode v2**: cargar la etiqueta con todo denegado por defecto y dejar que Google haga pings sin cookies, lo que le permite modelar las conversiones perdidas. Es un cambio de una hora en `analytics.service.ts` y conviene hacerlo antes de lanzar, no después.

**Umbrales de decisión**

| Situación | Qué se hace |
|---|---|
| Un grupo lleva 40 € y cero conversaciones | Revisar términos de búsqueda y añadir negativas. |
| Un grupo lleva 60 € y cero conversaciones | Pausarlo y mover el presupuesto al que sí convierte. |
| Coste por conversación del taller por encima de 25 € | Revisar palabra y anuncio antes de subir presupuesto. |
| CTR por debajo del 2 % | El anuncio no encaja con la búsqueda: reescribir títulos. |
| Una reserva se cierra a más de 4 conversaciones | El problema está en la respuesta de WhatsApp, no en el anuncio. |

**Cadencia:** términos de búsqueda cada tres días durante las tres primeras semanas, después semanal. Informe quincenal con gasto, conversaciones, coste por conversación y reservas cerradas.

---

## 9. Riesgos

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Rechazo de anuncios por contenido sexual | Media | Lenguaje neutro, imágenes de la web (ilustraciones), nada de «masaje» en la fase 1. |
| Volumen muy bajo en Barcelona | Alta | La campaña de vínculo cubre toda España desde el primer día. |
| Diciembre sin tracción | Alta | Diciembre se trata como prueba; el presupuesto real se juega en enero. |
| Crédito que caduca sin usarse | Media | Calendario de §6 atado a las condiciones reales de la promoción. |
| Conversaciones de WhatsApp que se enfrían | Media | Responder en menos de dos horas en horario laboral; si no, el dinero de Ads se pierde en la bandeja de entrada. |
| Atribución recortada por consentimiento | Alta | Consent Mode v2 y comparación mensual con las reservas reales de la agenda. |
| Promesas sanitarias en los textos | Baja | Se revisan los anuncios con el mismo criterio que la web: acompañamiento, no tratamiento. |

---

## 10. Decisiones que necesito de ti

1. **Crédito:** ¿ves la promoción de 400 € en la ficha? Importe a gastar, plazo y caducidad.
2. **Presupuesto propio:** 400 € además del crédito es lo que asume este plan. Si prefieres 200 €, se recorta el tramo de enero y la prueba se queda corta.
3. **Llamada:** ¿activo el recurso de llamada con el 680 760 473? Solo tiene sentido si atiendes el teléfono en horario de tarde.
4. **Consent Mode v2:** ¿lo implemento antes de lanzar?
5. **Textos:** cuando toque redactar los anuncios, ¿te los paso primero en un documento para que los apruebes?

---

## 11. Orden de ejecución (cuando lo apruebes)

1. Tú: reclamar el crédito y anotar sus condiciones. *(2 min)*
2. Tú: facturación y acceso a la cuenta. *(5 min)*
3. Yo, con tu sesión: crear la cuenta en modo experto, vincular GA4 y la ficha, importar las conversiones. *(25 min)*
4. Yo: Consent Mode v2 en la web, si lo apruebas. *(1 h, con despliegue)*
5. Yo: leer volúmenes en el Planificador y cerrar la lista de palabras clave. *(30 min)*
6. Yo: redactar los anuncios y los recursos. *(1 h, con tu revisión)*
7. Yo, con tu sesión: montar las dos campañas en borrador y revisarlas contigo antes de activarlas. *(45 min)*
8. Activación el 9 de diciembre con 8 €/día, revisión de términos el 12.
