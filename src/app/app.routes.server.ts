import { RenderMode, ServerRoute } from '@angular/ssr';

import { ARTICLES } from './data/articles';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'articulos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => ARTICLES.map((article) => ({ slug: article.slug }))
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
