# Plan de tráfico, SEO y captación

**Web:** https://tantraparaparejas.com  
**Fecha:** 1 de diciembre de 2026  
**Alcance:** posicionamiento orgánico local, ficha de Google, contenidos enfocados en pareja y primer piloto de Google Ads para talleres de parejas y terapia de vínculo.

---

## 1. Lo que ya está implementado en la web

| Cambio | Dónde | Para qué sirve |
|---|---|---|
| Título y descripción únicos por página | `src/app/data/seo-data.ts` | Evita que Google vea cinco páginas iguales y mejora el CTR en resultados. |
| Canonical, Open Graph y Twitter Card por ruta | `src/app/services/seo.service.ts` | Consolida la URL correcta y mejora cómo se comparte en WhatsApp, Instagram y LinkedIn. |
| Datos estructurados de negocio, persona y web | `src/index.html` | Ayuda a Google a entender quién eres, dónde atiendes, qué vendes y a qué precio. |
| Datos estructurados de talleres, sesiones y FAQ | `src/app/data/seo-data.ts` | Genera resultados enriquecidos para las próximas fechas y los servicios. |
| `robots.txt` y `sitemap.xml` | `public/` | Permiten rastrear e indexar las páginas sin adivinar la estructura. |
| URLs sin barra final | `wrangler.jsonc` | Evita el 307 de Cloudflare y hace que canonical, sitemap y enlaces coincidan. |
| H1 con «Barcelona» y jerarquía corregida | `src/app/views/` | Refuerza la intención local y elimina saltos de encabezado. |
| Imágenes con dimensiones, `lazy` y prioridad del hero | `src/app/views/`, `src/app/components/` | Reduce el desplazamiento de contenido (CLS) y acelera la primera imagen. |
| Una sola petición de fuentes | `src/index.html` | Menos conexiones antes de pintar el texto. |
| Aviso legal, privacidad y cookies | `src/app/data/legal-data.ts` | Obligatorias para el formulario y para que Google Ads apruebe la cuenta. Publicadas en `55e8077`. |
| Rastreadores de IA explícitos | `public/robots.txt` | Deja por escrito que OpenAI, Perplexity y Claude pueden entrar. Publicado en `beecc74`. |

Todo está desplegado en `main` (último despliegue: `beecc74`). Conviene comprobar periódicamente:

- `https://tantraparaparejas.com/sitemap.xml` devuelve 200.
- `https://tantraparaparejas.com/talleres` devuelve 200 (sin barra final).
- En Search Console, la URL inspeccionada muestra el canonical correcto.

---

## 2. Diagnóstico honesto

**Fortalezas**

- Oferta concreta, con precio, ubicación y fechas: taller mensual para parejas (40 € por pareja, 2 horas, 3.er miércoles de mes de 19:00 a 21:00 de octubre a junio en Casa Lazar junto a Bogatell, máx. 8 parejas) y sesiones privadas de pareja (90 € / 90 min o pack de 6 por 480 €).
- Cinco páginas rápidas, prerenderizadas y con contenido propio.
- Ángulo diferencial claro: somático, sobrio, sin dogmas, LGTBIQ+ afirmativo y con consentimiento explícito.
- Marca personal (Ado Melera) y canal directo por WhatsApp y formulario.

**Debilidades actuales**

- Solo cinco URLs indexables y ningún contenido informacional publicado todavía: es difícil captar búsquedas de descubrimiento de parejas.
- **Sesgo de las reseñas actuales:** la ficha de Google acumula 20 reseñas con 5,0, pero **todas corresponden a masajes individuales**, por lo que no sirven como prueba social para talleres de parejas ni terapia de vínculo. Conseguir reseñas específicas de parejas es prioridad inmediata.
- Las fotos están a 512 px de ancho y se muestran a 672 px: en pantallas retina se ven blandas. Conviene reexportarlas a 1200-1600 px y en WebP/AVIF, y hacer fotos reales del espacio en horizontal para la ficha de Google.
- No hay prueba social específica de parejas visible en la web.

**Sobre «salir primero»**

En búsquedas locales como «tantra para parejas Barcelona» influyen la ficha de Google, la proximidad, las reseñas relevantes por servicio, la antigüedad del dominio y los enlaces. El camino realista es:

1. Posicionar la ficha de Google y acumular reseñas reales de talleres y sesiones de pareja.
2. Posicionar las páginas de servicio para cola larga («taller de tantra para parejas en Barcelona», «terapia de vínculo pareja»).
3. Captar demanda informacional con los seis artículos enfocados en pareja.
4. Usar Google Ads para búsquedas transaccionales mientras el SEO madura.

---

## 3. Mapa de palabras clave

Valida volúmenes en Google Keyword Planner y en la pestaña «Rendimiento» de Search Console.

### Intención transaccional (conversión directa)

| Búsqueda | Página que debe posicionar | Prioridad |
|---|---|---|
| talleres de tantra para parejas Barcelona | `/talleres` | Alta |
| clases de tantra para parejas Barcelona | `/talleres` | Alta |
| taller para parejas Barcelona | `/talleres` | Alta |
| terapia de pareja Barcelona | `/sesiones` | Alta |
| terapia de vínculo pareja | `/sesiones` | Media |
| tantra para parejas Barcelona | `/` | Alta |
| masaje tántrico Barcelona | `/sesiones` | Baja / secundaria (sensible en Ads) |

### Intención informacional (autoridad y captación de parejas)

| Búsqueda | Artículo asignado |
|---|---|
| qué es el tantra para parejas | «Tantra para parejas: qué es y qué no es» |
| ejercicios de conexión para parejas | «Siete ejercicios de conexión para parejas, en casa y sin preparar nada» |
| terapia de pareja online / cómo funciona terapia de pareja online | «Terapia de pareja online: cómo funciona y cuándo tiene sentido» |
| deseo sexual bajo en la pareja | «Cuando el deseo baja en la pareja: qué mirar sin entrar en pánico» |
| clase de tantra para parejas Barcelona / qué llevar | «Qué esperar de una clase de tantra para parejas en Barcelona» |
| masaje tántrico somático qué es | «Masaje tántrico somático: qué es, cómo lo entiendo y qué aporta también en pareja» |

Regla: **una intención, una URL**. El artículo 3 ataca específicamente el formato *online* y cuándo tiene sentido, dejando «terapia de pareja Barcelona» para `/sesiones`.

---

## 4. Herramientas de webmaster: configuración

### 4.0 Estado a 1 de diciembre de 2026

| Herramienta | Estado |
|---|---|
| Search Console | Dominio `tantraparaparejas.com` verificado por DNS. Sitemap enviado y en estado «Correcto». |
| Bing Webmaster | Sitio importado desde Search Console y sitemap `sitemap.xml` enviado. |
| GA4 | Propiedad «Tantra para Parejas» (566284637), flujo web https://tantraparaparejas.com, medición `G-3GKN6PCWZP`, vinculada a Search Console. Banner de consentimiento activo. |
| GA4 antigua | Propiedad 457216840 conservada como histórico (~1.800 usuarios en 12 meses), desvinculada de Search Console. |
| Legal | `/aviso-legal`, `/privacidad` y `/cookies` publicadas y comprobadas en producción (`55e8077`). |
| Ficha de Google Business | «Ado Melera», reclamada y verificada. 20 reseñas con 5,0 (de masajes). Masajista (principal) + Centro de coaching (adicional), 9 servicios con precio y descripción actualizada. |
| Enlace de servicios de la ficha | Añadido el 1 dic 2026: apunta a `/talleres`, para que la ficha muestre las fechas de la clase mensual. Pendiente de revisión por Google (hasta 10 minutos). |
| Calendario de eventos en la ficha | Las siete clases del ciclo publicadas como evento, no como novedad: Google las retira solo al pasar la fecha. La del 16 dic 2026 está visible y las del 20 ene, 17 feb, 17 mar, 21 abr, 19 may y 16 jun quedan programadas dos semanas antes de cada clase. Todas con botón «Reservar» a `/talleres`. |
| Enlace corto de reseñas | `https://g.page/r/Cd97zZ-aVOI3EBM/review`. Es el que conviene enviar por WhatsApp tras cada taller o sesión de pareja. |
| Google Ads | Pendiente de activar reclamando el crédito de 400 € desde la ficha. |

### 4.1 Google Search Console y Bing Webmaster

- Revisar cada semana en Search Console: «Rendimiento» (consultas, clics, posición), «Indexación» y «Experiencia».
- Mantener Bing Webmaster al día para alimentar Copilot y búsquedas asistidas.

**Qué queda automatizado (1 dic 2026)**

- `npm run build` regenera los artículos y **escribe `public/sitemap.xml`** a partir de las rutas y de los artículos ya publicados. Solo entran los publicados, con `lastmod` real tomado del último commit de cada archivo. El sitemap ya no se edita a mano.
- `npm run publish` encadena build, despliegue a Cloudflare y **aviso a IndexNow** con las URLs del sitemap. IndexNow cubre Bing, Yandex, Seznam y Naver al instante, sin cuenta ni clave privada: solo requiere el archivo público `<clave>.txt` que ya está en `public/`.
- Los dos sitemaps antiguos del sitio anterior (`sitemap-0.xml` y `sitemap-index.xml`, ambos 404) se han retirado de Search Console. Ya solo queda `sitemap.xml`, releído el 1 dic 2026 con 10 URLs descubiertas.
- Las dos URLs del sitio anterior que Google tenía registradas se redirigen con 301 desde `public/_redirects`: `/ado_melera` → `/espacio` y `/clase_tantra` → `/talleres`. Los cinco «páginas con redirección» del informe son las variantes canónicas correctas (www → sin www, http → https, barra final), no errores. El rastro `/cdn-cgi/l/email-protection` de Cloudflare queda bloqueado en `robots.txt`.

**Qué no se puede automatizar en Google**

Google no ofrece API para pedir indexación de páginas normales (la Indexing API solo admite ofertas de empleo y eventos en directo). El aviso automático es el sitemap: Google lo relee solo y descubre ahí las URLs nuevas. «Solicitar indexación» sigue siendo manual y, por el volumen de esta web, basta con usarlo el día que se publica cada artículo.

### 4.2 Perfil de empresa de Google (Google Business Profile)

**Categorías**

- **Masajista** como principal (sostiene el historial actual de la ficha).
- **Centro de coaching** como adicional (permite posicionar servicios de pareja y coaching relacional sin invadir categorías clínicas reguladas como Psicoterapeuta o Terapeuta Gestalt).

**Servicios con precio**

- Centro de coaching: Taller de tantra para parejas, 2 h (40 € por pareja), Terapia de vínculo para parejas, 90 min (90 €), Sesión individual de reconexión, 60 min (60 €).
- Masajista: Masaje Tántrico Somático (90 €) y demás sesiones corporales.

**Fotos**

- Las ilustraciones vectoriales solo deben usarse como portada y logotipo.
- Subir 8-10 fotos reales del espacio en horizontal y alta resolución (sala de 80 m² en Casa Lazar, terraza, esterillas, material, sin rostros de clientes).

**Publicación mensual y Q&A**

- Publicar una novedad al mes enlazando a `/talleres` con la fecha de la próxima clase.
- Sembrar en «Preguntas y respuestas» las dudas clave de parejas (sin desnudez, sin intercambio, ropa cómoda, no hace falta experiencia).

### 4.3 Analítica y medición

Antes de invertir en Ads:

- Confirmar en **GA4** los eventos `click_whatsapp` y `generate_lead` (envío del formulario) y marcarlos como eventos clave.
- Importar ambos eventos a **Google Ads** (`click_whatsapp` como microconversión y `generate_lead` como conversión principal).
- Activar **Microsoft Clarity** (gratis) para detectar fricciones en las páginas `/talleres`, `/sesiones` y `/reservar`.

### 4.4 Protocolo de reseñas por servicio (prioridad: parejas)

Como las 20 reseñas actuales son de masajes, el objetivo de los próximos meses es **construir un bloque de reseñas específicas de talleres de parejas y terapia de vínculo**.

Reglas:

- Sin incentivos, descuentos ni sorteos.
- Sin filtrar solo a clientes satisfechos y sin dictar textos.
- Pedirla por WhatsApp a las 24-48 horas, nombrando explícitamente el taller o la sesión de pareja para que el texto de la reseña ayude a diferenciarlo de los masajes.
- Responder siempre a cada reseña mencionando el servicio («taller de parejas en Barcelona» o «sesión de vínculo»).

Plantillas (el enlace es siempre `https://g.page/r/Cd97zZ-aVOI3EBM/review`):

**Taller de tantra para parejas**
> Hola [nombre], qué gusto compartir el taller del [día] con vosotros. Como la mayoría de reseñas que tengo son de masajes, si os apetece dejar unas líneas contando cómo vivisteis el taller de parejas ayuda muchísimo a que otras parejas se animen: https://g.page/r/Cd97zZ-aVOI3EBM/review. Gracias de verdad.

**Terapia de vínculo / sesión de pareja**
> Hola [nombre], gracias por la sesión de pareja del [día]. Si te apetece, una reseña breve contando cómo fue el acompañamiento ayuda a que otras parejas conozcan este espacio. A tu ritmo: https://g.page/r/Cd97zZ-aVOI3EBM/review.

---

## 5. Contenido: los seis artículos enfocados en pareja

Los seis borradores están revisados y listos en `content/articulos/` (detalles en [plan-editorial-articulos.md](plan-editorial-articulos.md)):

1. **Tantra para parejas: qué es y qué no es** — enfoque conceptual y relacional, con puente hacia `/talleres` y `/sesiones`.
2. **Siete ejercicios de conexión para parejas, en casa y sin preparar nada** — prácticas cotidianas de 4 a 15 minutos con guía de uso y enlace a talleres y sesiones.
3. **Terapia de pareja online: cómo funciona y cuándo tiene sentido** — encuadre claro, límites éticos, precios (90 € / 480 € pack) y consulta previa sin compromiso.
4. **Cuando el deseo baja en la pareja: qué mirar sin entrar en pánico** — factores cotidianos, dinámicas de pareja y pautas sin presión.
5. **Qué esperar de una clase de tantra para parejas en Barcelona** — guía práctica de la clase mensual en Casa Lazar (40 €/pareja, 2 h, máx. 8 parejas) orientada a llenar plazas.
6. **Masaje tántrico somático: qué es, cómo lo entiendo y qué aporta también en pareja** — claridad sobre el masaje individual (90 min, 90 €, sin finalidad sexual ni masaje genital) y cómo trasladar el tacto lento sin demanda a la pareja.

---

## 6. Google Ads con el saldo gratuito

### 6.1 Aviso de política

Google restringe términos y creatividades sugerentes o sexuales. Para proteger la cuenta:

- Centrar las campañas iniciales exclusivamente en **talleres para parejas** y **terapia de pareja / vínculo**.
- Excluir «masaje tántrico» de las campañas de lanzamiento.
- Mantener visibles precios, contacto, aviso legal y política de privacidad.

### 6.2 Estructura recomendada

**Campaña 1 — Talleres presenciales Barcelona**  
Red: Search. Ubicación: Barcelona + 30 km. Presupuesto: 6-10 €/día. Landing: `/talleres`.

- `[taller tantra parejas barcelona]`
- `"talleres para parejas barcelona"`
- `"clases para parejas barcelona"`
- `"taller de parejas barcelona"`

**Campaña 2 — Terapia de pareja online y vínculo**  
Red: Search. Ubicación: España (y foco Barcelona). Presupuesto: 6-10 €/día. Landing: `/sesiones`.

- `[terapia de pareja online]`
- `"terapia de pareja barcelona"`
- `"terapia de vinculo pareja"`

**Campaña 3 — Marca**  
Presupuesto: 1 €/día. `[tantra para parejas barcelona]`, `[ado melera]`, `[tantra para parejas]`.

**Negativas desde el día uno:** gratis, gratuito, curso, formación, certificado, profesor, pdf, libro, descargar, vídeo, youtube, opiniones, empleo, trabajo, swinger, orgía, intercambio de parejas, escorts, prostitución, masaje erótico, relax.

### 6.3 Presupuesto y criterio de decisión

- 30-45 días de prueba a 15-20 €/día total (450-600 €), reclamando previamente el crédito promocional desde la ficha de Google.
- Revisar términos de búsqueda cada 3 días y añadir negativas.
- **Métrica clave:** coste por conversación iniciada (WhatsApp o formulario). Si una campaña supera los 25-30 € por conversación sin generar reservas, se ajusta o se pausa.

---

## 7. Hoja de ruta

**Hecho**

- Desplegar estructura SEO, canonical, sitemap, `robots.txt` con rastreadores de IA y páginas legales.
- Verificar Search Console y Bing Webmaster; configurar GA4 con consentimiento.
- Actualizar categorías, descripción y servicios con precio en Google Business Profile.
- Redactar y revisar los seis artículos enfocados en pareja.

**Primeros 30 días**

- Construir las rutas `/articulos` y `/articulos/<slug>` en Angular y publicar el Artículo 1.
- Hacer fotos horizontales en alta resolución del espacio (Casa Lazar / materiales) para la web y la ficha de Google.
- Pedir reseñas específicas de pareja tras la clase mensual de diciembre usando la plantilla de §4.4.
- Reclamar el crédito de 400 € de Google Ads, verificar eventos en GA4 y lanzar las campañas de talleres y terapia de pareja.

**Días 31-90**

- Publicar los artículos 2, 3, 4 y 5 cada dos semanas en jueves, solicitando indexación en Search Console.
- Añadir en la web un bloque de testimonios reales de parejas conforme lleguen las nuevas reseñas.
- Optimizar campañas de Ads según coste por conversación y consultas reales.
- Reexportar todas las imágenes de la web a 1200-1600 px en WebP/AVIF.

**Días 91-180**

- Publicar el Artículo 6 y revisar en Search Console qué consultas posicionan mejor para afinar títulos.
- Explorar colaboraciones locales en Barcelona (espacios de bienestar, yoga, crianza, sexología) con tráfico medido por UTM.

---

## 8. Qué necesito de ti

1. **Aprobación final** de los seis artículos revisados.
2. **Fotos del espacio en horizontal y alta resolución** (Casa Lazar, sala, terraza, materiales, sin rostros de clientes).
3. **Reclamar el crédito de 400 €** desde la ficha de Google Business Profile antes de activar Ads.
4. **Aplicar el protocolo de reseñas de pareja** tras cada taller y sesión privada a partir de diciembre.

---

## 9. Visibilidad en herramientas de IA (GEO)

- Mantener abiertos en `public/robots.txt` los rastreadores de búsqueda (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot`, `Bingbot`).
- Mantener visibles y actualizados los datos verificables (precios, duración, dirección en Casa Lazar, fechas de talleres, autoría de Ado Melera) y el párrafo de respuesta directa al inicio de cada artículo.
- Revisar en Bing Webmaster Tools el informe «AI Performance» para seguir las citaciones en respuestas generativas.