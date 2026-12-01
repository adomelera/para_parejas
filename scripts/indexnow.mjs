// Envía al instante las URLs del sitemap a IndexNow (Bing, Yandex, Seznam, Naver).
//
// Google no ofrece una API equivalente para páginas normales: allí el aviso
// automático es el sitemap, que Google vuelve a leer por su cuenta. Bing sí
// acepta esta notificación, así que cada despliegue se le comunica sin esperar.
//
// Uso: node scripts/indexnow.mjs [url...]
import { readFileSync, readdirSync } from 'node:fs';

const HOST = 'tantraparaparejas.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const KEY_PATTERN = /^([a-f0-9]{32})\.txt$/;

const keyFile = readdirSync('public').find((file) => KEY_PATTERN.test(file));
if (!keyFile) {
  console.error('No hay clave de IndexNow en public/ (archivo <clave>.txt).');
  process.exit(1);
}

const key = keyFile.match(KEY_PATTERN)[1];
const keyLocation = `https://${HOST}/${keyFile}`;

const sitemapUrls = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);

const requested = process.argv.slice(2).filter((arg) => arg.startsWith('http'));
const urlList = requested.length > 0 ? requested : sitemapUrls;

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
});

// 200 y 202 son éxito; 422 indica un problema con la clave o las URLs.
console.log(`IndexNow: ${response.status} ${response.statusText} (${urlList.length} URLs)`);
if (!response.ok && response.status !== 202) {
  console.error(await response.text());
  process.exit(1);
}
