import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ArticleCardComponent } from '../../components/article-card/article-card';
import { ARTICLES, publishedArticles } from '../../data/articles';
import { formatArticleDate } from '../../utils/article-dates';

@Component({
  selector: 'app-articles-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ArticleCardComponent, RouterLink],
  template: `
    <div class="mx-auto flex max-w-2xl flex-col gap-8 px-4 pb-28 pt-6 sm:px-6 sm:py-8">
      <!-- Cabecera -->
      <header class="flex flex-col gap-2 rounded-3xl border border-neutral/6 bg-surface-variant/80 p-6 sm:p-8">
        <div
          class="inline-flex items-center gap-1.5 self-start rounded-full bg-white px-3 py-1 text-xs font-semibold text-secondary shadow-xs"
        >
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">menu_book</span>
          <span>Lecturas</span>
        </div>
        <h1 class="font-editorial text-3xl font-medium leading-tight text-neutral-dark sm:text-4xl">
          Artículos sobre vínculo, cuerpo y deseo
        </h1>
        <p class="text-sm leading-relaxed text-neutral-muted sm:text-base">
          Textos para pensar la pareja sin prisa. Sin recetas ni promesas: lo que ocurre en el cuerpo
          cuando baja el ruido.
        </p>
      </header>

      <!-- Artículos publicados -->
      @if (published.length > 0) {
        <section class="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Artículos publicados">
          @for (article of published; track article.slug) {
            <app-article-card [article]="article" />
          }
        </section>
      } @else if (upcoming.length > 0) {
        <p class="rounded-2xl border border-neutral/8 bg-white p-5 text-sm leading-relaxed text-neutral-muted">
          El primer artículo se publica el {{ date(upcoming[0].publishedAt) }}. Mientras tanto, puedes
          ver las próximas fechas de las clases.
        </p>
      }

      <!-- En preparación -->
      @if (upcoming.length > 0) {
        <section class="rounded-2xl border border-neutral/8 bg-white p-5 sm:p-6">
          <h2 class="font-editorial text-xl text-neutral-dark sm:text-2xl">En preparación</h2>
          <p class="mt-1 text-xs text-neutral-subtle">Publicamos uno cada dos semanas, en jueves.</p>
          <ul class="mt-3 divide-y divide-neutral/8">
            @for (article of upcoming; track article.slug) {
              <li class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5">
                <span class="text-sm text-neutral-dark">{{ article.title }}</span>
                <span class="text-xs text-neutral-subtle">{{ date(article.publishedAt) }}</span>
              </li>
            }
          </ul>
        </section>
      }

      <!-- Puente a las páginas de servicio -->
      <section class="rounded-2xl bg-secondary p-6 text-white sm:p-7">
        <h2 class="font-editorial text-xl sm:text-2xl">Si prefieres vivirlo antes de leerlo</h2>
        <p class="mt-2 text-sm leading-relaxed text-white/80">
          Las clases mensuales en Casa Lazar y las sesiones privadas de pareja son el mismo trabajo,
          en persona.
        </p>
        <div class="mt-4 flex flex-wrap gap-3">
          <a
            routerLink="/talleres"
            class="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-white/90"
          >
            Ver clases
          </a>
          <a
            routerLink="/sesiones"
            class="rounded-xl border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Ver sesiones
          </a>
        </div>
      </section>
    </div>
  `
})
export class ArticlesViewComponent {
  readonly published = publishedArticles();
  readonly upcoming = ARTICLES.filter((article) => !this.published.includes(article));

  date(iso: string): string {
    return formatArticleDate(iso);
  }
}
