# Plan editorial y de publicación de artículos

**Web:** https://tantraparaparejas.com  
**Fecha:** 1 de diciembre de 2026  
**Estado:** sección de artículos en producción. **Artículo 1 publicado el 1 de diciembre de 2026**; los otros cinco quedan programados por fecha y se activan solos al reconstruir y desplegar el día que toca.

---

## 1. Dónde están los borradores

En `content/articulos/`, un archivo Markdown por artículo. Cada uno lleva una cabecera con los datos que necesitará la web al publicarlo:

- `titulo` y `slug` (la URL final)
- `descripcion` (meta description, menos de 155 caracteres)
- `palabra_clave` a la que apunta
- `intencion`
- `publicacion_prevista` y `actualizado`
- `cta` y `enlaces_internos`
- `imagen`

Esta carpeta **no entra en el build**. Angular solo compila `src/` y copia `public/`, así que estos archivos no afectan a la web ni al despliegue.

| # | Artículo | Enfoque y rol en el embudo | Palabra clave | Publicación |
|---|---|---|---|---|
| 1 | Tantra para parejas: qué es y qué no es | Conceptual y relacional (qué aporta a la pareja y dos caminos de entrada) | «tantra para parejas» | 1 dic 2026 · publicado |
| 2 | Siete ejercicios de conexión para parejas, en casa y sin preparar nada | Práctica cotidiana de baja barrera con puente a taller o sesión | «ejercicios de conexión para parejas» | 17 dic 2026 |
| 3 | Terapia de pareja online: cómo funciona y cuándo tiene sentido | Encuadre claro, precios y orientación previa sin compromiso | «terapia de pareja online» | 28 ene 2027 |
| 4 | Cuando el deseo baja en la pareja: qué mirar sin entrar en pánico | Desculpabilización, dinámica de pareja y pautas prácticas | «deseo sexual bajo en la pareja» | 11 feb 2027 |
| 5 | Qué esperar de una clase de tantra para parejas en Barcelona | Guía experiencial y logística para llenar el taller mensual en Casa Lazar | «clase de tantra para parejas Barcelona» | 25 feb 2027 |
| 6 | Masaje tántrico somático: qué es, cómo lo entiendo y qué aporta también en pareja | Límites claros, visión somática y puente al tacto consciente en pareja | «masaje tántrico somático» | 11 mar 2027 |

---

## 2. Dónde se publicarían

Dos rutas nuevas:

- `/articulos` — índice con las tarjetas, extracto y fecha.
- `/articulos/<slug>` — el artículo completo.

Ejemplo: `https://tantraparaparejas.com/articulos/tantra-para-parejas-que-es`.

Motivos para alojarlos en el dominio y no en Medium, Substack ni Instagram:

- La autoridad y los enlaces se quedan en casa.
- Control total de canonical, metadatos y datos estructurados.
- Sin dependencia de una plataforma que puede cambiar sus reglas.
- Los enlaces internos hacia `/talleres`, `/sesiones` y `/reservar` refuerzan el posicionamiento de las páginas de servicio.

---

## 3. Cómo se implementaría (trabajo técnico)

La web es Angular 21 con prerenderizado estático y se sirve desde un Worker de Cloudflare sin ejecutar código. Cada artículo se genera como HTML en el build, se sirve como archivo estático y carga en milisegundos.

Lo que hay que crear:

1. `src/app/models/article.models.ts` — modelo de bloques: titular, párrafo, lista (con viñetas o numerada), cita, subtítulo, aviso. Sin dependencias nuevas y sin `innerHTML`, así que no hay riesgo de inyección.
2. `src/app/data/articles/*.ts` — un archivo por artículo. El Markdown se convierte a bloques tipados.
3. `src/app/views/articles-view/` — índice.
4. `src/app/views/article-view/` — artículo, con navegación al anterior y al siguiente.
5. `src/app/components/article-card/` — tarjeta reutilizable.
6. Editar `app.routes.ts` y `app.routes.server.ts`. La ruta dinámica necesita `getPrerenderParams` para que Angular sepa qué slugs generar en el build.
7. Añadir cada artículo a `PAGE_SEO` en `seo-data.ts`, con su `title`, `description` y `jsonLd`.
8. Añadir las URLs a `public/sitemap.xml` con la fecha real de publicación.
9. Enlazar desde la home (bloque «Para leer» con los dos artículos más recientes), desde `/talleres` y `/sesiones` (un enlace contextual cada uno) y desde el pie.

Datos estructurados por artículo:

- `BlogPosting` con `headline`, `description`, `image`, `datePublished`, `dateModified`, `author` (Ado Melera), `publisher` y `mainEntityOfPage`.
- `BreadcrumbList` con la ruta Inicio → Artículos → título.
- `FAQPage` con las preguntas del cierre.

**Esfuerzo estimado:** una sesión de 2-3 horas para la primera publicación (modelo, rutas, vistas, SEO). Cada artículo siguiente son 20-30 minutos de conversión y revisión.

**Cómo se mantiene.** El Markdown de `content/articulos/` sigue siendo la fuente. `node scripts/build-articles.mjs` regenera `src/app/data/articles/` (bloques tipados, extracto, tiempo de lectura y preguntas para el JSON-LD). Después, `ng build`.

**Publicación por fecha.** La web solo lista, enlaza e indexa los artículos cuya `publicacion_prevista` ya ha llegado. Los demás se prerenderizan igual, pero con `noindex` y fuera del índice y del sitemap. Basta con lanzar `npm run publish` el día de cada publicación: recompila, regenera el sitemap (solo con los artículos ya publicados y con `lastmod` real), despliega a Cloudflare y avisa a IndexNow para que Bing lo reciba al instante. No hay que tocar código ni editar el sitemap a mano.

---

## 4. Cuándo publicar

**Ritmo.** Dos artículos al mes, cada dos semanas, en jueves. Un goteo constante da señales de sitio vivo y evita concentrar todo el contenido en un solo día.

**Calendario.** Evita festivos y semanas de taller cargadas. Los miércoles hay clase mensual (tercer miércoles de mes), así que el jueves es buen día para acompañar el movimiento en la ficha y en redes.

El lanzamiento se adelantó al martes 1 de diciembre, el mismo día en que se desplegó la sección. El resto se recolocó para mantener la cadencia quincenal en jueves y no perder los hitos del año: la clase de diciembre, enero con más búsquedas de acompañamiento, San Valentín y la clase de febrero.

| Fecha | Artículo | Por qué esa fecha |
|---|---|---|
| Mar 1 dic 2026 | Tantra para parejas: qué es y qué no es | **Publicado.** Se adelanta al día del lanzamiento para que la sección no salga vacía |
| Jue 17 dic 2026 | Siete ejercicios de conexión para parejas | Día siguiente a la clase de diciembre y antes de las fiestas, cuando las parejas pasan más tiempo en casa |
| Jue 14 ene 2027 | Terapia de pareja online | Enero es el mes con más búsquedas de acompañamiento de pareja |
| Jue 28 ene 2027 | Cuando el deseo baja en la pareja | Antes de San Valentín, sin nombrarlo |
| Jue 11 feb 2027 | Qué esperar de una clase de tantra para parejas | Seis días antes de la clase de febrero en Casa Lazar (17 feb) |
| Jue 25 feb 2027 | Masaje tántrico somático | Cierra el ciclo, filtra el tráfico sensible y conecta tacto personal y de pareja |

Si alguna fecha no se puede cumplir, se desplaza el artículo afectado y los siguientes mantienen la cadencia quincenal en jueves.

---

## 5. Cómo se publica, paso a paso

1. Revisas el borrador definitivo y confirmas cambios.
2. Convierto el Markdown a datos tipados del artículo y añado su SEO.
3. `ng build` en local y comprobación de que la ruta se prerenderiza.
4. `git commit` y despliegue a Cloudflare.
5. Verificación en producción: la URL devuelve 200, el canonical es correcto, el JSON-LD valida y el sitemap la incluye.
6. En Search Console: «Inspección de URLs» → pedir indexación. En Bing: enviar la URL o dejar que el sitemap la recoja.
7. A los 7-14 días, mirar en Search Console si empieza a recibir impresiones y con qué consultas. Si la consulta real difiere de la prevista, se ajusta el título, no el artículo entero.

---

## 6. Reglas editoriales

Adaptadas de `Estilo.txt` y ajustadas al enfoque práctico y relacional de los seis artículos:

- **Voz y tono:** tuteo consistente, primera persona coherente (Ado Melera) para compartir cómo acompaño y segunda persona para invitar sin presionar. Enfoque LGTBIQ+ afirmativo e inclusivo.
- **Claridad antes que defensiva:** mostrar primero qué gana o qué descubre la pareja en su día a día, manteniendo los límites éticos y profesionales claros pero breves.
- **Separación de ángulos:** el artículo 1 aborda el marco conceptual y relacional del tantra en pareja; el artículo 5 detalla la experiencia práctica y logística de la clase mensual en Casa Lazar.
- **Estructura y ritmo:** alternancia de párrafos breves (1-2 líneas) y medios (3-5 líneas), oraciones directas, frases-mantra entrecomilladas al cerrar secciones clave y conectores suaves («A veces», «Poco a poco», «También», «Pero»).
- **Listas flexibles:** se usan viñetas para enumerar ideas o cualidades y listas numeradas cuando ordenan ejercicios o fases de una sesión.
- **Límites de lenguaje:** nunca «sin embargo», «no obstante», «por consiguiente», punto y coma, ni vocabulario patologizante («trauma», «víctima», «trastorno»). La única excepción deliberada es «cuadros clínicos» en los avisos de límites por precisión legal.
- **Conversión suave y concreta:** cada artículo incluye respuesta directa en el primer párrafo, preguntas frecuentes al final, enlaces contextuales a `/talleres`, `/sesiones` y `/reservar`, y la invitación a una conversación previa de orientación sin compromiso cuando haya dudas.

---

## 7. Qué falta antes de publicar

| Qué | Quién | Estado |
|---|---|---|
| Aprobar los seis textos revisados | Ado | Listo para revisión final |
| Revisión técnica de estilo, datos y metadatos | Desarrollo | Hecha el 1 dic 2026 |
| Construir la sección `/articulos` | Desarrollo | Hecha el 1 dic 2026: índice, seis páginas, SEO y sitemap |
| Fotos propias en horizontal y alta resolución | Ado | Pendiente: hoy solo hay ilustraciones a 512 px |
| Confirmar fecha de lanzamiento | Ado | Confirmada: 1 dic 2026, artículo 1 en producción |

Las fotos propias son la pieza más importante pendiente: cada artículo pide dos o tres imágenes con `alt` descriptivo (sala de Casa Lazar, terraza, futón, aceites, esterillas, sin rostros de clientes). Mientras no existan, pueden publicarse con las ilustraciones actuales y sustituirse en cuanto estén listas.