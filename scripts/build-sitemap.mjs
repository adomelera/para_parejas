// Genera public/sitemap.xml a partir de las rutas de la web y de los artículos
// publicados. Se ejecuta en cada build, así que el sitemap nunca se queda atrás.
//
// Solo entran los artículos cuya fecha de publicación ya ha llegado: los futuros
// se prerenderizan con noindex y no deben aparecer aquí.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = 'https://tantraparaparejas.com';
const ARTICLES_DIR = 'content/articulos';
const SITEMAP_PATH = 'public/sitemap.xml';

/** Fecha de hoy en Madrid, formato YYYY-MM-DD. */
function todayInMadrid() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }).format(new Date());
}

/** Último commit que tocó un archivo, para que `lastmod` signifique algo. */
function lastCommitDate(path) {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', path], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : todayInMadrid();
  } catch {
    return todayInMadrid();
  }
}

/** Cabecera YAML mínima: solo las claves que necesitamos, entre comillas. */
function readFrontMatter(file) {
  const raw = readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return {};
  }

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([a-z_]+):\s*"?([^"]*)"?\s*$/);
    if (pair) {
      data[pair[1]] = pair[2];
    }
  }
  return data;
}

/** Rutas fijas: la fecha sale del archivo que de verdad las define. */
const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0', source: 'src/app/views/home-view/home-view.ts' },
  { path: '/talleres', changefreq: 'weekly', priority: '0.9', source: 'src/app/views/workshops-view/workshops-view.ts' },
  { path: '/sesiones', changefreq: 'monthly', priority: '0.9', source: 'src/app/views/sessions-view/sessions-view.ts' },
  { path: '/articulos', changefreq: 'weekly', priority: '0.6', source: 'src/app/views/articles-view/articles-view.ts' },
  { path: '/espacio', changefreq: 'monthly', priority: '0.7', source: 'src/app/views/space-view/space-view.ts' },
  { path: '/reservar', changefreq: 'monthly', priority: '0.6', source: 'src/app/views/booking-view/booking-view.ts' },
  { path: '/privacidad', changefreq: 'yearly', priority: '0.3', source: 'src/app/data/legal-data.ts' },
  { path: '/cookies', changefreq: 'yearly', priority: '0.2', source: 'src/app/data/legal-data.ts' },
  { path: '/aviso-legal', changefreq: 'yearly', priority: '0.2', source: 'src/app/data/legal-data.ts' },
];

const today = todayInMadrid();

const articles = readdirSync(ARTICLES_DIR)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const path = join(ARTICLES_DIR, file);
    const data = readFrontMatter(path);
    return {
      slug: data.slug ?? file.replace(/\.md$/, ''),
      publishedAt: data.publicacion_prevista ?? '',
      updatedAt: data.actualizado ?? data.publicacion_prevista ?? '',
    };
  })
  .filter((article) => article.slug && article.publishedAt && article.publishedAt <= today)
  .sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));

const urls = [
  ...STATIC_ROUTES.map((route) => ({ ...route, lastmod: lastCommitDate(route.source) })),
  ...articles.map((article) => ({
    path: `/articulos/${article.slug}`,
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: article.updatedAt || article.publishedAt,
  })),
];

const body = urls
  .map(
    (url) => `  <url>
    <loc>${SITE_URL}${url.path}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join('\n');

writeFileSync(
  SITEMAP_PATH,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`,
);

console.log(`Sitemap: ${urls.length} URLs (${articles.length} artículos publicados)`);
