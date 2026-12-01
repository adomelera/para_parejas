import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Article } from '../../models/article.models';
import { formatArticleDate } from '../../utils/article-dates';

@Component({
  selector: 'app-article-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <article class="h-full">
      <a
        [routerLink]="['/articulos', article().slug]"
        class="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral/8 bg-white shadow-[0_2px_12px_rgba(44,45,42,0.03)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(44,45,42,0.07)]"
      >
        <div class="relative aspect-[16/9] overflow-hidden bg-secondary/10">
          <img
            [src]="article().image"
            [alt]="article().title"
            width="512"
            height="288"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span
            class="absolute left-3 top-3 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-secondary shadow-sm backdrop-blur-md"
          >
            {{ article().readingMinutes }} min de lectura
          </span>
        </div>

        <div class="flex flex-1 flex-col gap-2.5 p-5">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-primary">
            {{ article().keyword }}
          </span>
          <h3 class="font-editorial text-lg leading-snug text-neutral-dark">
            {{ article().title }}
          </h3>
          <p class="text-sm leading-relaxed text-neutral-muted">{{ article().excerpt }}</p>

          <div class="mt-auto flex items-center justify-between gap-2 pt-2 text-xs text-neutral-subtle">
            <time [attr.datetime]="article().publishedAt">{{ date() }}</time>
            <span class="inline-flex items-center gap-1 font-semibold text-secondary">
              Leer
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </div>
      </a>
    </article>
  `
})
export class ArticleCardComponent {
  readonly article = input.required<Article>();
  readonly date = computed(() => formatArticleDate(this.article().publishedAt));
}
