# Plan de tráfico, SEO y captación

**Web:** https://tantraparaparejas.com  
**Fecha:** 30 de noviembre de 2026  
**Alcance:** posicionamiento orgánico local, ficha de Google, contenidos y primer piloto de Google Ads para talleres de parejas y terapia online.

---

## 1. Lo que ya está implementado en la web

| Cambio | Dónde | Para qué sirve |
|---|---|---|
| Título y descripción únicos por página | `src/app/data/seo-data.ts` | Evita que Google vea cinco páginas iguales y mejora el CTR en resultados. |
| Canonical, Open Graph y Twitter Card por ruta | `src/app/services/seo.service.ts` | Consolida la URL correcta y mejora cómo se comparte en WhatsApp, Instagram y LinkedIn. |
| Datos estructurados de negocio, persona y web | `src/index.html` | Ayuda a Google a entender quién eres, dónde atiendes, qué vendes y a qué precio. |
| Datos estructurados de talleres, sesiones y FAQ | `src/app/data/seo-data.ts` | Genera resultados enriquecidos para las próximas fechas y los servicios. |
| `robots.txt` y `sitemap.xml` | `public/` | Permiten rastrear e indexar las cinco páginas sin adivinar la estructura. |
| URLs sin barra final | `wrangler.jsonc` | Evita el 307 de Cloudflare y hace que canonical, sitemap y enlaces coincidan. |
| H1 con «Barcelona» y jerarquía corregida | `src/app/views/` | Refuerza la intención local y elimina saltos de encabezado. |
| Imágenes con dimensiones, `lazy` y prioridad del hero | `src/app/views/`, `src/app/components/` | Reduce el desplazamiento de contenido (CLS) y acelera la primera imagen. |
| Una sola petición de fuentes | `src/index.html` | Menos conexiones antes de pintar el texto. |

Estos cambios están en local y **se publican al hacer push a `main`** (el workflow de GitHub Actions despliega en Cloudflare). Después del despliegue hay que comprobar:

- `https://tantraparaparejas.com/sitemap.xml` devuelve 200.
- `https://tantraparaparejas.com/talleres` devuelve 200 (sin barra final).
- En Search Console, la URL inspeccionada muestra el canonical correcto.

---

## 2. Diagnóstico honesto

**Fortalezas**

- Oferta concreta, con precio, ubicación y fechas: eso convierte mejor que una web genérica de «terapias».
- Cinco páginas rápidas, prerenderizadas y con contenido propio.
- Un ángulo diferencial claro: somático, sin dogmas, LGTBIQ+ afirmativo y con consentimiento explícito.
- Ya existe una marca personal (Ado Melera) y un canal directo por WhatsApp.

**Debilidades actuales**

- Solo cinco URLs indexables y ningún contenido informacional: es difícil captar búsquedas que no sean de marca o de cola muy corta.
- Falta la ficha de Google Business Profile: sin ella es muy difícil aparecer en el pack local de «tantra Barcelona». Search Console, Bing y GA4 ya están configurados (ver §4.0).
- Las páginas legales están escritas (aviso legal, privacidad y cookies) y pendientes de publicar. Además de ser obligatorias para formularios y campañas, Google Ads las revisa.
- Las fotos están a 512 px de ancho y se muestran a 672 px: en pantallas retina se ven blandas. Conviene reexportarlas a 1200-1600 px y en WebP/AVIF.
- No hay pruebas sociales visibles (reseñas, testimonios con permiso, número de parejas acompañadas).

**Sobre «salir primero»**

Nadie puede garantizar el primer puesto. En una búsqueda local como «tantra para parejas Barcelona» influyen la ficha de Google, la proximidad, las reseñas, la antigüedad del dominio y los enlaces. Con una web nueva, el camino realista es:

1. Aparecer en el pack local de Google (ficha + reseñas).
2. Posicionar las páginas de servicio para cola larga («taller de tantra para parejas en Barcelona»).
3. Ganar autoridad con contenido y menciones locales.
4. Usar Ads para comprar las búsquedas transaccionales mientras el SEO madura.

---

## 3. Mapa de palabras clave

No invento volúmenes: valídalos en Google Keyword Planner (gratis al crear la cuenta de Ads) y, sobre todo, en la pestaña «Rendimiento» de Search Console cuando haya datos.

### Intención transaccional (dinero)

| Búsqueda | Página que debe posicionar | Prioridad |
|---|---|---|
| talleres de tantra para parejas Barcelona | `/talleres` | Alta |
| clases de tantra para parejas Barcelona | `/talleres` | Alta |
| taller para parejas Barcelona | `/talleres` | Alta |
| terapia de pareja Barcelona | `/sesiones` | Alta |
| terapia de pareja online | `/sesiones` | Alta |
| terapia de vínculo pareja | `/sesiones` | Media |
| masaje tántrico Barcelona | `/sesiones` | Media (sensible en Ads) |
| terapeuta corporal Barcelona | `/espacio` y `/sesiones` | Media |
| tantra para parejas Barcelona | `/` | Alta |

### Intención informacional (autoridad y cola larga)

| Búsqueda | Artículo propuesto |
|---|---|
| qué es el tantra para parejas | «Tantra para parejas: qué es y qué no es» |
| ejercicios de conexión para parejas | «7 ejercicios de conexión para hacer en casa» |
| deseo sexual bajo en la pareja | «Cuando el deseo baja: claves somáticas sin presión» |
| terapia de pareja online cómo funciona | «Terapia de pareja online: cómo funciona y cuándo tiene sentido» |
| qué llevar a un taller de tantra | «Qué esperar de una clase de tantra para parejas» |
| masaje tántrico qué es | «Masaje tántrico somático: qué es y qué no es» |

Regla: **una intención, una URL**. Si dos páginas compiten por la misma búsqueda, se canibalizan y ninguna sube.

---

## 4. Herramientas de webmaster: configuración

### 4.0 Estado a 30 de noviembre de 2026

| Herramienta | Estado |
|---|---|
| Search Console | Dominio `tantraparaparejas.com` verificado por DNS. Sitemap enviado y en estado «Correcto» con 5 URLs. El dominio conserva historial del sitio anterior (24 clics, 4 páginas indexadas); los avisos de «no indexadas» son redirecciones `www`/`http`/barra final y 404 antiguas. |
| Bing Webmaster | Sitio importado desde Search Console y sitemap `sitemap.xml` enviado (en proceso de rastreo). |
| GA4 | Propiedad «Tantra para Parejas» (566284637), flujo web https://tantraparaparejas.com, medición `G-3GKN6PCWZP`, conservación de datos a 14 meses y vinculada a Search Console. Banner de consentimiento: la etiqueta no se carga hasta aceptar. |
| GA4 antigua | Propiedad 457216840 conservada como histórico: acumula unos 1.800 usuarios de los últimos 12 meses, así que no se borró. Su flujo ya no recibe datos nuevos y se le retiró la vinculación con Search Console para poder crearla en la propiedad activa. |
| Legal | `/aviso-legal`, `/privacidad` y `/cookies` con NIF, domicilio y proveedores. Compiladas en local; **pendiente de publicar** con commit y push a `main`. |
| Ficha de Google Business | Sin crear: requiere datos privados y verificación por vídeo o teléfono. |
| Google Ads | Pendiente de abrir cuenta y validar el saldo gratuito. |

### 4.1 Google Search Console (prioridad máxima)

1. Entra en https://search.google.com/search-console con la cuenta de Google de la web.
2. Añade una propiedad de tipo **Dominio** (`tantraparaparejas.com`). Verifica con un registro TXT en Cloudflare DNS (el dominio ya está en Cloudflare).
3. En «Sitemaps», envía `https://tantraparaparejas.com/sitemap.xml`.
4. Usa «Inspección de URLs» para pedir indexación de las cinco páginas, una a una.
5. Revisa cada semana: «Rendimiento» (consultas, clics, posición), «Indexación», «Experiencia» y «Mejoras».
6. Activa las alertas por correo.

No hace falta pegar un archivo de verificación en el proyecto: la verificación por DNS es más limpia y cubre todos los subdominios.

### 4.2 Bing Webmaster Tools

1. Entra en https://www.bing.com/webmasters.
2. Importa el sitio directamente desde Search Console.
3. Envía el sitemap si no se importa solo.

Bing alimenta también parte de las respuestas de asistentes con búsqueda web, así que no es un canal residual.

### 4.3 Perfil de empresa de Google (Google Business Profile)

Es la palanca más rápida para «tantra Barcelona» y «terapia de pareja Barcelona».

- Crea la ficha como **negocio de área de servicio** si atiendes en Casa Lazar y en Molins de Rei sin local propio abierto al público: oculta la dirección y define Barcelona + Molins de Rei como áreas.
- Categoría principal: «Terapeuta» o «Centro de bienestar». Categorías secundarias: «Servicio de masajes», «Centro de yoga» solo si encaja de verdad.
- Si prefieres mostrar Casa Lazar, solo es válido si es un local al que los clientes acuden y hay alguien atendiendo en horario. No uses una dirección virtual ni la vivienda privada.
- Servicios con precio: clase de parejas 40 €, terapia de vínculo 90 €, sesión individual 60 €, masaje 90 €.
- Sube 10-15 fotos reales del espacio, del material y de la sala (sin desnudos ni imágenes explícitas, que además incumplen las políticas).
- Publica una novedad al mes (próxima fecha del taller, plazas libres, artículo nuevo).
- Reseñas: pídelas después de cada sesión, sin incentivos. Responde a todas. Diez reseñas recientes valen más que cualquier truco de keywords.
- Rellena preguntas y respuestas frecuentes.

### 4.4 Analítica y medición

Antes de gastar en Ads:

- **GA4** con banner de consentimiento (RGPD/LSSI) y eventos: `click_whatsapp` y `generate_lead` (envío del formulario). Marca ambos como eventos clave en Administrar → Eventos cuando aparezcan los primeros datos.
- **Google Ads**: importar esos eventos como conversiones (WhatsApp = microconversión, formulario = conversión principal).
- **Microsoft Clarity** (gratis): mapas de calor y grabaciones anonimizadas para ver dónde se pierde la gente en el formulario.

Sin esto, el saldo de Ads se gasta sin saber qué anuncio trae parejas reales.

### 4.5 Menciones locales

- Instagram ya existe: enlaza siempre a la web en la bio y en las historias.
- Directorios de bienestar y terapia de Barcelona, espacios de Poblenou y agendas culturales del barrio.
- Colaboraciones con espacios que compartan público (yoga, doulas, sexología clínica, escuelas de padres) a cambio de talleres o contenido, no de enlaces pagados.
- Evita comprar enlaces y listados masivos: en este nicho se detectan rápido.

---

## 5. Contenido: el motor a medio plazo

Sin contenido, la web solo puede competir por búsquedas de marca. Plan de seis artículos, dos al mes:

1. **Tantra para parejas: qué es y qué no es**  
   Desmonta el cliché, explica el enfoque somático y enlaza a `/talleres`.
2. **7 ejercicios de conexión para hacer en casa**  
   Reutiliza y amplía los micro-rituales que ya están en la home. Enlaza a `/reservar`.
3. **Terapia de pareja online: cómo funciona y cuándo tiene sentido**  
   Explica el encuadre, los límites (no sustituye a psicoterapia clínica) y el precio. Enlaza a `/sesiones`.
4. **Cuando el deseo baja en la pareja**  
   Sin promesas terapéuticas ni diagnósticos. Habla de estrés, crianza, rutina y regulación.
5. **Qué esperar de una clase de tantra para parejas**  
   Resuelve miedos reales: desnudez, intercambio, si se puede ir sin experiencia. Enlaza a `/talleres`.
6. **Masaje tántrico somático: qué es y qué no es**  
   Muy importante para diferenciarte de servicios sexuales y para que el tráfico de Ads sea el correcto.

Cada artículo:

- 900-1.400 palabras, con H2 claros y un párrafo de respuesta directa al principio.
- Firma de autora y breve nota de credenciales (E-E-A-T).
- 2-3 fotos propias con `alt` descriptivo.
- Enlaces internos a la página de servicio y a `/reservar`.
- Datos estructurados `Article` (se añaden cuando exista la ruta del blog).
- Sin lenguaje explícito ni promesas de curación.

También hacen falta, antes de anunciar: **aviso legal, política de privacidad y política de cookies**. El formulario ya recoge nombre, email y teléfono; eso exige informar de responsable, finalidad y derechos.

---

## 6. Google Ads con el saldo gratuito

### 6.1 Aviso de política, antes de invertir

Google restringe la publicidad de contenido sexual y de servicios sexuales. El tantra y el masaje tántrico no están prohibidos como concepto, pero muchas cuentas reciben limitaciones por palabras o creatividades que Google interpreta como sugerentes. Para reducir riesgo:

- Anuncia **talleres para parejas**, **terapia de pareja** y **bienestar**, no «masaje erótico» ni términos explícitos.
- Nada de desnudos ni imágenes sugerentes en anuncios ni en la landing.
- No prometas curas ni resultados terapéuticos.
- Ten visibles contacto, precios, aviso legal y privacidad.
- Empieza con las palabras «terapia de pareja» y «talleres para parejas»; deja «masaje tántrico» para una campaña aparte y con presupuesto pequeño, porque es la que más riesgo tiene de desaprobación.

Si Google rechaza la cuenta, el plan B es ficha de Google, SEO, Instagram y colaboraciones. Meta también restringe contenido sexual, así que no es un refugio automático.

### 6.2 Cómo funciona el saldo gratuito

El importe y las condiciones aparecen dentro de la cuenta nueva. Lo habitual:

- Se aplica **después** de gastar una cantidad mínima dentro de un plazo.
- No es dinero retirable ni se puede usar antes del gasto.
- Caduca si no se cumple la condición.

Antes de activar campañas, confirma en la cuenta el importe exacto, el gasto mínimo y la fecha límite. No planifiques ingresos contando con el crédito.

### 6.3 Estructura de cuenta recomendada

**Campaña 1 — Talleres presenciales Barcelona**  
Red: solo Search. Ubicación: Barcelona + 30 km. Idioma: español. Presupuesto: 6-10 €/día.  
Landing: `/talleres`.

- `[taller tantra parejas barcelona]`
- `"talleres para parejas barcelona"`
- `"clases para parejas barcelona"`
- `"taller de parejas barcelona"`
- `[taller tantra barcelona]`

**Campaña 2 — Terapia de pareja online**  
Red: solo Search. Ubicación: España. Idioma: español. Presupuesto: 6-10 €/día.  
Landing: `/sesiones`.

- `[terapia de pareja online]`
- `"terapia de pareja barcelona"`
- `"terapia de vinculo pareja"`
- `"ayuda para parejas"` (solo si el anuncio aclara el enfoque)

**Campaña 3 — Marca**  
Presupuesto: 1 €/día.  
`[tantra para parejas barcelona]`, `[ado melera]`, `[tantra para parejas]`.

**Negativas desde el primer día:** gratis, gratuito, curso, formación, certificado, profesor, pdf, libro, descargar, vídeo, youtube, opiniones, empleo, trabajo, prácticas, swinger, orgía, intercambio de parejas, escorts, prostitución, masaje erótico, relax, tantra para principiantes (si no encaja con la oferta), cerca de mí (hasta comprobar intención).

**Anuncios:** tres anuncios responsivos por grupo, con estos ángulos:

- «Clases de parejas en Barcelona. 2 horas, grupo reducido, 40 € por pareja. Sin desnudez.»
- «Terapia de pareja online. Espacio somático y confidencial. Primera conversación sin coste.»
- «Casa Lazar, Poblenou. Metro Bogatell. Plazas limitadas cada mes.»

Usa extensiones de enlace (Talleres, Sesiones, Espacio, Reservar), frases destacadas («Sin dogmas», «LGTBIQ+ afirmativo», «Plazas limitadas») y extensión de llamada.

### 6.4 Presupuesto de arranque

- 30-45 días de prueba.
- 15-20 €/día total, repartidos entre talleres y terapia online.
- Con 450-600 € de gasto se obtienen datos suficientes para decidir qué campaña sigue.
- Empieza con «Maximizar clics»; cambia a «Maximizar conversiones» cuando haya al menos 15-30 conversiones registradas.
- Revisa la búsqueda real cada 3 días y añade negativas.

**Métrica de decisión:** coste por conversación iniciada (WhatsApp o formulario), no clics ni impresiones. Si una campaña pasa de 25-30 € por conversación sin cerrar reservas, se pausa.

### 6.5 Errores que hay que evitar

- Enviar todo el tráfico a la home: la landing debe coincidir con lo que promete el anuncio.
- Anunciar «masaje tántrico» como primer experimento.
- Dejar la campaña en automático sin negativas.
- Contar el saldo gratuito como presupuesto disponible desde el día uno.
- Medir solo visitas: sin eventos de WhatsApp/formulario no hay embudo.

---

## 7. Hoja de ruta

**Primeros 30 días**

- Desplegar los cambios de esta semana y comprobar sitemap, canonical y URLs.
- Verificar Search Console y Bing; enviar sitemap.
- Crear o reclamar la ficha de Google Business Profile.
- Instalar GA4 + banner de consentimiento y eventos de conversión.
- Publicar aviso legal, privacidad y cookies.
- Escribir los dos primeros artículos.
- Pedir reseñas a las parejas de los últimos talleres.
- Abrir Ads con 15 €/día y seguimiento cada 3 días.

**Días 31-90**

- Dos artículos más y enlaces internos desde todos ellos.
- Revisar en Search Console qué consultas aparecen y ajustar títulos.
- Optimizar la ficha con fotos nuevas y una publicación mensual.
- Decidir con datos: mantener, reasignar o pausar cada campaña.
- Reexportar fotos a mayor resolución y WebP.
- Revisar Core Web Vitals con datos reales.

**Días 91-180**

- Ampliar a una página por servicio si hay demanda suficiente (`/talleres` y `/sesiones` ya cubren las principales).
- Probar una colaboración local y medir el tráfico con UTM.
- Valorar una segunda campaña de Ads solo si la primera es rentable.

---

## 8. Qué necesito de ti

1. **Documento de tono y plantilla de estilo.** Con ellos escribo los artículos y los anuncios sin que suenen a plantilla genérica.
2. Confirmación de que `tantraparaparejas.com` es el dominio definitivo y de que tienes acceso al DNS de Cloudflare.
3. Acceso o permiso para crear la ficha de Google Business Profile.
4. Datos legales: titular, NIF, dirección fiscal y texto de privacidad que quieras usar.
5. Fotos originales en alta resolución del espacio y del taller.

---

## 9. Cómo sabremos si funciona

Revisión mensual, una sola hoja:

- Impresiones y clics orgánicos; consultas nuevas en Search Console.
- Posición media de las 10 búsquedas objetivo.
- Visitas a `/talleres` y `/sesiones`.
- Clics en WhatsApp y envíos de formulario.
- Coste por conversación en Ads.
- Reseñas nuevas y valoración media.
- Plazas vendidas por taller y sesiones cerradas.

El objetivo del primer trimestre no es «ser el primero», sino **pasar de depender de Instagram a tener un flujo predecible**: ficha de Google + dos artículos + campaña de Ads medida.

---

## 10. Visibilidad en herramientas de IA (GEO)

Lo que decide que ChatGPT, Perplexity, Claude o Copilot te citen es, casi siempre, **acceso + indexación + contenido extraíble**. No existe un truco de marcado.

### 10.1 Quién tiene que poder entrar

| Rastreador | Para qué sirve | Si se bloquea |
|---|---|---|
| `OAI-SearchBot` | Resultados de búsqueda de ChatGPT | **No apareces** en las respuestas de ChatGPT (sí como enlace de navegación) |
| `PerplexityBot` | Resultados de Perplexity | **No apareces** en Perplexity |
| `Claude-SearchBot` / `Claude-User` | Búsqueda y lectura puntual de Claude | Se reduce la visibilidad |
| `Googlebot` | Índice de Google, incluidas AI Overviews y AI Mode | Fuera de Google y de sus respuestas generativas |
| `Bingbot` | Índice de Bing, que alimenta Copilot | Fuera de Bing y de Copilot |
| `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended` | Solo entrenamiento | No afecta a la citación |

Comprobado el 30 de noviembre de 2026: `tantraparaparejas.com` y `adomelera.com` devuelven 200 a `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` y `bingbot`. En tantra, además, el `robots.txt` los deja explícitos para que no caigan por una regla general futura.

### 10.2 Lo que no sirve

- **`llms.txt`**: ninguna de las cinco grandes lo usa. Google lo dice sin rodeos: no necesita archivos especiales y no los tiene en cuenta. Publicarlo no ayuda ni perjudica; no es una palanca.
- **Marcado especial para IA**: Google tampoco pide schema adicional. Los datos estructurados siguen valiendo para resultados enriquecidos, no como llave de citación.
- **Bloquear a los bots de entrenamiento**: no cambia nada de cara a aparecer en respuestas; son decisiones de permisos, no de visibilidad.

### 10.3 Lo que sí mueve la aguja

1. **Ser fuente primaria de tus propios datos**: precios, fechas de taller, dirección, duración. Eso es lo que una IA cita y lo que nadie más puede aportar.
2. **Evidencia extraíble en cada sección**: una definición, una cifra, una comparación o unos pasos. Los estudios de citas encuentran que la prosa genérica no se absorbe; los datos concretos sí.
3. **Fecha de actualización y autoría con credenciales** visibles en las páginas de servicio.
4. **Canal Bing al día** (sitemap, IndexNow): es el índice del que bebe Copilot y el único que ofrece un informe de citas, «AI Performance» en Bing Webmaster Tools.
5. **Menciones en terceros** que las IAs recuperan: directorios, prensa local, colaboraciones. Sin comprar enlaces.

### 10.4 Decisiones pendientes en adomelera.com

Su `robots.txt` bloquea una lista larga de bots de IA. Entre ellos hay rastreadores de respuesta, no solo de entrenamiento: `Aranet-SearchBot`, `iAskBot`, `iaskspider`, `grok-agent`, `GrokBot` y `xAI-Grok`. Los tres grandes de búsqueda con IA (OpenAI, Perplexity, Claude) sí pasan, así que no urge; pero si quieres aparecer también en Grok y en buscadores con IA menores, esas líneas hay que quitarlas. Ese archivo parece generado desde Cloudflare (lleva el comentario `# Level: low`), así que el cambio se hace en el panel de Cloudflare, no en el repositorio de esta web.
