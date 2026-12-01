import { ResolveFn } from '@angular/router';

import { findArticle } from '../data/articles';
import { Article } from '../models/article.models';

export const articleResolver: ResolveFn<Article | undefined> = (route) =>
  findArticle(route.paramMap.get('slug') ?? '');
