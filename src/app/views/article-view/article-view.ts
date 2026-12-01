import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { ArticleTextComponent } from '../../components/article-text/article-text';
import { Article } from '../../models/article.models';
import { articleNeighbours } from '../../data/articles';
import { formatArticleDate } from '../../utils/article-dates';

@Component({
  selector: 'app-article-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ArticleTextComponent, RouterLink],
  template: `
    <div class="mx-auto flex max-w-2xl flex-col gap-6 px-4 pb-28 pt-6 sm:px-6 sm:py-8">
      <a
        routerLink="/articulos"
        class="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-secondary transition-colors hover:text-secondary-hover"
      >
        <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>
        Todos los artículos
      </a>

      @if (article(); as art) {
        <header class="flex flex-col gap-3">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-primary">
            {{ art.keyword }}
          </span>
          <h1 class="font-editorial text-3xl leading-tight text-neutral-dark sm:text-4xl">
            {{ art.title }}
          </h1>
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-subtle">
            <time [attr.datetime]="art.publishedAt">{{ date() }}</time>
            <span aria-hidden="true">·</span>
            <span>{{ art.readingMinutes }} min de lectura</span>
            <span aria-hidden="true">·</span>
            <span>Ado Melera</span>
          </div>
        </header>

        <figure class="overflow-hidden rounded-2xl bg-secondary/10">
          <img
            [src]="art.image"
            [alt]="art.title"
            width="512"
            height="288"
            class="aspect-[16/9] w-full object-cover"
            fetchpriority="high"
            decoding="async"
          />
        </figure>

        <div class="flex flex-col gap-4">
          @for (block of art.blocks; track $index) {
            @switch (block.kind) {
              @case ('heading') {
                <h2 class="pt-3 font-editorial text-2xl leading-snug text-neutral-dark">
                  {{ block.text }}
                </h2>
              }
              @case ('paragraph') {
                <p
                  class="text-[15px] leading-[1.75] text-neutral-muted sm:text-base"
                  [class.text-lg]="$index === 0"
                >
                  <app-article-text [spans]="block.spans ?? []" />
                </p>
              }
              @case ('list') {
                @if (block.ordered) {
                  <ol
                    class="ml-5 list-decimal space-y-2 text-[15px] leading-[1.75] text-neutral-muted marker:text-primary sm:text-base"
                  >
                    @for (item of block.items ?? []; track $index) {
                      <li><app-article-text [spans]="item" /></li>
                    }
                  </ol>
                } @else {
                  <ul
                    class="ml-5 list-disc space-y-2 text-[15px] leading-[1.75] text-neutral-muted marker:text-primary sm:text-base"
                  >
                    @for (item of block.items ?? []; track $index) {
                      <li><app-article-text [spans]="item" /></li>
                    }
                  </ul>
                }
              }
              @case ('mantra') {
                <blockquote
                  class="my-2 border-l-2 border-primary/40 pl-4 font-editorial text-xl italic leading-relaxed text-secondary"
                >
                  «{{ block.text }}»
                </blockquote>
              }
            }
          }
        </div>

        <!-- Puente a la página de servicio del artículo -->
        <section class="mt-4 rounded-2xl bg-secondary p-6 text-white sm:p-7">
          <h2 class="font-editorial text-xl sm:text-2xl">{{ cta().title }}</h2>
          <p class="mt-2 text-sm leading-relaxed text-white/80">{{ cta().text }}</p>
          <a
            [routerLink]="cta().href"
            class="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-white/90"
          >
            {{ cta().label }}
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
          </a>
        </section>

        <!-- Anterior y siguiente -->
        @if (neighbours().previous || neighbours().next) {
          <nav class="grid gap-3 border-t border-neutral/8 pt-5 sm:grid-cols-2" aria-label="Más artículos">
            @if (neighbours().previous; as previous) {
              <a
                [routerLink]="['/articulos', previous.slug]"
                class="flex flex-col gap-1 rounded-xl border border-neutral/8 bg-white p-4 transition-colors hover:bg-surface"
              >
                <span class="text-[11px] uppercase tracking-wider text-neutral-subtle">Anterior</span>
                <span class="text-sm font-medium text-neutral-dark">{{ previous.title }}</span>
              </a>
            }
            @if (neighbours().next; as next) {
              <a
                [routerLink]="['/articulos', next.slug]"
                class="flex flex-col gap-1 rounded-xl border border-neutral/8 bg-white p-4 transition-colors hover:bg-surface sm:text-right"
              >
                <span class="text-[11px] uppercase tracking-wider text-neutral-subtle">Siguiente</span>
                <span class="text-sm font-medium text-neutral-dark">{{ next.title }}</span>
              </a>
            }
          </nav>
        }
      } @else {
        <div class="rounded-2xl border border-neutral/8 bg-white p-6">
          <h1 class="font-editorial text-2xl text-neutral-dark">No encontramos ese artículo</h1>
          <p class="mt-2 text-sm leading-relaxed text-neutral-muted">
            Puede que el enlace haya cambiado. Los artículos publicados están en el índice.
          </p>
          <a
            routerLink="/articulos"
            class="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
          >
            Ver todos los artículos
          </a>
        </div>
      }
    </div>
  `
})
export class ArticleViewComponent {
  private readonly route = inject(ActivatedRoute);

  readonly article = toSignal(
    this.route.data.pipe(map((data) => data['article'] as Article | undefined)),
    { requireSync: true }
  );

  readonly date = computed(() => {
    const article = this.article();
    return article ? formatArticleDate(article.publishedAt) : '';
  });

  readonly neighbours = computed(() => articleNeighbours(this.article()?.slug ?? ''));

  readonly cta = computed(() => {
    const target = this.article()?.cta;

    if (target === '/sesiones') {
      return {
        href: '/sesiones',
        label: 'Ver sesiones',
        title: 'Sesiones privadas de pareja',
        text: 'Online, en consulta en Molins de Rei o a domicilio. La terapia de vínculo, online o en vuestro domicilio.'
      };
    }

    if (target === '/reservar') {
      return {
        href: '/reservar',
        label: 'Escribirme',
        title: '¿Hablamos antes de decidir?',
        text: 'Puedes contarme vuestro momento sin compromiso y vemos si este espacio encaja.'
      };
    }

    return {
      href: '/talleres',
      label: 'Ver fechas',
      title: 'Clase mensual de parejas',
      text: 'Dos horas en Casa Lazar, Barcelona. Máximo ocho parejas, 40 € por pareja.'
    };
  });
}
