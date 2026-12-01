// Generado por scripts/build-articles.mjs. No editar a mano.

import { Article } from '../../models/article.models';
import { ARTICLE_TANTRA_PARA_PAREJAS_QUE_ES } from './tantra-para-parejas-que-es';
import { ARTICLE_EJERCICIOS_DE_CONEXION_EN_CASA } from './ejercicios-de-conexion-en-casa';
import { ARTICLE_TERAPIA_DE_VINCULO_ONLINE } from './terapia-de-vinculo-online';
import { ARTICLE_CUANDO_EL_DESEO_BAJA } from './cuando-el-deseo-baja';
import { ARTICLE_QUE_ESPERAR_DE_UNA_CLASE_DE_TANTRA_PARA_PAREJAS } from './que-esperar-de-una-clase-de-tantra-para-parejas';
import { ARTICLE_MASAJE_TANTRICO_SOMATICO_QUE_ES } from './masaje-tantrico-somatico-que-es';

/** Todos los artículos, en orden de publicación. */
export const ARTICLES: Article[] = [
  ARTICLE_TANTRA_PARA_PAREJAS_QUE_ES,
  ARTICLE_EJERCICIOS_DE_CONEXION_EN_CASA,
  ARTICLE_TERAPIA_DE_VINCULO_ONLINE,
  ARTICLE_CUANDO_EL_DESEO_BAJA,
  ARTICLE_QUE_ESPERAR_DE_UNA_CLASE_DE_TANTRA_PARA_PAREJAS,
  ARTICLE_MASAJE_TANTRICO_SOMATICO_QUE_ES,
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
