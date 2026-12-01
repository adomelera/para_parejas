/**
 * Convierte content/articulos/*.md en datos tipados para la web.
 * Uso: node scripts/build-articles.mjs
 *
 * No usa HTML: cada párrafo se parte en fragmentos (texto, negrita, cursiva, enlace),
 * así que la plantilla nunca necesita innerHTML.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_DIR = 'content/articulos';
const TARGET_DIR = 'src/app/data/articles';
const WORDS_PER_MINUTE = 200;

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) {
    throw new Error('Falta la cabecera del artículo');
  }

  const data = {};
  for (const line of match[1].split('\n')) {
    const entry = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!entry) {
      continue;
    }
    data[entry[1]] = entry[2].replace(/^"|"$/g, '');
  }

  return { data, body: raw.slice(match[0].length) };
}

function parseInline(text) {
  const spans = [];
  let buffer = '';
  let index = 0;

  const flush = () => {
    if (buffer) {
      spans.push({ text: buffer });
      buffer = '';
    }
  };

  while (index < text.length) {
    if (text.startsWith('**', index)) {
      const end = text.indexOf('**', index + 2);
      if (end !== -1) {
        flush();
        spans.push({ text: text.slice(index + 2, end), bold: true });
        index = end + 2;
        continue;
      }
    }

    if (text[index] === '*' && !text.startsWith('**', index)) {
      const end = text.indexOf('*', index + 1);
      if (end !== -1) {
        flush();
        spans.push({ text: text.slice(index + 1, end), italic: true });
        index = end + 1;
        continue;
      }
    }

    if (text[index] === '[') {
      const labelEnd = text.indexOf('](', index);
      const hrefEnd = labelEnd === -1 ? -1 : text.indexOf(')', labelEnd + 2);
      if (labelEnd !== -1 && hrefEnd !== -1) {
        flush();
        spans.push({
          text: text.slice(index + 1, labelEnd),
          href: text.slice(labelEnd + 2, hrefEnd),
        });
        index = hrefEnd + 1;
        continue;
      }
    }

    buffer += text[index];
    index += 1;
  }

  flush();
  return spans;
}

function plainText(spans) {
  return spans.map((span) => span.text).join('');
}

function excerptFrom(blocks) {
  const first = blocks.find((block) => block.kind === 'paragraph');
  if (!first) {
    return '';
  }

  const text = plainText(first.spans).replace(/\s+/g, ' ').trim();
  if (text.length <= 158) {
    return text;
  }

  const cut = text.slice(0, 155);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 100 ? lastSpace : 155).trimEnd()}…`;
}

function listItems(lines) {
  const items = [];
  for (const line of lines) {
    const isNewItem = /^(\*|\d+\.)\s+/.test(line);
    if (isNewItem) {
      items.push(line.replace(/^(\*|\d+\.)\s+/, ''));
    } else if (items.length > 0) {
      items[items.length - 1] += ` ${line.trim()}`;
    }
  }
  return items.map((item) => parseInline(item.trim()));
}

function toBlocks(body) {
  const chunks = body
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  const blocks = [];
  const faqs = [];
  let inFaqSection = false;

  for (const chunk of chunks) {
    if (/^#\s+/.test(chunk)) {
      continue;
    }

    if (/^##\s+/.test(chunk)) {
      const heading = chunk.replace(/^##\s+/, '').trim();
      inFaqSection = /^preguntas frecuentes$/i.test(heading);
      blocks.push({ kind: 'heading', text: heading });
      continue;
    }

    const lines = chunk.split('\n');
    const isList = lines.every((line) => /^\*\s+/.test(line));
    const isOrderedList = lines.every((line) => /^\d+\.\s+/.test(line));

    if (isList || isOrderedList) {
      blocks.push({
        kind: 'list',
        ordered: isOrderedList,
        items: listItems(lines),
      });
      continue;
    }

    if (/^«[^»]+»\.?$/.test(chunk)) {
      blocks.push({
        kind: 'mantra',
        text: chunk.replace(/^«|»\.?$/g, '').trim(),
      });
      continue;
    }

    const spans = parseInline(chunk.split('\n').map((line) => line.trim()).join(' '));
    blocks.push({ kind: 'paragraph', spans });

    if (inFaqSection) {
      const question = spans[0];
      const answer = spans.slice(1);
      if (question?.bold && question.text.trim().endsWith('?') && answer.length > 0) {
        faqs.push({
          question: question.text.trim(),
          answer: plainText(answer).trim(),
        });
      }
    }
  }

  return { blocks, faqs };
}

function escape(value) {
  return JSON.stringify(value);
}

function serialize(article, sourceFile) {
  const { constant, ...payload } = article;
  const body = JSON.stringify(payload, null, 2).replace(/^(\s*)"([a-zA-Z]+)":/gm, '$1$2:');
  return `// Generado por scripts/build-articles.mjs desde content/articulos/${sourceFile}.
// No editar a mano: cambia el Markdown y vuelve a ejecutar el script.

import { Article } from '../../models/article.models';

export const ${constant}: Article = ${body};
`;
}

function main() {
  const files = readdirSync(SOURCE_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort();

  mkdirSync(TARGET_DIR, { recursive: true });

  const generated = [];

  for (const file of files) {
    const raw = readFileSync(join(SOURCE_DIR, file), 'utf8').replace(/\r\n/g, '\n');
    const { data, body } = parseFrontmatter(raw);
    const { blocks, faqs } = toBlocks(body);

    const words = body.replace(/[#*«»\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;

    const article = {
      constant: `ARTICLE_${data.slug.toUpperCase().replace(/-/g, '_')}`,
      slug: data.slug,
      title: data.titulo,
      description: data.descripcion,
      keyword: data.palabra_clave,
      excerpt: excerptFrom(blocks),
      publishedAt: data.publicacion_prevista,
      updatedAt: data.actualizado,
      cta: data.cta,
      image: data.imagen,
      readingMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
      faqs,
      blocks,
    };

    const fileName = `${data.slug}.ts`;
    writeFileSync(join(TARGET_DIR, fileName), serialize(article, file), 'utf8');
    generated.push({ article, fileName: fileName.replace(/\.ts$/, '') });
  }

  const imports = generated
    .map(({ article, fileName }) => `import { ${article.constant} } from './${fileName}';`)
    .join('\n');

  const items = generated.map(({ article }) => `  ${article.constant},`).join('\n');

  const index = `// Generado por scripts/build-articles.mjs. No editar a mano.

import { Article } from '../../models/article.models';
${imports}

/** Todos los artículos, en orden de publicación. */
export const ARTICLES: Article[] = [
${items}
];

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

/** Devuelve solo los artículos cuya fecha de publicación ya ha llegado. */
export function publishedArticles(today = todayInMadrid()): Article[] {
  return ARTICLES.filter((article) => article.publishedAt <= today);
}

export function todayInMadrid(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }).format(new Date());
}

/** Artículo anterior y siguiente entre los ya publicados. */
export function articleNeighbours(slug: string, today = todayInMadrid()) {
  const list = publishedArticles(today);
  const position = list.findIndex((article) => article.slug === slug);
  return {
    previous: position > 0 ? list[position - 1] : undefined,
    next: position >= 0 && position < list.length - 1 ? list[position + 1] : undefined,
  };
}
`;

  writeFileSync(join(TARGET_DIR, 'index.ts'), index, 'utf8');
  console.log(`Generados ${generated.length} artículos en ${TARGET_DIR}`);
}

main();
